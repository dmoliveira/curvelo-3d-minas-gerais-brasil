// Use the same 25 areas as the player map. Render actual street arrivals,
// then sample further points independently of the marker or camera heading.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import atlas from '../public/city/blocks.json' with {type:'json'}
import streets from '../public/city/streets.json' with {type:'json'}
import {sectors,sectorAt,cellWidth,cellHeight,west,north,east,south} from '../src/grid.ts'

const url=process.argv[2]??'http://127.0.0.1:5173/'
await mkdir('artifacts/grid',{recursive:true})
const stats=new Map(sectors.map(({id})=>[id,{id,roofs:0,heights:0,fronts:0,trees:0,ways:new Set(),samples:[]}]))
assert.equal(sectorAt(west,north).id,'A1')
assert.equal(sectorAt(east,south).id,'E5')
assert(!sectorAt(west-1,north))
const area=(x,z)=>stats.get(sectorAt(x,z)?.id)
let fringe=0
for(const [x,z,,h,,fronts] of Object.values(atlas.cells).flat()){
  const cell=area(x/100,z/100)
  if(!cell){fringe++;continue}
  cell.roofs++
  if(h)cell.heights++
  if(fronts.length)cell.fronts++
}
for(const [x,z] of Object.values(atlas.canopy).flat())area(x+.5,z+.5).trees++
for(const [width,path,name,id] of streets.roads){
  for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[a,b]=path[i]
    const n=Math.ceil(Math.hypot(a-x,b-z)/800)
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,px=(x+(a-x)*t)/100,pz=(z+(b-z)*t)/100
      const cell=area(px,pz)
      if(!cell)continue
      cell.ways.add(id)
      if(width>=4)cell.samples.push([px,pz])
    }
  }
}
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:960,height:540}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/src/game.ts*',async route=>{
    const res=await route.fetch()
    await route.fulfill({response:res,body:await res.text()+
      '\nconst original=Game.prototype.travel;Game.prototype.travel=function(i){window.testGame=this;original.call(this,i)}'})
  })
  await page.goto(url)
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  await page.addStyleTag({content:'#hint,#interact{display:none!important}'})
  const coverage=await page.evaluate(async()=>{
    const game=window.testGame
    const {default:data}=await import('/src/streets.json')
    const {roadProfile}=await import('/src/roads.ts')
    const roads=game.city.atlas.roads
    const directed=roads.filter(r=>roadProfile(r).direction)
    const works=roads.filter(r=>roadProfile(r).works)
    if(game.city.links.some(l=>(l.works&&(!l.dirt||l.localTraffic))||(l.oneway&&l.localTraffic)))
      throw Error('Incompatible road or traffic mode')
    if(!data.oneway.every(id=>directed.some(r=>r[3]===id)))throw Error('Missing directed road')
    return [directed.length,works.length]
  })
  // The one-way at Viriato has one source geometry and two signed streets.
  assert.deepEqual(coverage,[289,12])
  const report=[]
  for(const {id,x,z} of sectors){
    const {samples,ways,...row}=stats.get(id)
    assert(samples.length,id+' needs a walkable sample')
    const probes=[]
    for(const dx of [.25,.5,.75])for(const dz of [.25,.5,.75]){
      const target=[x+cellWidth*dx,z+cellHeight*dz]
      const score=([u,v])=>(u-target[0])**2+(v-target[1])**2
      const closest=samples.reduce((a,b)=>score(a)<score(b)?a:b)
      if(!probes.includes(closest))probes.push(closest)
    }
    const result=await page.evaluate(async({probes})=>{
      const game=window.testGame
      const {pin}=await import('/src/arrivals.ts')
      game.pause()
      const saved=[]
      for(const at of probes){
        const view=pin(game.city.atlas,at,false)
        game.travel(view)
        const [u,v]=game.position
        if(!view.custom||game.walls.blocked(u,v)||game.city.walls.blocked(u,v)||game.city.lakes.some(l=>l.bank(u,v)<=0))
          throw Error('Blocked spot '+at)
        saved.push({at:[u,v],delta:Math.hypot(u-at[0],v-at[1]),name:view.name})
      }
      const middle=probes[Math.floor(probes.length/2)]
      const scene=pin(game.city.atlas,middle,false)
      game.travel({...scene,pitch:.064})
      game.resume()
      for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)
      game.pause()
      return {saved,street:scene.name}
    },{probes})
    assert(result.saved.every(p=>sectorAt(...p.at)?.id===id),id+' arrival outside area')
    const shifts=result.saved.filter(p=>p.delta>.1).length
    const filename='artifacts/grid/'+id+'.jpg'
    await page.screenshot({path:filename,quality:89})
    console.log(id,row.roofs,result.street,probes.length,shifts)
    report.push({...row,ways:ways.size,street:result.street,positions:result.saved,shifts})
  }
  assert.deepEqual(errors,[])
  await writeFile('artifacts/grid/results.json',JSON.stringify({report,fringe},null,2))
  console.log(report.length,'sectors',report.reduce((n,r)=>n+r.positions.length,0),'landings',fringe,'fringe roofs')
}finally{await browser.close()}
