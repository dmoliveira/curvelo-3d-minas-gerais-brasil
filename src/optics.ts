import {aquarela} from './aquarela'
import {filters} from './filters'
import {styles} from './looks'
import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// One scene render. Its depth supplies local contact shadows and a short
// reflection ray on wet asphalt. Mip levels spread the lamp highlights.
const fragmentShader=`
  varying vec2 vUv;
  uniform sampler2D depthBuffer, image;
  uniform vec2 pixel, scale, clip;
  uniform vec3 up;
  uniform float night, wet, style, fog;
  float distanceAt(vec2 uv){
    float depth=texture2D(depthBuffer,uv).r;
    return (clip.x*clip.y)/(clip.y-depth*(clip.y-clip.x));
  }
  vec3 point(vec2 uv){
    return vec3((uv*2.-1.)*scale,-1.)*distanceAt(uv);
  }
  float contact(vec3 p,vec3 n){
    if(p.z < -65.)return 1.;
    float radius=clamp(.46-p.z*.023,.5,1.18);
    vec2 size=min(vec2(58.)*pixel,vec2(radius)/(-2.*p.z*scale));
    vec2 dir=vec2(.8,.6);
    float sum=0.;
    for(int i=0;i<16;i++){
      float t=(float(i)+1.)*.0625;
      vec2 offset=dir*(size*t*t+pixel*1.36);
      vec3 delta=point(vUv+offset)-p;
      float d=length(delta);
      sum+=max(0.,dot(n,delta)/max(.001,d)-.075)*(1.-smoothstep(.02,radius,d));
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return max(.39,1.-sum*.143);
  }
  vec3 puddle(vec3 p,vec3 n,vec3 color,float mask){
    vec3 eye=normalize(p);
    vec3 ray=reflect(eye,up);
    float weight=(1.-abs(dot(eye,n)))*mask;
    float reach=max(.35,-p.z*.085);
    float last=0.;
    for(int i=0;i<18;i++){
      vec3 q=p+reach*ray;
      if(q.z>-.18)break;
      vec2 uv=.5-.5*q.xy/(scale*q.z);
      vec2 edge=min(uv,1.-uv);
      if(min(edge.x,edge.y)<=.002)break;
      float gap=-q.z-distanceAt(uv);
      if(gap>0.){
        if(gap>max(2.5,reach*.36))break;
        // Refine against depth to avoid stretched bands at the kerb.
        for(int j=0;j<4;j++){
          float mid=(reach+last)*.5;
          q=p+mid*ray;
          uv=.5-.5*q.xy/(scale*q.z);
          if(-q.z>distanceAt(uv))reach=mid;
          else last=mid;
        }
        float fade=smoothstep(.01,.108,min(edge.x,edge.y));
        vec3 reflection=textureLod(image,uv,1.6).rgb;
        return mix(color,min(reflection,vec3(2.5)),weight*fade*.43);
      }
      last=reach;
      reach=reach*1.21+.19;
    }
    return color;
  }
  ${aquarela}
  ${filters}
  void main(){
    vec4 source=texture2D(image,vUv);
    vec3 p=point(vUv);
    vec3 col=source.rgb;
    #ifdef DETAIL
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(style==${styles.Aquarela}.){
      // Mix a little of the surrounding wash into low-contrast areas.
      vec3 soft=textureLod(image,vUv,1.7).rgb;
      col=mix(col,soft,.43*(1.-smoothstep(.046,.31,length(soft-col))));
    }
    if(style==${styles.Realista}.){
      // Keep small surface details without sharpening across silhouettes.
      vec3 soft=textureLod(image,vUv,1.4).rgb;
      col+=.24*(col-soft)*(1.-smoothstep(.08,.5,length(col-soft)));
    }
    if(wet>.5 && source.a<.99 && dot(n,up)>.93 && p.z> -42.)
      col=puddle(p,n,col,1.-source.a);
    col*=contact(p,n);
    // A broad halo around luminous sources, with a higher daylight threshold.
    vec3 haze=vec3(0.);
    float threshold=mix(1.42,.41,night);
    vec2 dir=vec2(1.,0.);
    for(int i=0;i<6;i++){
      vec2 uv=vUv+dir*pixel*9.;
      haze+=max(vec3(0.),textureLod(image,uv,3.).rgb-threshold);
      haze+=.64*max(vec3(0.),textureLod(image,vUv+dir*pixel*23.,4.).rgb-threshold);
      dir=mat2(.5,.866025,-.866025,.5)*dir;
    }
    col+=haze*(.01+.014*night);
    #endif
    gl_FragColor=vec4(col,1.);
    if(style==${styles.Realista}.)gl_FragColor.rgb=mix(AgXToneMapping(col),ACESFilmicToneMapping(col),.23);
    else {
      #include <tonemapping_fragment>
    }
    #include <colorspace_fragment>
    if(style==${styles.Aquarela}.)gl_FragColor.rgb=paint(gl_FragColor.rgb,-p.z);
    if(style==${styles.Filme}.)gl_FragColor.rgb=film(gl_FragColor.rgb);
    if(style==${styles.Nanquim}.)gl_FragColor.rgb=inkPrint(gl_FragColor.rgb,-p.z);
    if(style==${styles.Quadrinhos}.)gl_FragColor.rgb=comic(gl_FragColor.rgb,-p.z);
  }
`

