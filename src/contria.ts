import {Matrix4} from 'three'
import type {Ground} from './landmarks'
import type {Batch} from './kit'
import type {Surface} from './city'
import {largo,wallTurn} from './largoPlan'
import {centimetres,homeRise} from './miltonWalk'
import {frontage} from './survey'
import {along,front102,depth102,width102,right102,nextBay,contriaWalk,contriaRoad,
  upperKerb,highGate} from './contriaPlan'
import {damp,gate,ivory,number,wall} from './miltonDetails'
import {streetTree} from './streetTree'
import {kerb,span} from './streetEdge'
import {markings} from './pedroStreet'

const pi=Math.PI,cream=0xfff4c9,olive=0x94a376,metal=0xb2b3a7,slate=0x495152

function balcony(b:Batch,w:number,detail:boolean){
  wall(b,0,w,9.418,olive,5.342)
  for(const y of [5.342,8.697]){
    b.add('wall',cream,w/2,y,.541,w+.076,.211,1.247)
    b.box(0xc2c0a7,w/2,y+.102,1.161,w+.071,.036,.044)
    if(detail)damp(b.at(0,y,1.151),0,w,-.093,.19,0x887c67)
  }
  for(const x of [1.522,5.139]){
    const width=x<2?1.451:1.842
    b.box(ivory,x,6.61,.014,width,2.413,.068)
    b.add('window',0x4a6358,x,6.626,.054,width-.108,2.278,.048)
    b.box(metal,x,6.626,.082,.046,2.326,.037)
  }
  b.box(0xdfd8c3,2.826,8.094,.303,.864,.632,.557)
  b.add('disk',0x6c6860,2.703,8.096,.592,.503,.503,1)
  if(detail)for(let j=1;j<5;j++)b.add('ring',0xd2cbba,2.703,8.096,.606,j*.103,j*.103,.032)
  for(const y of [5.563,6.474])b.box(metal,w/2,y,1.086,w-.069,.045,.053)
  for(let i=0;i<7;i++){
    b.box(0x787f75,.063+i*(w-.126)/6,5.975,1.086,.047,1.095,.062)
    if(i<6)b.add('glass',0x88aaa1,.063+(i+.5)*(w-.126)/6,6.013,1.085,(w-.126)/6-.033,.879,.029)
  }
  for(const x of [.068,w-.05]){
    b.add('window',0x91afa0,x,6.019,.551,.032,.896,1.044)
    b.box(metal,x,6.477,.545,.045,.034,1.111)
  }
}

// A double-height stair slit and the step down to the short covered
// terrace are visible from both Davi and the opposite side of the avenue.
function sideWall(b:Batch,d:number,detail:boolean){
  const left=5.51,right=6.884,edge=14.392
  wall(b,0,left,11.773,cream,-5.216)
  wall(b,right,edge,11.773,cream,-5.216)
  wall(b,edge,d,10.154,cream,-5.216)
  wall(b,left,right,5.157,cream,-5.216)
  wall(b,left,right,8.014,cream,7.629)
  wall(b,left,right,11.773,cream,11.225)
  b.add('wall',0x615339,6.197,8.284,-.924,1.54,6.451,.117)
  for(const x of [left,right])b.box(0xc3bb9e,x,8.192,-.493,.089,6.267,1.011)
  for(const y of [6.509,9.754])b.add('window',slate,6.053,y,-.845,.59,1.439,.066)
  b.box(0x9c9686,edge/2,11.775,-.09,edge,.068,.247)
  b.box(0x969788,(edge+d)/2,10.156,-.09,d-edge,.074,.246)
  if(!detail)return
  for(const x of [2.716,10.417,14.327])damp(b,x-2.533,x+2.532,1.345,2.137)
  b.add('rainMarks',0xc5bc98,(edge+d)/2,8.32,.009,d-edge,3.583,1,0,pi)
  const terrace=b.at(edge+.017,10.147,-.293)
  terrace.add('wall',olive,.131,.388,-1.198,.308,1.913,2.442)
  terrace.add('roof',0xce8660,1.757,.837,-1.511,3.542,.098,3.169,0,-.321)
  for(let i=0;i<5;i++)terrace.box(0x613b23,1.738,.747,-i*.741,3.599,.092,.076,0,-.321)
  terrace.add('post',metal,1.416,1.061,-.742,.065,2.174,.065)
  const dish=terrace.at(1.416,2.31,-.742,.499)
  dish.transform.multiply(new Matrix4().makeRotationX(-.604))
  dish.add('disk',0xc9c4b3,0,0,0,1.426,1.426,1)
  dish.add('ring',metal,0,0,.019,1.474,1.474,.056)
  for(let j=0;j<4;j++)dish.box(0x988c7b,0,0,.024,1.404,.017,.035,0,j*pi/4)
  dish.add('post',slate,0,0,.274,.033,.658,.033,0,0,pi/2)
}

