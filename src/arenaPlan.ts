import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {frontage,roof} from './survey.ts'
import {milton,davi} from './miltonPlan.ts'

// MS 17394 and OB 14824 agree on the direction of the roof. Its long
// sides follow Rua Indaiá, not the clubhouse on Milton. The open front
// is at +Z. Keep an uninterrupted passage from the pavement into play.
export const arenaId=17394
export const arena=frontage(davi.world(40.53,35.55),davi.world(19.77,35.55),19.533)
export const arenaWidth=20.76,arenaLength=39.066
export const envelope:Pair[]=[[-10.38,19.533],[10.38,19.533],[10.38,-19.533],[-10.38,-19.533]]
export const pitchCorners:Pair[]=[[-9.39,17.982],[9.39,17.982],[9.39,-17.982],[-9.39,-17.982]]
export const clubEdges:Pair[]=[[52.534,4.897],[39.242,4.897],[37.866,6.599],[41.498,15.415],[54.413,10.029]]
export const arenaRoofs=[
  roof(399,16,'b',[0,2],clubEdges.map(p=>milton.world(...p))),
  roof(arenaId,20,'p',[],envelope.map(p=>arena.world(...p)))
]
export const club=frontage(milton.world(...clubEdges[0]),milton.world(...clubEdges[1]),0,0)
export const gateLine=4.897
export const courtGate:[number,number]=[55.527,58.13]
export const frontGap:[number,number]=[-7.454,-4.83]
export const clubBike:Pair=[55.562,2.195]
export const kerbCar:Pair=[68.343,2.112]
export const clubPole:Pair=[35.619,3.992]
export const sideStop:Pair=[36.342,6.68]
export {hump} from './miltonPlan.ts'
export const humpSign:Pair=[72.29,3.911]
export const posterRow:[number,number][]=[[91.473,9.173],[101.29,9.18],[110.918,9.196],[118.489,5.087]]
export const lotFront:Pair[]=[[61.71,4.897],[65.654,5.878],[80.122,5.837],[83.21,5.776],[87.39,5.827]]
export const upKerb:Pair[]=[
  [34.914,8.857],[34.377,6.916],[34.274,5.863],[34.599,4.963],[35.278,4.056],[36.307,3.477],
  [37.069,3.216],[39.82,3.151],[60.147,3.137],[65.684,3.456],[70.309,3.546],[80.032,3.457],
  [96.82,3.239],[113.741,3.097],[118.086,3.011]
]
export const clubWalk:Pair[]=[[37.866,6.599],[39.242,4.951],[61.78,4.984],[65.562,5.864],[82.102,5.822],
  [114.01,5.454],[118.134,5.04],...upKerb.slice().reverse(),[38.333,8.298]]
export const arenaName='Arena Filho do Vento'
export const arenaView={
  name:arenaName,square:'Avenida Milton Joaquim Diniz, 89',labelRadius:19,
  at:milton.world(54.384,gateLine),entry:milton.world(56.83,4.216),
  spawn:milton.world(54.25,-5.312),look:milton.world(52.51,6.613),pitch:.134
}
export const inArena=(x:number,z:number)=>{
  const [a,c]=arena.local(x,z)
  return Math.abs(a)<=10.49&&Math.abs(c)<=19.865
}
export function onClubWalk(u:number,v:number){
  return u>36.81&&u<116.74&&v>3.476&&v<(u<62?4.87:5.317)
}
export function arenaBarriers(solid:Solid){
  const edge=(u:number,v:number,w:number,d:number)=>solid(...arena.world(u,v),arena.yaw,w,d)
  for(const s of [-1,1]){
    edge(s*10.334,0,.19,39.216)
    for(const j of [-1,1])edge(j*1.585,s*18.473,.101,.994)
    edge(0,s*18.97,3.254,.074)
  }
  edge(0,-19.533,20.83,.201)
  for(const [x,y] of [[-10.38,frontGap[0]],[frontGap[1],10.38]])edge((x+y)/2,19.533,y-x,.132)
  for(const [x,y] of [[52.534,courtGate[0]],[courtGate[1],61.73]])solid(...milton.world((x+y)/2,gateLine),milton.yaw,y-x,.138)
  solid(...davi.world(40.49,34.285),davi.yaw,.204,2.861)
  solid(...milton.world(...clubBike),milton.yaw-.505,1.846,.68)
  solid(...milton.world(...kerbCar),milton.yaw,4.255,1.78)
  solid(...milton.world(...clubPole),0,.292,.292)
  solid(...milton.world(...sideStop),0,.074,.074)
  solid(...milton.world(...humpSign),0,.068,.068)
  for(let i=1;i<lotFront.length;i++){
    const [x,z]=milton.world(...lotFront[i-1]),[u,v]=milton.world(...lotFront[i])
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.21)
  }
  for(const [u,w] of posterRow)for(const s of [-1,0,1])solid(...milton.world(u+s*w*.388,6.074),0,.148,.148)
}
