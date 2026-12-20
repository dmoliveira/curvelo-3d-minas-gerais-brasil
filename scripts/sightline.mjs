// Run against Vite. Test tower visibility from the approach separately
// from street connectivity and doorway clearance. No production hooks.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1152,height:720}})
  page.setDefaultTimeout(60000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1250))})
  await page.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(p){window.testGame=this;window.THREE=T;travel.call(this,p)}`})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  const report=await page.evaluate(async()=>{
    const T=window.THREE,g=window.testGame
    g.pause()
    const {matrizFrame,basilicaFrame}=await import('/src/placement.ts')
    const {skylineRange}=await import('/src/horizon.ts')
    const notes=[]
    for(const [name,frame] of [['Matriz',matrizFrame],['São Geraldo',basilicaFrame]]){
      const full=g.sites.models.find(model=>model.position.x===frame.east&&model.position.z===frame.south)
      const far=g.scene.getObjectByName(name+' · horizonte')
      if(!full||!far||!far.position.equals(full.position)||!far.quaternion.equals(full.quaternion))throw Error(name+' placement')
      for(const d of [32,200,257,259,350,500,skylineRange+10]){
        g.sites.updateRange(frame.east,frame.south-d)
        if(Number(full.visible)+Number(far.visible)!==Number(d<skylineRange)||full.visible!==(d<258))throw Error(name+' at '+d)
      }
      full.updateMatrixWorld()
      const nearHeight=new T.Box3().setFromObject(full).max.y-full.position.y
      const farHeight=new T.Box3().setFromObject(far).max.y-far.position.y
      notes.push([name,+nearHeight.toFixed(2),+farHeight.toFixed(2)])
    }
    const floor=g.city.ground(matrizFrame.east,matrizFrame.south)
    const rays=[]
    const {places}=await import('/src/places.ts')
    const {portals,towerX,front,belfry}=await import('/src/basilicaPlan.ts')
    const [sx,sz]=places[5].spawn
    g.sites.updateRange(sx,sz)
    g.city.update(sx,sz)
    g.scene.updateMatrixWorld()
    const start=new T.Vector3(sx,g.city.streetLevel(sx,sz)+1.62,sz)
    const obstructions=[]
    g.city.scenery.traverse(o=>{
      if(o.isMesh)obstructions.push(o)
    })
    if(!obstructions.length)throw Error('Missing scenery at São Geraldo')
    // Follow the camera from the default pavement start towards both
    // shoulders and all three portals. Ignore the last metre of trim.
    for(const u of [-towerX,towerX,...portals.map(p=>p.x)]){
      const [a,b]=basilicaFrame.world(u,front)
      const aim=new T.Vector3(a,g.city.ground(basilicaFrame.east,basilicaFrame.south)+2.35,b)
      const ray=new T.Raycaster(start,aim.clone().sub(start).normalize(),0,start.distanceTo(aim)-1)
      const hit=ray.intersectObjects(obstructions,false)[0]
      if(hit)rays.push([sx,sz,u,hit.object.name,hit.point.toArray()])
    }
    // From Rua Uberaba the old outlying tower disappeared behind the
    // apse. Check the actual roof mesh from both sides and the square.
    const basil=g.sites.models.find(o=>o.position.x===basilicaFrame.east&&o.position.z===basilicaFrame.south)
    const bell=basil.getObjectByName('bell')
    if(bell?.count!==4)throw Error('Expected the four shared bells of São Geraldo')
    const bulbs=basil.children.filter(c=>c.isPointLight)
    if(bulbs.length!==2)throw Error('Front and bell chamber lamps missing')
    for(const [today,dark] of [[true,1],[false,1],[true,0]]){
      g.sites.era(today)
      g.sites.setTime(dark?'20:00':'16:00',dark)
      if(bulbs.some(b=>(b.intensity>0)!==Boolean(today&&dark)))throw Error('Basilica lamps out of sync')
      g.renderer.render(g.scene,g.camera)
    }
    const [tx,tz]=basilicaFrame.world(belfry.x,belfry.z)
    const tip=new T.Vector3(tx,basil.position.y+belfry.eaves+belfry.rise-.95,tz)
    for(const [u,v] of [[-16.05,-13.24],[7.96,47.61],[22.36,26.21],[42.39,27.28]]){
      const [x,z]=basilicaFrame.world(u,v)
      const eye=new T.Vector3(x,g.city.streetLevel(x,z)+1.62,z)
      const ray=new T.Raycaster(eye,tip.clone().sub(eye).normalize(),0,eye.distanceTo(tip))
      g.city.update(x,z)
      g.scene.updateMatrixWorld()
      const hit=ray.intersectObjects([basil,g.city.scenery],true)[0]
      if(hit?.object.name!=='belfry')rays.push([u,v,'campanile hidden by '+hit?.object.name])
    }
    for(const [x,z] of [[151,-522],[155,-465],[156,-451],[157,-441]]){
      g.sites.updateRange(x,z)
      g.city.update(x,z)
      g.scene.updateMatrixWorld()
      const eye=new T.Vector3(x,g.city.ground(x,z)+1.62,z)
      // Cards include transparent margins. A clear ray through the full
      // rectangles is more conservative than sampling just their colour.
      const obstacles=[]
      g.city.scenery.traverse(o=>{
        if(o.isMesh&&['leaf','ipe','trunk','wall','roof','box'].includes(o.name))obstacles.push(o)
      })
      if(!obstacles.length)throw Error('Missing streamed scenery')
      for(const u of [-7.09,7.09]){
        const [a,b]=matrizFrame.world(u,19)
        const aim=new T.Vector3(a,floor+26.31,b)
        const ray=new T.Raycaster(eye,aim.clone().sub(eye).normalize(),0,eye.distanceTo(aim)-3)
        const hit=ray.intersectObjects(obstacles,false)[0]
        if(hit)rays.push([x,z,u,hit.object.name,hit.point.toArray()])
      }
    }
    return {notes,rays}
  })
  console.log('Church heights near and far in metres',report.notes)
  for(const [name,near,far] of report.notes){
    const expected=name==='Matriz'?27.1:40.83
    assert(Math.abs(near-expected)<.15,name+' silhouette')
    assert(Math.abs(near-far)<.85,name+' transition')
  }
  assert.deepEqual(errors,[])
  assert.deepEqual(report.rays,[])
  console.log('Three portals and four approaches to the bell tower at São Geraldo. Both Matriz spires visible at four approach points. Church silhouettes switch without gaps.')
}finally{await browser.close()}
