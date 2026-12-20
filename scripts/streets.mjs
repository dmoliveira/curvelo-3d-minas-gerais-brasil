// Supplement the street handoff with nodes and highway status from the
// OSM API map response used in compare-grid.mjs. See SOURCES.md (ODbL).
import {readFile,writeFile} from 'node:fs/promises'
import {sectorAt} from '../src/grid.ts'
import atlas from '../public/city/streets.json' with {type:'json'}

const raw=JSON.parse(await readFile(process.argv[2],'utf8'))
const nodes=new Map(),construction=[],masts=[],roundabouts=[]
const roads=new Set(atlas.roads.map(r=>r[3]))
for(const {type,id,tags,lon,lat} of raw.elements){
  if(type==='way'&&tags?.highway==='construction'&&roads.has('w'+id))construction.push('w'+id)
  if(type!=='node')continue
  const point=[Math.round((lon+44.43)*10545000)/100,Math.round((-18.755-lat)*11070000)/100]
  nodes.set(id,point)
  if(!sectorAt(...point))continue
  if(tags?.man_made==='tower'&&tags['tower:type']==='communication')masts.push(point)
  if(tags?.highway==='mini_roundabout')roundabouts.push(point)
}
const route=raw.elements.find(e=>e.type==='way'&&e.id===572938825&&e.tags?.power==='line')
if(!route)throw Error('Missing Curvelo line in OSM response')
const towers=route.nodes.map(id=>nodes.get(id))
const inside=towers.map(p=>!!sectorAt(...p))
// Street views on the two avenues show poles on the median. The two
// road traces and the power way can differ by several metres. Only centre
// a support when both separate carriageways are close and run alongside it.
function median([x,z],before,after){
  if(!before||!after)return [x,z]
  const dx=after[0]-before[0],dz=after[1]-before[1]
  const nearest=id=>{
    const path=atlas.roads.find(r=>r[3]===id)[1]
    let best=14,hit
    for(let j=1;j<path.length;j++){
      const p=path[j-1][0]/100,q=path[j-1][1]/100
      const u=path[j][0]/100-p,v=path[j][1]/100-q
      if(Math.abs(dx*u+dz*v)<.91*Math.hypot(dx,dz)*Math.hypot(u,v))continue
      const t=Math.min(1,Math.max(0,((x-p)*u+(z-q)*v)/(u*u+v*v)))
      const a=p+t*u,c=q+t*v,d=Math.hypot(a-x,c-z)
      if(d<best){best=d;hit=[a,c]}
    }
    return hit
  }
  for(const [first,second] of [['w128334741','w509922093'],['w123296190','w123296192']]){
    const a=nearest(first),b=nearest(second)
    if(!a||!b)continue
    const point=a.map((n,i)=>Math.round((n+b[i])*50)/100)
    const shift=Math.hypot(x-point[0],z-point[1])
    if(shift>7.5)continue
    console.log('Median',first,shift.toFixed(2))
    return point
  }
  return [x,z]
}
const line=towers.map((p,i)=>inside[i]?median(p,towers[i-1],towers[i+1]):p)
  .filter((_,i)=>inside[i-1]||inside[i]||inside[i+1])
if(!line.length||!construction.length)throw Error('Incomplete extract')
// Clipped segments can start between OSM nodes. Check each midpoint
// against the source segment, including its orientation, before tagging.
const ways=new Map(raw.elements.filter(e=>e.type==='way').map(e=>['w'+e.id,e]))
const oneway=new Set()
for(const [,path,,id,,existing] of atlas.roads){
  const source=ways.get(id)
  if(!source?.tags?.highway)throw Error('Source map must also cover the outer road ends. Missing '+id)
  if(existing||!(['yes','1','true','-1'].includes(source.tags.oneway)||
    source.tags.junction==='roundabout'&&source.tags.oneway!=='no'))continue
  const points=source.nodes.map(n=>nodes.get(n))
  for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[a,b]=path[i]
    if(Math.hypot(x-a,z-b)<3)continue
    const ok=points.slice(1).some(([u,v],j)=>{
      const [p,q]=points[j],dx=u-p,dz=v-q
      if((source.tags.oneway==='-1'?-1:1)*(dx*(a-x)+dz*(b-z))<=0)return false
      const rx=(x+a)/200-p,rz=(z+b)/200-q
      const t=Math.min(1,Math.max(0,(rx*dx+rz*dz)/(dx*dx+dz*dz)))
      return Math.hypot(rx-dx*t,rz-dz*t)<.025
    })
    if(!ok)throw Error('Check orientation of '+id)
  }
  oneway.add(id)
}
const data={line,masts,roundabouts,construction,oneway:[...oneway]}
console.log(oneway.size,'additional directed ways')
await writeFile('src/streets.json',JSON.stringify(data,null,2)+'\n')
console.log('In bounds',inside.filter(Boolean).length,'towers',masts.length,'masts',roundabouts.length,'roundabouts',construction.length,'roads under construction')
