// Run directly with Node, without WebGL. Exercise a concave, closed
// outline on sloping ground, with another slab already in the buffer.
import assert from 'node:assert/strict'
import {Group,MeshStandardMaterial} from 'three'
import {Surface} from '../src/surface.ts'
import {FixedGround} from '../src/fixedGround.ts'

const outline=[[100,0],[1100,0],[1100,900],[800,900],[800,500],[100,500],[100,0]]
let calls=0
const ground=(x,z)=>{calls++;return x/8-z/16}
const s=new Surface()
s.grid(-1,0,1,1,0,0,ground)
const start=s.indices.length
s.patch(outline,ground,.03,1.1)
const count=s.indices.length-start,n=(s.vertices.length/3-4)
assert.equal(calls,4+n)
assert.ok(n<count/4,'Expected shared midpoints')
s.patch(outline,ground,.18,1.1)
assert.equal(s.indices.length,start+count*2)
assert.equal(calls,4+2*n)
const mesh=s.mesh(new MeshStandardMaterial())
let area=0
for(let i=start;i<start+count;i+=3){
  const [a,b,c]=s.indices.slice(i,i+3)
  const x=k=>s.vertices[3*k],z=k=>s.vertices[3*k+2]
  const det=(x(c)-x(a))*(z(b)-z(a))-(x(b)-x(a))*(z(c)-z(a))
  assert.ok(det>0)
  area+=det/2
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
    assert.ok(Math.hypot(x(u)-x(v),z(u)-z(v))<=1.1)
    assert.ok(mesh.geometry.attributes.normal.getY(u)>.98)
    assert.deepEqual(s.uv.slice(2*u,2*u+2),[x(u),-z(u)])
    assert.ok(u>=4&&u<n+4)
    assert.ok(Math.abs(s.vertices[3*(u+n)+1]-s.vertices[3*u+1]-.15)<1e-9)
  }
}
assert.equal(area,62)
const parent=new Group(),other=new Group()
const mat=new MeshStandardMaterial()
const fixed=new FixedGround({tar:mat,cement:mat,soil:mat,grass:mat,pitchGrass:mat})
let props=0
const build=({road,cement})=>{
  road.patch(outline,ground,.03,1.1)
  cement.grid(1,1,2,1,0,.18,ground)
  props++
}
fixed.draw(parent,'fork',build)
const block=parent.children[0],before=calls
assert.equal(block.children.length,2)
fixed.detach()
assert.equal(parent.children.length,0)
fixed.draw(other,'fork',build)
assert.equal(other.children[0],block)
assert.equal(calls,before)
assert.equal(props,2)
fixed.draw(other,'bridge',build)
assert.notEqual(other.children[1],block)
assert.equal(calls,before+n+4)
fixed.draw(other,'diamanteRow',({earth})=>earth.grid(1,1,2,1,0,0,ground))
const gravel=other.children[2].children[0].material
assert.notEqual(gravel,mat)
assert.equal(mat.normalScale.x,1)
assert.ok(gravel.normalScale.x<mat.normalScale.x)
fixed.detach()
assert.equal(other.children.length,0)
console.log('Paving · area, slope, normals, UVs, shared samples and reuse', {faces:count/3,samples:n})
