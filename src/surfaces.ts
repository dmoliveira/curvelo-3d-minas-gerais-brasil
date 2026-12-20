import * as T from 'three'

// Intersect the sightline with a small room behind each pane. Blinds stay
// on the glass while the lit ceiling, rear opening and side walls move in
// perspective. The seed comes from the window position, never a frame time.
export function glazing(){
  const night={value:0}
  const material=new T.MeshStandardMaterial({color:0xafc6d4,metalness:.43,roughness:.135})
  material.onBeforeCompile=shader=>{
    shader.uniforms.night=night
    const varyings=`
      varying vec3 sight;
      varying vec2 pane;
      varying vec2 size;
      varying float seed;
    `
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      mat3 axes=mat3(modelMatrix*instanceMatrix);
      size=vec2(length(axes[0]),length(axes[1]));
      vec3 eye=cameraPosition-(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      sight=vec3(dot(eye,normalize(axes[0])),dot(eye,normalize(axes[1])),dot(eye,normalize(axes[2])));
      pane=position.xy+.5;
      seed=fract(dot(instanceMatrix[3].xyz,vec3(.371,.741,.452)));
    `)
    shader.fragmentShader='uniform float night;\n'+varyings+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      vec3 ray=normalize(sight);
      vec2 ratio=max(size,vec2(.1));
      vec3 path=vec3(-ray.xy/ratio,-max(.001,ray.z)*.4);
      vec3 start=vec3(pane,1.);
      vec3 reach=(step(vec3(0.),path)-start)/(path+vec3(.00001));
      vec3 hit=start+path*min(reach.x,min(reach.y,reach.z));
      float top=step(.999,hit.y);
      float rear=1.-step(.001,hit.z);
      float opening=rear*step(.22,hit.x)*step(hit.x,.71)*step(hit.y,.78);
      float glow=top*(1.-smoothstep(.075,.13,length((hit.xz-.5)*vec2(1.,3.))));
      float occupied=smoothstep(.29,.39,seed);
      float shade=step(.68,seed)*step(1.4-seed,pane.y);
      float slats=.55+.45*smoothstep(.09,.39,fract(pane.y*size.y*16.));
      float curtain=(1.-smoothstep(.12,.185,min(pane.x,1.-pane.x)))*step(seed,.43);
      float fabric=max(curtain*(.8+.2*sin(74.*pane.x)),shade*slats);
      vec3 light=mix(vec3(.95,.5,.21),vec3(1.,.81,.59),seed);
      float falloff=(.13+.18*hit.y+.12*top+.04*rear)*(1.-.73*opening);
      vec3 room=mix(vec3(.022,.028,.031)*falloff,light*(falloff+glow*1.9)*occupied,night);
      float edge=pow(1.-max(0.,ray.z),3.);
      float frame=smoothstep(0.,.056,min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y)));
      diffuseColor.rgb=mix(diffuseColor.rgb*(.66+falloff+edge),vec3(.38,.33,.27),fabric)*(.49+.51*frame);
      totalEmissiveRadiance+=room*frame*(1.-edge)*mix(1.,.56,fabric);
      totalEmissiveRadiance+=vec3(.074,.144,.2)*(1.-night)*smoothstep(-.18,.26,-ray.y)*(.4+edge);
    `)
  }
  return {material,night}
}

