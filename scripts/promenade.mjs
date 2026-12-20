// This checks the sidewalk, not just the polyline down the carriageway.
// Run against Vite. The production build exposes no debug handles.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'

const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1152,height:720}})
  page.setDefaultTimeout(60000)
  page.on('console',msg=>{if(msg.type()==='log')console.log(msg.text())})
  await page.route('**/src/game.ts*',async route=>{
    const res=await route.fetch()
    await route.fulfill({response:res,body:await res.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(p){window.testGame=this;window.THREE=T;travel.call(this,p)}`})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  const results=await page.evaluate(async()=>{
    const g=window.testGame
    g.pause()
    const {marketLane,parkCurb}=await import('/src/marketStreet.ts')
    const {galleryLane}=await import('/src/pedroStreet.ts')
    const rows=[]
    // Sweep a grid at 12.5 cm intervals. A clear position must be
    // reachable from the preceding row, allowing sidesteps along it.
    // The foot radius in Walls also keeps the camera clear of trunks.
    function sidewalk(lane,sign,start,end,limit){
      const curb=sign>0?lane.east:lane.west
      const count=Math.floor((limit-curb-.33)*8)+1
      const failures=[]
      let reached=Array(count).fill(true),lastGap=-Infinity
      for(let z=start;z<=end;z+=.125){
        if((z-start)%16===0)g.city.update(lane.x(z),z)
        const open=Array.from({length:count},(_,i)=>{
          const x=lane.x(z)+sign*(curb+.33+i/8)
          return !(g.walls.blocked(x,z)||g.city.walls.blocked(x,z))
        })
        reached=open.map((yes,i)=>yes&&reached[i])
        for(let i=1;i<count;i++)reached[i]||=open[i]&&reached[i-1]
        for(let i=count-2;i>=0;i--)reached[i]||=open[i]&&reached[i+1]
        if(!reached.some(Boolean)){
          if(z-lastGap>.25){
            failures.push([z,z])
            const reasons=new Set()
            for(let i=0;i<count;i++){
              const x=lane.x(z)+sign*(curb+.33+i/8)
              const a=g.walls.items.concat(g.city.walls.items).find(a=>Math.abs((x-a.x)*a.c-(z-a.z)*a.s)<a.w&&Math.abs((x-a.x)*a.s+(z-a.z)*a.c)<a.d)
              if(a)reasons.add([a.x,a.z,a.w,a.d].map(o=>o.toFixed(2)).join(' '))
            }
            console.log(z,...reasons)
          }
          else failures.at(-1)[1]=z
          lastGap=z
          reached=Array(count).fill(true)
        }
      }
      rows.push({side:sign>0?'east':'west',start,end,failures})
    }
    for(const s of [-1,1]){
      sidewalk(galleryLane,s,-638,-563,s<0?7.81:10.98)
      sidewalk(marketLane,s,-551,-424,s<0?7.74:10.69)
    }
    const {hotelCurb}=await import('/src/busStop.ts')
    sidewalk({west:0,x:hotelCurb},-1,-426,-379,3.565)
    sidewalk({east:0,x:z=>z<marketLane.finish?marketLane.x(z)+marketLane.east:parkCurb.x(z)},1,-428,-403,2.718)
    return rows
  })
  for(const {side,start,end,failures} of results)
    console.log(side,start,end,failures.length?failures:'connected')
  for(const {side,start,failures} of results)assert.deepEqual(failures,[],side+' walk from '+start)
}finally{await browser.close()}