export class Optics {
  private target:T.WebGLRenderTarget
  private quad:FullScreenQuad
  private size=new T.Vector2()
  private u={
    image:{value:null as T.Texture|null},depthBuffer:{value:null as T.DepthTexture|null},
    pixel:{value:new T.Vector2()},scale:{value:new T.Vector2()},clip:{value:new T.Vector2()},
    up:{value:new T.Vector3()},night:{value:0},wet:{value:0},style:{value:0},fog:{value:0}
  }
  constructor(renderer:T.WebGLRenderer,readonly detailed:boolean){
    const gl=renderer.getContext() as WebGL2RenderingContext
    const hdr=renderer.extensions.has('EXT_color_buffer_float')
    const modes=detailed?gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES) as Int32Array:null
    this.target=new T.WebGLRenderTarget(1,1,{
      type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
      minFilter:detailed?T.LinearMipmapLinearFilter:T.LinearFilter,generateMipmaps:detailed,
      samples:!detailed?0:modes?.includes(2)?2:modes?.includes(4)?4:0
    })
    this.u.image.value=this.target.texture
    this.u.depthBuffer.value=this.target.depthTexture
    this.quad=new FullScreenQuad(new T.ShaderMaterial({
      vertexShader:`varying vec2 vUv;
        void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
      defines:detailed?{DETAIL:1}:{},uniforms:this.u,fragmentShader,depthTest:false,depthWrite:false
    }))
  }
  dispose(){
    this.target.dispose()
    this.quad.material.dispose()
    this.quad.dispose()
  }
  render(renderer:T.WebGLRenderer,scene:T.Scene,camera:T.PerspectiveCamera,night:number,wet:boolean,style:string){
    const {x,y}=renderer.getDrawingBufferSize(this.size)
    this.target.setSize(x,y)
    this.u.pixel.value.set(1/x,1/y)
    this.u.scale.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
    this.u.clip.value.set(camera.near,camera.far)
    this.u.night.value=night
    this.u.fog.value=scene.fog instanceof T.FogExp2?scene.fog.density:0
    this.u.wet.value=Number(wet)
    this.u.style.value=styles[style]??styles.Natural
    renderer.setRenderTarget(this.target)
    renderer.render(scene,camera)
    this.u.up.value.set(0,1,0).transformDirection(camera.matrixWorldInverse)
    renderer.setRenderTarget(null)
    this.quad.render(renderer)
  }
}
