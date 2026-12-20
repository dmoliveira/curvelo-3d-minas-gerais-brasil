// Inspect a matched residential wall in each grid area. Use the Vite server.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {sectorAt,sectors} from '../src/grid.ts'
const root='artifacts/frontages'
await mkdir(root,{recursive:true})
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
  await page.goto(process.argv[2]??'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  await page.addStyleTag({content:'#hud,.utilities,footer{display:none!important}'})
  const views=await page.evaluate(async()=>{
    const {nearestStreet}=await import('/src/arrivals.ts')
    const {sectorAt}=await import('/src/grid.ts')
    const {outline}=await import('/src/footprints.ts')
    const g=window.testGame,blocks=g.city.blocks
    g.pause()
    const views=new Map()
    for(const row of Object.values(blocks.cells).flat()){
      const match=blocks.homes[row[2]]
      if(!match)continue
      const area=sectorAt(row[0]/100,row[1]/100)
      if(!area)continue
      for(const [edge,...doors] of match){
        const p=outline(row),a=p[edge],b=p[(edge+1)%p.length],len=a.distanceTo(b)
        const look=a.clone().lerp(b,.5).toArray()
        const {at:spawn,name}=nearestStreet(g.city.atlas,look)
        const dx=spawn[0]-look[0],dz=spawn[1]-look[1],d=Math.hypot(dx,dz)
        const facing=((b.x-a.x)*dz-(b.y-a.y)*dx)/(d*len)
        if(!(facing>.8)||sectorAt(...spawn)?.id!==area.id)continue
        const score=2*Math.abs(len/d-1.33)+Math.abs(d-12)/8+(1-facing)*3-Math.min(2,doors.length)
        if(score<(views.get(area.id)?.score??Infinity))
          views.set(area.id,{look,score,roof:row[2],spawn,name})
      }
    }
    return Object.fromEntries(views)
  })
  for(const {id} of sectors){
    const view=views[id]
    assert(view,'Missing street view for '+id)
    const {pos,name}=await page.evaluate(async scene=>{
      const g=window.testGame
      g.travel({...scene,entry:scene.look,custom:true,pitch:.078})
      g.resume()
      for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)
      g.pause()
      if(g.walls.blocked(...g.position)||g.city.walls.blocked(...g.position))throw Error('Blocked view')
      return {pos:g.position,name:scene.name}
    },view)
    assert.equal(sectorAt(...pos)?.id,id)
    await page.screenshot({path:root+'/'+id+'.jpg',quality:90})
    console.log(id,view.roof,name)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
