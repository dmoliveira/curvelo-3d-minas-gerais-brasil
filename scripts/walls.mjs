// Compare the broad phase with a full oriented-box scan, including
// the negative coordinates used throughout the north of the city.
import assert from 'node:assert/strict'
import {Walls} from '../src/walls.ts'

const w=new Walls()
for(let i=0;i<472;i++){
  const a=i*2.399
  w.add(53*Math.sin(a),63*Math.cos(a*1.81),.12+i%18,.19+4*Math.sin(i)**2,a)
}
w.add(-58,-32,173.73,.08,-.793)
w.add(17,12,.11,109.53,.421)
function slow(x,z){
  for(const a of w.items){
    const u=x-a.x,v=z-a.z
    if(Math.abs(u*a.c-v*a.s)<a.w&&Math.abs(u*a.s+v*a.c)<a.d)return true
  }
  return false
}
let count=0
function check(x,z){
  assert.equal(w.blocked(x,z),slow(x,z),[x,z].join(','))
  count++
}
for(let i=-128;i<=128;i++)for(let j=-128;j<=128;j++)check(i*.75,j*.75)
for(const a of w.items)for(const k of [.999999,1.000001])for(const s of [-1,1]){
  check(a.x+s*k*(a.c*a.w+a.s*a.d),a.z+s*k*(-a.s*a.w+a.c*a.d))
}
const beds=new Walls()
const bank=[[0,0],[10,0],[10,9],[6,9],[6,4],[4,4],[4,9],[0,9]]
beds.enclose(bank)
assert(beds.blocked(3,8)&&beds.blocked(7,8))
assert(beds.blocked(5,3)&&!beds.blocked(5,5))
assert(!beds.blocked(-1,4))
console.log(count,'sweeps agree with full scan. Concave cutout remains accessible.')

// Approach a rotated landing head-on and along the edge, from either side.
for(const angle of [0,.212,-.218,1.29,Math.PI/2,2.392,Math.PI]){
  const rail=new Walls()
  rail.add(-112,732,3.04,.076,angle)
  const c=Math.cos(angle),s=Math.sin(angle)
  const at=(u,v)=>[-112+u*c+v*s,732-u*s+v*c]
  for(const side of [-1,1])for(const du of [-.083,0,.11]){
    const point=rail.slide(...at(0,.391*side),...at(du,.315*side))
    assert(Array.isArray(point)&&!rail.blocked(...point))
    const [x,z]=at(du,.358*side)
    assert(Math.hypot(point[0]-x,point[1]-z)<.00001)
  }
  assert.equal(rail.slide(...at(0,.62),...at(0,.53)),false)
  const corner=rail.slide(...at(1.853,.44),...at(1.82,.327))
  const [x,z]=at(1.82,.358)
  assert(!rail.blocked(...corner)&&Math.hypot(corner[0]-x,corner[1]-z)<.00001)
}
assert.equal(beds.slide(4.05,7,3.95,7),true)
console.log('Rotated rails preserve tangential speed and stop perpendicular approaches.')
