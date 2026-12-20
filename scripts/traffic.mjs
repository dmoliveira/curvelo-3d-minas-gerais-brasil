import assert from 'node:assert/strict'
import {seteBikes} from '../src/jkPlan.ts'
import {basilicaFrame} from '../src/placement.ts'
import {roadProfile} from '../src/roads.ts'
import {cristinaBays} from '../src/idealPlan.ts'
import {felicioParking,wedgeNorth,wedgeSouth} from '../src/felicioPlan.ts'
import {taxiBikes,irineuBays} from '../src/dinizPlan.ts'
import {island} from '../src/centenaryPlan.ts'
import {centroTraffic} from '../src/traffic.ts'
import {avenueRoads} from '../src/avenueRoads.ts'
import source from '../public/city/streets.json' with {type:'json'}

const atlas=avenueRoads(source)

// Check the interpolated paths against the atlas, including the corners of
// the larger van on turns. The test uses the game's estimated street widths.
const {routes,managed}=centroTraffic(atlas)
const islands=atlas.plots.filter(([id])=>['w558563774','w558564710','w558564711'].includes(id))
  .map(([id,,ring])=>ring.map(([x,z])=>id==='w558563774'
    ?[127.3+(x/100-127.3)*1.23,-689.56+(z/100+689.56)*1.23]
    :[x/100,z/100]))
assert.equal(islands.length,3)
const segments=[]
for(const road of atlas.roads){
  const [,line,,id]=road,{w:width,direction}=roadProfile(road)
  for(let i=1;i<line.length;i++){
    if(!managed.has(`${id}:${i}`))continue
    const [a,b]=line[i-1],[c,d]=line[i]
    const u=(c-a)/100,v=(d-b)/100
    segments.push({x:a/100,z:b/100,u,v,width,id,direction,length2:u*u+v*v})
  }
}
function distance2(edge,x,z){
  const dx=x-edge.x,dz=z-edge.z
  const t=Math.min(1,Math.max(0,(dx*edge.u+dz*edge.v)/edge.length2))
  return (dx-t*edge.u)**2+(dz-t*edge.v)**2
}
// The street widths extend under the paving. Test the van envelope
// against the actual curb at the narrow south end of Praça Tiradentes.
function insideIsland(x,z,ring=island){
  let inRing=false
  for(let i=0;i<ring.length;i++){
    const [a,b]=ring[i],[u,v]=ring[(i+1)%ring.length]
    if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))inRing=!inRing
  }
  return inRing
}
// Test the van body against all parked vehicles. Looking at
// the centre of the moving car misses the tail when it swings out.
const corner=seteBikes.map(bike=>{
  const [x,z]=basilicaFrame.world(bike.x,bike.z)
  return {...bike,x,z,yaw:basilicaFrame.yaw+bike.yaw}
})
const parked=[...corner,...taxiBikes,...irineuBays,...felicioParking,...cristinaBays].map(({x,z,yaw,width,depth})=>({
  x,z,c:Math.cos(yaw),s:Math.sin(yaw),a:width/2,b:depth/2
}))
function clearOfParking(at,dir){
  if(at.z< -246||at.z> -123||at.x<70||at.x>163){
    if(at.z< -736||at.z> -705||at.x<228||at.x>258)return
  }
  for(const {x,z,c,s,a,b} of parked){
    const dx=x-at.x,dz=z-at.z
    if(Math.abs(dx)>6||Math.abs(dz)>6)continue
    const along=Math.abs(dir.x*s+dir.z*c),across=Math.abs(dir.x*c-dir.z*s)
    const gap=Math.max(
      Math.abs(dx*dir.x+dz*dir.z)-2.3-a*across-b*along,
      Math.abs(dx*dir.z-dz*dir.x)-.94-a*along-b*across,
      Math.abs(dx*c-dz*s)-a-2.3*across-.94*along,
      Math.abs(dx*s+dz*c)-b-2.3*along-.94*across
    )
    assert(gap>0,`Van intrudes ${(-gap).toFixed(3)} m on a parked vehicle at ${x}, ${z}`)
  }
}
let samples=0,clearance=Infinity
for(const {curve,length} of routes){
  for(let s=0;s<length;s+=.25){
    const at=curve.getPointAt(s/length),dir=curve.getTangentAt(s/length)
    clearOfParking(at,dir)
    // At a junction the nearest centreline may be the road being crossed.
    const aligned=segments.some(e=>{
      if(distance2(e,at.x,at.z)>e.width**2/4)return false
      const dot=(e.u*dir.x+e.v*dir.z)/Math.sqrt(e.length2)
      return (e.direction?dot:Math.abs(dot))>.35
    })
    assert(aligned,`Wrong direction or off the road at ${at.x}, ${at.z}`)
    for(const u of [-2.3,2.3])for(const v of [-.94,.94]){
      const x=at.x+u*dir.x+v*dir.z,z=at.z+u*dir.z-v*dir.x
      if(z> -715&&z< -680&&x>90&&x<135)for(const ring of islands)
        assert(!insideIsland(x,z,ring),`Van reaches the São Geraldo island at ${x}, ${z}`)
      if(z> -254&&z< -203)assert(!insideIsland(x,z),`Over the garden curb at ${x}, ${z}`)
      if(z> -198&&z< -187)for(const ring of [wedgeNorth,wedgeSouth])
        assert(!insideIsland(x,z,ring),`Van reaches the island by Monfarma at ${x}, ${z}`)
      let margin=-Infinity
      for(const e of segments)margin=Math.max(margin,e.width/2-Math.sqrt(distance2(e,x,z)))
      assert(margin>=0,`Off the road at ${x}, ${z}`)
      clearance=Math.min(clearance,margin)
    }
    samples++
  }
}
assert(samples>0)
console.log(`${routes.length} circuits · ${samples} poses · minimum corner clearance ${clearance.toFixed(3)} m`)

