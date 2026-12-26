import {chromium} from 'playwright'
import {mkdir,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const base=process.argv[2]||'http://127.0.0.1:46039/curvelo-3d-minas-gerais-brasil/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const errors=[]
await mkdir('artifacts',{recursive:true})

async function play(lang='pt-BR',touch=false){
  const page=await browser.newPage({hasTouch:touch,isMobile:touch,acceptDownloads:true,
    viewport:touch?{width:390,height:844}:{width:960,height:600}})
  page.setDefaultTimeout(45000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))})
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await page.clock.setFixedTime(new Date('2026-06-21T11:16:00Z'))
  await page.goto(base+'?lang='+lang)
  await page.locator('#play').click()
  await page.locator('#clock span:not(:empty)').waitFor()
  return page
}

async function capture(p,name,keyboard=false){
  const pending=p.waitForEvent('download')
  if(keyboard)await p.keyboard.press('Space')
  else await p.locator('#photo-save').click()
  const download=await pending
  assert.match(download.suggestedFilename(),/^curvelo-.*\.png$/)
  const path='artifacts/photo-'+name+'.png'
  await download.saveAs(path)
  const bytes=await readFile(path)
  assert.equal(bytes.subarray(1,4).toString(),'PNG')
  const size=await p.locator('#world').evaluate(c=>[c.width,c.height])
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],size)
  assert(bytes.length>50000,'Expected a rendered scene')
  return bytes
}

try{
  const p=await play()
  const key=k=>p.keyboard.press(k)
  const tab=name=>p.locator('[data-tab="'+name+'"]').click()
  const pick=async value=>{
    const button=p.locator('[data-value="'+value+'"]')
    await button.click()
    await p.locator('[data-value="'+value+'"][aria-pressed=true]').waitFor()
  }
  const prefs=()=>p.evaluate(()=>localStorage.getItem('curvelo-prefs'))
  const original=await prefs()
  await p.locator('#world').click({position:{x:480,y:320}})
  await p.waitForFunction(()=>!!document.pointerLockElement)
  await key('f')
  await p.locator('#photo-mode[open]').waitFor()
  await p.waitForFunction(()=>!document.pointerLockElement)
  assert(await p.locator('#hud').isHidden())
  const first=await capture(p,'plain')
  await key('g')
  assert(await p.locator('#photo-thirds').isVisible())
  await key('w')
  // Pausing freezes the scene. The grid stays outside the PNG.
  assert((await capture(p,'grid',true)).equals(first))
  await pick('Nanquim')
  await key('h')
  assert(await p.locator('#photo-show').isVisible())
  const ink=await capture(p,'ink',true)
  assert(!ink.equals(first))
  await key('h')
  await tab('weather')
  await pick('Neblina')
  assert(!(await capture(p,'fog')).equals(ink))
  await tab('time')
  for(const [preset,time] of [
    ['Hora de Curvelo','08:16'],['Meia-noite','00:00'],['Nascer do sol','06:30'],['Amanhecer','06:40'],
    ['Meio-dia','12:00'],['Entardecer','17:19'],['Pôr do sol','17:30'],['Noite','20:00']
  ]){
    await pick(preset)
    assert.equal(await p.locator('#photo-clock').innerText(),time)
  }
  await p.locator('#photo-hour').press('ArrowRight')
  await p.locator('#photo-clock:text-is("20:01")').waitFor()
  await tab('zoom')
  await p.locator('#photo-in').click()
  await p.locator('#photo-reset:text-is("1.1×")').waitFor()
  await p.mouse.move(480,230)
  await p.mouse.down()
  await p.mouse.move(550,230)
  await p.mouse.up()
  await key('f')
  await p.locator('#hud').waitFor()
  assert.equal(await p.locator('#clock span').innerText(),'16:00')
  assert.equal(await prefs(),original)
  await key('Escape')
  await p.locator('dialog [data-open=photo]').click()
  await tab('zoom')
  assert.equal(await p.locator('#photo-lens').inputValue(),'1')
  await tab('style')
  await pick('Filme')
  await tab('weather')
  await pick('Temporal')
  await tab('time')
  await pick('Noite')
  await p.locator('#photo-hour').press('ArrowRight')
  await p.locator('#photo-apply').click()
  await p.locator('#hud').waitFor()
  const {style,weather,time}=JSON.parse(await prefs())
  assert.deepEqual([style,weather,time],['Filme','Temporal','20:01'])
  await p.reload()
  await p.locator('nav [data-open=settings]').click()
  for(const [id,value] of Object.entries({style,weather,time}))assert.equal(await p.locator('#'+id).inputValue(),value)
  // Choose the weather and lighting on the title screen and start directly
  // from the picker. At 02:21 UTC, Curvelo is still on the previous day.
  await p.locator('dialog [data-open=close]').click()
  await p.clock.setFixedTime(new Date('2026-12-21T02:21:00Z'))
  await p.locator('#walk-setup').click()
  await pick('Realista')
  await pick('Nublado')
  await pick('Nascer do sol')
  assert.equal(await p.locator('#walk-clock').innerText(),'05:18')
  await p.locator('#walk-start').click()
  await p.locator('#clock span:text-is("05:18")').waitFor()
  const saved=await prefs()
  assert.equal(await p.locator('#walk-weather span').innerText(),'Nublado')
  await key('c')
  await pick('Quadrinhos')
  await pick('Pôr do sol')
  assert.equal(await p.locator('#walk-clock').innerText(),'18:33')
  await key('Escape')
  assert.equal(await prefs(),saved)
  assert.equal(await p.locator('#clock span').innerText(),'05:18')
  await p.locator('#walk-weather').click()
  await pick('Quadrinhos')
  await pick('Neblina')
  await pick('Meia-noite')
  await p.locator('#walk-apply').click()
  await p.locator('#clock span:text-is("00:00")').waitFor()
  await p.locator('#clock').click()
  assert.equal(await p.locator('#clock span').innerText(),'23:21')
  await p.locator('#clock').click()
  assert.equal(await p.locator('#clock span').innerText(),'00:00')
  await key('f')
  await p.locator('#photo-mode[open]').waitFor()
  for(const value of ['Quadrinhos','Neblina','Meia-noite'])
    assert.equal(await p.locator('#photo-mode [data-value="'+value+'"]').getAttribute('aria-pressed'),'true')
  await p.close()

  for(const [lang,title,save] of [['en','Photo mode','Save PNG'],['es','Modo foto','Guardar PNG']]){
    const phone=await play(lang,true)
    const button=phone.locator('.utilities [data-open=photo]')
    assert.equal(await button.getAttribute('aria-label'),title)
    await button.tap()
    assert.equal(await phone.locator('#photo-save').innerText(),save)
    await phone.locator('[data-value=Filme]').tap()
    await phone.setViewportSize({width:844,height:390})
    await phone.locator('[data-tab=weather]').tap()
    await phone.locator('[data-value=Chuva]').tap()
    await capture(phone,lang)
    await phone.locator('#photo-exit').tap()
    await phone.locator('#hud').waitFor()
    await phone.locator('#walk-weather').tap()
    await phone.locator('[data-value=Realista]').tap()
    await phone.locator('[data-value="Meio-dia"]').tap()
    await phone.locator('#walk-apply').tap()
    await phone.locator('#clock span:text-is("12:00")').waitFor()
    await phone.close()
  }
  assert.deepEqual(errors,[])
  console.log('Walk and photo modes · pre-start choices, live preview, cancel, apply, PNG, clock, weather, styles and touch in three languages OK')
}finally{await browser.close()}
