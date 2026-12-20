import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {car,motorcycle,van} from './motor'
import {trafficCone} from './fleuryCrossing'
import {markings,powerLine} from './pedroStreet'

// Keep the parking offsets tied to the traffic line, including where
// Dom Pedro II bends on the south side of the Fleury crossing.
export const marketLane={
  start:-553.56,finish:-417.98,west:5.22,east:6.29,
  x:(z:number)=>147.75+(z+557.35)*11.36/146.09,
  yaw:Math.atan2(11.36,146.09)
}

// Outside edge of the east fork, from the last motorcycle bay to
// the white fence. Cars turn with the curb as it leaves the avenue.
export const parkCurb={
  x:(z:number)=>marketLane.x(marketLane.finish)+marketLane.east+(z-marketLane.finish)*.1932,
  yaw:Math.atan(.1932)
}

function table(b:Batch,top:number,paint=top){
  b.box(top,0,.739,0,.694,.061,.694)
  for(const s of [-1,1])for(const k of [-1,1])b.box(paint,.27*s,.368,.27*k,.064,.743,.064,0,s*.042,k*.04)
  for(const s of [-1,1]){
    const chair=b.at(0,0,.646*s,s>0?.109:Math.PI+.381)
    for(const t of [-1,1]){
      for(const k of [-1,1])chair.box(paint,t*.193,.224,k*.186,.046,.461,.047,0,t*.085,k*.077)
      chair.box(paint,t*.198,.67,.176,.046,.498,.062,0,0,.182)
      chair.box(paint,t*.198,.585,-.017,.058,.053,.44)
    }
    chair.box(paint,0,.456,0,.454,.055,.452)
    chair.add('body',paint,0,.816,.21,.451,.226,.057,0,0,.197)
    for(const x of [-.106,0,.106])chair.box(paint,x,.668,.191,.031,.239,.047,0,0,.184)
  }
}

const lane=marketLane
function barTables(b:Batch,walls:Walls,ground:Ground){
  const red=0xc8442c
  for(const [z,side,color] of [[-550.584,6.999,red],[-544.311,7.198,red],[-543.311,10.273,0xe3bf70],[-540.719,7.024,red]]){
    const x=lane.x(z)+side
    table(b.at(x,ground(x,z),z,lane.yaw),color)
    walls.add(x,z,.717,1.818,lane.yaw)
  }
  for(const z of [-532.047,-527.307,-525.116]){
    const x=lane.x(z)-5.711
    table(b.at(x,ground(x,z),z,lane.yaw),0xa0b940,0xf9f8e8)
    walls.add(x,z,.741,1.838,lane.yaw)
  }
  const x=lane.x(-549.743)+6.536
  const post=b.at(x,ground(x,-549.743),-549.743,.439)
  post.add('post',0x656764,0,1.637,0,.083,3.449,.083)
  post.box(0x373433,0,2.882,0,1.204,.938,.105)
  for(const s of [-1,1]){
    const face=post.at(0,2.882,s*.061,s>0?0:Math.PI)
    face.box(red,0,.092,0,1.093,.617,.028)
    face.box(0xf9f1dd,0,-.316,0,1.093,.219,.028)
    face.letters('BAR DO ZALEM',0x202025,0,-.315,.024,1.004,.175)
  }
  walls.add(x,-549.743,.091,.091)
}

// Portable blackboards are on the shop side of the sidewalk. Keep
// sight lines and the path from the curb to each individual door open.
function slate(b:Batch){
  for(const s of [-1,1]){
    for(const i of [-1,1])b.add('wood',0x865832,i*.315,.576,s*.139,.058,1.223,.054,0,0,s*.217)
    b.box(0x232727,0,.655,s*.122,.606,.892,.038,0,0,s*.217)
    const face=b.at(0,0,0,s<0?Math.PI:0)
    face.letters('PROMOÇÃO',0xf4da83,0,.945,.097,.553,.102)
    for(let i=0;i<4;i++){
      const y=.809-i*.139,z=.114+.03*i
      face.box(0xf5ebde,-.052,y,z,i%2?.299:.366,.025,.01,0,.032)
      face.box(0xe7a582,.187,y,z,.099,.026,.01)
    }
  }
  b.add('wood',0x734827,0,1.146,0,.771,.06,.093)
}

