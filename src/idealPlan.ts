import {frontage,streetFrame} from './placement.ts'

// U increases to the south as seen from the street. V starts at
// the shop and points out across the pavement. Keep the slight kink
// in the outline between 400 and 394. Continue the southern edge in
// front of the service road, which passes through the sliding gate.
const cristina=streetFrame(-19436,1)
const end=cristina.width/2
export const lot=frontage(cristina.frame.world(end,0),cristina.frame.world(end+1,0),0,0)
export const gateEnd=7.679,metalEnd=17.741,wallEnd=26.661
export function curb(u:number){
  // Near the crossing the avenue is split in two. It widens again
  // after the branches meet and the motorcycle bays begin.
  return u< -23.268?5.441:u< -10.352?5.441+.0416*(u+23.268):
    5.978+(u+10.352)*.025
}
export function idealWalk(x:number,z:number){
  if(x<130||x>166||z< -201||z> -135)return false
  const [u,v]=lot.local(x,z)
  return u> -24.162&&u<wallEnd+.366&&v> -2.324&&v<curb(u)+4.021
}

function bay(u:number,kind:'suv'|'truck'|'bike',angle:number){
  const bike=kind==='bike',full=kind==='truck'
  const v=curb(u)+(bike?1.034:1.202)
  const [x,z]=lot.world(u,v)
  return {kind,x,z,yaw:lot.yaw+angle,u,v,width:bike?.646:full?1.952:1.818,depth:bike?1.839:full?5.19:4.276}
}
export const cristinaBays=[
  ...[-2.678,-1.614,-.591,.524].map((u,i)=>bay(u,'bike',.317+.04*i)),
  bay(3.893,'suv',-1.597),bay(9.136,'truck',-1.578),
  ...Array.from({length:11},(_,i)=>bay(12.768+i*1.036,'bike',.338+(i%4)*.045)),
  bay(25.773,'suv',-1.59)
]

export const idealTrees=[
  [...lot.world(-24.029,4.789),6.795,6.236],
  [...lot.world(-13.243,5.165),6.634,6.174],
  [...lot.world(-1.683,5.603),7.198,6.726],
  [...lot.world(9.755,5.873),7.067,6.486],
  [...lot.world(15.691,5.955),7.18,6.439],
  [...lot.world(22.468,5.966),7.029,6.612]
] as const
