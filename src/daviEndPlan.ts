import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {largo} from './largoPlan.ts'
import {along} from './contriaPlan.ts'
import {roof,frontage} from './survey.ts'

// The last large MS outline on Davi is corrugated sheet over an
// enclosure. Retain its long axis and place the near eave behind
// the wire and the row of trunks, using both views from the gate.
export const shed=frontage(largo.world(122.364,-8.294),largo.world(143.665,-8.918),0,0)
export const shedWidth=21.311,shedLength=46.342
export const shedCorners=[[0,0],[shedWidth,0],[shedWidth,-shedLength],[0,-shedLength]].map(([x,z])=>shed.world(x,z))
export const shedRoof=roof(13393,14,'w',[],shedCorners)
export const daviEnd:Pair[]=[[118.743,-.747],[144.414,-.594],[145.904,-.633],[149.913,-.86],
  [152.357,-.925],[171.636,-1.647],[174.381,-1.843],[165.788,-57.128],[118.846,-56.336]]
export const daviPavement:Pair[]=[[118.961,1.296],[125.248,1.631],[137.626,1.583],
  [143.846,1.552],[146.784,1.566],[151.551,1.263],[169.94,.844],[175.381,.73],
  [176.355,.524],[176.966,-.078],[177.083,-.881],[176.775,-3.087]]
export const daviWalk=[...daviPavement,...daviEnd.slice(0,7).reverse()].map(along)
export const daviDrive=[...daviPavement,[184.745,-7.104] as Pair,[194.398,6.317] as Pair,
  [186.955,12.747] as Pair,[118.888,8.523] as Pair].map(along)
export const endPoles:Pair[]=[[143.93,1.082],[176.244,.729]]
export const curbCar:Pair=[127.483,3.154]
export const compound:[number,number,number,number][]=[
  [122.763,-.417,1.16,.401],[167.836,-32.333,5.594,4.227]
]
export const edgePosts:Pair[]=[[184.973,20.479],[185.344,22.183],[186.351,25.824],[186.668,26.653]]
export const endShade:[number,number,number,number][]=[
  [151.494,-41.709,9.148,8.156],[160.728,-34.661,8.437,7.391],[157.25,-8.622,6.033,5.742],
  [160.615,-12.049,7.934,6.556],[169.735,-6.842,6.38,5.415]
]
export const outerWall:Pair[]=[[200.933,1.075],[199.421,12.024],[198.377,18.434]]
export function endBarriers(solid:Solid){
  const edge=(a:Pair,b:Pair)=>{
    const [x,z]=along(a),[u,v]=along(b)
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.01,.121)
  }
  for(let i=1;i<daviEnd.length;i++)if(i!==3)edge(daviEnd[i-1],daviEnd[i])
  edge(daviEnd[daviEnd.length-1],daviEnd[0])
  for(let i=1;i<outerWall.length;i++)edge(outerWall[i-1],outerWall[i])
  for(const [a,c] of [...endPoles,...endShade,...edgePosts])solid(...largo.world(a,c),0,.283,.283)
  for(const [a,c,w,d] of compound)solid(...largo.world(a,c),largo.yaw,w,d)
  solid(...along(curbCar),largo.yaw,4.21,1.82)
}

export function endRise(s:number,d:number){
  if(s<118.88||s>177.2||d< -2||d>2.211)return 0
  const cap=(a:number)=>Math.min(1,Math.max(0,a))
  const kerb=1.613-.026*Math.max(0,s-144)
  const cut=cap((3.991-Math.abs(s-147.886))/1.448)
  return .134*(1-.912*cut)*cap((kerb+.222-d)/.482)*cap((d+1.757)/.627)*cap((177.2-s)/.906)
}
export function onDaviEnd(s:number,d:number){
  if(s>118.74&&s<176.561&&d>-.362&&d<.883)return true
  if(s>145.914&&s<149.9&&d>=-3.08&&d<1.516)return true
  return s>119.266&&s<172.669&&d> -25.219&&d< -2.363
}