// Free-running traffic around São Geraldo. A shared period keeps cars
// entering from JK clear of the longer avenue and Rua Uberaba circuits.
// Use both axes of both vans, so opposite lanes can pass side by side.
const plaza=routes.slice(0,5),period=plaza[1].length/plaza[1].speed
for(const id of ['w144977701:8','w509884218:1','w261080655:3','w261097129:8','w261080669:1'])
  assert(managed.has(id),'Local U-turn left on '+id)
for(const {length,speed,cars} of plaza){
  const laps=period*speed*cars/length
  assert(Math.abs(laps-Math.round(laps))<1e-6,'Traffic drift at São Geraldo')
}
let gap=Infinity
for(let i=0;i<2400;i++){
  const vehicles=plaza.flatMap(({curve,length,phase,speed,cars},route)=>
    Array.from({length:cars},(_,j)=>{
      const t=(phase+j/cars+period*(i/2400)*speed/length)%1
      return {p:curve.getPointAt(t),d:curve.getTangentAt(t),route}
    }))
  for(const [j,{p,d,route}] of vehicles.entries()){
    if(route<3)continue
    for(let k=0;k<j;k++){
      const {p:q,d:e}=vehicles[k],x=p.x-q.x,z=p.z-q.z
      if(Math.abs(x)>9||Math.abs(z)>9)continue
      const c=Math.abs(d.dot(e)),s=Math.abs(d.x*e.z-d.z*e.x)
      const axis=(v)=>Math.max(Math.abs(x*v.x+z*v.z)-2.3*(1+c)-.94*s,
        Math.abs(x*v.z-z*v.x)-.94*(1+c)-2.3*s)
      gap=Math.min(gap,Math.max(axis(d),axis(e)))
    }
  }
}
assert(gap>.25,'JK vehicles overlap or pass too close with '+gap.toFixed(3)+' m')
console.log('JK traffic · one full cycle · minimum van gap '+gap.toFixed(3)+' m')
