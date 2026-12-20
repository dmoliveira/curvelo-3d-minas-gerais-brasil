import type {Pair} from './places'

// Northern park w261098117. Local metre estimates from views along the
// two pedestrian axes. Preserve the lane aligned with the church door
// and the west approach to the Coreto as continuous, unobstructed paving.
export const parkTrees:Pair[]=[
  [160.9,-322.7],[162.5,-333],[163,-345],[164.8,-354],[165.9,-363],[168,-370],
  [176,-371],[185,-370],[194,-369],[204,-368],[211,-366],
  [209,-357],[207,-349],[204,-341],[201.5,-332],[199,-324],
  [163.7,-260.8],[177.1,-260.25]
]

function rounded(x:number,z:number,w:number,d:number,r:number,yaw=0){
  const ring:Pair[]=[]
  const c=Math.cos(yaw),s=Math.sin(yaw)
  for(let i=0;i<4;i++)for(let j=0;j<=5;j++){
    const a=(i+j/5)*Math.PI/2
    const u=(i===0||i===3?1:-1)*(w/2-r)+r*Math.cos(a)
    const v=(i<2?1:-1)*(d/2-r)+r*Math.sin(a)
    ring.push([100*(x+u*c+v*s),100*(z-u*s+v*c)])
  }
  ring.push(ring[0])
  return ring
}
export const parkBeds=[
  rounded(163.56,-328.18,6.45,15.7,3.1,-.08),
  rounded(165.94,-354.54,6.93,22.63,3.31,-.132),
  rounded(182.43,-368.87,24.37,6.3,3.12,-.074),
  rounded(204.81,-366.22,11.61,7.34,3.62,-.16),
  rounded(206.77,-352.31,7.36,17.66,3.62,-.28),
  rounded(200.34,-329.37,6.37,16.81,3.11,-.28),
  rounded(177.5,-327.2,6.31,11.36,3.09,.04),
  rounded(188.91,-326.95,10.21,6.31,3.13,.04),
  rounded(177.95,-353.47,6.82,15.39,3.32,-.077),
  rounded(190.6,-357.49,12.42,5.33,2.63,-.09),
  rounded(193.88,-349.05,5.8,5.61,2.74)
]
export function isTiradentes(ring:Pair[]){
  return ring.some(([x,z])=>x===21935&&z===-37347)
}
