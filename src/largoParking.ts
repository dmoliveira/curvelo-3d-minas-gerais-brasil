import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {curbAt,fieldCurb} from './fieldPlan.ts'
import {milton} from './miltonPlan.ts'
import {largo,oddKerb} from './largoPlan.ts'

const f=([u,v]:Pair)=>milton.world(u,v),l=([s,d]:Pair)=>largo.world(s,d)
export const largoName='Largo Padre Renato Van Gessel'
export const signPost:Pair=[39.72,10.434]
export const signs:Pair[]=[[-29.834,4.869],[-44.592,5.031]]
export const lastPost:Pair=[78.587,10.598]
export const largoView={
  name:largoName,square:'Rua Davi Pereira da Silva',labelRadius:23,
  at:l(signPost),entry:largo.world(40.793,10.635),
  spawn:largo.world(23.325,7.917),look:largo.world(40.313,4.844),pitch:.107
}

export const islandTrees:[number,number,number,number][]=[
  [43.21,10.481,6.939,3.778],[48.782,10.702,5.256,4.159],[53.138,10.583,4.216,3.756],
  [58.253,10.774,5.264,4.389],[63.036,10.381,4.439,3.847],[67.817,10.645,4.368,3.493],
  [72.798,10.481,5.585,4.577]
]
export const saplings:[number,number,number,number][]=[
  [-51.596,5.522,4.016,3.946],[-56.337,5.413,2.398,1.626],[-59.111,5.253,1.381,1.052],
  [-65.022,5.598,2.758,2.091],[-69.91,5.863,2.497,1.99],[-72.679,5.866,2.117,1.884],
  [-78.823,6.018,2.717,1.907],[-83.964,6.263,2.089,1.773],[-89.523,6.387,2.479,2.04]
]
export const island:Pair[]=[
  [38.517,10.726],[38.663,10.374],[38.972,10.171],[39.427,10.021],
  [78.739,9.926],[79.136,10.297],[79.014,10.978],[78.635,11.354],
  [39.017,11.397],[38.668,11.158]
]
// The car park is continuous tarmac across service lanes w901860152–6.
// The kerbs on Milton and on Davi run at different angles.
export const verge:Pair[]=[
  [-22.227,4.841],[-29.86,4.738],[-44.481,4.886],[-51.436,5.028],
  [-56.08,4.979],[-64.794,5.133],[-78.44,5.466],[-92.386,5.85],[-114.124,6.44],
  [-137.832,7.203],[-164.888,7.933],[-168.741,8.081]
]
export const islandRing=island.map(l)
export const driveLine=verge.map(f)
// Follow the kerb downhill. The two small offsets at the junction leave
// the whole mouth of Policena open on the opposite side.
export const lowerAvenue=[...[
  [-22.227,-1.2],[-48.72,-1.617],[-52.429,-6.263],[-53.199,-9.791],
  [-60.337,-9.822],...fieldCurb.slice(1,17),[-169.25,curbAt(-169.25)],[-169.25,8.334]
].map(p=>milton.world(p[0],p[1])),...driveLine.slice().reverse()].reverse()
export const truckPlaza=[...driveLine,milton.world(-169.212,8.289),milton.world(-168.945,48.344),
  largo.world(190.735,9.562),largo.world(87.926,8.311),...islandRing.slice(4,9),milton.world(-19.687,6.787)]
export const daviLane=[milton.world(6.519,2.788),...oddKerb.slice(0,12).map(l),
  largo.world(190.743,1.757),largo.world(192.833,9.337),largo.world(79.278,10.039),
  largo.world(38.52,10.124),milton.world(-14.008,1.044)]
export const tipApron=[milton.world(4.594,1.672),largo.world(36.745,7.776),
  largo.world(43.207,10.914),milton.world(-36.143,5.864),milton.world(-34.23,2.533)]
export const cargo={
  middle:milton.world(-63.173,10.706),yaw:milton.yaw+Math.PI/2-.18,width:2.583,length:12.878
}

export function parkingSolids(solid:Solid){
  for(const p of [signPost,lastPost])solid(...l(p),0,.158,.158)
  for(const p of signs)solid(...f(p),0,.067,.067)
  for(const [a,b] of islandTrees)solid(...largo.world(a,b),0,.203,.203)
  for(const [u,v,h] of saplings)solid(...milton.world(u,v),0,h*.064,h*.064)
  solid(...cargo.middle,cargo.yaw,cargo.width,cargo.length)
}
const cap=(x:number)=>Math.max(0,Math.min(1,x))
export function parkingRise(s:number,d:number,u:number,v:number){
  if(s>38.21&&s<79.251&&d>9.671&&d<11.68)
    return .132*cap((s-38.21)/.627)*cap((79.251-s)/.577)*cap((d-9.671)/.592)*cap((11.68-d)/.539)
  if(u> -22.27||u< -169.195)return 0
  const curb=u> -56?4.883-.0084*(u+45):4.961-.0259*(u+56)
  return .085*cap((v-curb+.334)/.582)*cap((curb+3.194-v)/2.332)*
    cap((-u-22.27)/5.4)*cap((u+169.195)/6.953)
}

export function nearLargo(u:number,v:number,s:number,d:number){
  return s>16&&s<194&&d>-.364&&v>1.061&&u> -172
}
