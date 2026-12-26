import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {upper} from './diamantePlan.ts'
import {lowerBend,lowerLeft} from './diamanteRowPlan.ts'
import {crestLeft} from './diamanteCrestPlan.ts'
import {westRise} from './indaiaWestPlan.ts'
import {along,upperKerb,contriaRoad} from './contriaPlan.ts'
import {roof} from './survey.ts'

const line=(points:Pair[])=>points.map(upper)
export const gardenRoof=roof(15254,15,'h',[0,2],line([
  [-74.42,80.746],[-74.42,97.14],[-68.53,97.14],[-68.53,109.151],
  [-64.615,109.151],[-64.615,114.71],[-55.813,114.71],[-55.813,86.361],
  [-62.104,86.361],[-62.104,80.746]
]))

// End of the old Contria slab at the grey garage. Use the same
// coordinates on both sides of the joint across the carriageway.
const lowerEast=davi.local(...along(upperKerb.at(-1)!))
const lowerWest=davi.local(...contriaRoad[0])
export const gardenKerb:Pair[]=[lowerEast,[-80.421,63.931],[-80.627,71.93],
  [-80.966,86.143],[-81.527,97.715],[-81.847,103.471],lowerBend[0],...crestLeft.slice(1)]
export const shedKerb:Pair[]=[lowerWest,[-87.922,56.782],[-87.854,63.315],[-87.783,75.328],
  [-87.718,89.75],[-87.748,99.123],lowerLeft.at(-1)!]
export const gardenRoad=line([...gardenKerb.slice(0,7).reverse(),...shedKerb])

export const gardenEdge=-78.454
export const stoneGate:Pair=[gardenEdge,98.57]
export const stoneEnd:Pair=[gardenEdge,102.12]
export const gatewayDepth=1.682
const corner=(a:number):Pair=>[-76.868-1.586*Math.cos(a),113.46+1.586*Math.sin(a)]
export const palmCorner=Array.from({length:9},(_,i)=>corner(i*Math.PI/16))
export const gardenFront:Pair[]=[
  [gardenEdge,65.58],stoneGate,[gardenEdge+gatewayDepth,stoneGate[1]],
  [gardenEdge+gatewayDepth,stoneEnd[1]],stoneEnd,...palmCorner,
  [-70.452,115.046],[-70.452,115.231],[-61.923,115.231],
  [-61.923,115.411],[-55.652,115.411],[-55.652,114.58]
]
export const gardenLot={
  ring:line([...gardenFront,[-55.652,80.132],[-66.884,80.132],[-66.884,65.58]]),
  safe:davi.world(-79.484,100.076)
}
export const gardenWalk=line([...gardenKerb.slice(1),[-58.657,114.58],
  ...gardenFront.slice(0,-2).reverse(),[-78.454,63.931]])
export const shedWalk=line([...shedKerb.slice(2),[-89.852,109.696],[-89.852,63.315]])
export const shedLot={
  ring:line([[-89.852,63.315],[-89.852,69.973],[-100.867,69.973],[-100.867,63.315]]),
  safe:davi.world(-88.473,66.251)
}
export const gardenLamp:Pair=[-80.652,88.262]
export const wallPoles:Pair[]=[[-89.618,73.137],[-89.616,81.158]]
export const gardenVan:Pair=[-82.308,94.396]
export const yellowCar:Pair=[-86.673,71.906]
// Trunk, height and bend of the low palms. The larger garden
// specimens stand behind the wall and are visible from both sides.
export const datePalms:[number,number,number,number][]=[
  [-79.178,70.926,2.414,.398],[-79.128,78.304,2.558,.476],
  [-79.165,84.601,2.487,-.636],[-79.302,91.618,2.326,-.581],
  [-79.188,93.793,2.624,-.501],[-79.151,106.654,2.59,.727],
  [-78.631,114.591,2.497,-.473],[-76.369,116.103,2.653,.471],
  [-68.733,116.014,2.641,-.553],[-66.629,115.873,2.404,.436],[-62.75,116.179,2.543,.42]
]
export const shrubs:Pair[]=[
  [-80.198,74.379],[-80.368,81.431],[-80.81,86.014],[-80.417,97.353],[-80.551,103.801],
  [-81.157,110.574],[-79.672,115.066],[-73.298,117.047],[-65.264,117.061]
]
export const gardenTrees:[number,number,number,number][]=[
  [-79.128,87.198,14.937,5.185],[-76.716,109.531,9.618,6.294],
  [-73.572,111.087,11.507,6.326],[-74.017,106.787,10.736,5.638],
  [-69.089,111.824,11.055,6.677],[-63.621,111.543,9.292,5.61],
  [-58.132,110.23,8.417,4.908],[-76.891,104.737,8.435,5.491],
  [-66.274,86.366,8.218,6.034],[-73.48,73.62,7.898,6.443]
]

export function gardenSolids(solid:Solid){
  for(let j=1;j<gardenFront.length;j++){
    const [x,z]=upper(gardenFront[j-1]),[u,v]=upper(gardenFront[j])
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.023,.163)
  }
  for(const p of [gardenLamp,...wallPoles])solid(...upper(p),0,.28,.28)
  for(const [a,c] of datePalms)solid(...davi.world(a,c),0,.269,.269)
  for(const p of shrubs)solid(...upper(p),0,.929,.943)
  solid(...davi.world(-79.14,68.274),davi.yaw,.893,1.348)
  solid(...davi.world(-79.227,108.883),davi.yaw,.757,1.238)
  solid(...davi.world(-71.422,115.731),davi.yaw,1.209,.849)
  solid(...davi.world(-79.128,87.198),0,.346,.346)
  solid(...davi.world(-89.852,66.643),davi.yaw,.172,6.67)
  solid(...upper(gardenVan),davi.yaw,1.842,4.543)
  solid(...upper(yellowCar),davi.yaw,1.776,3.857)
}

// The steep middle of Contria is backed by a much flatter bank. Keep
// the footway on the grade, including the steps between the two drives.
export const onGarden=(a:number,c:number)=>a> -90.431&&a< -77.76&&c>63.162&&c<109.696||
  a> -82.62&&a< -58.657&&c>=109.581&&c<119.33||
  a> -78.454&&a< -76.689&&c>98.456&&c<102.281

const cap=(x:number)=>Math.min(1,Math.max(0,x))
export function gardenRise(a:number,c:number){
  const edge=cap((c-63.162)/.782)
  if(a< -84.98){
    const lip=cap((-a-87.397)/.653)*cap((a+90.399)/.757)
    const drive=cap((2.227-Math.abs(c-66.753))/.851)
    return edge*lip*(.141-.106*drive*cap((a+89.68)/1.611))*cap((109.92-c)/.672)
  }
  const curb=-80.488-.04*Math.max(0,c-72)
  const east=cap((a-curb+.312)/.643)*cap((-a-77.628)/.749)
  const join=cap((118.267+.009*(a+80)-c)/.707)*cap((c-113.843)/1.084)
  const bend=cap((3.755-Math.hypot(Math.min(0,a+78.711),Math.max(0,c-114.253)))/.761)
  const turn=a< -78.711&&c>114.253?bend:Math.max(east,join)
  const garage=cap((3.357-Math.abs(a+58.819))/.772)
  const entry=cap((2.379-Math.abs(c-100.278))/.726)
  const north=cap((a+59.413)/.756)
  const rise=edge*turn*(.156-.058*garage-.044*entry)
  return rise*(1-north)+north*westRise(a,c)
}
