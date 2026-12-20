import {frontage} from './placement.ts'

// In metres from the western segment of the mapped eight metre road.
// Street View shows two-way traffic with an inset for motorcycles.
// Set gaps between groups at the signed doors.
export const felicioCurb=(x:number)=>-208.843-(x-105)*.0098
export const irineu=frontage([140.34,-216.76],[126.52,-235.93],0,0)

export const taxiBikes=[106.334,109.22,110.323,112.823,113.939,114.982,117.392,118.411,
  120.771,121.881,124.417,125.487,126.472,128.92,130.04,131.176,132.177,133.322,134.526]
  .map((x,i)=>({x,z:felicioCurb(x)+1.049+.025*(i%4),yaw:.302+.051*(i%3),width:.646,depth:1.832}))

export const irineuBays=[12.195,16.196,19.974,23.501].map(u=>{
  const [x,z]=irineu.world(u,4.803)
  return {x,z,yaw:irineu.yaw+Math.PI+.068,width:1.79,depth:4.064,u}
})
