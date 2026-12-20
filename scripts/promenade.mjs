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
    function sidewalk(lane,sign,start,end,limit,across=false){
      const point=(u,z)=>{
        const xy=across?[z,u]:[u,z]
        return lane.world?lane.world(...xy):xy
      }
      const curb=sign>0?lane.east:lane.west
      const count=Math.floor((limit-curb-.33)*8)+1
      const failures=[]
      let reached=Array(count).fill(true),lastGap=-Infinity
      for(let z=start;z<=end;z+=.125){
        if((z-start)%16===0)g.city.update(...point(lane.x(z),z))
        const open=Array.from({length:count},(_,i)=>{
          const x=lane.x(z)+sign*(curb+.33+i/8)
          const p=point(x,z)
          return !(g.walls.blocked(...p)||g.city.walls.blocked(...p))
        })
        reached=open.map((yes,i)=>yes&&reached[i])
        for(let i=1;i<count;i++)reached[i]||=open[i]&&reached[i-1]
        for(let i=count-2;i>=0;i--)reached[i]||=open[i]&&reached[i+1]
        if(!reached.some(Boolean)){
          if(z-lastGap>.25){
            failures.push([z,z])
            const reasons=new Set()
            for(let i=0;i<count;i++){
              const [x,v]=point(lane.x(z)+sign*(curb+.33+i/8),z)
              const a=g.walls.items.concat(g.city.walls.items).find(a=>Math.abs((x-a.x)*a.c-(v-a.z)*a.s)<a.w&&Math.abs((x-a.x)*a.s+(v-a.z)*a.c)<a.d)
              if(a)reasons.add([a.x,a.z,a.w,a.d].map(o=>o.toFixed(2)).join(' '))
            }
            console.log(z,...reasons)
          }
          else failures.at(-1)[1]=z
          lastGap=z
          reached=Array(count).fill(true)
        }
      }
      rows.push({side:across?(sign>0?'south':'north'):sign>0?'east':'west',start,end,failures})
    }
    for(const s of [-1,1]){
      sidewalk(galleryLane,s,-638,-563,s<0?7.81:10.98)
      sidewalk(marketLane,s,-551,-424,s<0?7.74:10.69)
    }
    const {hotelCurb}=await import('/src/busStop.ts')
    sidewalk({west:0,x:hotelCurb},-1,-426,-379,3.565)
    sidewalk({east:0,x:z=>z<marketLane.finish?marketLane.x(z)+marketLane.east:parkCurb.x(z)},1,-428,-403,2.718)
    // The two turns by the square need a sweep along X as well.
    sidewalk({west:0,x:u=>-387.805+(u-179.38)*.11679},-1,179.5,222.875,2.751,true)
    sidewalk({west:0,x:t=>223.45-(t+386.763)*.0871},-1,-400,-384,2.103)
    sidewalk({east:0,x:t=>231.47-(t+386.067)*.0871},1,-398,-384,2.218)
    sidewalk({west:0,x:u=>-381.298+(u-235.671)*.1041},-1,233,252,2.034,true)
    const eastPark={west:4.253,east:4.255,
      x:t=>t< -353.92?226.82-(t+378.15)*8.63/24.23:
           t< -316.14?218.19-(t+353.92)*13.46/37.78:t< -278.02?204.73-(t+316.14)*14.3/38.12:
           190.43-(t+278.02)*19.49/40.2}
    sidewalk(eastPark,1,-369,-242.5,5.82)
    const sica={west:4.255,x:u=>-237.82+(u-170.94)*28/88.57}
    sidewalk(sica,-1,178.31,233.85,5.672,true)
    const {curb,lot}=await import('/src/idealPlan.ts')
    sidewalk({west:0,x:curb,world:lot.world},-1,-24.035,26.55,5.275,true)
    const {southCurb,pharmacyCurb}=await import('/src/felicioPlan.ts')
    sidewalk({east:0,x:southCurb},1,77.53,139.335,2.951,true)
    sidewalk({west:0,x:pharmacyCurb},-1,-192,-171.5,2.407)
    const {felicioCurb,irineu}=await import('/src/dinizPlan.ts')
    sidewalk({west:0,x:felicioCurb},-1,105.123,138.822,2.588,true)
    sidewalk({west:0,x:()=>2.788,world:irineu.world},-1,.08,23.612,2.726,true)
    const {sica:turn}=await import('/src/sicaStreet.ts')
    // Use the facade axes here. The curb is recessed for the truck
    // and the two traffic lanes converge towards the south.
    sidewalk({east:4.025,x:()=>0,world:turn.world},1,6.771,44.66,6.361,true)
    sidewalk({east:3.205,x:()=>0,world:turn.world},1,7.394,48.066,6.483)
    // Both outside edges of the island narrow next to the signals.
    sidewalk({east:0,x:t=>149.92-(t+209.705)*.055},1,-248.311,-208.5,1.267)
    sidewalk({west:0,x:t=>t< -231.261?164.304-(t+231.261)*.447:
      t< -222.708?161.349-(t+222.708)*.3455:161.349-(t+222.708)*.372},-1,-248.309,-212.892,1.28)
    sidewalk(eastPark,-1,-368,-320,7.28)
    const {westLane,southWalk}=await import('/src/westPark.ts')
    sidewalk(westLane,-1,-365.85,-237.95,5.496)
    sidewalk(westLane,1,-367.75,-319,6.652)
    sidewalk(westLane,1,-311,-259,5.88)
    const {churchCurb}=await import('/src/churchPaving.ts')
    sidewalk({west:0,x:churchCurb},-1,-310,-266,3.71)
    sidewalk({west:0,x:u=>-255.566-(u-156.59)*.0583},-1,156.85,176.22,2.163,true)
    sidewalk({east:0,x:u=>-258.451+(u-130)*.071},1,125,146,1.723,true)
    sidewalk({west:4.596,x:u=>-260.83+(u-114.3)*26.38/23.54},-1,118,137.8,7.456,true)
    sidewalk(southWalk,1,109,148,4.897,true)
    // Keep the garden's two promenades open, including the seats
    // and trees at the end of each path by the Travessa.
    sidewalk({east:0,x:t=>169.342-(t+321.1)*.054},1,-363,-318,3.968)
    sidewalk({east:0,x:t=>185.379-(t+324.1)*.051},1,-328,-318,3.294)
    const {jkKerb,jkSouth}=await import('/src/jkPlan.ts')
    const {matrizFrame:f,basilicaFrame}=await import('/src/placement.ts')
    const {towerDoor}=await import('/src/matrizPlan.ts')
    for(const era of ['Hoje','1963']){
      if(era!==g.era)g.switchEra()
      let walks=0
      for(const p of [[116,-720],[168,-729],[215,-736],[236,-729],[203,-760],[142,-602],[155,-471],[173,-350],[211,-323],[159,-283],[167,-256],[131,-216]]){
        g.city.update(...p)
        g.life.populate(p)
        for(const actor of g.life.actors){
          if(actor.kind!=='person')continue
          const {from:[x,z],to:[u,v],length}=actor
          const n=Math.ceil(length/.059)
          for(let i=0;i<=n;i++){
            const a=x+(u-x)*i/n,c=z+(v-z)*i/n
            if(era==='Hoje'){
              const [e,s]=basilicaFrame.local(a,c)
              if(e>25&&e<112&&s>jkKerb(e)+.16&&s<jkSouth(e)-.16)
                throw new Error('Pedestrian in a JK traffic lane at '+[e,s])
            }
            if(g.city.walls.blocked(a,c)||g.walls.blocked(a,c))
              throw new Error('Pedestrian walks through scenery in '+era+' at '+[a,c])
          }
          walks++
        }
      }
      if(walks<6)throw new Error('No pedestrian coverage')
      console.log(era+' · '+walks+' unobstructed pedestrian paths')
      // One slow render frame covers 1.8975 m at sprint speed. Stop at
      // the east wall but cross the full distance in the open aisle.
      g.city.update(f.east,f.south)
      g.pace=2
      g.keys.add('KeyW')
      g.yaw=f.yaw-Math.PI/2
      for(const [u,v,open] of [[-10.116,3.638,false],[-2.41,towerDoor.v,true]]){
        g.position=f.world(u,v)
        g.step(.115)
        const [stop]=f.local(...g.position)
        if(open?Math.abs(stop-u-16.5*.115)>.001:stop> -9.24||stop<u+.15)
          throw new Error('Unexpected sprint distance at '+[u,v,stop])
      }
      g.keys.clear()
      g.pace=0
    }
    return rows
  })
  for(const {side,start,end,failures} of results)
    console.log(side,start,end,failures.length?failures:'connected')
  for(const {side,start,failures} of results)assert.deepEqual(failures,[],side+' walk from '+start)
}finally{await browser.close()}
