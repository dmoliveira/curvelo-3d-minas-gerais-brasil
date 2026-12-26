import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {drive20,courtWall} from './indaiaPlan'
import {frontage} from './survey'
import {wall,damp,number} from './miltonDetails'
import {shutter} from './daviHouses'
import {featherPalm} from './miltonCorner'
import {span} from './streetEdge'

const salt=0xc7c7bf,shell=0xf5f4e8,iron=0x51443b,pi=Math.PI
export function palmHouse(batch:Batch,ground:Ground,detail:boolean){
  const f=drive20,y=ground(...f.world(10,-2))
  const b=batch.at(f.east,y,f.south,f.yaw)
  const high=ground(...courtWall[1])-y,low=ground(...f.world(14.829,0))-y

  // The main pavilion is set back over the entry. The recessed
  // balcony looks across the palms towards Indaiá.
  b.add('wall',shell,9.29,.863,-9.178,8.073,5.749,8.74)
  b.add('wall',salt,7.781,2.212,-12.767,5.478,7.423,7.947)
  b.add('wall',shell,15.142,1.021,-8.212,4.973,5.92,9.99)
  b.add('wall',0xb9b3a9,9.753,4.167,-10.536,6.918,3.414,4.079)
  b.add('wall',shell,8.784,6.219,-6.784,7.94,1.363,4.34)
  b.add('wall',shell,8.846,3.563,-6.893,7.997,.263,4.562)
  b.add('wall',shell,4.939,4.471,-6.991,.214,2.957,4.706)
  b.add('window',0x9ba6a8,8.799,4.611,-8.436,4.907,2.104,.147)
  for(const x of [5.21,12.523])b.box(shell,x,4.361,-4.779,.163,2.628,.172)
  b.add('balcony',0xabc4cb,8.854,4.077,-4.706,7.372,1.014,.068)
  b.box(0x82755f,8.854,4.596,-4.692,7.366,.049,.081)
  if(detail){
    b.add('rainMarks',0x665f5a,8.779,6.451,-4.594,7.942,.911,1,0,pi)
    for(let j=0;j<20;j++)b.box(0xf4e8d4,6.432+j*.213,4.613,-8.28,.067,1.983,.107)
    for(let i=0;i<=6;i++)b.box(0x7c7472,5.161+i*1.222,4.083,-4.623,.036,1.031,.052)
  }
  const h=high+2.862
  wall(b,0,6.093,h,salt)
  b.box(0x958b83,3.057,h,-.1,6.179,.066,.269)
  for(const x of [2.884,5.521]){
    b.box(0x6a5b47,x,high+1.401,.016,.416,.486,.046)
    b.box(0x827461,x,high+1.451,.046,.349,.304,.024)
  }
  const [p,q]=courtWall.slice(1),entry=frontage(p,q,0,0)
  const door=batch.at(p[0],y,p[1],entry.yaw)
  const width=entry.local(...q)[0]
  wall(door,0,width,h,shell,high+1.962)
  wall(door,0,.091,high+2,shell)
  wall(door,width-.574,width,high+2,shell)
  shutter(door,(width-.473)/2,high-.087,width-.646,2.063,iron,detail)
  door.box(0xb7afa0,width-.812,high+.951,.034,.031,1.123,.044)
  number(door,'20',width-.229,high+2.158,.354,.189,0)
  const wall2=frontage(q,courtWall[3],0,0)
  const court=batch.at(q[0],y,q[1],wall2.yaw)
  wall(court,0,wall2.local(...courtWall[3])[0],h,shell)
  wall(b,11.36,12.997,low+3.734,salt)
  wall(b,12.997,16.62,low+2.897,salt,low+2.592)
  wall(b,16.62,19.931,low+2.897,salt)
  b.box(0x989591,15.778,low+2.897,-.094,8.405,.075,.296)
  shutter(b,14.808,low+.119,3.644,2.483,iron,detail)
  for(let i=0;i<4;i++)b.box(0x231f1e,14.808,low+2.492-i*.071,-.006,3.49,.044,.028)
  damp(b,17.017,19.918,low-.429,.771)
  const back=([u,v]:number[],[a,c]:number[])=>span(batch,ground,f.world(u,v),f.world(a,c),2.229,
    (p,w,r)=>p.add('wall',0x96938a,0,1.464,0,w+.019,3.457,.212,0,r))
  back([0,0],[0,-16.111]);back([19.93,0],[19.93,-16.111])
  back([0,-16.111],[19.93,-16.111])
  for(const [x,h,z] of [[4.372,4.251,-1.743],[6.467,5.811,-2.918],[7.281,6.584,-3.562],
    [8.861,5.579,-3.273],[10.313,1.988,-.964],[18.783,3.471,-13.334]]){
    featherPalm(b.at(x,ground(...f.world(x,z))-y,z),h,x)
  }
}
