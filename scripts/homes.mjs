import assert from 'node:assert/strict'
import atlas from '../public/city/blocks.json' with {type:'json'}
import {outline,homeBays} from '../src/footprints.ts'
import {modelRoofs,shopByRoof} from '../src/placement.ts'
import {sectors,sectorAt} from '../src/grid.ts'

const roofs=new Map(Object.values(atlas.cells).flat().map(r=>[r[2],r]))
const byArea=Object.fromEntries(sectors.map(s=>[s.id,{roofs:0,entries:0,shared:0,redirected:0}]))
for(const [key,fronts] of Object.entries(atlas.homes)){
  const id=Number(key),row=roofs.get(id),points=outline(row)
  assert(['h','a'].includes(row[4])&&!modelRoofs.has(id)&&!shopByRoof.has(id)&&!atlas.fronts[key])
  assert(fronts.length>0&&new Set(fronts.map(f=>f[0])).size===fronts.length)
  let count=0
  for(const front of fronts){
    const [edge,...doors]=front
    assert(row[5].includes(edge)&&doors.length)
    const width=points[edge].distanceTo(points[(edge+1)%points.length])
    const bays=homeBays(width,front)
    let right=-width/2
    for(const [i,{x,door,span}] of bays.entries()){
      assert(Math.abs(x-span/2-right)<1e-6)
      assert(span/2-Math.abs(door)>=.9999,'door too close to corner on roof '+key)
      assert(Number.isInteger(doors[i])&&Math.abs(x+door+width/2-doors[i])<1e-6)
      assert(!i||doors[i]-doors[i-1]>=3)
      right+=span
      count++
    }
    assert(Math.abs(right-width/2)<1e-6)
  }
  const area=sectorAt(row[0]/100,row[1]/100)
  if(!area)continue
  const line=byArea[area.id]
  line.roofs++
  line.entries+=count
  if(count>1)line.shared++
  if(!fronts.some(([edge])=>edge===row[5][0]))line.redirected++
}
console.table(byArea)
const totals=Object.values(byArea).reduce((s,row)=>{
  for(const key in row)s[key]=(s[key]??0)+row[key]
  return s
},{})
assert(totals.roofs>2000&&totals.redirected>0)
console.log(totals)