function alleyTables(b:Batch,walls:Walls,ground:Ground){
  for(const z of [-474.959,-470.829,-469.006]){
    const x=lane.x(z)-5.722
    table(b.at(x,ground(x,z),z,lane.yaw),0xc3291b)
    walls.add(x,z,.722,1.814,lane.yaw)
  }
  for(const [z,d,yaw] of [[-460.221,5.627,1.641],[-457.017,5.692,1.438],[-456.198,5.629,1.582],[-453.093,7.328,2.241]]){
    const x=lane.x(z)-d
    slate(b.at(x,ground(x,z),z,yaw))
    walls.add(x,z,.684,.489,yaw)
  }
  const z=-451.332,x=lane.x(z)-9.713
  table(b.at(x,ground(x,z),z,lane.yaw+Math.PI/2),0x9d5c31,0x583821)
  walls.add(x,z,1.812,.722,lane.yaw)
}

function parked(b:Batch,walls:Walls,ground:Ground,z:number,side:number,color:number,delivery=false){
  const bend=z>lane.finish&&side>0
  const path=(t:number)=>bend?parkCurb.x(t)-1.19:lane.x(t)+side
  const x=path(z),yaw=(bend?parkCurb.yaw:lane.yaw)+(side>0?Math.PI:0)
  const p=b.at(x,ground(x,z)+.017,z,yaw)
  const slope=(ground(path(z+1),z+1)-ground(path(z-1),z-1))*.5
  p.transform.multiply(new Matrix4().makeRotationX(Math.atan(side<0?-slope:slope)))
  if(delivery)van(p,color,false)
  else car(p,color,false)
  p.add('shade',0x202223,0,.017,0,2.56,1,delivery?5.611:5.11)
  walls.add(x,z,1.84,delivery?4.601:4.076,yaw)
}

// Use gaps at the walk-in bays. Parked vehicles are illustrative,
// including the white delivery van outside the market.
function curbside(b:Batch,walls:Walls,ground:Ground){
  const stripe=markings(b,ground)
  const west=-4.134,east=5.031,silver=0xbac0ba
  for(const [z,offset,color] of [
    [-520.769,west,0x42454b],[-515.488,west,0xf2b21b],[-506.713,west,silver],
    [-485.612,west,0xf0eee6],[-475.149,west,0xe7e6dd],
    [-446.551,west,silver],[-441.296,west,0xf2ede2],[-436.221,west,0x64666a],
    [-530.527,east,0x283540],[-523.273,east,0x414743],[-514.394,east,silver],
    [-508.882,east,0x262829],[-503.477,east,0xe9e8dd],[-492.342,east,0xca4033],
    [-467.699,east,0x445152],[-461.556,east,0x2f3337],[-455.381,east,0xcfc2ad],
    [-449.276,east,0xf2eeea],[-443.483,east,0xbac0b7],[-438.087,east,0xe1ded6],
    [-414.537,east,0xa2a6a4],[-409.319,east,0xf0ebe3],[-403.849,east,0x626778]
  ]){
    parked(b,walls,ground,z,offset,color,z===-485.612)
    for(const end of [-2.335,2.335]){
      const side=offset<0?-1:1,u=z>lane.finish?parkCurb.x(z+end)-2.391:lane.x(z+end)+(offset<0?-3.188:3.797)
      stripe(u,z+end,u+side*.588,z+end,.096)
    }
  }
  // A short gap in the western row keeps a direct line to the café.
  const paints=[0x312e30,0x212827,0xc52b21,0xe0e3da,0x393c3e,0x494754]
  for(const [start,side,count] of [[-533.19,west,2],[-528.256,west,5],[-499.362,west,2],
    [-482.311,west,1],[-460.774,west,1],[-456.461,west,1],[-452.701,west,1],
    [-517.411,east,1],[-499.519,east,1],[-488.929,east,15],
    [-434.838,east,3],[-429.463,east,2],[-424.277,east,4]]){
    const sign=Math.sign(side)
    for(let j=0;j<count;j++){
      const z=start+j*1.193,x=lane.x(z)+side
      const yaw=-sign*1.978+Math.sin(j*11.48)*.094
      motorcycle(b.at(x,ground(x,z)+.019,z,yaw),paints[(j+count)%paints.length])
      walls.add(x,z,.714,1.914,yaw)
      if(count<2)continue
      for(const end of j?[-.59]:[-.59,.59]){
        const t=z+end
        stripe(lane.x(t)+side-sign*.948,t-.336,lane.x(t)+side+sign*.966,t+.421,.086)
      }
    }
  }
  for(const z of [-527.443,-525.993]){
    const x=lane.x(z)+4.417
    const cone=b.at(x,ground(x,z)+.017,z)
    cone.box(0x333336,0,.048,0,.354,.064,.354)
    cone.add('spire',0x262729,0,.398,0,.369,.701,.369)
    for(const [y,w] of [[.276,.282],[.514,.148]])cone.add('post',0xe5aa25,0,y,0,w,.079,w)
    walls.add(x,z,.334,.334)
  }
}

