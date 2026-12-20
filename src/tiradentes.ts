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
  [204,-368,12,11.1],[211,-367.41,14.8,13],[216.826,-369.347,12.4,10.93],[213.45,-357,15,12.8],
  [210.5,-349,13,11.2],[207.941,-341,13,12],[204.87,-332,15.1,12.8],
  [202.21,-324,14.21,11.86],[200.093,-319.964,11.62,10.8],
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
// The inner lawns wrap around the low seats, leaving a paved loop
// under the stairs and the diagonal doorway. The outer edge sweeps
// back towards the two paths on the church side.
function crescent(side:number){
  const ring:Pair[]=[]
  const point=(x:number,z:number)=>ring.push([18697+100*side*x,-33906+100*side*z])
  for(let i=0;i<=16;i++){
    const a=(i/8-1)*1.021
    point(6.39*Math.sin(a),6.39*Math.cos(a))
  }
  for(const [x,z] of [[6.18,3.04],[6.86,3.27],[7.34,3.96],[7.505,4.74],[7.53,7.98],[7.21,8.96],[6.51,9.46]])
    point(x,z)
  for(let i=6;i>=-6;i--)point(i,9.82-.008*i*i)
  for(const [x,z] of [[-6.51,9.46],[-7.21,8.96],[-7.53,7.98],[-7.505,4.74],[-7.34,3.96],[-6.86,3.27],[-6.18,3.04]])
    point(x,z)
  ring.push(ring[0])
  return ring
}
export const parkBeds=[
  rounded(165.127,-329.123,8.283,17.72,2.435,-.105),
  rounded(167.391,-355.187,7.429,24.025,3.416,-.105),
  rounded(183.27,-368.87,20.32,6.3,3.12,-.074),
  rounded(204.81,-366.22,11.61,7.34,3.62,-.16),
  rounded(206.77,-352.31,7.36,17.66,3.62,-.28),
  rounded(199.891,-328.793,6.37,15.93,2.51,-.28),
  rounded(179.53,-324.08,11.64,6.69,1.689,.014),
  rounded(191.993,-324.247,6.73,6.83,1.75,.04),
  rounded(175.852,-352.96,3.87,15.051,1.916,-.077),
  rounded(187.709,-357.49,14.44,10.43,4.225,-.09),
  crescent(-1),crescent(1)
]
export function inPark(x:number,z:number){
  if(z< -379||z> -317)return false
  return x>157.54-.16*(z+319.37)&&x<204.29-.282*(z+319.37)
}
export function isTiradentes(ring:Pair[]){
  return ring.some(([x,z])=>x===21935&&z===-37347)
}
