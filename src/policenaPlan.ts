import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {frontage} from './survey.ts'
import {milton,wallLine} from './miltonPlan.ts'
import {fieldCurb,wireLine} from './fieldPlan.ts'

const at=([s,d]:Pair)=>milton.world(s,d)
export const side166:Pair=[-50.86,wallLine(-50.86)]
export const back166:Pair=[-51.176,-35.436]
export const villa=frontage(at(back166),at(side166),0,0)
export const villaDepth=Math.hypot(side166[0]-back166[0],side166[1]-back166[1])
export const villaTrees:[number,number,number,number][]=[
  [-52.881,-10.803,7.738,6.562],[-52.967,-16.72,6.897,5.762],
  [-53.087,-22.19,7.494,6.377],[-53.16,-27.401,7.177,5.781],[-53.187,-34.739,7.032,6.105]
]
export const brickTrees:[number,number,number,number][]=[
  [-67.812,-5.477,6.561,6.183],[-75.739,-5.504,7.253,6.471],[-83.59,-5.202,7.111,6.291]
]
export const policenaBikes:[number,number,number,number][]=[
  [-54.803,-20.059,-1.121,0xa63227],[-54.766,-20.944,-1.14,0x272625],
  [-54.803,-26.851,-1.317,0xad3e2d]
]
export const policenaPosts:Pair[]=[[-61.506,-7.61],[-61.836,-40.834]]
export const wallTurn:Pair=[-62.953,-7.818]
export const brickPanels:Pair[]=[wireLine[5],[-92.237,-7.82],[-89.318,-7.88],wallTurn,
  [-63.088,-19.789],[-63.188,-30.634],[-63.218,-33.692],[-63.298,-41.825]]
export const highCourt:Pair[]=[...brickPanels,[-81.516,-40.719],[-93.913,-38.753],[-94.341,-37.016]]
export const walledYard={ring:highCourt.map(at),safe:milton.world(-80.117,-6.394)}
export const yardTrees:[number,number,number,number][]=[
  [-80.315,-15.454,6.13,5.492],[-65.923,-13.896,6.513,5.219],[-73.246,-24.377,8.394,7.824],
  [-68.161,-36.231,5.33,4.563],[-70.599,-28.463,6.012,5.61]
]
export const rightEdge:Pair[]=[[-52.76,-9.447],[-53.444,-12.753],[-53.742,-19.04],
  [-53.729,-25.112],[-53.902,-31.306],[-53.952,-35.981]]
export const leftEdge:Pair[]=[fieldCurb[0],[-60.96,-15.456],[-61.108,-23.781],
  [-61.201,-32.616],[-61.461,-40.877],[-61.523,-41.833]]
export const villaWalk:Pair[]=[...rightEdge,back166,side166,[-52.028,-6.974],[-52.626,-8.385]]
export const courtWalk:Pair[]=[...leftEdge,...brickPanels.slice(3).reverse()]
export const policenaRoad:Pair[]=[...rightEdge,[-54.041,-41.828],...leftEdge.slice().reverse(),fieldCurb[1],[-52.63,-8.019]]
const cap=(a:number)=>Math.min(1,Math.max(0,a))
export function policenaRise(u:number,v:number){
  const odd=u< -57
  const kerb=odd?-60.875+.017*(v+11):-53.764+.011*(v+21)+.16*Math.max(0,v+14)
  const margin=cap((odd?kerb-u+.244:u-kerb+.256)/.475)
  const lot=odd?cap((u+64.611)/1.142):cap((-49.641-u)/1.603)
  const drive=odd?1-.825*cap((2.594-Math.abs(v+32.174))/1.027)*cap((u+63.584)/2.074):1
  return .147*margin*lot*drive*cap(((odd?41.881:36.119)+v)/1.051)
}

export function policenaSolids(solid:Solid){
  solid(...villa.world(villaDepth/2,-.105),villa.yaw,villaDepth,.219)
  for(const [s,d] of [...brickTrees,...villaTrees,...policenaPosts])solid(...milton.world(s,d),0,.311,.311)
  for(const [s,d,yaw] of policenaBikes)solid(...milton.world(s,d),milton.yaw+yaw,.688,1.928)
}
