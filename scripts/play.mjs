import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'

const base=process.argv[2]||'http://127.0.0.1:46039/curvelo-3d-minas-gerais-brasil/'
await mkdir('artifacts',{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const errors=[]
async function pageFor(mobile){
  const page=await browser.newPage({hasTouch:mobile,isMobile:mobile,viewport:mobile?{width:390,height:844}:{width:960,height:600}})
  page.setDefaultTimeout(45000)
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await page.goto(base)
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  return page
}
async function desktop() {
  const p=await pageFor(false)
  await p.keyboard.press('h')
  assert.equal(await p.locator('#heading').textContent(),'Controles')
  await p.keyboard.press('h')
  await p.locator('#run-key').click()
  assert.equal(await p.locator('#pace').innerText().then(s=>s.toLowerCase()),'correndo')
  await p.locator('#run-key').click()
  const guide=p.locator('#guide')
  assert.match(await guide.innerText(),/São Geraldo · 31 m/)
  const key=k=>p.keyboard.press(k)
  // Verify the civil clock independently of the machine running the browser.
  await p.clock.setFixedTime(new Date('2026-06-21T11:16:00Z'))
  await p.locator('#clock').click()
  assert.equal(await p.locator('#clock').innerText(),'08:16')
  await p.locator('#clock').click()
  assert.equal(await p.locator('#clock').innerText(),'16:00')
  await p.locator('#mini').click()
  const ruler=p.locator('#ruler:not(:empty)')
  const overview=await ruler.innerText()
  await p.locator('#zoom-in').click()
  await p.waitForFunction(s=>document.querySelector('#ruler').innerText!==s,overview)
  const map=p.locator('#map')
  const {x,y,width,height}=await map.boundingBox()
  const snapshot=()=>map.evaluate(c=>c.toDataURL())
  const beforePan=await snapshot()
  await p.mouse.move(x+width*.45,y+height*.6)
  await p.mouse.down()
  await p.mouse.move(x+width*.2,y+height*.5,{steps:5})
  await p.mouse.up()
  await p.evaluate(()=>new Promise(requestAnimationFrame))
  assert.notEqual(await snapshot(),beforePan)
  await p.locator('#search').fill('travessa da praca tiradentes')
  await p.locator('#search').press('Enter')
  assert.equal(await p.locator('#search').inputValue(),'Travessa da Praça Tiradentes')
  await p.locator('#search').fill('Tiradentes 520')
  await p.locator('#search').press('Enter')
  assert.equal(await p.locator('#search').inputValue(),'Matriz de Santo Antônio')
  await p.locator('#search').fill('615')
  const destinations=await p.locator('#matches button').allTextContents()
  assert.deepEqual(destinations.sort(),['Hotel BandeiranteAvenida Dom Pedro II, 615','Magazine LuizaPraça Tiradentes, 615'])
  await p.locator('#search').fill('Tiradentes, 541')
  await p.locator('#matches button').filter({hasText:'Itaú'}).waitFor()
  const neighbours=await p.locator('#matches button').allTextContents()
  assert.deepEqual(neighbours.sort(),['Gerência de Recursos HumanosPraça Tiradentes, 541','ItaúPraça Tiradentes, 541'])
  for(const [q,name] of [['Departamento de Pessoal','Gerência de Recursos Humanos'],['Banco Itau','Itaú'],
      ['dom pedro ii 615','Hotel Bandeirante'],['praca tiradentes, 615','Magazine Luiza'],
      ['Mega Beff','Mega Beef Frigorífico'],['Hotel Chalé da Prata','Hotel Chalé Centro'],
      ['Hering','H Fashion'],['Rabelo Calçados','Rabello Calçados'],['Commercial arcade','Edifício Geraldo Diniz'],
      ['Arcade north door','Ed. Geraldo Diniz · Irineu'],['1875','Marco do Centenário'],['Centenary marker','Marco do Centenário'],
      ['Saint Anthony statue','Imagem de Santo Antônio'],['Estatua de San Antonio','Imagem de Santo Antônio'],
      ['Preciosa Store','Preciosa'],['Accountant','Contabilidade Caldeira'],
      ['Dom Pedro II 424','Santander'],['Arthur Lundgren','Pernambucanas'],
      ['Dental office','Hospital do Dente'],['Appliance store','Casas Bahia'],
      ['Sica Pio Fernandes 53','Central Imagem'],['Dental imaging','Central Imagem'],
      ['Sicapio Fernandes 27','Clínica Santo Antônio'],['Sica Pio Fernandes 17','Vamos Sorrir'],
      ['Tiradentes 470','Vamos Sorrir'],['Dom Pedro II 478','TIM'],['Tiradentes 484','Lojas Americanas'],
      ['Dom Pedro II 510','Secretaria de Estado de Fazenda'],['Administracao Fazendaria','Secretaria de Estado de Fazenda'],
      ['Tiradentes 507','Casa Luciano'],
      ['Dom Pedro II 525','Pastelaria Oriental'],['Dom Pedro II 529','Galeria Grão Mogol'],
      ['Dom Pedro II 533','Loja Yan'],['Dom Pedro II 535','Creditiva'],
      ['Tiradentes 577','Tok Final'],['Dom Pedro II 577','Tok Final'],
      ['Desembargador Barata 10','Posto São Geraldo'],['Rua Sete de Setembro, 5','Nelliu’s Lanches']]){
    await p.locator('#search').fill(q)
    await p.locator('#search').press('Enter')
    assert.equal(await p.locator('#sights').inputValue(),name)
  }
  await p.locator('#search').fill('')
  await p.locator('#search').pressSequentially('dom pedro ii')
  await p.locator('#matches button').filter({hasText:'Avenida Dom Pedro II'}).click()
  assert(await p.locator('#visit').isVisible())
  await p.locator('#set-guide').click()
  // The near end of the avenue is 30.75 m from the basilica viewpoint.
  assert.match(await guide.innerText(),/Avenida Dom Pedro II · 31 m/)
  await key('m')
  await p.locator('#ruler:not(:empty)').waitFor()
  assert.equal(await p.locator('#search').inputValue(),'Avenida Dom Pedro II')
  assert(await p.locator('#map').evaluate(c=>{
    const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
    let turquoise=0
    for(let i=0;i<pixels.length;i+=4)if(pixels[i]===103&&pixels[i+1]===236&&pixels[i+2]===228)turquoise++
    return turquoise>200
  }),'the selected street should have a continuous highlight beyond the destination dot')
  await p.locator('.navigate').last().click()
  const radar=()=>p.locator('#radar').evaluate(canvas=>canvas.toDataURL())
  const startMap=await radar()
  await key('t')
  assert.match(await p.locator('#era').innerText(),/1963/)
  assert.match(await guide.innerText(),/31 m/)
  await key('e')
  await p.getByText(/1906,/).waitFor()
  await p.locator('#next-stop').click()
  assert.match(await guide.innerText(),/Estação/)
  await key('m')
  await p.locator('.navigate').last().click()
  await key('t')
  assert.match(await guide.innerText(),/São Geraldo/)
  await key('m')
  // The entrance at 487 is aligned with the reception desk.
  await p.locator('.place').nth(3).click()
  await p.keyboard.down('w')
  await p.waitForFunction(()=>parseInt(document.querySelector('#guide').innerText.split('·')[1])<13)
  const pace=p.locator('#pace')
  await p.keyboard.down('Shift')
  await p.keyboard.down('Shift') // holding the key generates repeats
  await p.keyboard.up('Shift')
  assert.equal(await pace.textContent(),'Correndo')
  await key('Shift')
  assert(await pace.isHidden())
  await key('Control')
  assert.equal(await pace.textContent(),'Sprint')
  await key('Control')
  assert(await pace.isHidden())
  await key('Shift')
  await p.waitForFunction(()=>parseInt(document.querySelector('#guide').innerText.split('·')[1])<10)
  await key('r')
  assert.equal(await pace.textContent(),'Sprint')
  await p.waitForFunction(()=>document.querySelector('#region').textContent.includes('Interior'))
  await p.waitForFunction(()=>parseInt(document.querySelector('#guide').innerText.split('·')[1])>=8)
  // Continue sprinting to verify the desk blocks forward movement.
  await p.evaluate(async()=>{for(let i=0;i<8;i++)await new Promise(requestAnimationFrame)})
  await p.keyboard.up('w')
  assert.match(await guide.innerText(),/· 8 m/)
  await p.screenshot({path:'artifacts/portal.jpg'})
  await p.keyboard.down('s')
  await p.waitForFunction(()=>parseInt(document.querySelector('#guide').innerText.split('·')[1])>10)
  await p.keyboard.up('s');await key('r')
  assert.doesNotMatch(await p.locator('#region').innerText(),/Interior/)
  assert(await pace.isHidden())
  await p.keyboard.down('ArrowLeft')
  await p.waitForFunction(()=>document.querySelector('#interact').hidden)
  await p.keyboard.up('ArrowLeft')
  await key('Escape')
  await p.locator('dialog [data-open=settings]').click()
  assert.equal(await p.locator('#style').inputValue(),'Aquarela')
  await p.locator('#style').selectOption('Natural')
  await p.locator('#quality').selectOption('Leve')
  await p.locator('#weather').selectOption('Chuva')
  await p.locator('#time').selectOption('Noite')
  await p.locator('#minimap').uncheck()
  await p.locator('dialog [data-open=close]').click()
  assert(await p.locator('#mini').isHidden())
  assert.notEqual(await radar(),startMap)
  assert((await p.locator('#world').evaluate(canvas=>canvas.width))<960)
  await key('Escape')
  await p.locator('dialog [data-open=settings]').click()
  assert.equal(await p.locator('#style').inputValue(),'Natural')
  await p.locator('#style').selectOption('Aquarela')
  await p.locator('#quality').selectOption('Alta')
  await p.locator('dialog [data-open=close]').click()
  assert.equal(await p.locator('#world').evaluate(canvas=>canvas.width),960)
  await p.screenshot({path:'artifacts/night.jpg'})
  await key('m')
  await p.locator('.place').nth(2).click()
  assert.match(await guide.innerText(),/Virgínia/)
  await key('e')
  await p.getByText(/950 lugares/).waitFor()
  await key('Escape')
  // From the middle of the block the nearest target lies on a segment,
  // tens of metres from either of its end nodes.
  await key('m')
  await p.locator('#ruler:not(:empty)').waitFor()
  const search=p.locator('#search')
  await search.fill('dom pedro ii')
  await search.press('Enter')
  await p.locator('#set-guide').click()
  assert.match(await guide.innerText(),/Avenida Dom Pedro II · 11 m/)
  for(const [query,name] of [['coreto','Coreto da Praça Tiradentes'],
      ['mercado municipal','Mercado Municipal'],['matadouro','Antigo Matadouro · Espaço Multiuso'],
      ['maria amalia','Escola Municipal Maria Amália'],['chamine','Chaminé da Antiga Fábrica de Óleo'],
      ['lago sanitaria','Lago Sanitária'],
      ['hospital santo','Hospital Santo Antônio'],['hospital imaculada','Hospital Imaculada Conceição'],
      ['pronto atendimento','Pronto Atendimento Municipal'],['ubs rubens','UBS Rubens Lucena'],
      ['supermercados bh','Supermercados BH · Centro'],['supermercados bh','Supermercados BH · JK'],
      ['bolivar de freitas','Escola Estadual Bolivar de Freitas'],
      ['padre celso de carvalho','Escola Municipal Padre Celso de Carvalho'],
      ['sao vicente de paulo','Escola Estadual São Vicente de Paulo'],
      ['pentecostal casa','Igreja Pentecostal Casa de Deus'],['igreja el shadday','Igreja El Shadday'],
      ['assembleia de deus','Assembleia de Deus'],
      ['capela do isa','Capela do ISA'],['imaculada','Igreja Imaculada Conceição'],
      ['sagrada familia','Matriz Sagrada Família'],['rosario','Capela Nossa Senhora do Rosário'],
      ['don raton','Don Ratón'],['mega lanches','Mega Lanches'],['sacolao abc','Sacolão ABC'],['specially','Specially Pizzaria'],
      ['curvelo clube','Curvelo Clube'],['liceu','Antigo Liceu Mineiro'],['bandeirante','Hotel Bandeirante'],
      ['viriato diniz','Escola Municipal Dr. Viriato Diniz Mascarenhas'],
      ['copasa','Caixa d’Água da Copasa'],['tibira','Reservatórios do Tibira'],['cemiterio','Cemitério das Palmeiras'],
      ['newton correa','Acervo Municipal Newton Corrêa'],['salvo filho','Estádio Paulo Salvo Filho'],['fonte luminosa','Fonte Luminosa · Leque']]){
    await key('m')
    await p.locator('#ruler:not(:empty)').waitFor()
    await search.fill(query)
    if(query==='salvo filho'){
      assert.match(await p.locator('#matches').innerText(),/Rua Salvo Filho/)
      await search.press('Enter')
    }else await p.locator('#matches button').filter({hasText:name}).click()
    await p.locator('#visit').click()
    assert.equal(await p.locator('#street').innerText(),name)
    if(query==='sacolao abc'){
      await key('t')
      await p.waitForFunction(()=>document.querySelector('#guide').textContent.includes('Avenida Dom Pedro II, 14'))
      await key('m')
      await p.locator('#ruler:not(:empty)').waitFor()
      assert.equal(await p.locator('#sights option:not([value=""])').count(),36)
      await search.fill(query)
      assert.equal(await p.locator('#matches button').count(),0)
      await p.locator('#overview').click();await key('m')
      await key('t')
    }
    if(query==='newton correa')assert.equal(await p.locator('#region').innerText(),'Avenida Integração, 50')
  }
  await p.screenshot({path:'artifacts/fonte-night.jpg'})
  await p.reload()
  await p.locator('nav [data-open=map]').click()
  await p.getByText(/2 de 6 descobertos/).waitFor()
  await p.locator('#ruler:not(:empty)').waitFor()
  await search.fill('centro cultural')
  await search.press('Enter')
  await p.locator('#visit').click()
  await p.locator('#world').waitFor()
  assert(await p.locator('#mini').isHidden())
  assert.match(await p.locator('#street').innerText(),/Centro Cultural/)
  console.log('Desktop: clock, minimap, pan, zoom, road highlight and projection, local visits, era, two history cards, movement, collision, night rain and saved settings/progress OK')
  await p.close()
}
async function phone() {
  const p=await pageFor(true)
  await p.screenshot({path:'artifacts/phone-game.jpg'})
  await p.locator('#mini').tap()
  await p.locator('#ruler:not(:empty)').waitFor()
  await p.locator('#locate').tap()
  await p.locator('#overview').tap()
  assert.equal(await p.locator('#sights option:not([value=""])').count(),156)
  await p.locator('#search').fill('615')
  const result=p.locator('#matches button').filter({hasText:'Praça Tiradentes, 615'})
  assert(await result.evaluate(b=>b.scrollWidth<=b.clientWidth))
  await result.tap()
  assert.equal(await p.locator('#sights').inputValue(),'Magazine Luiza')
  await p.getByLabel('Outros lugares de Curvelo').selectOption('Terminal Rodoviário')
  assert.equal(await p.locator('#search').inputValue(),'Terminal Rodoviário')
  await p.locator('#visit').tap()
  assert.equal(await p.locator('#street').innerText(),'Terminal Rodoviário')
  await p.locator('#mini').tap()
  await p.locator('.place').last().tap()
  const run=p.locator('#run'),sprint=p.locator('#sprint')
  for(const mode of [run,sprint]){
    await mode.tap()
    assert.equal(await mode.getAttribute('aria-pressed'),'true')
    await mode.tap()
    assert.equal(await mode.getAttribute('aria-pressed'),'false')
  }
  await run.tap()
  await sprint.tap()
  assert.equal(await run.getAttribute('aria-pressed'),'false')
  const cdp=await p.context().newCDPSession(p)
  const {x,y,width,height}=await p.locator('#stick').boundingBox()
  const touch=(type,offset)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+width/2,y:y+height/2-offset}]})
  await touch('touchStart',0);await touch('touchMove',42)
  await p.waitForFunction(()=>parseInt(document.querySelector('#guide').innerText.split('·')[1])<7)
  await touch('touchEnd',0)
  assert.equal(await sprint.getAttribute('aria-pressed'),'true')
  await p.locator('#interact').tap()
  await p.locator('dialog').waitFor()
  assert.match(await p.locator('dialog').innerText(),/São Geraldo/)
  console.log('Touch: local places list, visit terminal, return to the tour, sprint, joystick and open landmark OK')
  await p.close()
}
try {
  await desktop()
  await phone()
} finally {
  await browser.close()
  if(errors.length)console.error(errors)
}
assert.deepEqual(errors,[])
