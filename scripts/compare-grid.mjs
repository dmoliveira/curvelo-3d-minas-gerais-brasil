// Compare same-ID centre lines in both directions. The atlas sometimes
// clips a way into several pieces. Never join the resulting endpoints.
import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {sectorAt,sectors} from '../src/grid.ts'
import {roadProfile} from '../src/roads.ts'
import streets from '../public/city/streets.json' with {type:'json'}

const raw=JSON.parse(await readFile(process.argv[2],'utf8'))
const nodes=new Map(),osm=new Map(),game=new Map()
for(const e of raw.elements)if(e.type==='node')
  nodes.set(e.id,[(e.lon+44.43)*105450,(-18.755-e.lat)*110700])
for(const e of raw.elements)if(e.type==='way'&&e.tags?.highway)
  osm.set('w'+e.id,[e.nodes.map(id=>nodes.get(id))])
// Check the complete runtime profile. Directions can be delivered by
// the base map or the later street survey. Verify the vector as well
// as the presence of an arrow on each clipped piece of one-way road.
const tags=new Map(raw.elements.filter(e=>e.type==='way').map(e=>['w'+e.id,e.tags]))
let directed=0
for(const road of streets.roads){
  const [,line,,id]=road,source=tags.get(id)
  assert(source?.highway,'Missing source way '+id)
  const oneWay=['1','yes','true','-1'].includes(source.oneway)||source.junction==='roundabout'&&source.oneway!=='no'
  assert.equal(!!roadProfile(road).direction,oneWay,'Traffic direction flag on '+id)
  if(oneWay){
    directed++
    const path=osm.get(id)[0],sign=source.oneway==='-1'?-1:1
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[a,b]=line[i]
      if(Math.hypot(a-x,b-z)<3)continue
      const positive=path.slice(1).some(([u,v],j)=>{
        const [p,q]=path[j],dx=u-p,dz=v-q
        if(sign*((a-x)*dx+(b-z)*dz)<=0)return false
        const rx=(a+x)/200-p,rz=(b+z)/200-q
        const t=Math.max(0,Math.min(1,(rx*dx+rz*dz)/(dx*dx+dz*dz)))
        return Math.hypot(rx-t*dx,rz-t*dz)<.025
      })
      assert(positive,'Reversed or misplaced segment '+i+' of '+id)
    }
  }
  if(!game.has(id))game.set(id,[])
  game.get(id).push(line.map(([x,z])=>[x/100,z/100]))
}
function nearest(paths,x,z){
  let error=Infinity
  for(const line of paths??[])for(let i=1;i<line.length;i++){
    const [u,v]=line[i-1],dx=line[i][0]-u,dz=line[i][1]-v
    const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
    error=Math.min(error,Math.hypot(x-u-t*dx,z-v-t*dz))
  }
  return error
}
const result=new Map(sectors.map(({id})=>[id,{checks:0,max:0,ways:new Set(),failures:new Set()}]))
for(const [source,other] of [[osm,game],[game,osm]]){
  for(const [id,paths] of source)for(const line of paths)for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],dx=line[i][0]-x,dz=line[i][1]-z
    const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/2))
    for(let j=0;j<=n;j++){
      const u=x+dx*j/n,v=z+dz*j/n
      const cell=result.get(sectorAt(u,v)?.id)
      if(!cell)continue
      const distance=nearest(other.get(id),u,v)
      cell.checks++
      cell.ways.add(id)
      cell.max=Math.max(cell.max,distance)
      if(distance>.1)cell.failures.add(id)
    }
  }
}
console.log(directed,'directed sections in',streets.roads.length,'road records')
const {report,fringe}=JSON.parse(await readFile('artifacts/grid/results.json','utf8'))
const lines=[]
for(const {id,roofs,heights,fronts,trees,positions,shifts} of report){
  const {checks,max,ways,failures}=result.get(id)
  assert(checks&&positions.length)
  console.log(id,ways.size,checks,max.toFixed(3),...failures)
  if(failures.size)process.exitCode=1
  lines.push('| '+[id,ways.size,checks,max.toFixed(3),roofs,heights,fronts,trees,positions.length,shifts].join(' | ')+' |')
}
assert.equal(lines.length,sectors.length)
if(!process.exitCode){
  await writeFile('artifacts/grid/table.md',lines.join('\n')+'\n')
  console.log(fringe,'additional buildings beyond the walking limits')
}