// Mix in a broad, rotated sample of the same aggregate to break up regular
// repeats. The road UVs are in world metres, shared across intersections.
export function asphalt(material:T.MeshStandardMaterial){
  const rain={value:0}
  material.onBeforeCompile=shader=>{
    shader.uniforms.rain=rain
    shader.fragmentShader='uniform float rain;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 uvRoad=mat2(.175,.081,-.081,.175)*vMapUv;
      float wear=texture2D(map,uvRoad).r;
      float puddle=rain*(.14+.86*smoothstep(.134,.246,.68*wear+.32*texture2D(map,vMapUv*.475).r));
      diffuseColor.rgb*=mix(.79,1.19,smoothstep(.06,.25,wear))*(1.-.46*puddle);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.085,puddle);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,nonPerturbedNormal,.94*puddle));
    `).replace('#include <opaque_fragment>',`
      #include <opaque_fragment>
      // The opaque canvas ignores alpha. The HDR pass reads this puddle mask.
      gl_FragColor.a=1.-.89*puddle;
    `)
  }
  return rain
}

// Forecourts, pavements and roads have their own surfaces. Only blend the
// base terrain. Surface emits metre UVs (east, north), PNG row zero is north.
export function gardenFloor(stone:T.MeshStandardMaterial,turf:T.Texture,cover:T.Texture,land:T.Texture){
  const material=stone.clone()
  material.onBeforeCompile=shader=>{
    shader.uniforms.canopy={value:cover}
    shader.uniforms.land={value:land}
    shader.uniforms.turf={value:turf}
    shader.fragmentShader='uniform sampler2D canopy,turf,land;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 metres=vMapUv*3.6;
        vec2 atlas=(metres+1640.)/vec2(3600.,3800.);
        float density=texture2D(canopy,atlas).r;
        vec3 lawn=texture2D(turf,metres*.25).rgb;
        // WorldCover bands are wooded, open vegetation and bare ground.
        // Keep the canopy and modelled paving in charge on developed lots.
        vec3 fields=texture2D(land,atlas).rgb;
        float outside=max(abs(atlas.x-.5),abs(atlas.y-.5));
        fields=mix(fields,vec3(0.,1.,0.),smoothstep(.5,.514,outside));
        float pasture=fields.g+fields.r;
        float edge=smoothstep(.025,.52,density+.3*(lawn.g-.26));
        vec3 grass=lawn*mix(vec3(1.55,.99,.68),vec3(.61,.76,.64),density);
        float mottling=texture2D(turf,mat2(.029,.018,-.018,.029)*metres).g;
        float coverWeight=smoothstep(.12,.84,pasture+fields.b+.48*(mottling-.23));
        vec3 sunlit=mix(vec3(1.38,1.02,.65),vec3(2.08,1.28,.72),smoothstep(.12,.43,mottling));
        vec3 meadow=lawn*mix(sunlit,vec3(.91,.97,.71),fields.r);
        meadow=mix(meadow,vec3(.45,.217,.092)*(.54+1.42*lawn.g),fields.b);
        diffuseColor.rgb=mix(mix(diffuseColor.rgb,meadow,coverWeight),grass,edge);
        edge=max(edge,coverWeight);
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,nonPerturbedNormal,edge*.82));
      `)
  }
  return material
}

// World-space ripples remain continuous across stream segments and tile
// reloads. Fade short wavelengths in the distance to avoid specular flicker.
export function ripples(){
  const time={value:0}
  const material=new T.MeshStandardMaterial({color:0x236461,roughness:.22,metalness:.22})
  material.onBeforeCompile=shader=>{
    shader.uniforms.waterTime=time
    const varying='varying vec2 pond;\n'
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      pond=position.xz;
    `)
    shader.fragmentShader='uniform float waterTime;\n'+varying+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float swell=sin(dot(pond,vec2(.72,.53))+waterTime*.57);
        float breeze=sin(dot(pond,vec2(-1.23,.47))+swell-waterTime*.63);
        diffuseColor.rgb*=vec3(.94,1.,1.04)+.17*breeze+.08*swell;
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        float sharp=1.-smoothstep(.08,.74,length(fwidth(pond)));
        vec2 wind=pond+.28*sin(pond.yx*vec2(2.71,3.32)+swell+.49*waterTime);
        float crest=cos(dot(wind,vec2(3.9,10.2))+breeze*2.+1.64*waterTime);
        float chop=sin(dot(wind,vec2(15.1,-6.3))+swell*3.-2.22*waterTime);
        vec2 slope=.073*vec2(breeze,swell)+sharp*(vec2(.041,.083)*crest+vec2(.074,-.031)*chop);
        normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
      `)
  }
  return {time,material}
}

