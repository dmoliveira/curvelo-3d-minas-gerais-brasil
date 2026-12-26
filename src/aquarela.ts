import * as T from 'three'

// A plate of small, overlapping daubs. All trees reuse these two cutouts.
// The colours are multiplied by the tint of each crown in the city batch.
export function paintedLeaves(flowers=false){
  const page=document.createElement('canvas')
  page.width=page.height=512
  const g=page.getContext('2d')!
  let seed=783
  const roll=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
  const shades=flowers?['#9a5b48','#de9160','#ffcb7b','#fff3ac','#fffedd']:
    ['#507c86','#80a698','#a6c194','#e7ed97','#fff7ba']
  const dab=(x:number,y:number,w:number,h:number,a:number,shade:number)=>{
    g.fillStyle=shades[shade]
    g.beginPath()
    g.ellipse(x,y,w,h,a,0,Math.PI*2)
    g.fill()
  }
  // Build from the shade up. Faceted groups have a cool base, a lit
  // shoulder and a few detached strokes on the sunlit side.
  const clumps=Array.from({length:84},()=>{
    const angle=roll()*Math.PI*2,r=Math.sqrt(roll())
    return {x:256+Math.cos(angle)*r*196,y:262+Math.sin(angle)*r*182,size:24+roll()*29}
  })
  for(const {x,y,size} of clumps.sort((a,b)=>b.y-a.y)){
    const level=y<190?2:y<330?1:0
    dab(x,y,size,size*.86,.1,level)
    for(let i=0;i<52;i++){
      const a=roll()*Math.PI*2,r=Math.sqrt(roll())*size,dy=r*Math.sin(a)
      const shade=Math.min(4,level+Number(dy<-.26*size)+Number(roll()>.79))
      dab(x+r*Math.cos(a),y+dy,(6+roll()*12)*(flowers?.68:1),3+roll()*5,roll()*1.5-.99,shade)
    }
  }
  const map=new T.CanvasTexture(page)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

// Pigment is computed in display space, after the photographic tone curve.
// The paper stays still, even when the player or the scene clock moves.
export const aquarela=`
  float fleck(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.11369,.13787));
    v+=dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  float fibre(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(fleck(i),fleck(i+vec2(1,0)),f.x),
               mix(fleck(i+vec2(0,1)),fleck(i+vec2(1,1)),f.x),f.y);
  }
  // Mark the foreground side of a depth break. The line recedes into
  // the same distance fog as the surface it belongs to.
  float outline(float dist,float width){
    vec2 nib=pixel*width;
    float z=max(max(distanceAt(vUv+vec2(nib.x,0)),distanceAt(vUv-vec2(nib.x,0))),
                max(distanceAt(vUv+vec2(0,nib.y)),distanceAt(vUv-vec2(0,nib.y))));
    float edge=smoothstep(.046,.28,(z-dist)/max(.7,dist))*(1.-smoothstep(52.,168.,dist));
    return edge*exp(-fog*fog*dist*dist);
  }
  vec3 paint(vec3 rgb,float dist){
    vec2 pos=gl_FragCoord.xy;
    float paper=fleck(pos)-.5;
    float tooth=fibre(pos*vec2(.31,.51))-.5;
    float wash=fibre(mat2(.056,.061,-.018,.143)*pos)-.5;
    float lum=dot(rgb,vec3(.23,.68,.09));
    float day=1.-night;
    float light=smoothstep(.33,.89,lum);
    float sky=step(clip.y*.98,dist);
    // Pools of colour between fine ink boundaries. Keep the steps soft
    // to preserve the relief of plaster, brick, roof tiles and lettering.
    float band=(lum+wash*.027+tooth*.013)*8.;
    float pigment=(smoothstep(.31,.69,fract(band))-fract(band))*.081;
    vec3 c=mix(vec3(lum),rgb,1.16-.12*night);
    c+=vec3(.019,.055,.091)*(1.-light)*(.55+.45*day);
    c+=vec3(.048,.016,-.044)*light;
    c+=vec3(-.074,.05,.047)*smoothstep(.04,.34,rgb.b-rgb.r)*day;
    c+=pigment*(.77+.23*day);
    // Vary pressure slightly along long strokes, without shifting any edge.
    float edge=outline(dist,clamp(.77+.00034/pixel.y+.19*wash,.91,1.63));
    float line=clamp(length(vec2(dFdx(lum),dFdy(lum)))-.079,0.,.48);
    vec3 ink=mix(vec3(.07,.097,.18),vec3(.24,.104,.10),smoothstep(-.05,.21,rgb.r-rgb.b));
    c=mix(c,ink,(edge*(.48+.17*wash)+line*.37)*(.67+.33*day)*(1.-sky));
    c=mix(c,vec3(1.,.962,.85),.035*day+.009);
    c+=(paper*.026+tooth*.038+wash*.028)*(.56+.44*day);
    return clamp(c,0.,1.);
  }
`

// Curling flowers fall from flowering crowns only. The same phase at a
// given tree survives streaming across a cell boundary.
export class Blossoms {
  private pose=new T.Object3D()
  private phase=0
  private reduced=matchMedia('(prefers-reduced-motion:reduce)')
  mesh=new T.InstancedMesh(new T.OctahedronGeometry(.5),
    new T.MeshLambertMaterial({color:0xffc343,emissive:0x822b04}),256)
  constructor(){
    this.mesh.frustumCulled=false
    this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    this.mesh.count=0
  }
  update(trees:number[][],x:number,z:number,dt:number,enabled:boolean){
    const {mesh,pose}=this
    mesh.visible=enabled&&!this.reduced.matches
    if(!mesh.visible)return
    this.phase+=dt
    mesh.count=0
    for(const [u,base,v,h,d] of trees){
      if(Math.hypot(x-u,z-v)>36)continue
      for(let i=0;i<22&&mesh.count<mesh.instanceMatrix.count;i++){
        const a=i*2.4+u*.3+v
        const t=(this.phase*(1.04+.21*Math.sin(a))/(h*.7)+i*.387)%1
        const r=d*(.19+.15*Math.sin(a*4))+.58
        const swing=t*18+a*3
        const y=h*.7*(1-t*t*.23-t*.77)
        pose.position.set(u+r*Math.cos(a)+t*1.42+.34*Math.sin(swing),
          base+y+.13,v+r*Math.sin(a)+.23*Math.cos(swing))
        pose.rotation.set(a+t*11,swing,Math.sin(swing))
        pose.scale.set(.126,.045,.083).multiplyScalar(Math.min(1,y*3,(1-t)*12))
        pose.updateMatrix()
        mesh.setMatrixAt(mesh.count++,pose.matrix)
      }
    }
    mesh.instanceMatrix.needsUpdate=true
  }
}