export function marketStreet(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const stripe=markings(b,ground)
  barTables(b,walls,ground)
  alleyTables(b,walls,ground)
  curbside(b,walls,ground)
  // Dashed white limits and the two-bay motorcycle apron by the bar.
  for(const d of [-3.188,3.797]){
    for(let z=-547.619;z<lane.finish-2;z+=2.731)
      stripe(lane.x(z)+d,z,lane.x(z+1.413)+d,z+1.413,.1,0xe6dfd2)
  }
  for(let j=0;j<4;j++){
    const z=-552.01+1.168*j,x=lane.x(z)
    stripe(x+3.977,z,x+6.196,z-.973,.202)
    if(j===0||j===3){
      const yaw=j===0?-2.891:2.62
      motorcycle(b.at(x+5.049,ground(x+5.049,z)+.024,z,yaw),j?0xb93525:0x282829)
      walls.add(x+5.049,z,.693,1.856,yaw)
    }
  }
  parked(b,walls,ground,-546.873,-4.134,0xf2f1e7,true)
  parked(b,walls,ground,-536.926,-4.134,0x353737)
  parked(b,walls,ground,-541.514,5.031,0xa5a6a7)
  parked(b,walls,ground,-535.934,5.031,0x383d43)
  for(const z of [-427.331,-426.666]){
    const x=lane.x(z)+4.064
    trafficCone(b.at(x,ground(x,z)+.018,z))
    walls.add(x,z,.212,.212)
  }
  const cone=lane.x(-543.419)-4.017
  trafficCone(b.at(cone,ground(cone,-543.419)+.017,-543.419))
  walls.add(cone,-543.419,.214,.214)
  for(const [x,z] of [[143.347,-549.318],[143.913,-536.021],[155.699,-542.022],[157.11,-524.66],[147.081,-487.827],[lane.x(-466.66)-5.632,-466.66],
    [lane.x(-448.545)-5.632,-448.545],[lane.x(-439.751)-5.632,-439.751],
    [lane.x(-428.713)+6.686,-428.713],[lane.x(-420.171)+6.682,-420.171]]){
    const plate=b.at(x,ground(x,z),z,x<lane.x(z)?2.802:-.421)
    plate.add('post',0x393736,0,1.328,0,.066,2.958,.066)
    plate.box(0xfff5e3,0,2.499,0,.56,.896,.074)
    plate.add('ring',0xc23530,0,2.649,.052,.426,.426,.341)
    plate.letters('E',0x242326,0,2.647,.069,.23,.371)
    if(z> -450&&x<lane.x(z))plate.letters('TÁXI',0x262623,0,2.263,.072,.442,.176)
    else plate.letters('ROTATIVO',0x214a36,0,2.282,.072,.509,.149)
    walls.add(x,z,.091,.091)
  }
  const poles:Pair[]=[[143.97,-534.117],[156.61,-537.02],
    [lane.x(-513.174)-5.627,-513.174],[lane.x(-511.523)+6.754,-511.523],
    [lane.x(-476.498)-5.653,-476.498],[lane.x(-482.467)+6.741,-482.467],
    [lane.x(-452.581)-5.678,-452.581],[lane.x(-451.608)+6.848,-451.608],
    [lane.x(-424.539)-5.654,-424.539],[lane.x(-427.986)+6.743,-427.986]]
  powerLine(b,walls,ground,[[142.14,-565.91],[154.7,-567.02],...poles],[
    [0,2],[1,3],[2,3,true],[2,4],[3,5],[4,5,true],[4,6],[5,7],[6,7,true],
    [6,8],[7,9],[8,9,true],[8,10],[9,11],[10,11,true]
  ],2)
  for(const [x,z] of poles){
    const side=x<lane.x(z)?1:-1
    const pole=b.at(x,ground(x,z),z)
    pole.box(0x6b6e63,side*.758,6.547,0,.081,2.032,.075,0,-side*.873)
    pole.box(0x666967,side*1.891,7.211,0,.785,.127,.331)
    pole.add('light',0xffebc1,side*1.899,7.123,0,.617,.083,.284)
    lights.push([x+side*1.899,z])
  }
}
