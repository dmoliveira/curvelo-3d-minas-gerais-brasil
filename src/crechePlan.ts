import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {frontage,roof} from './survey.ts'
import {upper} from './diamantePlan.ts'

const line=(points:Pair[])=>points.map(upper)
// The 2024 municipal site plan puts the long front on the Largo,
// with a shorter return uphill on Diamante. Tie the 36.98 m wings
// to the pole with the stop sign. The angled service yard faces east.
export const schoolId=1000002
export const school=frontage(davi.world(-152.52,116.73),davi.world(-119.12,116.116),0,0)
export const schoolRoof=roof(schoolId,9,'p',[],([
  [7.21,-4.14],[19.26,-4.14],[19.26,-7.98],[16.24,-7.98],[16.24,-23.2],
  [23.3,-23.2],[23.3,-7.98],[32.09,-7.98],[32.09,-44.96],[25.78,-44.96],
  [25.78,-43.86],[23.3,-43.86],[23.3,-35.93],[16.24,-35.93],[16.24,-43.86],
  [13.66,-43.86],[13.66,-44.96],[7.21,-44.96],[7.21,-31.11],[4.77,-31.11],
  [4.77,-22.23],[7.21,-22.23]
] as Pair[]).map(p=>school.world(...p)))
export const schoolName='Creche Municipal Irany Augusta Menezes'
export const schoolView={
  name:schoolName,square:'Largo Padre Renato Van Gessel, 175',labelRadius:23,
  at:davi.world(-153.142,112.644),entry:davi.world(-154.118,112.644),
  spawn:davi.world(-166.19,118.048),look:davi.world(-151.351,108.643),pitch:.024
}

// The plywood runs across the new entrance. Keep the hoarding in the
// same plane for the view, the collision test and map arrivals.
export const frontFence:Pair[]=[[-163.592,69.549],[-160.138,84.19],[-155.771,101.628],[-152.894,113.684],[-152.407,115.543]]
export const sideFence:Pair[]=[frontFence[4],[-150.911,115.772],[-139.69,115.417],[-118.963,114.945]]
export const schoolLot={
  ring:line([...frontFence,...sideFence.slice(1),[-118.963,69.424],[-143.654,69.114]]),
  safe:schoolView.entry
}
export const squareEdge:Pair[]=[[-176.775,15.639],[-170.62,43.219],[-167.884,56.874],
  [-165.359,69.548],[-162.408,81.124],[-157.612,100.813],[-153.853,116.316],[-152.487,117.095]]
export const whiteEdge:Pair[]=[squareEdge[7],[-150.918,117.323],[-140.051,117.098],[-130.261,116.881],[-118.712,116.734]]
export const bankKerb:Pair[]=[[-199.396,27.045],[-195.735,39.336],[-187.246,81.281],[-179.619,114.427]]
export const bankBack:Pair[]=[[-200.996,28.23],[-197.384,39.826],[-189.145,81.686],[-181.355,114.747]]
export const northPaving=line([...bankKerb,[-177.292,123.721],[-139.772,124.334],[-137.412,126.458],
  [-118.712,126.366],...whiteEdge.slice().reverse(),...squareEdge.slice(0,-1).reverse(),[-179.081,10.893],
  [-191.983,10.441]])
export const northPaths=[
  line([...bankKerb,...bankBack.slice().reverse()]),
  line([...squareEdge,...whiteEdge.slice(1),...sideFence.slice().reverse(),...frontFence.slice(0,-1).reverse(),
    [-162.311,69.549],[-174.381,14.395],[-176.96,13.42]])
]
export const schoolPoles:Pair[]=[[-152.52,116.73],[-162.009,80.97],[-169.36,44.91],[-180.17,114.28],
  [-187.611,81.482],[-194.411,47.053]]
export const schoolTrees:[number,number,number,number][]=[
  [-155.231,109.07,4.983,4.099],[-157.351,100.218,5.847,5.943],[-159.173,92.72,6.142,6.334],
  [-161.107,84.97,6.248,6.583],[-163.026,76.91,5.952,5.458],[-164.722,69.651,5.473,5.042],
  [-167.326,58.117,5.768,5.478],[-170.712,39.462,5.814,5.637],[-172.326,32.421,6.53,6.291],
  [-173.817,25.11,5.141,4.136],[-175.443,19.148,6.817,6.056],
  [-147.389,116.747,3.819,2.727],[-140.199,116.617,6.771,7.597],[-131.144,116.372,7.71,8.31],
  [-122.657,116.262,4.913,3.673],[-182.975,101.329,6.089,6.691],[-192.779,55.656,5.678,6.015]
]
export const trainingCones:Pair[]=[[-179.821,106.35],[-182.74,93.31],[-183.518,89.126],[-183.038,87.337],
  [-182.895,84.831],[-185.571,77.821],[-186.617,73.301],[-187.843,68.444],[-189.08,62.988],
  [-190.212,58.171],[-191.397,52.057],[-192.741,46.944],[-194.18,41.781]]
export const siteBike:Pair=[-163.261,72.658]
export const trainingCars:Pair[]=[[-180.188,99.12],[-184.011,80.799]]
export function schoolSolids(solid:Solid){
  solid(...upper(siteBike),davi.yaw+.229,.533,1.986)
  for(const p of schoolPoles)solid(...upper(p),0,.286,.286)
  for(const [a,c] of schoolTrees)solid(...davi.world(a,c),0,.316,.316)
  for(const p of trainingCones)solid(...upper(p),0,.282,.282)
  for(const [i,p] of trainingCars.entries())solid(...upper(p),davi.yaw+(i?-.524:.573),4.196,1.825)
  const edge=schoolLot.ring
  for(let i=0;i<edge.length;i++){
    const [x,z]=edge[i],[a,c]=edge[(i+1)%edge.length]
    solid((a+x)/2,(c+z)/2,Math.atan2(z-c,a-x),Math.hypot(x-a,z-c)+.032,.132)
  }
}
export const onSchool=(a:number,c:number)=>a>=-211&&a<=-117.96&&c>14&&c<126.696
const cap=(x:number)=>Math.min(1,Math.max(0,x))
export function schoolRise(a:number,c:number){
  const bank=-179.62+.224*(c-114.427)
  if(a<bank+1.176){
    const edge=cap((c-26.946)/3.327)*cap((115.191-c)/.791)
    const lip=c<39.336?-199.396+.298*(c-27.045):c<81.281?-195.735+.2024*(c-39.336):
      -187.246+.23*(c-81.281)
    return .136*edge*cap((lip-a+.316)/.597)*cap((a-lip+2.603)/.924)
  }
  const curve=cap((c-14.327)/1.84)*cap((-a-117.96)/1.69)
  const front=-153.853+.245*(c-116.316)+.038*Math.max(0,57-c)
  const lip=cap((a-front+.304)/.683)*cap((front+3.473-a)/1.114)*cap((117.423-c)/.642)
  const loading=cap((6.427-Math.abs(c-62.35))/1.329)
  const side=cap((117.378-c-.019*(a+152))/.593)*cap((a+153.219)/.888)*cap((c-114.189)/1.107)
  return curve*Math.max(lip*(.141-.091*loading),side*.125)
}
