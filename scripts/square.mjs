// Use the real controller in the streamed square, including the thinner
// inner rails. An avatar should be able to ascend, turn, cross and descend.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(i){window.testGame=this;travel.call(this,i)}`})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  const result=await page.evaluate(async()=>{
    const g=window.testGame
    g.pause()
    const {cartography}=await import('/src/cartography.ts')
    const {altarFrame:f,plazaViews,streetFrame}=await import('/src/placement.ts')
    const {insideEntry,entryFloor,openShops}=await import('/src/entries.ts')
    const {frame:shop}=streetFrame(16663,3)
    const patio=plazaViews.find(v=>v.name==='Pátio da Secretaria')
    const {courtWall,diagonal,portal,uberaba,imageSeat,seedlings,seats,squareTrees,northPoles,northPlots}=await import('/src/plazaRows.ts')
    const {rise,squareTables}=await import('/src/raised.ts')
    const {arcade,deck,lane,parkObstacles,stageBarriers}=await import('/src/plazaPlan.ts')
    const map=cartography(g.city.atlas,g.city.blocks)
    const local=()=>f.local(...g.position)
    const clear=p=>!g.walls.blocked(...p)&&!g.city.walls.blocked(...p)&&!map.obstructed(p)
    const level=p=>g.city.streetLevel(...p)-g.city.ground(...f.world(0,deck.start))
    const check=(test,msg)=>{if(!test)throw Error(msg+' at '+local().join(', '))}
    const linked=g.sights.find(p=>p.name===plazaViews[1].name)
    check(linked,'Ramp missing from map')
    g.travel(linked)
    for(const [x,z] of stageBarriers){
      const p=f.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Missing barrier '+[x,z])
    }
    for(const s of [-1,1]){
      let last=level(f.world(s*lane,deck.start))
      for(let i=0;i<=112;i++){
        const p=f.world(s*lane,deck.start-i*.1),h=level(p)
        check(clear(p)&&map.openSpace(p)&&h>=last-1e-6&&h-last<.02,'Ramp '+s+' at '+p)
        last=h
      }
      check(Math.abs(last-deck.rise)<.001,'Landing height')
    }
    for(const [f,x,z] of [...seats,...squareTrees,[portal,...imageSeat],...seedlings.map(p=>[uberaba,...p])]){
      const p=f.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Furniture '+p)
    }
    for(const [x,z] of [...northPoles,...northPlots]){
      const p=uberaba.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Street furniture '+p)
    }
    // Walk between the whitewashed poles and the closed gates, without
    // drifting out onto the carriageway, even at the longest sprint step.
    const north=[[73.669,-3.889],[69.11,-3.975],[68.326,-3.619],[43.814,-3.618],
      [35.511,-3.859],[33.665,-3.859],[32.74,-3.647],[7.072,-3.647],
      [5.787,-3.918],[4.211,-3.918],[2.868,-4.151]]
    for(const [i,p] of north.entries()){
      if(!i)continue
      const [u,v]=north[i-1],steps=Math.ceil(Math.hypot(u-p[0],v-p[1])/.046)
      for(let j=0;j<=steps;j++){
        const x=u+(p[0]-u)*j/steps,z=v+(p[1]-v)*j/steps
        check(clear(uberaba.world(x,z)),'Blocked footway on Uberaba '+[x,z])
      }
    }
    for(const [x,z] of courtWall){
      const p=portal.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Bench, pier or gate '+[x,z])
    }
    let levelAtShop
    for(let x=6.1;x>1.35;x-=.04){
      const p=shop.world(x,-2.048)
      check(!g.city.walls.blocked(...p)&&!g.walls.blocked(...p),'Blocked side entrance '+x)
      const entry=insideEntry(...p)
      if(x<=4.32)check(entry?.id===16663,'Lost shop identity '+x)
      const floor=entry?entryFloor(entry,...p,g.city.ground):g.city.ground(...p)
      if(levelAtShop!==undefined)check(Math.abs(floor-levelAtShop)<.024,'Shop floor jump '+x)
      levelAtShop=floor
    }
    for(const [x,z] of parkObstacles){
      const p=diagonal.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Park obstacle '+p)
    }
    for(const {x,z,u,v} of squareTables)for(let i=0;i<=100;i++){
      const p=[x+(u-x)*i/100,z+(v-z)*i/100]
      check(clear(p)&&Math.abs(g.city.streetLevel(...p)-g.city.ground(...p)-rise)<.001,'Crossing '+p)
    }
    // Check both directions at the T, including the private gate and
    // the narrow bypass between the shelter seat and the white curb.
    const {basilicaFrame:jk,gardenWall:side}=await import('/src/placement.ts')
    const {jkWall,jkPoles,jkTrees,jkStop,shelter,shrineSign,jkKerb,jkSouth,
      northFurniture,courtWallJK,workshop,jkSign,jkBin,workshopTree,verandaWall,jkObjects,jkHouseSign,stumpAt,gatePoles,gateTrees,benchStop}=await import('/src/jkPlan.ts')
    g.travel(plazaViews.find(v=>v.name==='Travessia da Avenida JK'))
    for(const {x,z} of jkWall){
      const p=jk.world(x,z)
      check(g.walls.blocked(...p)&&map.obstructed(p),'Garden boundary '+[x,z])
    }
    for(const [x,z] of [...jkPoles,...jkTrees,jkStop,shrineSign,[shelter.x,shelter.z],
      [workshop.x,workshop.z],jkSign,jkBin,workshopTree,jkHouseSign]){
      const p=jk.world(x,z)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'JK street furniture '+[x,z])
    }
    for(const [u,v] of [stumpAt,...gatePoles,...gateTrees,[benchStop[0],benchStop[1]-.37]]){
      const p=side.world(u,v)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Voluntários street furniture '+[u,v])
    }
    for(const [pt] of [...jkObjects,...northFurniture]){
      const p=jk.world(...pt)
      check(g.city.walls.blocked(...p)&&map.obstructed(p),'Lower JK furniture '+pt)
    }
    for(const line of [verandaWall,courtWallJK])for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[a,c]=line[i]
      for(let k=0;k<=12;k++){
        const p=jk.world(x+(a-x)*k/12,z+(c-z)*k/12)
        check(g.city.walls.blocked(...p)&&map.obstructed(p),'Gate gap '+i+' at '+p)
      }
    }
    for(let x=74.36;x<=113.54;x+=.042){
      const p=jk.world(x,35.5)
      check(clear(p)&&map.openSpace(p),'Narrow sidewalk by the verandas at '+x)
    }
    for(let x=19.84;x<=78;x+=.045)
      check(34.946>jkSouth(x)+.3&&clear(jk.world(x,34.946)),'South JK pavement at '+x)
    const bypass=[[13.549,21.917],[15.223,21.917],[16.281,21.289],[40.705,21.367],[42.043,22.052],
      [46.258,22.079],[47.444,21.415],[78.037,21.682]]
    let prev
    for(let j=1;j<bypass.length;j++){
      const [a,c]=bypass[j-1],[u,v]=bypass[j],n=Math.ceil(Math.hypot(u-a,v-c)/.05)
      for(let k=0;k<=n;k++){
        const x=a+(u-a)*k/n,z=c+(v-c)*k/n,p=jk.world(x,z),h=g.city.streetLevel(...p)
        check(z<jkKerb(x)-.302&&clear(p),'JK pavement '+[x,z])
        if(prev!==undefined)check(prev-h<.009&&h-prev<.001,'JK grade '+[x,z])
        prev=h
      }
    }
    const drop=g.city.streetLevel(...jk.world(...bypass[0]))-prev
    check(drop>3.38&&drop<3.78,'JK fall '+drop)
    // Thread between the tables, the cart and the board at number 97.
    const cafePath=[[95.922,22.953],[108.42,23.005],[113,23.11],[114.601,23.635],[116.9,23.65],
      [118.703,23.891],[119.56,23.908],[120.65,23.77],[136.611,24.05],[142.17,24.116],[157.95,24.618],[164.5,25.026]]
    let trips=0
    for(const fps of [12,30,60])for(const [pace,speed] of [2.8,8.2,16.5].entries()){
      const move=(key,metres,inside=false)=>{
        g.keys.add(key)
        const t=metres/speed
        for(let j=0;j<Math.ceil(t*fps);j++)g.step(Math.min(t-j/fps,1/fps))
        g.keys.delete(key)
        check(inside?!g.city.walls.blocked(...g.position):clear(g.position),key+' at '+fps+' fps')
      }
      g.travel(linked)
      g.pace=pace
      move('KeyW',18)
      check(local()[1]<deck.join-.445&&local()[1]>deck.back,'Missed landing')
      move('KeyA',lane-4)
      move('KeyS',-local()[1])
      move('KeyA',8)
      check(Math.abs(level(g.position)-deck.rise)<.001,'Deck height')
      move('KeyW',6.1)
      move('KeyA',lane-4)
      move('KeyS',8-local()[1])
      check(Math.abs(local()[0]+lane)<.15&&local()[1]>7.9,'Missed ramp exit')
      g.travel({...linked,entry:f.world(0,0),spawn:f.world(0,9)})
      g.pace=pace
      move('KeyW',8)
      check(local()[1]>deck.lip&&Math.abs(level(g.position)-.348)<.001,'Lower terrace')
      // From the park side, ascend the first zebra crossing. Turn around
      // the slab bench and cross again at the church. Follow the paved
      // centre back to the east ramp of the outdoor altar.
      const fork=diagonal.world(62.185,-9.74),corner=portal.world(74.02,9.279)
      g.travel(plazaViews[3])
      g.pace=pace
      const path=[[37.47,15.44],[42.345,16.49],[44.631,18.05],[arcade.x,17.103],
        [arcade.x,22.08],[64.424,22.08],[65.756,14.911],[62.185,8.56]]
      for(const p of [...path.map(q=>diagonal.world(...q)),fork,corner,portal.world(74.02,-3.89),
        corner,fork,diagonal.world(53,-10.561),linked.spawn]){
        const dx=p[0]-g.position[0],dz=p[1]-g.position[1]
        g.yaw=Math.atan2(-dx,-dz)
        move('KeyW',Math.hypot(dx,dz))
        check(Math.hypot(...p.map((v,i)=>v-g.position[i]))<.012,'Blocked approach to '+p)
      }
      g.travel({...linked,custom:true,spawn:uberaba.world(...north[0])})
      g.pace=pace
      for(const q of north.slice(1)){
        const p=uberaba.world(...q),dx=p[0]-g.position[0],dz=p[1]-g.position[1]
        g.yaw=Math.atan2(-dx,-dz)
        move('KeyW',Math.hypot(dx,dz))
        check(Math.hypot(...p.map((v,i)=>v-g.position[i]))<.012,'Missed sidewalk on Rua Uberaba '+q)
      }
      // The parked car leaves a straight path to the two western doors
      // and room to approach the half-open gate on the other side.
      for(const u of [-1.509,1.509]){
        const spawn=shop.world(u,9.239)
        g.travel({...linked,custom:true,spawn,entry:shop.world(u,0)})
        g.yaw=shop.yaw;g.pace=pace
        move('KeyW',11.12,true)
        const [a,c]=shop.local(...g.position)
        check(Math.abs(a-u)<.024&&c< -1.847,'Blocked bay '+[a,c])
      }
      g.travel({...linked,custom:true,spawn:portal.world(5.422,-3.924)})
      g.pace=pace;g.yaw=portal.yaw-Math.PI/2
      move('KeyW',40.138)
      const [end,side]=portal.local(...g.position)
      check(end>45.549&&Math.abs(side+3.924)<.012,'Walk past the chancel garden '+[end,side])
      g.travel(patio)
      g.pace=pace
      move('KeyW',8.819)
      check(Math.hypot(...g.position.map((v,i)=>v-patio.entry[i]))<.012,'Hit the gate')
      move('KeyA',4.78,true)
      const [u,v]=shop.local(...g.position)
      check(insideEntry(...g.position)?.id===16663&&Math.abs(u-1.509)<.074,'Missed side door '+[u,v])
      g.yaw=shop.yaw
      move('KeyA',u+1.509,true)
      move('KeyS',2.566-v)
      check(clear(g.position)&&Math.abs(shop.local(...g.position)[0]+1.509)<.045,'Missed left bay')
      g.travel(plazaViews.find(v=>v.name==='Travessia da Avenida JK'))
      g.pace=pace
      move('KeyW',12.904)
      const arrival=jk.local(...g.position)
      check(Math.hypot(arrival[0]-22.315,arrival[1]-21.29)<.019,'Missed zebra '+arrival)
      for(const point of [bypass[2],bypass[1],bypass[0],...bypass.slice(1),...bypass.slice().reverse().slice(1)]){
        const p=jk.world(...point),dx=p[0]-g.position[0],dz=p[1]-g.position[1]
        g.yaw=Math.atan2(-dx,-dz)
        move('KeyW',Math.hypot(dx,dz))
        check(Math.hypot(...p.map((v,i)=>v-g.position[i]))<.018,'Hit the shelter or gate at '+point)
      }
      g.travel(plazaViews.find(v=>v.name==='Esquina da JK'))
      g.pace=pace
      move('KeyW',22.307)
      move('KeyA',32.145)
      const [east,south]=jk.local(...g.position)
      check(Math.hypot(east-19.84,south-67.091)<.024,'Corner into Voluntários '+[east,south])
      const stop=plazaViews.find(v=>v.name==='Abrigo da Praça Voluntários')
      g.travel(stop)
      g.pace=pace
      move('KeyW',29.416)
      check(Math.hypot(...g.position.map((v,i)=>v-stop.entry[i]))<.021,'Tree or bus bay')
      const bend=jk.world(113.886,35.5),start=jk.world(74.36,35.5)
      g.travel({...linked,custom:true,spawn:start,entry:bend})
      g.pace=pace
      move('KeyW',39.526)
      move('KeyD',18.93)
      const [down,along]=jk.local(...g.position)
      check(Math.hypot(down-113.886,along-54.43)<.03,'Missed Sete de Setembro '+[down,along])
      g.travel({...linked,custom:true,spawn:jk.world(...cafePath[0])})
      g.pace=pace
      for(const q of cafePath.slice(1)){
        const p=jk.world(...q),dx=p[0]-g.position[0],dz=p[1]-g.position[1]
        g.yaw=Math.atan2(-dx,-dz)
        move('KeyW',Math.hypot(dx,dz))
        check(Math.hypot(...p.map((v,i)=>v-g.position[i]))<.012,'JK north pavement '+q+' reached '+jk.local(...g.position))
      }
      for(const id of [11256,4731]){
        const {frame,aisles}=openShops.find(shop=>shop.id===id)
        const [x,u]=aisles??[0,0]
        g.travel({...linked,custom:true,spawn:frame.world(x,1.756),entry:frame.world(x,0)})
        g.pace=pace
        move('KeyW',2.893,true)
        if(x>u)move('KeyA',x-u,true)
        move('KeyW',1.424,true)
        const [a,c]=frame.local(...g.position)
        check(insideEntry(...g.position)?.id===id&&Math.hypot(a-u,c+2.561)<.031,'JK counter '+[id,a,c])
        move('KeyS',4.317)
        check(Math.abs(frame.local(...g.position)[1]-1.756)<.031,'JK exit '+id)
      }
      trips++
    }
    const point=f.world(.557,1.486)
    g.travel({...linked,custom:true,spawn:point})
    check(Math.hypot(...g.position.map((v,i)=>v-point[i]))<.01,'Custom pin under the canopy')
    g.switchEra()
    check(clear(g.position)&&!g.sights.some(p=>plazaViews.some(v=>v.name===p.name)),'1963 square')
    check(Math.abs(g.city.streetLevel(...point)-g.city.ground(...point))<.001,'Floating in 1963')
    g.switchEra()
    check(clear(g.position)&&Math.abs(level(g.position)-deck.rise)<.001,'Back to Hoje')
    return {trips}
  })
  assert.deepEqual(errors,[])
  assert.equal(result.trips,9)
  console.log('JK both ways to Sete de Setembro, both restaurants and the sidewalk to 123, corner, bus bay and zebra, Rua Uberaba footway, courtyard to both shop aisles, old tree, pergola, two crossings, lower terrace and both ramps at three speeds and frame rates, pin and era changes OK')
}finally{await browser.close()}
