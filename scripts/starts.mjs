// Use the development server to inspect the final position after streaming.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const base=process.argv[2]||'http://127.0.0.1:5173/'
try{
  for(const touch of [false,true]){
    const p=await browser.newPage({hasTouch:touch,isMobile:touch,viewport:touch?{width:390,height:844}:{width:1240,height:790}})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    await p.route('**/src/game.ts*',async route=>{
      const response=await route.fetch()
      await route.fulfill({response,body:await response.text()+
        '\nconst go=Game.prototype.travel;Game.prototype.travel=function(v){window.walk=this;go.call(this,v)}'})
    })
    await p.goto(base)
    const press=async selector=>touch?p.locator(selector).tap():p.locator(selector).click()
    const ready=()=>p.locator('#sights:enabled').waitFor()
    await press('#home [data-open=map]')
    await ready()
    const pick=async(dx,dz)=>{
      const {x,y,width,height}=await p.locator('#map').boundingBox()
      const a=x+width/2+dx,b=y+height/2+dz
      if(touch)await p.touchscreen.tap(a,b)
      else await p.mouse.click(a,b)
    }
    await p.locator('#search').fill('Voluntários')
    await p.locator('#search').press('Enter')
    assert.equal(await p.locator('#sights').inputValue(),'Praça Voluntários da Pátria')
    await press('#visit')
    await p.locator('#world').waitFor()
    const view=await p.evaluate(()=>{
      const g=window.walk
      return [...g.position, -Math.sin(g.yaw), -Math.cos(g.yaw)]
    })
    assert.deepEqual(view.slice(0,2),[131,-700])
    assert(view[2]>.2&&view[3]>.95)
    await p.reload()
    await press('#home [data-open=map]')
    await ready()
    await pick(-72,36)
    assert(await p.locator('#visit').isVisible())
    assert.match(await p.locator('#visit').textContent(),/Começar aqui/)
    await press('#visit')
    await p.locator('#world').waitFor()
    const position=()=>p.evaluate(()=>{
      const g=window.walk
      const [x,z]=g.position
      return {x,z,ok:g.destination.custom&&!g.walls.blocked(x,z)&&!g.city.walls.blocked(x,z)
        &&g.city.lakes.every(lake=>lake.bank(x,z)>0)}
    })
    const start=await position()
    assert(start.ok)
    await press('#mini')
    await ready()
    await p.locator('#search').fill('Dom Pedro II')
    await p.locator('#search').press('Enter')
    await press('#visit')
    assert((await position()).ok)
    await press('#mini')
    await ready()
    await p.locator('#sights').selectOption('Lago Sanitária')
    // The lake is west of its eastern bank. Pin in open water.
    await pick(-28,-20)
    assert.match(await p.locator('#map-tip').textContent(),/rua mais próxima/)
    await press('#visit')
    const shore=await position()
    assert(shore.ok&&shore.x>470&&shore.z<0)
    assert.deepEqual(errors,[])
    console.log(touch?'Touch':'Mouse','square view, map start, avenue and nearest street on dry ground OK')
    await p.close()
  }
}finally{await browser.close()}