export function greenBalcony(batch:Batch,g:Ground,detail:boolean){
  const w=width102,d=depth102
  const base=g(...largo.world(83.364,-23.203))
  const b=batch.at(front102.east,base,front102.south,front102.yaw)
  b.add('wall',0xe4dbb9,w/2+.413,2.06,-d/2-.153,w-1.117,14.716,d-.307)
  b.add('wall',cream,w/2+.396,10.379,-(d+4.232)/2,w-1.114,2.73,d-4.232)
  b.box(0x8e8d80,w/2,11.745,-(d+4.223)/2,w,.088,d-4.216)
  sideWall(b.at(0,0,-d,-pi/2),d,detail)
  wall(b,0,.294,5.376,cream)
  wall(b,.294,2.712,5.376,cream,3.538)
  wall(b,2.712,2.961,5.376,cream)
  wall(b,2.961,w-.119,5.376,cream,4.697)
  wall(b,w-.119,w,5.376,cream)
  gate(b,1.508,.587,2.445,2.951,ivory,detail)
  b.add('glass',0x62716b,1.507,4.151,.015,2.433,.875,.065)
  gate(b,4.838,.596,3.737,4.087,0xeff1e7,detail)
  for(let j=0;j<8;j++)b.box(0xb9b4ac,4.83,4.19+j*.063,.009,3.705,.036,.073)
  b.box(0xd7d6c7,4.83,2.361,.004,3.663,.048,.069)
  number(b,'102',.181,2.454,.412,.151,.29)
  balcony(b,w,detail)
}

export function greyGate(batch:Batch,g:Ground,detail:boolean){
  const frame=frontage(along(right102),along(nextBay),0,0)
  const b=batch.at(frame.east,g(...largo.world(83.433,-29.299)),frame.south,frame.yaw)
  const grey=0xc6c5bf,w=13.262
  b.add('wall',grey,w/2,.172,-9.123,w,6.468,17.741)
  b.add('wall',0xc5bfa9,w/2,.014,-26.463,9.731,6.681,17.404)
  wall(b,0,.216,3.868,grey)
  wall(b,.216,3.781,3.868,grey,2.631)
  wall(b,3.781,9.792,3.868,grey)
  wall(b,9.792,11.647,3.868,grey,3.277)
  wall(b,11.647,w,3.868,grey)
  gate(b,2.015,.033,3.586,2.61,0x838880,detail)
  gate(b,10.707,.658,1.889,2.621,0x636663,detail)
  b.box(0x9c9b90,w/2,3.857,-.101,w,.087,.34)
  damp(b,3.818,9.738,-.243,1.198)
}

export function contriaStreet(b:Batch,g:Ground,road:Surface,cement:Surface,lawn:Surface,detail:boolean){
  const pavement:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(contriaRoad.map(centimetres),g,.028,1.482)
  cement.patch(contriaWalk.map(centimetres),pavement,.013,.436)
  const gateEnd=along(highGate[1]),corner=along(highGate[2])
  const verge=[along(highGate[0]),gateEnd,corner,along(upperKerb[4]),along(upperKerb[3])]
  lawn.patch(verge.map(centimetres),pavement,.028,.312)
  span(b,g,gateEnd,corner,3.871,(p,w,r)=>{
    p.add('wall',0x58819a,0,.607,0,w,1.563,.13,0,r)
    p.add('wall',0xe1d8ae,0,1.728,0,w,.763,.137,0,r)
    p.box(0x4f493d,0,2.123,0,w+.057,.064,.152,0,r)
  })
  const [tx,tz]=largo.world(74.827,-15.724)
  streetTree(b.at(tx,g(tx,tz),tz),5.622,4.821,444,true,detail)
  if(!detail)return
  kerb(b,g,upperKerb.slice(1,4).map(along))
  const from=along(wallTurn[wallTurn.length-1]),to=along(wallTurn[wallTurn.length-2])
  span(b,g,to,from,15,(p,w,r)=>{
    p.transform.multiply(new Matrix4().makeRotationZ(r))
    p.letters('REAL',0x65534b,-3.826,2.091,.187,3.433,.691)
    p.letters('AUTOMOTIVO',0xad6651,1.949,2.077,.188,6.693,.617)
    p.letters('LANTERNAGEM E PINTURA EM GERAL',0x9f4d3d,-.062,1.452,.189,w-2.094,.729)
    p.box(0x51504a,2.73,.134,.23,1.624,.134,.328)
  })
  const line=markings(b,pavement)
  for(let d=-4.91;d> -36;d-=1.325){
    if(d< -14&&d> -17.328)continue
    line(...largo.world(d> -14?76.106:77.849,d),...largo.world(79.305-.028*d,d),.017,0x898070,.02)
  }
  for(let i=0;i<28;i++){
    const [x,z]=largo.world(77.743+Math.sin(i*5.97)*1.187,-14.937-.059*i)
    b.add('tuft',i%3?0x7e9039:0x93a449,x,pavement(x,z)+.066,z,.426,.39,.413,i*3.8)
  }
}
