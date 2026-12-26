import {milton} from './miltonPlan.ts'
import type {Pair} from './places'
import type {Solid} from './washPlan.ts'

// Continue the paving across w403564053 to the bank. The low concrete
// wall is behind the footpath, across the service lane from the bays.
const world=([u,v]:Pair)=>milton.world(u,v)
export const rim:Pair[]=[
  [-162.814,91.251],[-173.492,78.593],[-183.221,66.85],[-186.936,60.913],
  [-191.619,53.796],[-195.692,47.171]
]
export const upperLane:Pair[]=[
  [-169.212,8.289],[-177.317,7.713],[-185.016,8.101],[-208.223,7.625],[-213.86,7.363],
  [-213.872,18.977],[-211.477,33.629],...rim.slice().reverse(),
  [-157.324,93.316],[-150.322,77.214],[-150.89,71.41],[-164.043,65.714],[-168.945,48.344]
].map(([u,v])=>milton.world(u,v))
export const rimWalk=[...rim,[-197.138,48.172],[-193.412,54.875],[-189.132,62.221],
  [-185.287,68.311],[-175.913,80.844],[-164.371,92.315]].map(([u,v])=>milton.world(u,v))
export const bankEdge:Pair[]=[[-175.913,80.844],[-185.287,68.311],[-189.132,62.221],[-193.412,54.875],[-197.138,48.172]]
export const apronPoles:Pair[]=[[-174.019,79.72],[-192.71,54.38],[-205.88,34.22],[-177.289,10.535]]
export const cones:Pair[]=[[-177.966,68.662],[-184.51,61.919],[-183.41,60.94],[-190.595,53.483],[-188.87,52.48]]
export const exitStop:Pair=[-168.957,8.343]
export const apronTrees:[number,number,number,number][]=[
  [-156.833,105.74,10.181,10.276],[-162.189,100.581,9.748,9.791],[-163.677,94.86,8.678,7.826],[-168.718,92.479,10.534,10.946],[-174.842,87.428,8.112,9.227],
  [-179.079,82.868,9.989,11.743],[-182.598,77.074,7.342,7.842],[-187.417,72.467,8.71,9.779],
  [-192.756,67.153,10.633,11.334],[-195.434,62.836,7.019,6.942],[-199.327,57.685,11.363,10.815],
  [-196.418,52.042,9.497,7.895],[-200.163,48.197,11.571,13.037],[-204.857,44.735,8.779,8.939],
  [-211.702,40.358,7.993,8.872],[-213.823,34.762,8.734,9.928],[-209.946,38.268,6.939,8.621],
  [-204.759,27.957,7.877,8.831],[-200.46,24.539,7.116,6.572]
]
// Saplings beside the Largo and the approach to the field crossing.
// Positions between the recorded young trees are approximate.
export const vergeTrees:[number,number,number,number][]=[
  [-93.721,6.344,1.813,1.342],[-97.168,6.272,1.488,1.281],
  [-108.999,6.748,1.161,.716],[-112.137,6.774,2.724,2.911],[-115.716,6.826,2.662,2.413],
  [-119.225,6.876,1.568,1.921],[-122.196,6.966,2.225,2.061],[-125.221,7.015,2.738,2.524],
  [-129.342,7.262,1.817,1.324],[-132.432,7.376,1.51,1.387],[-135.781,7.543,2.473,2.509],
  [-140.673,7.609,2.161,2.215],[-145.389,7.717,1.968,1.874],[-150.154,7.927,2.481,2.329],
  [-154.518,8.049,2.622,2.598],[-157.598,8.104,3.191,2.398],[-160.671,8.242,.947,.476],
  [-163.028,8.306,4.427,2.693],[-166.073,8.315,1.063,.74]
]
export const longBay={
  middle:milton.world(-119.412,24.625),yaw:milton.yaw+Math.PI/2+.041,width:2.565,length:19.53
}
export const lowerCar:Pair=[-201.63,26.91]

export function apronSolids(solid:Solid){
  for(let i=1;i<bankEdge.length;i++){
    const [a,c]=world(bankEdge[i-1]),[x,z]=world(bankEdge[i])
    solid((a+x)/2,(c+z)/2,Math.atan2(c-z,x-a),Math.hypot(x-a,z-c)+.052,.153)
  }
  for(const p of [...cones,...apronPoles])solid(...world(p),0,.271,.271)
  for(const [u,v] of apronTrees)solid(...milton.world(u,v),0,.356,.356)
  for(const [u,v] of vergeTrees)solid(...milton.world(u,v),0,.304,.304)
  solid(...world(exitStop),0,.084,.084)
  solid(...longBay.middle,longBay.yaw,longBay.width,longBay.length)
  solid(...world(lowerCar),milton.yaw+.163,4.202,1.824)
}

export function rimRise(u:number,v:number){
  if(v<46.78||v>92.5||u> -162||u< -197.31)return 0
  // Signed distance inside the verge, measured normal to each section.
  let dist=Infinity
  for(let i=1;i<rim.length;i++){
    const [x,z]=rim[i-1],[a,c]=rim[i],dx=a-x,dz=c-z
    const n=Math.hypot(dx,dz),t=((u-x)*dx+(v-z)*dz)/n
    if(t<-.43||t>n+.43)continue
    dist=Math.min(dist,((v-z)*-dx+(u-x)*dz)/n)
  }
  return .124*Math.max(0,Math.min(1,(dist+.217)/.487,(2.447-dist)/.574,(v-46.78)/2.02,(92.5-v)/2.075))
}
