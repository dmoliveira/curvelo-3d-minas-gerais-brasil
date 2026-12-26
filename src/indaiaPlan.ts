import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi,milton} from './miltonPlan.ts'
import {frontage,roof} from './survey.ts'

// A recent build on an empty patch of both roof surveys. Keep local
// additions above 1,000,000 and distinct from both importers' row IDs.
export const brickId=1000001
export const brickEdges=[
  milton.world(23.29,7.49),milton.world(4.372,7.49),
  davi.world(-12.89,29.25),davi.world(4.61,29.25)
]
export const brickFront=frontage(brickEdges[0],brickEdges[1],0,0)
export const brickWidth=18.918
export const drive20=frontage(davi.world(6.45,65.38),davi.world(6.45,45.45),0,0)
export const indaiaRoofs=[
  roof(brickId,24,'b',[0,3],brickEdges),
  // The setback at 20 is a palm court. Leave the narrow tiled passage
  // between the outer gate and the high white box open to the sky.
  roof(630,14,'h',[0,1,2],[[4.84,-4.61],[12.693,-4.61],[12.693,-3.17],[17.635,-3.17],
    [17.635,-13.183],[10.51,-13.183],[10.51,-16.751],[5.032,-16.751],[5.032,-11.833],[4.84,-11.833]]
    .map(([u,v])=>drive20.world(u,v)))
]

export const brickPole=milton.world(3.53,3.979)
export const cementTree=davi.world(7.763,47.841)
export const palm20=davi.world(7.857,61.688)
export const fenceTurn=milton.world(24.41,5.434)
export const siteGate=davi.world(6.45,27.323)
export const brickFence=[
  milton.world(3.473,5.556),milton.world(17.24,5.483),milton.world(18.821,5.475),
  fenceTurn,davi.world(6.45,20.816),siteGate,davi.world(6.45,29.428),davi.world(6.45,45.45)
]
export const brickKerb=[
  milton.world(2.662,3.384),milton.world(11.152,3.372),milton.world(23.741,3.451),
  milton.world(25.25,3.59),milton.world(26.053,3.89),milton.world(26.681,4.569),
  davi.world(8.8,20.23),davi.world(8.852,29.781),davi.world(8.902,45.46),davi.world(8.989,65.38)
]
export const eastKerb:Pair[]=[[15.467,27.357],[16.362,28.89],[16.596,31.843],[16.825,35.584],[17.431,38.29],[17.77,41.32],[17.835,74.511]]
export const siteWalk=[...brickKerb.slice(0,-1),...brickFence.slice().reverse()]
export const courtWall=[drive20.world(0,0),drive20.world(6.093,0),drive20.world(7.444,-2.063),
  drive20.world(11.36,0),drive20.world(19.93,0)]
export const gateWalk=[...courtWall,...brickKerb.slice(-2)]
export const palmYard=[...courtWall,drive20.world(19.93,-16.111),drive20.world(0,-16.111)]
export const siteYard=[...brickFence,drive20.world(19.93,-16.111),brickEdges[2],brickEdges[1]]
export const indaiaLots=[
  {ring:siteYard,safe:milton.world(14.425,4.204)},
  {ring:palmYard,safe:davi.world(7.374,54.395)}
]
export const cornerPavement=[brickKerb[2],...brickKerb.slice(3),davi.world(10.533,74.511),
  ...eastKerb.slice().reverse().map(p=>davi.world(...p)),milton.world(34.914,8.857),
  milton.world(34.274,5.863),milton.world(35.278,4.056),milton.world(37.069,3.216),milton.world(31,1.144)]

export const clubSide=[milton.world(34.914,8.857),...eastKerb.map(p=>davi.world(...p)),
  davi.world(19.811,74.511),davi.world(19.811,35.55),milton.world(41.498,15.415),milton.world(38.333,8.298)]

const cap=(s:number)=>Math.min(1,Math.max(0,s))
export function indaiaRise(x:number,z:number,u:number,v:number){
  const [a,c]=davi.local(x,z)
  if(a>14&&a<20&&c>=24&&c<75.5)
    return .136*cap((a-16.254-cap((c-33.62)/8.167)*1.191)/.716)*cap((c-24)/1.636)*cap((75.5-c)/3.1)
  if(c>20&&c<66.21&&a>5&&a<10.7){
    const h=.097+.043*cap((c-43.7)/1.718)
    return h*cap((9.249+.004*(c-20)-a)/.668)*cap((66.21-c)/2.611)
  }
  return .101*cap((v-3.062)/.614)*cap((u-2.079)/1.003)*cap((27.638-u)/1.389)*cap((20.52-c)/.934)
}
export function onIndaiaWalk(x:number,z:number,u:number,v:number){
  if(u>2.74&&u<25.745&&v>3.636&&v<5.279)return true
  const [a,c]=davi.local(x,z)
  return a>6.76&&a<8.784&&c>19.817&&c<65.32||c>26.79&&c<74.3&&a>16.786+cap((c-33.64)/8.16)*1.19&&a<(c<35.6?18.163:19.37)
}

export function indaiaSolids(solid:Solid){
  for(const line of [brickFence,courtWall,[drive20.world(0,0),drive20.world(0,-16.111),
    drive20.world(19.93,-16.111),drive20.world(19.93,0)]]){
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[u,v]=line[i]
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.177)
    }
  }
  solid(...brickPole,0,.303,.303)
  solid(...cementTree,0,.274,.274)
  solid(...palm20,0,.104,.104)
}
