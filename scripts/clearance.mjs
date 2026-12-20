// Sample the van's oriented rectangle against the actual loaded scenery.
// The independent atlas check in traffic.mjs only tests the road edges.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'

const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:920,height:580}})
  await page.route('**/src/game.ts*',async route=>{
    const res=await route.fetch()
    await route.fulfill({response:res,body:await res.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(p){window.testGame=this;travel.call(this,p)}`})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.waitForSelector('#world')
  const probe=()=>page.evaluate(()=>{
    const g=window.testGame
    g.pause()
    const {routes}=g.city.traffic
    const issues=new Map()
    let margin=Infinity,poses=0
    // Remove the 32 cm reserved for the player from each collider.
    // Two rectangles overlap only if both pairs of axes overlap.
    function check(list,p,t){
      const a=.94,b=2.3
      for(const wall of list){
        const {x,z,c,s}=wall
        const u=x-p.x,v=z-p.z,w=wall.w-.32,d=wall.d-.32
        if(Math.abs(u)>w+d+4||Math.abs(v)>w+d+4)continue
        const co=Math.abs(t.x*s+t.z*c),si=Math.abs(t.x*c-t.z*s)
        const gap=Math.max(Math.abs(u*c-v*s)-w-a*co-b*si,Math.abs(u*s+v*c)-d-b*co-a*si,
          Math.abs(u*t.z-v*t.x)-a-w*co-d*si,Math.abs(u*t.x+v*t.z)-b-w*si-d*co)
        if(gap<.05)issues.set([x,z].join(),[x,z,w*2,d*2,p.x,p.z,gap].map(n=>+n.toFixed(2)))
        margin=Math.min(margin,gap)
      }
    }
    for(const {curve,length} of routes)for(let dist=0;dist<length;dist+=.25){
      const p=curve.getPointAt(dist/length),t=curve.getTangentAt(dist/length)
      g.city.update(p.x,p.z)
      check(g.city.walls.items,p,t)
      check(g.walls.items,p,t)
      poses++
    }
    return {era:g.era,circuits:routes.length,poses,margin,issues:Array.from(issues.values())}
  })
  for(const era of ['Hoje','1963']){
    if(era==='1963')await page.evaluate(()=>window.testGame.switchEra())
    const report=await probe()
    console.log(report)
    assert.equal(report.era,era)
    assert(report.circuits>=11)
    assert(report.poses>=31500)
    assert.deepEqual(report.issues,[])
  }
}finally{await browser.close()}
