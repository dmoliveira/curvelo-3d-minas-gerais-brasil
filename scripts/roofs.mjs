import assert from 'node:assert/strict'
import {ShapeUtils} from 'three'
import {Roofs} from '../src/roofs.ts'
import {outline,profile,streetRecord} from '../src/footprints.ts'
import atlas from '../public/city/blocks.json' with {type:'json'}

// Render each roof independently, including concave corners and the
// centimetre-quantized ridge nodes. No aerial imagery is needed for this.
let plans=0,eligible=0,triangles=0
for(const row of Object.values(atlas.cells).flat()){
  const [x,z,id]=row,plan=atlas.hips[id],points=outline(row)
  const mesh=new Roofs(true)
  const revised=streetRecord(row)
  if(revised!==row){
    const corrected=new Roofs(true)
    assert.equal(corrected.cover(outline(revised),10,2.4,x,z,id,true,plan),0)
    assert(corrected.vertices.every(Number.isFinite))
  }
  const rise=mesh.cover(points,10,2.4,x,z,id,false,plan)
  const {vertices,uv}=mesh
  if(plan){
    assert.equal(plan[1].length,points.length)
    assert(rise>0)
    plans++
    const {shop,shed,floors}=profile(row,true)
    if(!shop&&!shed&&floors<=2)eligible++
  }
  assert(uv.every(Number.isFinite))
  assert.equal(uv.length*3,vertices.length*2)
  assert.equal(mesh.colors.length,vertices.length)
  let area=0
  for(let j=0;j<vertices.length;j+=9){
    const [a,h,b,c,k,d,e,l,f]=vertices.slice(j,j+9)
    const projected=((d-b)*(e-a)-(c-a)*(f-b))/2
    assert(projected>0,'reversed roof plane on '+id)
    for(const level of [h,k,l])assert(level>=10-rise&&level<=10)
    area+=projected
    triangles++
  }
  assert(Math.abs(area+ShapeUtils.area(points))<.00001,'roof area mismatch on '+id)
  mesh.cover(points,8,-1,x,z,id,true,plan)
  mesh.cover(points,8,1,x,z,id,true,plan)
  assert.equal(mesh.colors.length,vertices.length)
  assert(vertices.every(Number.isFinite))
}
assert(plans>5100)
console.log({plans,eligible,triangles})
