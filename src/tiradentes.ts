import type {Pair} from './places'

// Northern park w261098117. Local metre estimates from views along the
// two pedestrian axes. Preserve the lane aligned with the church door
// and the west approach to the Coreto as continuous, unobstructed paving.
// East, south, estimated height and crown diameter in metres. Individual
// crowns follow the canopy height raster and the gaps in the street views.
// The trimmed western row leaves a slit facing the east tower. Keeping
// the same crown outline at different distances matters along Dom Pedro II.
export const parkTrees:[number,number,number,number][]=[
  [158.831,-320.768,11.6,9.6],[159.21,-327.075,10.8,9],[159.729,-336.846,11.04,9.067],
  [160.154,-346.511,12.8,9.3],[160.529,-354.13,12.5,9.9],
  [161.019,-362.8,11.9,9.1],[164.8,-370,11.3,8.2],
  [179.57,-371.52,14.7,14.8],[188.3,-370.3,13.3,12.5],[196.33,-369,12.1,10.9],
  [204,-368,12,11.1],[211,-367.41,14.8,13],[216.826,-369.347,12.4,10.93],[209,-357,15,12.8],
  [207,-349,13,11.2],[204,-341,13,12],[201.5,-332,15.1,12.8],[199,-324,15,12.5],
  [163.7,-260.8,10.8,11],[177.1,-260.25,11.7,12.2]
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
  rounded(165.297,-329.123,8.623,17.72,3.328,-.112),
  rounded(167.492,-355.187,7.836,24.025,3.416,-.119),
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
