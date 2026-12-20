import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

const base=process.argv[2]??'http://127.0.0.1:5173/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
await mkdir('artifacts/grid',{recursive:true})
try{
  for(const mobile of [false,true]){
    const viewport=mobile?{width:375,height:812}:{width:1440,height:860}
    const p=await browser.newPage({viewport,hasTouch:mobile,isMobile:mobile})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.setDefaultTimeout(16000)
    const press=selector=>mobile?p.locator(selector).tap():p.locator(selector).click()
    const map=async(n,home=false)=>{
      await press(home?'#home [data-open=map]':'#mini')
      await p.locator('#sights:enabled').waitFor()
      assert.equal(await p.locator('#sectors span').textContent(),n+'/25')
      await press('#sectors')
      await p.locator('#sector-list button').last().waitFor()
      assert.equal(await p.locator('#sector-list button').count(),25)
      assert.equal(await p.locator('#sector-list .visited').count(),n)
      const box=await p.locator('#map').boundingBox()
      const grid=await p.locator('#sector-list').boundingBox()
      assert(grid.y>=box.y+42&&grid.y+grid.height<=box.y+box.height)
      assert(grid.x>=box.x&&grid.x+grid.width<=box.x+box.width)
    }
    await p.goto(base)
    await map(0,true)
    await press('[data-area=A1]')
    assert.match(await p.locator('#map-tip').textContent(),/^A1/)
    assert.equal(await p.locator('#sectors span').textContent(),'0/25')
    await press('#sectors')
    await press('[data-area=C3]')
    await press('#map')
    await press('#visit')
    await p.locator('#world').waitFor()
    await map(1)
    assert.equal(await p.locator('#sector-list [aria-current]').getAttribute('data-area'),'C3')
    await press('[data-area=B2]')
    await press('#map')
    await press('#visit')
    await map(2)
    assert.equal(await p.locator('#sector-list [aria-current]').getAttribute('data-area'),'B2')
    await p.screenshot({path:'artifacts/grid/'+(mobile?'touch':'desktop')+'.jpg',quality:93})
    await p.reload()
    await p.locator('#language').selectOption(mobile?'es':'en')
    await map(2,true)
    assert.equal(await p.locator('#map-tip').textContent(),mobile?'Elige un área':'Choose an area')
    await press('#sectors')
    await p.locator('#search').waitFor()
    assert.deepEqual(errors,[])
    console.log(mobile?'Touch':'Desktop','grid, travel, persistence and language OK')
    await p.close()
  }
}finally{await browser.close()}
