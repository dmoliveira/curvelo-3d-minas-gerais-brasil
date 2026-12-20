// Exercise the real city bootstrap with a transient CDN failure on the
// reference files and sustained outages on individual surface channels.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const temporary=['blocks.json','saogeraldo.glb','white_plaster_02_normal.webp']
const unavailable=['telha_base.webp','tijolo_normal.webp','white_plaster_02_orm.webp','leaves.webp']
const attempts=new Map(),warnings=[],errors=[]
try{
  const page=await browser.newPage({viewport:{width:960,height:620}})
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if(m.text().includes('Using local material fallback:'))warnings.push(m.text().split(' ').pop()+'.webp')
    if(m.type()==='error'&&!m.text().includes('503'))errors.push(m.text())
  })
  await page.route('**/*',route=>{
    const url=new URL(route.request().url()),file=url.pathname.split('/').pop()
    if(![...temporary,...unavailable].includes(file))return route.continue()
    attempts.set(file,(attempts.get(file)??0)+1)
    if(temporary.includes(file)&&url.searchParams.get('retry')==='1')return route.continue()
    return route.fulfill({status:503,body:'test outage'})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:46039/curvelo-3d-minas-gerais-brasil/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  await page.keyboard.press('m')
  await page.locator('#map').waitFor()
  await page.locator('.place').first().click()
  await page.locator('#world').waitFor()
  assert.match(await page.locator('#street').textContent(),/Estação|Centro Cultural/)
  assert.equal(await page.locator('#world').evaluate(c=>c.getContext('webgl2').getError()),0)
  for(const file of [...temporary,...unavailable])assert.equal(attempts.get(file),2,file)
  assert.deepEqual(warnings.sort(),unavailable.slice().sort())
  assert.deepEqual(errors,[])
  console.log('Recovered transient map, model and plaster failures. Four material fallbacks, map and warp OK.')
}finally{await browser.close()}
