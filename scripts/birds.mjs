import {Flock} from '../src/birds.ts'
import {Vector3} from 'three'
import assert from 'node:assert/strict'

for(const random of [0,.36,.97]){
  const flock=new Flock(()=>random),camera=new Vector3(150,20,-112)
  const {mesh}=flock
  flock.update(15,camera,0,false)
  assert(!mesh.visible)
  flock.update(1,camera,0,true)
  assert(!mesh.visible)
  flock.update(8,camera,0,true)
  const {position,color}=mesh.geometry.attributes
  assert(mesh.visible)
  assert.equal(mesh.geometry.drawRange.count,(3+Math.floor(random*5))*19*3)
  assert.equal(position.count,color.count)
  assert(position.array.every(Number.isFinite))
  const before=position.array.slice(),origin=mesh.position.clone()
  const angle=mesh.rotation.y
  flock.update(.1,camera.clone().addScalar(4),1.8,true)
  assert.notDeepEqual(position.array,before)
  assert(mesh.position.equals(origin))
  assert.equal(mesh.rotation.y,angle)
  flock.update(.1,camera,0,false)
  assert(!mesh.visible)
  flock.update(.1,camera,0,true)
  assert(mesh.visible)
  flock.update(20,camera,0,true)
  assert(!mesh.visible)
  flock.update(10,camera,0,true)
  assert(!mesh.visible)
  flock.update(8+32*random,camera,0,true)
  assert(mesh.visible)
  flock.update(.1,camera.clone().addScalar(500),0,true)
  assert(!mesh.visible)
}
console.log('Daylight passes, world-space flight, weather, pauses and travel OK')
