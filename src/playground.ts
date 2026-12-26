import {pi,type Batch} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {milton} from './miltonPlan'
import {centimetres,homeRise} from './miltonWalk'
import {outdoorGym} from './outdoorGym'
import {play,equipment,exerciseSign,shadeBenches,gymTrees,gymSign,gymWalk} from './playPlan'
import {playTowers} from './playTowers'
import {streetTree} from './streetTree'
import {kerb} from './streetEdge'
import {noParking} from './largoStreet'

export function playground(b:Batch,g:Ground,cement:Surface,earth:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  const at=([u,v]:Pair,yaw=0)=>{
    const [x,z]=milton.world(u,v)
    return b.at(x,foot(x,z)+.043,z,milton.yaw+yaw)
  }
  const [x,z]=play.world(-7.55,5.011)
  playTowers(b.at(play.east,g(x,z)+.118,play.south,play.yaw),detail)
  cement.patch(gymWalk.map(centimetres),foot,.027,.58)
  const strip=[...gymWalk.slice(4),...[[-181.242,12.045],[-181.645,15.138],[-197.435,16.364],
    [-205.858,16.471],[-211.774,15.448],[-213.143,12.229]].map(([u,v])=>milton.world(u,v))]
  earth.patch(strip.map(centimetres),foot,.024,.621)
  kerb(b,g,gymWalk.slice(0,4),0xf1ead7)
  for(const [i,[u,v,h,d]] of gymTrees.entries()){
    const tree=at([u,v])
    streetTree(tree,h,d,716+i,true,detail)
    if(detail){
      tree.add('shade',0x5a4731,0,.01,0,.709*d,1,.712*d)
      for(let j=0;j<6;j++)tree.add('leaf',j%2?0x516836:0x71803f,0,h*.628,0,d*.893,h*.511,1,j*1.111,.084*j)
    }
  }
  for(const [i,[u,v]] of equipment.entries())outdoorGym(at([u,v]),i)
  const gym=at(exerciseSign)
  gym.box(0x374933,0,1.549,0,2.114,.867,.059)
  for(const j of [-1,1])gym.add('post',0x485239,j*1.016,.998,0,.064,2.102,.064)
  if(detail)for(const j of [-1,1]){
    const side=gym.at(0,1.521,.036*j,j<0?pi:0)
    side.box(0xe2dfca,0,0,0,2.038,.721,.016)
    side.box(0x42653b,-.682,0,.014,.678,.703,.017)
    side.letters('ACADEMIA AO AR LIVRE',0x29412a,.354,.237,.016,1.224,.144)
    for(let k=0;k<5;k++)side.box(0x8c907c,.35,.092-k*.093,.016,1.239,.022,.009)
  }
  for(const point of shadeBenches){
    const seat=at(point)
    for(const s of [-1,1]){
      seat.box(0x716d5f,.63*s,.204,0,.114,.466,.412)
      seat.box(0x655548,.63*s,.617,-.251,.056,.511,.053)
    }
    for(let j=0;j<3;j++){
      seat.add('wood',0x885339,0,.456,j*.142-.142,1.697,.064,.129)
      if(j<2)seat.add('wood',0x9c643f,0,.664+j*.127,-.219,1.697,.115,.059)
    }
  }
  const sign=at(gymSign,-pi/2)
  sign.add('post',0x615f58,0,1.324,0,.071,2.831,.071)
  noParking(sign.at(0,0,.052))
}
