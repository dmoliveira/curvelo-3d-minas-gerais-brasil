import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {frontage} from './survey.ts'
import {milton,wallLine} from './miltonPlan.ts'
import {evenEnd,edge44,odd,oddEnd,wallEnd,pastureLine,pastureTrees,grazing,bankTrees,footPost,litterBasket,endBin} from './policenaLots.ts'
import {fieldCurb,wireLine} from './fieldPlan.ts'

const at=([s,d]:Pair)=>milton.world(s,d)
const local=(p:Pair)=>milton.local(...p)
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
export const policenaPosts:Pair[]=[[-61.506,-7.61],[-61.836,-40.834],footPost]
export const wallTurn:Pair=[-62.953,-7.818]
export const brickPanels:Pair[]=[wireLine[5],[-92.237,-7.82],[-89.318,-7.88],wallTurn,
  [-63.088,-19.789],[-63.188,-30.634],[-63.218,-33.692],local(odd.world(42.827,0))]
export const highCourt:Pair[]=[...brickPanels,[-81.516,-40.719],[-93.913,-38.753],[-94.341,-37.016]]
export const walledYard={ring:highCourt.map(at),safe:milton.world(-80.117,-6.394)}
export const yardTrees:[number,number,number,number][]=[
  [-80.315,-15.454,6.13,5.492],[-65.923,-13.896,6.513,5.219],[-73.246,-24.377,8.394,7.824],
  [-68.161,-36.231,5.33,4.563],[-70.599,-28.463,6.012,5.61]
]
export const rightEdge:Pair[]=[[-52.76,-9.447],[-53.444,-12.753],[-53.742,-19.04],
  [-53.729,-25.112],[-53.902,-31.306],[-53.952,-35.981],[-54.094,-43.906],[-54.173,-54.342],
  [-54.329,-63.78],[-54.534,-72.148],[-54.653,-77.625]]
export const leftEdge:Pair[]=[fieldCurb[0],[-60.96,-15.456],[-61.108,-23.781],
  [-61.201,-32.616],[-61.461,-40.877],[-61.523,-42.827],[-61.605,-56.344],[-61.774,-68.681],[-61.341,-79.034],
  [-61.287,-84.616],[-61.378,-91.788]]
export const villaWalk:Pair[]=[...rightEdge,local(wallEnd),local(edge44),local(evenEnd),back166,side166,[-52.028,-6.974],[-52.626,-8.385]]
export const courtWalk:Pair[]=[...leftEdge,local(oddEnd),...brickPanels.slice(3).reverse()]
export const policenaRoad:Pair[]=[...rightEdge,[-54.319,-83.123],[-54.909,-89.421],[-61.361,-89.534],...leftEdge.slice(0,-1).slice().reverse(),fieldCurb[1],[-52.63,-8.019]]
const cap=(a:number)=>Math.min(1,Math.max(0,a))
export function policenaRise(u:number,v:number){
  const odd=u< -57
  const kerb=odd?-60.875+.017*Math.max(-56,v+11)+.036*Math.min(13,Math.max(0,-v-69)):
    -53.764+.014*(v+21)+.16*Math.max(0,v+14)
  const margin=cap((odd?kerb-u+.244:u-kerb+.256)/.475)
  const lot=odd?cap((u+64.611)/1.142):cap((-49.641-u)/1.603)
  const cut=policenaDrive(odd,v)
  const drive=1-.837*cut*cap((odd?u+63.534:-u-51.042)/2.032)
  return .147*margin*lot*drive*cap(((odd?92.601:77.701)+v)/1.051)
}

export function policenaDrive(odd:boolean,v:number){
  const near=(d:number,r:number)=>cap((r-Math.abs(v+d))/.869)
  return odd?Math.max(near(32.174,2.594),near(49.203,2.489),near(65.782,4.676),
    near(79.9,2.326),near(84.304,1.935),near(89.516,2.219)):
    Math.max(near(45.718,2.127),near(53.249,3.644))
}

export function policenaSolids(solid:Solid){
  solid(...villa.world(villaDepth/2,-.105),villa.yaw,villaDepth,.219)
  for(const [s,d] of [...brickTrees,...villaTrees,...policenaPosts,...bankTrees,litterBasket,endBin])solid(...milton.world(s,d),0,.311,.311)
  for(const [s,d,a] of grazing)solid(...milton.world(s,d),milton.yaw+a,2.516,.681)
  for(const [s,d] of pastureTrees)solid(...milton.world(s,d),0,.307,.307)
  solid(...milton.world(-54.164,-69.016),milton.yaw+.091,.533,1.774)
  for(let j=1;j<pastureLine.length;j++){
    const [x,z]=pastureLine[j-1],[u,v]=pastureLine[j]
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(u-x,v-z)+.03,.093)
  }
  for(const [s,d,yaw] of policenaBikes)solid(...milton.world(s,d),milton.yaw+yaw,.688,1.928)
}
