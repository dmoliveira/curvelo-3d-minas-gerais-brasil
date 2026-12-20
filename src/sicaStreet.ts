import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import type {Pair} from './places'
import {car,motorcycle} from './motor'
import {frontage} from './placement'
import {markings,powerLine} from './pedroStreet'
import {sicaTable} from './raised'
import {loadingPole,retailLane as lane} from './squareLane'
import {crossing} from './travessia'

const pi=Math.PI,iron=0x353134,silver=0xb0b5b5,red=0xb32b35,white=0xfcffee
export const sica=frontage([170.94,-237.82],[259.51,-209.82],0,0)
type Street=typeof lane
export const clinicTree=lane.world(29.488,-4.269)

// Replace the regular street lamps on the two furnished sidewalks.
export function sicaFootway(x:number,z:number){
  if(x<172||x>237||z< -273||z> -220)return false
  const [a,b]=lane.local(x,z),[c,d]=sica.local(x,z)
  return (a>6&&a<41&&b< -3&&b> -8)||(c>4&&c<65.275&&d< -3&&d> -8)
}

// Crosswalk and paving start on the curb, including on the outside
// of the bend. Keep the clipped corner flush with both sidewalks.
function paving(walk:Surface,ground:Ground){
  const p=[lane.world(7.861,-4.018),lane.world(39.265,-4.018),
    sica.world(4.982,-4.025),sica.world(65.21,-4.025),[234.952,-223.836],[218.95,-228.899],
    [212.492,-230.919],[182.33,-240.472],[180.567,-243.152],[191.953,-267.166]]
  walk.patch(p.map(([x,z]):Pair=>[100*x,100*z]),ground,.045,1.23)
}

function loading(b:Batch){
  b.box(white,0,2.421,0,.514,.949,.065)
  b.add('ring',red,0,2.623,.052,.37,.37,.151)
  b.letters('E',iron,0,2.625,.066,.167,.209)
  b.letters('CARGA E',iron,0,2.321,.048,.426,.106)
  b.letters('DESCARGA',iron,0,2.184,.048,.449,.108)
  b.box(red,0,2.067,.039,.402,.025,.018)
}

function fixtures(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const angles=[lane.yaw+pi/2,sica.yaw+pi/2]
  const high=loadingPole,transformer=lane.world(21.177,-4.211)
  const corner=sica.world(5.16,-4.286),lower=sica.world(29.256,-4.215)
  const bottom=sica.world(57.672,-4.212)
  powerLine(b,walls,ground,[[...high,angles[0]],[...transformer,angles[0]],
    [...corner,angles[1]],[...lower,angles[1]],[...bottom,angles[1]]],[[0,1],[1,2],[2,3],[3,4]],1)
  const [x,z]=transformer
  const pole=b.at(x,ground(x,z),z,angles[0])
  pole.add('body',0xb7bab3,-.532,7.52,0,1.036,.788,.852)
  for(let i=0;i<17;i++)pole.box(0x747f7f,(i-8)*.061-.536,7.757,.166,.032,.637,.823)
  for(const j of [-1,0,1]){
    pole.add('post',iron,j*.228-.536,8.193,-.153,.087,.373,.087)
    pole.add('ring',0x24201d,.197,5.903+j*.083,.104,.734,.732,.668,0,0,j*.139)
  }
  for(const [u,v] of [corner,lower,bottom]){
    const p=b.at(u,ground(u,v),v,u===corner[0]?lane.yaw:sica.yaw)
    p.add('post',silver,0,7.582,1.164,.082,2.565,.082,0,0,1.173)
    p.add('post',silver,0,8.044,2.876,.091,1.148,.091,0,0,pi/2)
    p.add('body',iron,0,8.03,3.573,.432,.178,.718)
    p.add('light',white,0,7.952,3.573,.379,.078,.627)
    const e=p.at(0,0,3.573).transform.elements
    lights.push([e[12],e[14]])
  }
  loading(b.at(high[0],ground(...high),high[1],angles[0]+.134).at(0,0,.158))
  const point=lane.world(19.755,-4.076),sign=b.at(point[0],ground(...point),point[1],angles[0]-.173)
  sign.add('post',silver,0,1.381,0,.066,2.962,.066)
  loading(sign)
  walls.add(...point,.087,.087)
}

function banner(b:Batch,clinic=false){
  const tone=clinic?0xe5e8ef:0xeec551
  b.add('post',iron,0,.045,0,.475,.093,.473)
  b.add('post',iron,-.233,1.143,0,.038,2.301,.038)
  b.box(tone,0,1.256,0,.476,1.843,.04)
  b.add('fanlight',tone,0,2.167,0,.477,.48,1)
  b.box(clinic?0x486189:0xd2953c,0,.543,.026,.399,.048,.022)
  for(const k of [-1,1]){
    const text=b.at(0,1.374,0,k===1?0:pi)
    text.transform.multiply(new Matrix4().makeRotationZ(pi/2))
    text.letters(clinic?'Clínica Santo Antônio':'Vamos Sorrir',clinic?0x355eaa:red,0,0,.036,1.453,.217)
  }
}

export function sicaStreet(b:Batch,walls:Walls,ground:Ground,walk:Surface,lights:Pair[]){
  crossing(b,ground,sicaTable)
  paving(walk,ground)
  fixtures(b,walls,ground,lights)
  const paint=markings(b,ground)
  const colors=[0x292c31,0x4b4d53,red,0x242430,0x1c242a,0x9a1c27,0xf4f2e2,0xfefef7,0xa22931,0x232329]
  function moto(road:Street,u:number,i:number){
    const yaw=road.yaw+.144+Math.sin(i*1.777)*.071
    const [x,z]=road.world(u,-2.983)
    motorcycle(b.at(x,ground(x,z)+.026,z,yaw),colors[i%colors.length])
    walls.add(x,z,.677,1.908,yaw)
  }
  // Keep a pedestrian opening at the phone shop and the glass lobby.
  for(const [i,u] of [19.97,20.964,21.913,22.947,25.811,26.734,27.644,
    28.62,29.642,30.551,31.535,32.447,33.377,34.407,35.436,36.489].entries())moto(lane,u,i)
  for(let j=0;j<6;j++){
    moto(sica,13.501+j*.948,3+j)
    moto(sica,24.562+j*.976,7+j)
  }
  for(let j=0;j<5;j++)moto(sica,46.279+j*1.052,8+j)
  moto(sica,57.026,2)
  for(const [u,tone] of [[21.292,0xdad7ce],[32.269,0xeceae0],[40.51,0xbbbfc3],
    [53.826,0xf4f4ed],[64.764,0xeeeae3]]){
    const [x,z]=sica.world(u,-2.963),yaw=sica.yaw-pi/2
    const vehicle=b.at(x,ground(x,z)+.022,z,yaw)
    car(vehicle,tone,false)
    vehicle.add('shade',iron,0,.012,0,2.214,1,4.685)
    walls.add(x,z,1.836,4.124,yaw)
  }
  for(let j=0;j<5;j++){
    const u=37.694+.472*j
    paint(...lane.world(u,-3.906),...lane.world(u+.537,-2.447),.183)
  }
  for(const [road,u,v] of [[lane,34.823,-4.33],[sica,11.455,-4.471],[sica,45.557,-4.595]] as const){
    const [x,z]=road.world(u,v)
    banner(b.at(x,ground(x,z)+.038,z,road.yaw+pi*.417),u>40)
    walls.add(x,z,.471,.471)
  }
}
