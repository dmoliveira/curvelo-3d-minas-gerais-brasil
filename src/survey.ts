import type {Building,Use} from './footprints'
import type {Pair} from './places'

// Ground control in local metres from the supplied ways.geojson. Two points
// on the front edge, left to right as seen from the street, fix the heading.
// Depth is the distance from that edge to the model's local origin.
export function frontage([x,z]:Pair,[u,v]:Pair,depth:number,center=.5){
  const yaw=Math.atan2(z-v,u-x),c=Math.cos(yaw),s=Math.sin(yaw)
  const east=x+(u-x)*center-depth*s,south=z+(v-z)*center-depth*c
  return {
    east,south,yaw,
    world:(a:number,b:number):Pair=>[east+a*c+b*s,south-a*s+b*c],
    local:(a:number,b:number):Pair=>[(a-east)*c-(b-south)*s,(a-east)*s+(b-south)*c]
  }
}

export function roof(id:number,halfMetres:number,use:Use,fronts:number[],points:Pair[]):Building{
  const centre=(i:number)=>Math.round(points.reduce((sum,p)=>sum+p[i],0)*100/points.length)
  const x=centre(0),z=centre(1)
  return [x,z,id,halfMetres,use,fronts,...points.flatMap(([u,v])=>[Math.round(100*u)-x,Math.round(100*v)-z])]
}
