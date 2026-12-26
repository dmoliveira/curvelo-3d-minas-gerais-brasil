import {milton,davi,homes,wall130} from './miltonPlan.ts'
import type {Pair} from './places'

export const toWorld=(p:Pair)=>milton.world(...p)
export const centimetres=([x,z]:Pair):Pair=>[x*100,z*100]
export const homeTrees:[number,number,number,number][]=[
  // Positions are the trunks. Height and spread are independent.
  [-35.94,-6.29,9.39,6.84],[-31.61,-6.095,8.32,5.14],
  [-21.834,-6.318,3.864,5.284],[-12.517,-6.412,5.021,3.919],[-8.278,-6.58,6.981,4.196],
  [3.44,-6.73,4.121,4.204],[9.02,-7.918,4.661,4.849],[18.11,-11.731,4.774,5.041]
]
export const homePoles:Pair[]=[[-33.76,-5.96],[1.32,-6.48]]
export const homeCars:[number,number,number,number][]=[
  [-11.621,-4.521,.042,0xf1f3f0],[4.267,-5.015,.062,0xb1b8bb]
]
export const homeSigns:Pair[]=[[10.96,-8.61],[20.78,-12.39]]
export const homeKerb:Pair[]=[
  [-52.76,-9.447],[-52.626,-8.385],[-52.28,-7.42],[-51.78,-6.49],[-50.987,-5.81],[-50.11,-5.436],[-48.91,-5.208],
  [-38.92,-5.392],[-27.52,-5.622],[-14.93,-5.866],[-7.155,-6.023],[-1.559,-6.114],[3.77,-6.274],
  [5.31,-6.462],[7.71,-7.022],[10.83,-8.193],[15.36,-10.041],[21.84,-12.714],[41.949,-21.041]
]

export const onMilton=(x:number,z:number)=>{
  if(x<392||x>635||z< -1010||z> -774)return false
  const [u,v]=milton.local(x,z)
  return u>=-59&&u<44&&v>=-25&&v<15
}

const cap=(s:number)=>Math.min(1,Math.max(0,s))
export function homeRise(x:number,z:number){
  if(x<453||x>589||z< -955||z> -818)return 0
  const [u,v]=homes.local(x,z)
  if(u< -52.73||v< -13||v>3.793)return 0
  if(u<=10.95&&v>=-.45){
    const drive=Math.max(cap((1.96-Math.abs(u-wall130.garage))/.58),cap((2.31-Math.abs(u+.77))/.712))
    const ramp=cap((3.443-v)/3.331),lip=cap((3.23-v)/.613)
    return .102+cap((2.7-v)/2.79)*.058+drive*(.224*ramp-.052*(1-lip))
  }
  const [a,c]=davi.local(x,z)
  if(a< -4.14||a>32.915||c< -.34||c>2.51)return 0
  const door=cap((2.66-Math.abs(a-2.78))/1.3)
  return .113+cap((1.91-c)/1.779)*(.053+.174*door)
}

export function onMiltonPath(x:number,z:number){
  if(!onMilton(x,z))return false
  const [u,v]=homes.local(x,z)
  if(u> -51.98&&u<=10.95&&v>.435&&v<Math.min(3.14,3.41+.018*u,5.461-.327*u))return true
  const [a,c]=davi.local(x,z)
  return a> -4&&a<32.81&&c>.442&&c<1.92
}

// Keep the pedestrian strip open behind the trees. These dimensions
// also drive map hit testing, camera arrivals and the parked car bounds.
export function homeSolids(solid:(x:number,z:number,yaw:number,w:number,d:number)=>void){
  solid(...homes.world(-22.81,-.103),homes.yaw,1.721,.218)
  for(const [u,v] of homeTrees)solid(...milton.world(u,v),0,.374,.374)
  for(const p of homePoles)solid(...toWorld(p),0,.294,.294)
  for(const p of homeSigns)solid(...toWorld(p),0,.071,.071)
  for(const [u,v,r] of homeCars)solid(...milton.world(u,v),milton.yaw+r,4.196,1.78)
}
