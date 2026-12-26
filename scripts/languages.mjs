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
    const checkEdition=async lang=>{
      const note=await p.locator('.project-note').textContent()
      assert(note.startsWith({'pt-BR':'Versão experimental',en:'Experimental version',es:'Versión experimental'}[lang]))
      assert(note.includes(lang==='en'?'AI':'IA'))
      const url=await p.locator('link[hreflang="'+lang+'"]').getAttribute('href')
      assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),url)
      assert.equal(await p.locator('meta[property="og:url"]').getAttribute('content'),url)
      const schema=JSON.parse(await p.locator('script[type="application/ld+json"]').textContent())
      assert.equal(schema.inLanguage,lang)
      assert.equal(schema.url,url)
      assert.equal(schema.description,await p.locator('meta[name=description]').getAttribute('content'))
      assert.match(await p.title(),lang==='en'?/Virtual walking tour/:lang==='es'?/Paseo virtual/:/Passeio virtual/)
      assert.equal(new URL(p.url()).pathname,new URL(url).pathname)
    }
    await p.goto(base+code+'/')
    await checkEdition(code)
    assert.equal(await p.locator('html').getAttribute('lang'),code)
    assert.equal(await p.locator('#language').inputValue(),code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.locator('#home [data-open=controls]').click()
    assert.equal(await p.locator('#heading').textContent(),controls)
    await p.keyboard.press('Escape')
    await p.locator('#home [data-open=map]').click()
    await p.locator('#sights:enabled').waitFor()
    for(const [en,es,place] of [
      ['Rua Uberaba ramp','Rampa de la Rua Uberaba','Basílica · Rampa da Rua Uberaba'],
      ['Rua Uberaba steps','Escalera de la Rua Uberaba','Basílica · Escada da Rua Uberaba'],
      ['3 steps and ramp','3 escalones y rampa','Matriz · 3 degraus e rampa'],
      ['12 steps','12 escalones','Matriz · 12 degraus'],
      ['Craft cooperative','Cooperativa artesanal','Cooperativa Dedo de Gente'],
      ['Safety equipment','Equipo de protección','Protege JP'],
      ['Senior home mural','Mural del hogar de ancianos','Casa dos Idosos'],
      ['Medical centre','Centro de medicina','Núcleo de Medicina'],
      ['Vet shop','Tienda veterinaria','RC Agro Pet Center'],
      ['Park pergola','Pérgola de la plaza','Pergolado da praça'],
      ['Basilica bus stop','Parada de autobús de la basílica','Ponto de ônibus da Basílica'],
      ['Avenida JK corner','Esquina de la Avenida JK','Esquina da JK'],
      ['20 Avenida JK','Avenida JK 20','Número 20 da JK'],
      ['Praça Voluntários bus shelter','Parada de la Praça Voluntários','Abrigo da Praça Voluntários'],
      ['Juice bar','Bar de jugos','Sucos & Salgados São Geraldo'],
      ['JK grill','Parrilla JK','Churrasquinho JK'],
      ['Avenida JK verandas','Porches de la Avenida JK','Varandas da JK'],
      ['Sete de Setembro garden','Jardín de Sete de Setembro','Jardim da Sete de Setembro'],
      ['Avenida JK grilles','Rejas de la Avenida JK','Casa das grades da JK'],
      ['Balconies at 123','Balcones del 123','Sacadas do 123'],
      ['Palm corner','Esquina de las palmeras','Rua Diamante · Esquina das palmeiras'],
      ['Stone garden','Jardín de piedra','Rua Contria · Jardim de pedra'],
      ['Balconies at 59','Balcones del 59','Rua Dr. Márcio · Sacadas do 59'],
      ['Avenida JK crossing','Cruce de la Avenida JK','Travessia da Avenida JK'],
      ['Tree with aerial roots','Árbol de raíces aéreas','Árvore de raízes aéreas'],
      ['Outdoor altar','Cruz de la plaza','Cruzeiro da Praça São Geraldo'],
      ['Plaza ramp','Rampa de la plaza','Rampa da Praça São Geraldo'],
      ['Saint Gerard square','Plaza de San Gerardo','Praça Voluntários da Pátria'],
      ['emergency department','urgencias','Pronto Atendimento Municipal'],
      ['health clinic','centro de salud','UBS Rubens Lucena'],
      ['downtown supermarket','supermercado del centro','Supermercados BH · Centro'],
      ['padre celso school','escuela padre celso','Escola Municipal Padre Celso de Carvalho'],
      ['assembly of god','asamblea de dios','Assembleia de Deus'],
      ['municipal market','mercado municipal','Mercado Municipal'],
      ['former slaughterhouse','antiguo matadero','Antigo Matadouro · Espaço Multiuso'],
      ['maria amalia school','escuela maria amalia','Escola Municipal Maria Amália'],
      ['oil factory chimney','chimenea de la fabrica de aceite','Chaminé da Antiga Fábrica de Óleo'],
      ['sanitaria lake','laguna sanitaria','Lago Sanitária']
    ]){
      await p.locator('#search').fill(code==='en'?en:es)
      await p.locator('#search').press('Enter')
      assert.equal(await p.locator('#sights').inputValue(),place)
      if(place.startsWith('Matriz · ')){
        const label='Matriz · '+(code==='en'?en:es)
        assert.equal(await p.locator('#sights option:checked').textContent(),label)
        assert.equal(await p.locator('#search').inputValue(),label)
      }
      assert(await p.locator('#visit').isVisible())
    }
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
    await checkEdition('pt-BR')
    assert.equal(await p.locator('#heading').textContent(),'Configurações')
    await p.locator('dialog [data-open=close]').click()
    assert.equal(await p.locator('#pace').textContent(),'Correndo')
    await p.reload()
    assert.equal(await p.locator('#play').textContent(),'Iniciar jornada')
    await p.setViewportSize({width:390,height:844})
    await p.locator('#language').selectOption(code)
    await checkEdition(code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.reload()
    assert.equal(await p.locator('#language').inputValue(),code)
    assert.equal(await p.locator('#play').textContent(),start)
    await p.close()
    console.log(code,'landing page, directions, story, keyboard and language switching OK')
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
