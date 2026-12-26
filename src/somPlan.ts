import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {largo} from './largoPlan.ts'
import {along} from './contriaPlan.ts'
import {roof} from './survey.ts'

// The public hall at 215 is set back behind a sliding grille. The high
// wall with the four symbols stands to the right of the entrance. The
// courtyard extends across the adjoining low canopy, outside the nave.
export const somName='Igreja Quadrangular Som do Céu'
export const somId=5062
export const frontDoor=[109.49,113.645] as const
export const churchGate=[110.326,113.312] as const
export const somPole:Pair=[111.136,1.56]
export const shadeRow:Pair[]=[[123.104,1.117],[129.568,1.364],[135.618,1.319]]
export const lowTree:Pair=[106.956,1.197]
export const gasTree:Pair=[98.984,1.24]
export const scooter:Pair=[99.139,2.893]
export const frontFence=(s:number)=>-.301-.032*(s-104.792)
export const somView={
  name:somName,square:'Rua Davi Pereira da Silva, 215',labelRadius:21,
  at:largo.world(114.417,-2.998),entry:largo.world(112.544,.266),
  spawn:largo.world(112.874,11.613),look:largo.world(112.111,-3.801),pitch:.094
}
export const court:Pair[]=[[104.792,-.301],[118.743,-.747],[118.743,-4.108],[104.792,-4.108]]
export const chapel:Pair[]=[[106.517,-3.917],[116.973,-3.917],[116.973,-25.83],[106.517,-25.83]]
export const rowSeats=[109.407,114.039]
export const chairRows=11,firstRow=-6.612,rowGap=.993
export const junction:Pair[]=[[89.483,-20.992],[89.814,-2.106],[92.08,.137],[97.249,-.014],[104.792,-.301],[104.58,-21.385]]
export const gasLot={ring:junction.map(along),safe:largo.world(94.514,1.095)}
export const churchRoofs=[
  roof(10458,8,'b',[0],[[97.249,-.014],junction[4],junction[5],[99.293,-21.047],
    [99.474,-4.129],[97.253,-4.06]].map(p=>largo.world(p[0],p[1]))),
  roof(17217,7,'w',[],[[90.438,-9.613],[98.919,-9.397],[98.983,-20.805],[89.755,-20.92],
    [89.749,-13.119],[90.475,-13.226]].map(p=>largo.world(p[0],p[1]))),
  roof(somId,12,'p',[],chapel.map(along)),
  roof(1121,9,'w',[],[[104.48,-26.039],[114.927,-26.048],[114.781,-30.98],[104.233,-30.171]].map(p=>largo.world(p[0],p[1])))
]
export const cornerKerb:Pair[]=[[87.708,-21.054],[87.912,-6.311],[87.948,-2.167],[88.257,-.923],[88.878,.251],
  [89.883,1.184],[91.391,1.728],[93.55,1.809],[97.158,1.827],[104.822,1.719],
  [110.236,1.679],[113.817,1.557],[118.961,1.296]]
export const churchWalk=[...cornerKerb,[118.743,-.747] as Pair,...junction.slice(0,5).reverse()].map(along)
export const vestry:Pair[]=[[104.743,-4.106],[106.515,-4.106],[106.515,-22.32],[104.554,-22.131]]
export const porchRight:Pair[]=[[116.974,-4.106],[118.743,-4.106],[118.743,-25.718],[116.974,-25.718]]
export const serviceLots=[vestry,porchRight].map(p=>({ring:p.map(along),safe:somView.entry}))

export function inChapel(x:number,z:number){
  const [s,d]=largo.local(x,z)
  return s>=106.42&&s<=117.069&&d> -25.948&&d<= -3.83
}
export function churchPath(s:number,d:number){
  if(s<87.953||s>118.951||d>1.819||d< -25.819)return false
  if(s>104.802)return d> -.299||s>105.048&&s<118.429&&d> -3.876||s>106.517&&s<116.971
  return s>=91.597&&d>.256||s>88.268&&s<89.19&&d> -21.05
}

const cap=(a:number)=>Math.min(1,Math.max(0,a))
export function chapelRise(s:number,d:number){
  if(s<87.683||s>119.52||d< -26.31||d>2.32)return 0
  const transition=cap((119.52-s)/1.07)
  const kerb=.148*cap((1.972-d-.014*(s-104))/.506)*cap((s-87.694)/.522)*
    cap((s-d-87.779)/1.84)*(1-.66*cap((3.477-Math.abs(s-94.639))/.994))
  if(s<=104.54)return kerb*cap((d+22)/1.263)
  // Three shallow treads at the entrance. Interpolate over each
  // nosing so the camera rises smoothly even at a low frame rate.
  const rise=cap((-d-.834)/.34)+cap((-d-1.217)/.34)+cap((-d-1.597)/.34)
  return transition*(kerb+.148*rise)*cap((d+26.31)/.542)
}

export function churchBarriers(solid:Solid){
  const rect=(s:number,d:number,w:number,depth:number,yaw=0)=>solid(...largo.world(s,d),largo.yaw+yaw,w,depth)
  for(const [x,z] of [gasTree,lowTree,somPole,...shadeRow])rect(x,z,.319,.319)
  rect(...scooter,1.893,.607,.531)
  for(const [a,b] of [[104.782,churchGate[0]],[churchGate[1],118.754]])
    rect((a+b)/2,frontFence((a+b)/2),b-a,.148,.032)
  for(const s of [104.797,118.742])rect(s,-2.254,.179,3.808)
  for(const [a,b] of [[104.741,frontDoor[0]],[frontDoor[1],118.798]])rect((a+b)/2,-3.921,b-a,.206)
  for(const s of [106.517,116.973])rect(s,-14.867,.242,22.002)
  rect(111.744,-25.818,10.473,.272)
  rect(115.787,-3.274,2.314,1.511)
  for(const s of rowSeats)for(let i=0;i<chairRows;i++)
    rect(s,firstRow-rowGap*i,3.061,.591)
  rect(111.744,-23.606,10.439,4.39)
}
