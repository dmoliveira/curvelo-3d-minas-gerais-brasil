import {west,east,north,south} from './grid'
import type {Pair,Streets,Viewpoint,Waypoint} from './places'

// Clip before projecting. OSM ways continue past the playable boundary.
export const inCity=([x,z]:Pair)=>x>=west&&x<=east&&z>=north&&z<=south
export function nearestStreet(atlas:Streets,[u,v]:Pair,only?:string){
  let best=Infinity
  let hit:{at:Pair,name:string,width:number,yaw:number}|undefined
  for(const [width,path,name] of atlas.roads){
    if(only&&name!==only)continue
    for(let i=1;i<path.length;i++){
      const x=path[i-1][0]/100,z=path[i-1][1]/100
      const dx=path[i][0]/100-x,dz=path[i][1]/100-z
      const length=dx*dx+dz*dz
      if(!length)continue
      let lo=0,hi=1
      for(const [p,d,min,max] of [[x,dx,west,east],[z,dz,north,south]]){
        if(!d){if(p<min||p>max)hi=-1;continue}
        const a=(min-p)/d,b=(max-p)/d
        lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
      }
      if(lo>hi)continue
      const k=Math.max(lo,Math.min(hi,((u-x)*dx+(v-z)*dz)/length))
      const at:Pair=[x+k*dx,z+k*dz]
      const dist=(at[0]-u)**2+(at[1]-v)**2
      if(dist>=best)continue
      best=dist
      // Look along the road, initially towards Centro.
      const dir=dx*at[0]+dz*at[1]>0?1:-1
      hit={at,name:name||'Curvelo',width,yaw:Math.atan2(dir*dx,dir*dz)}
    }
  }
  return hit
}
export function pin(atlas:Streets,point:Pair,openGround:boolean,target?:Waypoint):Viewpoint{
  const street=nearestStreet(atlas,point,target?.road?target.name:undefined)??nearestStreet(atlas,point)!
  const close=Math.hypot(street.at[0]-point[0],street.at[1]-point[1])<=street.width*.5+1.55
  const spawn=inCity(point)&&(close||openGround)?point:street.at
  const name=target?.name??street.name
  const yaw=street.yaw
  return {name,entry:target?.entry??spawn,road:target?.road,spawn,pitch:.036,
    look:[spawn[0]-Math.sin(yaw),spawn[1]-Math.cos(yaw)],custom:true}
}

// Check after streaming the destination so parked vehicles, rails, trees
// and era-specific props are present. Sample outward in walking-size steps.
export function clearArrival(origin:Pair,clear:(p:Pair)=>boolean):Pair|undefined{
  if(inCity(origin)&&clear(origin))return origin
  for(let i=1;i<=28;i++)for(let j=0;j<16;j++){
    const a=j*Math.PI/8
    const p:Pair=[origin[0]+i*.38*Math.cos(a),origin[1]+i*.38*Math.sin(a)]
    if(inCity(p)&&clear(p))return p
  }
}
