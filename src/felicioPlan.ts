// In metres along the two frontages of the old shopping block.
import type {Pair} from './places'

export const southCurb=(x:number)=>-196.015-(x-77.42)*.0098
export const pharmacyCurb=(z:number)=>z< -181.46?142.769-(z+192)*.049:142.253-(z+181.46)*.377
export const felicioParking=[
  {kind:'hatch',x:77.519,yaw:1.586,width:1.783,depth:4.119},
  {kind:'pickup',x:92.686,yaw:1.552,width:1.83,depth:4.517},
  {kind:'van',x:108.844,yaw:1.574,width:1.918,depth:4.705},
  {kind:'bike',x:115.413,yaw:2.604,width:.652,depth:1.861},
].map(v=>({...v,z:southCurb(v.x)-(v.kind==='bike'?1.009:1.207)}))

// The painted wedge begins before the two islands. Leave a gap in
// the middle where the stripes change direction across the median.
export const wedgeNorth:Pair[]=[[149.436,-193.227],[149.606,-197.038],
  [149.894,-197.458],[150.168,-197.523],[151.706,-197.443],
  [151.737,-197.258],[150.701,-193.266],[150.529,-193.144]]
export const wedgeSouth:Pair[]=[[149.321,-190.853],[150.196,-190.75],
  [149.387,-188.027],[149.193,-187.846],[149.037,-188.076],[149.192,-190.757]]
