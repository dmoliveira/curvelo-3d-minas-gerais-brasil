// Load the development server and exercise the same 60 Hz movement used in play.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:960,height:600}})
  await p.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(i){ window.testGame=this;travel.call(this,i) }`})
  })
  await p.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await p.locator('#play').click()
  await p.locator('#world').waitFor()
  const results=await p.evaluate(async()=>{
    const g=window.testGame
    g.pause()
    const {places}=await import('/src/places.ts')
    const {inside,approach,roomFloor}=await import('/src/rooms.ts')
    const errors=[],checks=[]
    const advance=(key,frames)=>{
      g.keys.add(key)
      for(let j=0;j<frames;j++)g.step(1/60)
      g.keys.delete(key)
    }
    for(let era=0;era<2;era++){
      for(const room of g.sites.rooms){
        const {name,frame,front,door,back}=room
        const local=()=>frame.local(...g.position).map(n=>Math.round(n*100)/100)
        const test=(condition,reason)=>{if(!condition)errors.push([g.era,name,reason,local()])}
        const view=[...places,...g.sights].find(p=>p.name===name)
        if(!view)throw Error('Missing destination '+name)
        // Some markers are at the outer gate, several metres before the door.
        const [x,z]=frame.world(door,front)
        if(room.stairs){
          const height=approach(g.sites.rooms,...frame.world(door,front+.01))
          test(Math.abs(height-room.floor)<.02,'level threshold')
        }
        for(const pace of [0,1,2]){
          g.travel(view)
          g.pace=pace
          const speed=[2.8,8.2,16.5][pace]
          const walk=Math.ceil((Math.hypot(view.spawn[0]-x,view.spawn[1]-z)+1.8)*60/speed)
          advance('KeyW',walk)
          test(inside(g.sites.rooms,...g.position)===room,'from map '+speed)
          advance('KeyS',walk)
          test(Math.hypot(g.position[0]-view.spawn[0],g.position[1]-view.spawn[1])<.35,'back to map '+speed)
          g.position=frame.world(door,front+2.35)
          g.city.update(...g.position)
          g.yaw=frame.yaw
          const steps=Math.round((room.church?36:Math.min(6.5,front-back+1))*60/speed)
          advance('KeyW',steps)
          test(inside(g.sites.rooms,...g.position)===room,'enter '+speed)
          test(Math.abs(local()[1]-(front+2.35-steps*speed/60))<.02,'movement '+speed)
          if(room.church)test(roomFloor(room,...g.position)>room.floor,'sanctuary step')
          advance('KeyS',steps)
          test(Math.abs(local()[1]-front-2.35)<.02,'exit '+speed)
        }
        checks.push([g.era,name])
      }
      g.switchEra()
    }
    return {errors,checks}
  })
  assert.equal(results.checks.length,28)
  assert.deepEqual(results.errors,[])
  console.log(results.checks.length,'room and era combinations at three speeds, entrances and map approaches clear')
}finally{await browser.close()}
