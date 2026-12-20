import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.argv[2]||'http://127.0.0.1:46039/curvelo-3d-minas-gerais-brasil/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const errors=[]
try{
  for(const [code,start,controls,term,run,story] of [
    ['en','Start exploring','Controls','railway station','Running','Trains connected Curvelo'],
    ['es','Iniciar recorrido','Controles','estación de tren','Corriendo','Desde 1905']
  ]){
    const p=await browser.newPage({viewport:{width:960,height:620}})
    p.setDefaultTimeout(20000)
    p.on('pageerror',e=>errors.push(e.message))
    p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    await p.goto(base+code+'/')
    assert.equal(await p.locator('html').getAttribute('lang'),code)
    assert.equal(await p.locator('#language').inputValue(),code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.locator('#home [data-open=controls]').click()
    assert.equal(await p.locator('#heading').textContent(),controls)
    await p.keyboard.press('Escape')
    await p.locator('#home [data-open=map]').click()
    await p.locator('#sights:enabled').waitFor()
    await p.locator('#search').fill(term)
    await p.locator('#search').press('Enter')
    await p.locator('#visit').click()
    await p.locator('#world').waitFor()
    assert.match(await p.locator('#street').textContent(),/Centro Cultural|Estação/)
    await p.keyboard.press('Shift')
    assert.equal(await p.locator('#pace').textContent(),run)
    await p.keyboard.press('e')
    await p.getByText(story,{exact:false}).first().waitFor()
    await p.keyboard.press('Escape')
    await p.keyboard.press('Escape')
    await p.locator('dialog [data-open=settings]').click()
    await p.locator('#game-language').selectOption('pt-BR')
    assert.equal(await p.locator('#heading').textContent(),'Configurações')
    await p.locator('dialog [data-open=close]').click()
    assert.equal(await p.locator('#pace').textContent(),'Correndo')
    await p.reload()
    assert.equal(await p.locator('#play').textContent(),'Iniciar jornada')
    await p.setViewportSize({width:390,height:844})
    await p.locator('#language').selectOption(code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.reload()
    assert.equal(await p.locator('#language').inputValue(),code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.close()
    console.log(code,'landing page, directions, story, keyboard and language switching OK')
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
