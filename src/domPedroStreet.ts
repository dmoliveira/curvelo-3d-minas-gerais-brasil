import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {powerLine} from './pedroStreet'
import {bicycle} from './squareLane'
import {car,motorcycle} from './motor'
import {delivery} from './freight'
import {sica} from './sicaStreet'

const iron=0x35343a,grey=0x858585,white=0xf7f7eb,red=0xba2f39,steel=0x999f9c
const pi=Math.PI,sides=[-1,1]
// Local u goes down Sica Pio, v along the front of the bank. The
// frontage stays straight as the two carriageways begin to converge.
const pt=sica.world
const turn:Pair[]=[]
for(let i=0;i<=12;i++)turn.push([6.584-4.412*Math.sin(i*pi/24),8.437-4.412*Math.cos(i*pi/24)])
const edge:Pair[]=[[44.816,4.025],[11.362,4.025],[8.027,4.025],...turn,
  [1.627,17.727],[1.721,18.022],[3.08,19.043],[3.194,19.267],[2.502,32.231],
  [2.201,36.474],[2.071,37.807],[1.423,48.074]]
const inside:Pair[]=[[6.831,48.074],[6.831,7.812],[7.913,6.698],[44.816,6.698]]
const cm=(points:Pair[])=>points.map(([u,v]):Pair=>{
  const [x,z]=pt(u,v)
  return [x*100,z*100]
})

export const retailTrees=[
  [...pt(2.86,31.216),5.88,4.889],
  [...pt(2.443,41.968),6.811,5.239]
] as const

export function retailKerb(x:number,z:number){
  if(x<149||x>218||z< -236||z> -185)return false
  const [u,v]=sica.local(x,z)
  return u>=-2.105&&u<5.144&&v>5.414&&v<48.271||u>=5.144&&u<=44.822&&v>3.686&&v<4.396
}

export function retailWalk(x:number,z:number){
  if(x<149||x>218||z< -236||z> -185)return false
  const [u,v]=sica.local(x,z)
  return u> -2.126&&u<45&&v>1.917&&v<48.47&&(u<7.381||v<7.204)
}

function paving(b:Batch,road:Surface,walk:Surface,ground:Ground){
  // Include the small return onto Sica Pio and the inset for unloading.
  walk.patch(cm([...edge,...inside]),ground,.052,1.224)
  road.patch(cm([[.441,6.582],...edge.slice(3),[-2.15,48.074]]),ground,.02,1.287)
  for(let i=1;i<edge.length;i++){
    if(i===2||i===edge.length-2)continue
    const [x,z]=pt(...edge[i-1]),[u,v]=pt(...edge[i])
    const dx=u-x,dz=v-z,yaw=Math.atan2(dx,dz),length=Math.hypot(dx,dz)
    const n=Math.ceil(length/1.562),width=length/n
    for(let j=0;j<n;j++){
      const a=j/n,c=(j+1)/n,t=(a+c)/2
      const y=ground(x+dx*a,z+dz*a),k=ground(x+dx*c,z+dz*c)
      const curb=b.at(x+t*dx,(y+k)/2,z+t*dz,yaw)
      const slope=Math.atan2(y-k,width)
      curb.box(j%3?0xaeaaa0:0xc6c3b7,0,.019,0,.179,.181,width-.009,0,0,slope)
      curb.box(0x6a6b6d,-.209,.021,0,.311,.02,width-.005,0,0,slope)
    }
  }
  const [x,z]=pt(2.569,37.141)
  const ramp=b.at(x,ground(x,z),z,sica.yaw-pi/2-.055)
  ramp.box(0xeeaf35,0,.067,0,1.243,.048,1.053)
  for(let i=-4;i<=4;i++)ramp.box(0xf6c548,i*.129,.101,0,.051,.024,1.035)
  for(const j of [-1,1]){
    const [a,c]=pt(2.82,19.929+j*.608)
    const grate=b.at(a,ground(a,c)+.034,c,sica.yaw)
    grate.box(iron,0,0,0,.381,.022,.789)
    for(let k=-4;k<=4;k++)grate.box(grey,0,.022,k*.08,.346,.024,.033)
  }
}

export function signal(b:Batch){
  b.add('post',iron,0,1.76,0,.098,3.575,.098)
  b.box(iron,0,3.411,.163,.393,.78,.241)
  for(const s of sides){
    const lamp=b.at(0,3.409+s*.176,.303)
    lamp.add('disk',s<0?0x344841:0x6b383c,0,0,0,.274,.274,1)
    lamp.box(iron,0,.146,.038,.322,.022,.135)
    lamp.add('disk',s>0?0xf55346:0x488668,0,.074,.019,.052,.052,1)
    lamp.box(s>0?0xf55346:0x488668,0,.004,.029,.052,.098,.023)
    for(const k of sides)lamp.box(s>0?0xf55346:0x488668,k*.025,-.066,.023,.022,.067,.021,0,k*s*.22)
  }
}

