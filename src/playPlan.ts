import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {frontage} from './survey.ts'
import {milton} from './miltonPlan.ts'

// Short side nearest the parking exit. The long edge of the play area
// has its own bearing, about four degrees off the avenue.
export const play=frontage(milton.world(-181.724,15.18),milton.world(-161.724,13.61),0,0)
export const length=14.981,width=10.063
export const playMat=[play.world(0,0),play.world(-length,0),play.world(-length,width),play.world(0,width)]
export const playName='Parquinho do Largo'
export const playView={
  name:playName,square:'Largo Padre Renato Van Gessel',labelRadius:17,translateLabel:true,
  at:play.world(-2.416,6.424),entry:play.world(-.65,4.324),
  spawn:play.world(6.473,4.17),look:play.world(-7.822,5.252),pitch:.028
}
export const gymTrees:[number,number,number,number][]=[
  [-183.094,10.188,5.431,4.781],[-188.512,11.318,5.589,5.19],[-189.861,8.969,5.857,5.476],
  [-194.143,10.247,4.996,4.734],[-198.914,11.79,5.177,4.187],[-203.55,14.36,5.466,5.729]
]
export const gymWalk:Pair[]=[
  [-178.282,7.729],[-185.016,8.101],[-208.223,7.625],[-213.86,7.363],
  [-213.857,8.864],[-210.581,9.522],[-200.259,9.65],[-181.923,9.844],[-179.537,9.361]
].map(([u,v])=>milton.world(u,v))
export const exerciseSign:Pair=[-191.88,11.394]
export const shadeBenches:Pair[]=[[-187.556,12.949],[-196.134,12.451],[-200.297,13.615],[-204.85,14.172]]
export const gymSign:Pair=[-187.07,8.35]
export const equipment:[number,number,number,number][]=[
  [-183.143,13.46,1.344,1.944],[-184.981,13.451,1.32,1.541],[-186.663,13.737,1.097,1.675],
  [-189.592,13.372,1.221,1.791],[-191.889,13.594,2.53,.733],[-194.433,13.534,1.574,1.248],
  [-197.82,13.805,1.191,1.166],[-199.513,12.058,1.331,1.246],[-201.382,12.32,1.562,.318]
]

export function playRise(x:number,z:number,u:number,v:number){
  const [a,c]=play.local(x,z)
  const pad=Math.min(-a,length+a,c,width-c)
  if(pad>-.3)return .079*Math.min(1,(.3+pad)/.587)
  const edge=u< -208.223?7.625+.0486*(u+208.223):8.101+.02051*(u+185.016)
  const lip=.137+.081*Math.max(0,Math.min(1,(-u-210.41)/3.45))
  return lip*Math.max(0,Math.min(1,(-u-178.28)/2.259,(v-edge+.178)/.51,(14.96-v)/2.441))
}
export function inPlay(x:number,z:number){
  const [u,v]=play.local(x,z)
  return u<=0&&u>=-length&&v>0&&v<width
}
export function playSolids(solid:Solid){
  for(const [s,d] of gymTrees)solid(...milton.world(s,d),0,.269,.269)
  for(const [s,d] of shadeBenches)solid(...milton.world(s,d),milton.yaw,1.697,.516)
  for(const [s,d,w,q] of equipment)solid(...milton.world(s,d),milton.yaw,w,q)
  solid(...milton.world(...exerciseSign),milton.yaw,2.115,.117)
  solid(...milton.world(...gymSign),0,.059,.059)
  // Under the platforms the clearance is only 1.25 m. Leave a clear
  // path all the way around, and between the small slide and the towers.
  for(const [s,d,w,q] of [
    [-2.416,6.416,.563,2.798],[-.428,.898,.161,1.13],[-7.01,5.301,1.297,3.813],
    [-9.11,4.153,3.334,1.089],[-9.238,6.475,3.533,1.047],[-11.487,5.038,1.321,3.457],
    [-11.034,7.71,2.282,1.815],[-10.438,8.607,1.727,.752],[-7.082,7.744,.758,1.667],
    [-5.772,4.083,1.527,.807],[-6.702,2.812,.867,1.907],[-5.958,1.871,1.244,.833],
    [-13.272,3.79,2.116,.839],[-9.25,2.016,2.929,1.571]
  ])solid(...play.world(s,d),play.yaw,w,q)
}
