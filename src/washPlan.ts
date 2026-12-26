import type {Pair} from './places'
import {davi,milton} from './miltonPlan.ts'
import {frontage} from './survey.ts'

export type Solid=(x:number,z:number,yaw:number,w:number,d:number)=>void
export const side=(a:number,c:number)=>milton.local(...davi.world(a,c))
const avenue=(u:number,v:number)=>davi.local(...milton.world(u,v))
// Rua Davi, JK and Milton form the three edges of the car wash.
// The service court has a sliding gate on the first and a wide drive
// onto the second. There is no opening through the avenue fence.
const tip:Pair=[27.84,11.521],corner:Pair=[89.88,11.521]
export const washFront:Pair=[96.142,36.45]
export const entrance=frontage(davi.world(...washFront),davi.world(...corner),0,0)
export const rampWidth=9.416
export const gateOpening=(s:number)=>davi.local(...entrance.world(s,0))
export const washFence:[Pair,Pair][]=[
  [tip,[47.02,11.521]],[[51.226,11.521],corner],
  [corner,gateOpening(14.862)],[gateOpening(14.862-rampWidth),washFront],[washFront,tip]
]
export const washYard:Pair[]=[tip,corner,washFront]
export const avenueEdge:Pair[]=[
  [36.868,-8.83],[36.789,-8.276],[37.182,-7.788],[38.21,-7.664],
  [53.71,-7.959],[76.41,-8.431],[106.24,-8.961],[114.721,-9.326],
  [115.442,-9.775],[115.718,-10.379],[115.609,-11.227]
]
export const sideEdge:Pair[]=[
  [91.819,13.487],[91.677,11.943],[91.352,10.879],[90.42,10.11],
  [88.359,9.801],[55.226,9.779],[29.77,9.691],[24.3,9.668],[23.63,9.901]
]
export const triangle:Pair[]=[...sideEdge,...avenueEdge.map(p=>avenue(...p))]
export const drive:Pair[]=[
  [47.025,10.27],[51.277,10.27],[51.73,12.868],[63.9,12.75],[81.243,12.57],
  [83.611,17.644],gateOpening(14.862),gateOpening(14.862-rampWidth),[79.152,27.056],
  [66.326,22.463],[58.243,18.777],[47.08,13.634]
]
// Trunk measurements are independent of canopy diameter and the overhead lines.
export const washTrees:[number,number,number,number][]=[
  [36.705,10.479,12.268,7.321],[41.74,10.444,6.472,5.211],[46.587,10.266,6.278,4.385],
  [52.64,10.379,5.81,4.27],[56.28,10.342,6.215,4.135],
  [61.032,10.192,6.11,4.11],[64.539,10.158,6.194,4.192],[69.149,10.333,6.412,4.921],
  [75.795,10.124,6.97,4.699],[84.625,10.41,6.617,4.644],
  [94.624,21.263,6.255,5.941],[96.247,28.833,6.178,5.459],[95.428,36.411,5.538,4.442]
]
export const washPoles:Pair[]=[
  [25.764,10.168],[57.783,10.289],[90.472,10.269],[97.888,34.862],
  avenue(76.135,-8.83),avenue(39.677,-8.179)
]
export const washSign:Pair=[90.21,10.11]
export const washBin:Pair=avenue(38.33,-7.231)
export const washBike:Pair=avenue(53.178,-7.565)
export const washPump:Pair=[64.192,18.579]
export const washBooth:Pair=[86.164,14.473]
export const washCar:Pair=[75.19,16.284]

export function washSolids(solid:Solid){
  for(const [a,b] of washFence){
    const [x,z]=davi.world(...a),[u,v]=davi.world(...b)
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.17)
  }
  for(const [a,c] of washTrees)solid(...davi.world(a,c),davi.yaw,.358,.358)
  for(const p of washPoles)solid(...davi.world(...p),0,.28,.28)
  solid(...davi.world(...washBin),0,.494,.494)
  solid(...davi.world(...washSign),0,.083,.083)
  solid(...davi.world(...washBike),milton.yaw-.496,1.842,.666)
  solid(...davi.world(...washBooth),davi.yaw,6.272,4.832)
  solid(...davi.world(...washPump),davi.yaw,3.343,2.952)
  solid(...davi.world(...washCar),davi.yaw,4.185,1.884)
  solid(...entrance.world(2.923,.942),0,.152,.152)
}