// The cargo zone ends at the yellow curb cut. Keep the openings
// between the poles and leave both sides of the street accessible.
function fixtures(b:Batch,walls:Walls,ground:Ground){
  const pole=pt(2.994,18.846),bank=pt(2.798,33.284),end=pt(2.296,42.586)
  const angle=sica.yaw
  powerLine(b,walls,ground,[[...pt(5.16,-4.286),angle+pi/2],[...pole,angle],
    [...bank,angle],[...end,angle]],[[0,1],[1,2],[2,3]],1)
  const cross=b.at(pole[0],ground(...pole),pole[1],angle)
  cross.add('post',white,0,.978,0,.447,2.002,.447)
  cross.add('post',grey,0,5.369,0,.394,7.057,.394)
  for(let i=0;i<4;i++)cross.add('ring',iron,-.04,6.218+i*.155,.25,.677,.787,.719,0,0,.414)
  const mast=b.at(bank[0],ground(...bank),bank[1],angle)
  mast.add('post',white,0,.966,0,.402,1.916,.402)
  mast.add('body',0x7e9d8c,-.642,7.911,0,.942,1.135,.968)
  for(let i=-7;i<=7;i++)mast.box(0x6c8577,-.678+i*.056,7.922,0,.043,.862,1.112)
  for(const i of [-1,0,1]){
    mast.add('post',grey,-.651+i*.23,8.538,0,.082,.294,.082)
    mast.add('ring',iron,-.175+i*.22,6.118,0,.718,.646,.761,0,0,.354)
  }
  const fixture=(u:number,v:number,width:number,rotation=0)=>{
    const [x,z]=pt(u,v)
    walls.add(x,z,width,width)
    return b.at(x,ground(x,z)+.05,z,angle+rotation)
  }
  signal(fixture(2.356,17.108,.131,-pi/2))
  const post=fixture(2.722,34.914,.081,-.556)
  post.add('post',steel,0,1.398,0,.082,2.807,.082)
  for(const s of sides){
    const sign=post.at(0,2.395+s*.431,.049)
    sign.box(white,0,0,0,.493,.845,.062)
    sign.add('ring',red,0,.142,.038,.416,.416,.279)
    sign.letters('E',iron,0,.136,.056,.198,.249)
    if(s===1){
      sign.box(red,0,.144,.066,.412,.038,.027,0,-.987)
      sign.letters('CARGA E',iron,0,-.167,.036,.394,.103)
      sign.letters('DESCARGA',iron,0,-.272,.036,.431,.082)
      sign.box(red,0,-.356,.043,.425,.095,.025)
    }else{
      sign.letters('TÉRMINO',iron,0,-.177,.04,.402,.112)
      sign.letters('POLÍCIA',iron,0,-.287,.04,.391,.124)
      sign.box(red,0,-.376,.043,.431,.079,.025)
    }
  }
  const bin=fixture(2.377,39.389,.493,-pi/2)
  bin.add('arch',steel,0,.975,0,.658,.647,.751)
  for(const s of sides)bin.add('post',steel,.301*s,.492,0,.036,1.001,.036)
  bin.add('body',white,0,.794,0,.431,.638,.413)
  bin.add('post',grey,0,.842,0,.449,.039,.442)
  bin.add('ball',white,0,1.067,0,.426,.213,.433)
  bin.box(iron,0,1.026,.195,.271,.063,.033)
  const warning=fixture(2.527,9.784,.069,-.351)
  warning.add('post',steel,0,1.309,0,.067,2.634,.067)
  warning.add('disk',white,0,2.493,.048,.613,.613,1)
  warning.add('ring',red,0,2.493,.059,.595,.595,.443)
  warning.box(iron,.087,2.451,.069,.068,.29,.024)
  warning.box(iron,0,2.576,.07,.236,.07,.021)
  for(const s of sides)warning.box(iron,-.121,2.57+.057*s,.073,.153,.064,.026,0,-s*.798)
  warning.box(red,0,2.486,.089,.559,.059,.029,0,-.918)
}

function bikes(b:Batch,walls:Walls,ground:Ground){
  const [x,z]=pt(2.728,8.328),yaw=sica.yaw-pi/2-.086
  const rack=b.at(x,ground(x,z)+.049,z,yaw)
  rack.box(0xb18647,0,.133,0,2.876,.061,.078)
  for(let i=-3;i<=3;i++)rack.add('ring',0xb08c4b,i*.365,.224,0,.424,.461,.421,pi/2)
  walls.add(x,z,2.898,.194,yaw)
  for(const s of sides){
    const [u,v]=pt(3.3+s*.031,8.439+s*.434)
    bicycle(b.at(u,ground(u,v)+.055,v,yaw+.218*s),s<0?0xb74266:0xadadad)
    walls.add(u,v,.533,1.777,yaw+.218*s)
  }
  const [a,c]=pt(36.193,5.916)
  bicycle(b.at(a,ground(a,c)+.048,c,sica.yaw+pi/2-.182),0x242830)
  walls.add(a,c,.498,1.753,sica.yaw+pi/2-.182)
}

function parked(b:Batch,walls:Walls,ground:Ground){
  const [x,z]=pt(1.548,26.821),yaw=sica.yaw+pi-.049
  const truck=b.at(x,ground(x,z)+.032,z,yaw)
  const dh=ground(...pt(1.718,23.381))-ground(...pt(1.378,30.26))
  truck.transform.multiply(new Matrix4().makeRotationX(-Math.atan2(dh,6.887)))
  delivery(truck)
  walls.add(x,z,2.298,7.31,yaw)
  for(const [a,color] of [[15.411,0xb0aca6],[20.698,0xf5f1e8],[28.441,0x20262c],[33.437,0x757e83]]){
    const [u,v]=pt(a,2.915),angle=sica.yaw+pi/2
    const vehicle=b.at(u,ground(u,v)+.021,v,angle)
    car(vehicle,color,false)
    vehicle.add('shade',iron,0,.013,0,2.098,1,4.72)
    walls.add(u,v,1.859,4.177,angle)
  }
  const [u,v]=pt(24.554,3.038)
  motorcycle(b.at(u,ground(u,v)+.023,v,sica.yaw+.137),white)
  walls.add(u,v,.674,1.865,sica.yaw+.137)
}

export function domPedroStreet(b:Batch,walls:Walls,ground:Ground,road:Surface,walk:Surface){
  paving(b,road,walk,ground)
  fixtures(b,walls,ground)
  bikes(b,walls,ground)
  parked(b,walls,ground)
}