// Small interlocking concrete hexagons at Beco Manuel Rocha. Reuse the
// pavement aggregate and normals. Feather the joints in the distance so
// a long, low view over the blocks doesn't flicker as the player walks.
export function hexBlocks(paving:T.MeshStandardMaterial){
  const mat=paving.clone()
  const repeat=mat.map!.repeat.x
  mat.onBeforeCompile=shader=>{
    shader.uniforms.blockScale={value:1/(.343*repeat)}
    shader.fragmentShader='uniform float blockScale;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 p = vMapUv * blockScale;
      vec2 grid = vec2(1.,1.7320508);
      vec2 a = mod(p,grid)-grid*.5;
      vec2 b = mod(p+grid*.5,grid)-grid*.5;
      vec2 delta = dot(a,a)<dot(b,b)?a:b;
      vec2 q = abs(delta);
      float edge = max(q.x,dot(q,vec2(.5,.8660254)));
      float aa = max(.004,fwidth(edge));
      float joint = smoothstep(.476-aa,.476+aa,edge);
      float variation = fract(dot(floor(2.*(p-delta)/grid+.5),vec2(.381966,.27713)));
      diffuseColor.rgb *= vec3(1.,.904,.763)*(.93+.138*variation)*
        (1.-.57*joint*(1.-smoothstep(.037,.25,aa)));
    `)
  }
  return mat
}

// The ramp and its landings use the same interlocking blocks. Put
// pigment into the paving so the joints also show through the stripes.
export function redPavers(base:T.MeshStandardMaterial){
  const material=base.clone()
  material.color.setScalar(1)
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 course;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      course=uv;
    `)
    shader.fragmentShader='varying vec2 course;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float joint=abs(mod(course.y+.56,1.12)-.56);
      float inset=max(joint-.188,max(abs(course.y)-2.51,abs(course.x)-4.18));
      float blur=max(.005,fwidth(inset)*.53);
      float paint=1.-smoothstep(-blur,blur,inset);
      vec3 brick=mix(vec3(3.68,.985,.712),vec3(5.35,5.01,4.07),paint);
      diffuseColor.rgb*=brick;
    `)
  }
  return material
}

// Glazed ceramic squares on commercial façades, laid in 10 cm courses.
// Integrate the joints across a pixel so the grid fades into the colour
// of the wall at the far side of a square and at glancing angles.
export function azulejo(diagonal=false){
  const mat=new T.MeshStandardMaterial({roughness:.37})
  mat.customProgramCacheKey=()=>diagonal?'lozenge':'squareTile'
  mat.onBeforeCompile=shader=>{
    const varyings='varying vec2 tileCourse;\n'
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 tileSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec3 cell=position*tileSize*10.;
      tileCourse=abs(normal.y)>.5?cell.xz:vec2(abs(normal.x)>.5?cell.z:cell.x,cell.y);
      ${diagonal?'tileCourse=mat2(.492,-.492,.492,.492)*tileCourse;':''}
    `)
    shader.fragmentShader=varyings+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 filterWidth=max(vec2(.001),fwidth(tileCourse));
      vec2 distToEdge=.5-abs(fract(tileCourse)-.5);
      vec2 grout=1.-smoothstep(.027-.5*filterWidth,.027+.5*filterWidth,distToEdge);
      grout*=min(vec2(1.),.16/filterWidth);
      float joint=1.-(1.-grout.x)*(1.-grout.y);
      vec2 tile=floor(tileCourse);
      float shade=fract(dot(tile,vec2(.317837,.7951))+.5249*fract(dot(tile.yx,vec2(.639,.75))));
      float detail=1.-smoothstep(.14,.95,max(filterWidth.x,filterWidth.y));
      diffuseColor.rgb*=(.955+(shade-.5)*.091*detail)*(1.-.55*joint);
      ${diagonal?'diffuseColor.rgb+=vec3(.122,.085,.07)*joint;':''}
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=joint*.43;
    `)
  }
  return mat
}

// Split fieldstone for short retaining walls. Lay it out in metres so a
// longer return adds stones without stretching the ones at the corner.
export function fieldstone(coarse=false){
  const mat=new T.MeshStandardMaterial({roughness:.91})
  mat.customProgramCacheKey=()=>coarse?'flagstone':'fieldstone'
  mat.onBeforeCompile=shader=>{
    const varying='varying vec2 rockFace;\n'
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec3 wall=position*extent;
      rockFace=abs(normal.y)>.5?wall.xz:vec2(abs(normal.x)>.5?wall.z:wall.x,wall.y);
      rockFace+=fract(instanceMatrix[3].xz*.3421);
    `)
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=rockFace*${coarse?'vec2(2.32,3.13)':'vec2(4.89,6.14)'};
      // Uneven chips in the mortar and a smaller grain across each face.
      vec2 chips=sin(p.yx*9.36+sin(p*7.75))+.45*sin(p*21.13+cos(p.yx*7.68));
      p+=.032*chips;
      vec2 cell=floor(p);
      vec2 q=fract(p);
      float first=5.,second=5.,tone=0.;
      for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
        vec2 n=vec2(float(i),float(j)),id=cell+n;
        vec3 h=fract(vec3(id.xyx)*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        h=fract((h.xxy+h.yzz)*h.zyx);
        vec2 r=n+.13+.74*h.xy-q;
        float d=dot(r,r);
        second=min(second,max(first,d));
        if(d<first){ first=d; tone=h.z; }
      }
      float edge=sqrt(second)-sqrt(first);
      float pixel=max(.001,length(fwidth(p)));
      float mortar=1.-smoothstep(.071-pixel*.48,.071+pixel*.48,edge);
      vec3 tint=mix(vec3(.48,.42,.39),vec3(1.24,1.25,1.24),tone);
      tint=mix(tint*(1.+.047*chips.x+.042*chips.y),${coarse?'vec3(.082,.067,.067)':'vec3(.3,.246,.214)'},mortar);
      diffuseColor.rgb*=mix(tint,vec3(.83),smoothstep(.19,.85,pixel));
    `)
  }
  return mat
}
