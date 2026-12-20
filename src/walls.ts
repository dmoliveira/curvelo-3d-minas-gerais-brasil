import type {Pair} from './places'

type Wall={x:number,z:number,w:number,d:number,c:number,s:number}
type Boundary={west:number,east:number,north:number,south:number,ring:Pair[]}

const tile=(x:number)=>Math.floor(x/12)
const key=(u:number,v:number)=>u+v*65536

export class Walls {
  items:Wall[]=[]
  private tiles=new Map<number,Wall[]>()
  private closed:Boundary[]=[]
  add(x:number,z:number,width:number,depth:number,angle=0){
    const w=width/2+.32,d=depth/2+.32,c=Math.cos(angle),s=Math.sin(angle)
    const wall={x,z,w,d,c,s}
    this.items.push(wall)
    // Index the entire rotated wall including the 32 cm walking radius.
    // A query needs just one bucket, even along a diagonal street.
    // Allow an extra 8 cm on each local axis for pedestrian path sampling.
    const dx=Math.abs(c)*w+Math.abs(s)*d+.114,dz=Math.abs(s)*w+Math.abs(c)*d+.114
    for(let u=tile(x-dx);u<=tile(x+dx);u++){
      for(let v=tile(z-dz);v<=tile(z+dz);v++){
        const index=key(u,v),list=this.tiles.get(index)
        if(list)list.push(wall)
        else this.tiles.set(index,[wall])
      }
    }
  }
  // Narrow edging keeps a walker out but a pin can land right inside
  // an enclosed bank. Reject the full planting polygon for both cases.
  enclose(ring:Pair[]){
    const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
    this.closed.push({west:Math.min(...xs),east:Math.max(...xs),north:Math.min(...zs),south:Math.max(...zs),ring})
  }
  blocked(x:number,z:number,passing=false){
    return !!this.contact(x,z,passing)
  }
  private contact(x:number,z:number,passing=false){
    const pad=passing?.08:0
    const list=this.tiles.get(key(tile(x),tile(z)))
    if(list)for(const a of list){
      const dx=x-a.x,dz=z-a.z
      if(Math.abs(dx*a.c-dz*a.s)<a.w+pad&&Math.abs(dx*a.s+dz*a.c)<a.d+pad)return a
    }
    for(const {west,east,north,south,ring} of this.closed){
      if(x<west||x>east||z<north||z>south)continue
      let inside=false
      for(let j=0,i=ring.length-1;j<ring.length;i=j++){
        const [a,c]=ring[i],[u,v]=ring[j]
        if((c>z)!==(v>z)&&x<a+(u-a)*(z-c)/(v-c))inside=!inside
      }
      if(inside)return true
    }
    return false
  }
  // Sweep in substeps shorter than the walking radius. If a proposed
  // point enters a wall, remove just the penetration along its normal.
  // A perpendicular approach to a rotated rail should stop at the rail.
  // Moving diagonally along it should retain all tangential motion.
  slide(x:number,z:number,u:number,v:number):Pair|boolean{
    const a=this.contact(u,v)
    if(!a||a===true)return a
    const dx=x-a.x,dz=z-a.z,du=u-a.x,dv=v-a.z
    const startX=dx*a.c-dz*a.s,startZ=dx*a.s+dz*a.c
    const endX=du*a.c-dv*a.s,endZ=du*a.s+dv*a.c
    // At an outside corner the last slab entered is the face we hit.
    const t=(p:number,q:number,r:number)=>Math.abs(p)<r?-1:(Math.abs(p)-r)/Math.abs(p-q)
    const tx=t(startX,endX,a.w),tz=t(startZ,endZ,a.d)
    if(tx<0&&tz<0)return true
    if(tx>tz){
      const excess=endX-Math.sign(startX)*(a.w+.000001)
      return [u-excess*a.c,v+excess*a.s]
    }
    const excess=endZ-Math.sign(startZ)*(a.d+.000001)
    return [u-excess*a.s,v-excess*a.c]
  }
}
