import * as T from 'three'
import type {Materials} from './kit'
import {bay,belfry,westEnd} from './basilicaPlan'

// The pale front, gold band above the side roofs and pools of light
// at the foot of the pilasters show up separately in the night views.
// Use metres in the building frame, so the light stays on the plaster
// as you turn the corner. No light from these fittings reaches indoors.
const wash=`
  float x=abs(p.x),y=p.y,z=p.z;
  float side=smoothstep(${westEnd-.3},${westEnd+.4},z)*(1.-smoothstep(18.4,19.2,z));
  float spacing=${bay};
  float pier=abs(fract((z-(${westEnd}))/spacing+.5)-.5)*spacing;

  float height=max(.01,y-9.2);
  float high=side*smoothstep(9.2,10.2,y)*(1.-smoothstep(13.45,14.37,y));
  high*=smoothstep(5.32,5.54,x)*(1.-smoothstep(5.94,6.91,x));
  float fan=1.-smoothstep(.18,.36+height*.57,pier);
  float low=smoothstep(11.18,11.42,x)*(1.-smoothstep(11.72,12.12,x));
  low*=side*smoothstep(.39,1.49,y)*(1.-smoothstep(5.77,8.7,y));
  low*=.16+.84*(1.-smoothstep(.17,.44+y*.28,pier));
  float front=smoothstep(20.85,21.29,z)*(1.-smoothstep(21.91,22.6,z));
  front*=1.-smoothstep(11.73,15.2,x);
  front*=smoothstep(.76,1.38,y)*(1.-smoothstep(15.2,19.8,y));
  float column=min(abs(x-2.28),abs(x-7.15));
  float porch=(1.-smoothstep(.15,.42+y*.29,column))*(1.-smoothstep(1.6,7.2,y));

  vec3 wash=vec3(1.,.398,.044)*high*(.68+.89*fan)
    +vec3(.57,.85,.64)*low
    +vec3(.85,.87,.83)*front*(.38+porch*1.58);
  totalEmissiveRadiance+=wash*strength*diffuseColor.rgb;
`

const lenses=`
  float x=abs(p.x),y=p.y,z=p.z;
  float slot=step(15.52,y)*step(y,17.61)*step(18.,z);
  float crossLamp=step(17.68,y)*step(21.2,z);
  vec3 gold=vec3(1.65,.71,.098),white=vec3(2.14,2.51,3.05);
  totalEmissiveRadiance+=strength*(gold*slot+white*crossLamp);
`

// Restrict all shader changes to the church's own instanced draws.
// The same wall, glass and trim materials are shared by the other blocks.
export function basilicaLighting(church:T.Group,m:Materials){
  const strength={value:0}
  function local(mat:T.MeshStandardMaterial,code:string,key:string){
    const copy=mat.clone()
    copy.customProgramCacheKey=()=>key
    copy.onBeforeCompile=(shader,renderer)=>{
      mat.onBeforeCompile(shader,renderer)
      shader.uniforms.strength=strength
      const varying='varying vec3 churchPosition;\n'
      shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        churchPosition=(instanceMatrix*vec4(position,1.)).xyz;
      `)
      shader.fragmentShader=varying+'uniform float strength;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if(strength>.001){
          vec3 p=churchPosition;
          ${code}
        }
      `)
    }
    return copy
  }
  const plaster=m.types.wall[1],trim=m.types.box[1],glass=m.types.glass[1]
  const white=local(plaster,wash,'basilica-plaster')
  const green=local(trim,wash,'basilica-trim')
  const lamps=local(glass,lenses,'basilica-lamps')
  church.traverse(part=>{
    if(!(part instanceof T.InstancedMesh))return
    if(part.material===plaster)part.material=white
    else if(part.material===trim)part.material=green
    else if(part.material===glass)part.material=lamps
  })
  const bell=new T.PointLight(0xffb331,0,8)
  bell.position.set(belfry.x,22.4,belfry.z)
  const square=new T.PointLight(0xfff1ce,0,23)
  square.position.set(0,10.12,29.34)
  church.add(bell,square)
  return (present:boolean,night:number)=>{
    strength.value=present?night:0
    bell.intensity=94*strength.value
    square.intensity=115*strength.value
  }
}
