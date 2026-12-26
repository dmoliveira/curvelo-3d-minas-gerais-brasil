import {Matrix4} from 'three'
import {random,type Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {davi,milton} from './miltonPlan'
import {avenueEdge,drive,entrance,triangle,washFence,washYard,washBin,washBike,washBooth,washCar,washTrees,washPump} from './washPlan'
import {centimetres} from './miltonWalk'
import {kerb,span,wire} from './streetEdge'
import {streetTree} from './streetTree'
import {pollard} from './miltonTrees'
import {car,motorcycle} from './motor'

const pi=Math.PI
const at=(p:Pair)=>davi.world(...p)
const sand=0xd7935c,teal=0x23986b

function board(p:Batch){
  p.box(0x25416a,0,0,0,2.864,1.921,.05)
  p.letters('LAVA RÁPIDO',0xf7f6de,0,.646,.039,2.493,.387)
  p.letters('PÉ DE CANA',0xffd960,0,.287,.037,1.796,.273)
  p.box(0x7aa1b6,0,-.483,.039,2.839,.876,.021)
  for(const s of [-1,1]){
    p.add('disk',0xededcd,s*.638,-.599,.066,.328,.328,1)
    p.add('disk',0x304352,s*.638,-.599,.077,.224,.224,1)
    for(let k=0;k<8;k++)p.add('ring',0xd6e7ed,s*(.836+.32*Math.sin(k*2)),-.417+.269*Math.cos(k),.11,.141,.151,.287)
  }
  p.add('body',0x345c86,.014,-.423,.066,1.706,.35,.083)
  p.add('body',0x2c4a73,.062,-.257,.076,.914,.365,.05)
  p.add('body',0xb6d4d8,.059,-.198,.099,.738,.197,.031)
}

function timber(p:Batch,w:number,r:number,rough:boolean,seed:number){
  const n=Math.ceil(w/.136),rnd=random(3717+seed)
  for(let j=0;j<n;j++){
    const dx=(j+.5)*w/n-w/2,h=rough?2.739+rnd()*.436:2.611
    p.add(rough?'post':'wood',rough?[0x7e5d41,0x72553c,0x695542][j%3]:j%4?0xb0855c:0x996948,
      dx,.632+h/2+dx*Math.tan(r),0,w/n*(rough?.907:.953),h,.132,0,rough?(rnd()-.5)*.097:0)
  }
}

function barriers(b:Batch,ground:Ground,detail:boolean){
  for(const [i,[left,right]] of washFence.entries()){
    const high=i<2,base=high?.721:.362
    span(b,ground,at(left),at(right),2.654,(p,w,r,j,n)=>{
      p.add('wall',i===4?0xccbd96:0xe1d8bf,0,base/2-.22,0,w+.009,base+.384,.179,0,r)
      p.box(0xf0e8dd,0,base-.019,0,w+.017,.053,.183,0,r)
      p.add('post',j%2?0xc27b4e:0xbfbeb3,-w/2,base+.916-w*Math.sin(r)/2,0,.077,1.912,.077)
      if(n===j+1)p.add('post',0xc1794c,w/2,base+.916+w*Math.sin(r)/2,0,.077,1.912,.077)
      const wall=i===1&&j>=n-4||i===2
      if(wall){
        if(detail)timber(p,w,r,i===1||j===0,j)
        else p.box(0x8f6747,0,1.896,0,w+.024,2.714,.115,0,r)
      }
      if(detail&&!wall)wire(p,w,base,1.847,r)
      if(i===4&&j>4&&j<n-14){
        p.box(j%2?0x96b444:0xafca43,0,1.338,.134,w+.059,2.102,.047,0,r)
        p.box(teal,0,2.951,.092,w+.058,1.171,.05,0,r)
      }
    })
  }
  if(!detail)return
  // The opened sliding leaf rests behind the downhill run of mesh.
  const [x,z]=davi.world(44.861,11.733)
  const gate=b.at(x,ground(x,z),z,davi.yaw)
  for(const y of [.331,1.117,2.334])gate.box(0xd7d3c9,0,y,0,4.192,.046,.063)
  for(let i=0;i<=6;i++)gate.box(0xe2ded2,(i-3)*.691,1.328,0,.05,2.056,.062)
  for(let i=0;i<23;i++){
    const dx=(i-11)*.154
    for(const s of [-1,1])gate.box(0xddd8ca,dx,1.328,.016,.027,1.847,.032,0,s*1.018)
  }
  const panel=(a:number,c:number,yaw:number)=>{
    const [u,v]=davi.world(a,c)
    board(b.at(u,ground(u,v)+2.033,v,yaw))
  }
  panel(87.876,11.355,davi.yaw+pi)
  panel(95.287,34.312,entrance.yaw+.54)
}

function bays(b:Batch,ground:Ground,detail:boolean){
  const atSide=(p:Pair)=>{
    const [x,z]=at(p)
    return b.at(x,ground(x,z),z,davi.yaw)
  }
  const office=atSide(washBooth)
  office.add('wall',sand,0,1.141,0,6.223,3.363,4.881)
  office.add('roof',0xcb9178,0,2.912,0,6.595,.174,5.301)
  office.box(0x382d24,-3.12,1.039,.13,.11,2.115,1.137)
  const pump=atSide(washPump)
  pump.add('wall',0xe68151,0,.764,0,3.355,2.674,2.918)
  pump.add('post',0x263957,0,2.778,0,2.528,1.481,2.528)
  pump.add('post',0x1e314a,0,3.511,0,2.68,.116,2.68)
  pump.add('produce',0x2e4b71,0,3.566,0,2.594,.416,2.594)
  for(const v of [-1,1])pump.box(0x904536,0,1.132,v*1.475,1.43,1.26,.045)
  // A run of cloth between paired posts, with the green sides facing the avenue.
  for(let i=0;i<5;i++){
    const a=62.95+6.816*i,c=17.135+i*1.142,d=6.354+2.284*i
    const p=atSide([a,c])
    const cross=ground(...davi.world(a,c+d/2))-ground(...davi.world(a,c-d/2))
    const rise=ground(...davi.world(a+3.41,c))-ground(...davi.world(a-3.41,c))
    const tarp=p.at(0,3.554,0)
    tarp.transform.multiply(new Matrix4().makeRotationZ(Math.atan2(rise,6.81)))
    tarp.transform.multiply(new Matrix4().makeRotationX(-Math.atan2(cross,d)))
    tarp.add('cloth',i%2?teal:0x2da47b,0,0,0,7.201,.684,d+.928)
    for(const v of [-1,1]){
      p.add('post',0x73533c,-3.161,1.612+v*cross/2,v*d/2,.085,3.795,.085)
      tarp.box(0x1f7c55,0,-.186,v*d/2,6.992,.412,.052)
    }
    if(detail)for(let j=0;j<4;j++)
      tarp.box(0x236449,-2.72+j*1.77,-.371,0,.021,.023,d+.544)
  }
  if(!detail)return
  const vehicle=atSide(washCar).at(0,.148,0,pi/2)
  vehicle.transform.multiply(new Matrix4().makeRotationX(-.056))
  car(vehicle,0x5d7471,false)
  const bench=atSide([76.28,22.271])
  bench.add('wood',0x816847,0,.637,0,3.077,.124,.694)
  for(const s of [-1,1])bench.box(0x594c42,s*1.295,.22,0,.149,.791,.415)
  for(let j=0;j<4;j++)bench.add('post',j%2?0xe4e4ce:teal,j*.391-.667,.879,0,.215,.382,.215)
  const wheel=office.at(.286,1.104,2.53)
  wheel.add('ring',0x513826,0,0,0,1.417,1.417,1)
  for(let j=0;j<7;j++)wheel.box(0x674635,0,0,.016,1.367,.046,.061,0,j*pi/7)
}

export function carWash(b:Batch,ground:Ground,earth:Surface,cement:Surface,lawn:Surface,detail:boolean){
  const ring=(points:Pair[])=>points.map(at).map(centimetres)
  earth.patch(ring(triangle),ground,.037,.982)
  lawn.patch(ring(washYard),ground,.058,1.125)
  const strip=avenueEdge.map(p=>milton.world(...p)).concat([at(washYard[2]),at(washYard[0])])
  lawn.patch(strip.map(centimetres),ground,.065,.737)
  cement.patch(ring(drive),ground,.074,1.061)
  const walk=[triangle[0],washYard[1],washYard[2],triangle[triangle.length-1]]
  cement.patch(ring(walk),ground,.068,.863)
  kerb(b,ground,triangle.map(at))
  for(const s of [0,1])span(b,ground,at(triangle[s?0:triangle.length-1]),entrance.world(s?14.862:5.446,1.934),1.29,
    (p,w,r)=>p.box(0xe4dfd1,0,.046,0,w-.013,.17,.167,0,r))
  barriers(b,ground,detail)
  bays(b,ground,detail)
  for(const [i,[a,c,h,d]] of washTrees.entries()){
    const [x,z]=davi.world(a,c),tree=b.at(x,ground(x,z)+.043,z)
    if(!i||i===8||i>9){
      streetTree(tree,h,d,i+619,true,detail)
      if(i!==8)for(let k=0;k<9;k++){
        const crown=tree.at(.199*d*Math.cos(k*2.4),h*(.603+k*.023),.173*d*Math.sin(k*2.4))
        for(let j=0;j<3;j++)crown.add('leaf',k%3?0x517039:0x648343,0,0,0,d*.526,h*.391,1,j*1.063+k,.21,-.12)
      }
    }else pollard(tree,h,d,i*47+521,detail)
  }
  if(!detail)return
  const rnd=random(57883)
  for(let j=0;j<148;j++){
    const u=37.9+rnd()*73,v=-8.086-.018*(u-38)-rnd()*1.502
    const [x,z]=milton.world(u,v)
    b.add('tuft',j%2?0x989449:0x7b8139,x,ground(x,z)+.08,z,.88,.361*rnd()+.069,.91,j)
  }
  for(let i=0;i<11;i++){
    const [x,z]=davi.world(38.57+i*1.641,12.356+i*.478)
    b.add('leaf',i%2?0x6b8832:0x547039,x,ground(x,z)+.543,z,1.573,1.383,1.098,i)
    for(let j=0;j<6;j++)b.add('tuft',0x788936,x+j*.101,ground(x,z)+.079,z,.763,.537,.717,i+j)
  }
  for(let i=0;i<21;i++){
    const [a,c]=davi.world(25.043+rnd()*2.2,10.22+rnd()*2.65)
    b.add('tuft',0x809256,a,ground(a,c)+.071,c,.673,.501,.612,i)
  }
  const [x,z]=at(washBike),[u,v]=at(washBin)
  motorcycle(b.at(x,ground(x,z)+.087,z,milton.yaw-.496+pi/2),0x394043)
  b.add('post',0x264777,u,ground(u,v)+.452,v,.518,.826,.518)
  b.add('post',0x16253a,u,ground(u,v)+.871,v,.438,.013,.438)
  const [a,c]=entrance.world(2.923,.942)
  const sign=b.at(a,ground(a,c),c,entrance.yaw+pi/2)
  sign.add('post',0x87867b,0,2.959,0,.129,5.991,.129)
  sign.box(0x838579,-2.449,5.934,0,4.984,.105,.089)
  sign.box(0xf2edda,-3.881,5.771,0,3.588,1.634,.138)
  sign.box(0x346752,-3.881,5.942,.074,3.513,1.216,.039)
  sign.box(0x7d4b35,-3.881,5.172,.075,3.513,.319,.039)
  for(const [i,line] of (['Bandeirantes','São Geraldo','Santa Cruz','Praça Santa Rita'] as const).entries()){
    const y=6.302-i*.377,dir=i<3?-1:1
    sign.letters(line,0xfffae4,-3.881,y,.109,.144*line.length,.238)
    sign.box(0xfffae4,-3.881+dir*1.452,y,.114,.315,.034,.016)
    for(const s of [-1,1])sign.box(0xfffae4,-3.881+dir*1.557,y+s*.043,.114,.138,.034,.016,0,-dir*s*.702)
  }
}
