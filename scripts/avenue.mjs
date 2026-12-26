// Exercise links from the release notes using only the public controls.
// Hold W through each shop threshold and save the camera at the counter.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.argv[2]||'http://127.0.0.1:5173/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:1170,height:738}})
  p.setDefaultTimeout(25000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const visit=async slug=>{
    await p.goto(base+'?vista='+slug)
    await p.locator('#sights:enabled').waitFor()
  }
  const indoors=()=>p.waitForFunction(()=>document.querySelector('#region')?.textContent.includes('Interior imaginado'))
  for(const [slug,name] of [
    ['hotel-bandeirante','Hotel Bandeirante'],
    ['antigo-liceu-mineiro','Antigo Liceu Mineiro'],
    ['prefeitura-municipal','Prefeitura Municipal'],
    ['matriz-de-santo-antonio','Matriz de Santo Antônio'],
    ['matriz-9-degraus','Matriz de Santo Antônio'],
    ['matriz-12-degraus','Matriz de Santo Antônio'],
    ['matriz-3-degraus-e-rampa','Matriz de Santo Antônio'],
    ['matriz-5-degraus','Matriz de Santo Antônio'],
    ['coreto-da-praca-tiradentes','Coreto da Praça Tiradentes']
  ]){
    await visit(slug)
    await p.locator('#visit').click()
    await p.locator('#world').waitFor()
    await p.keyboard.press('Shift')
    await p.keyboard.down('w')
    try{
      await p.waitForFunction(name=>document.querySelector('#street')?.textContent===name&&
        (name==='Matriz de Santo Antônio'?/4 saídas laterais/:/Saia pela entrada|Saída pela escada/).test(document.querySelector('#region')?.textContent),name)
    }finally{await p.keyboard.up('w')}
    console.log(slug,'linked walk inside OK')
  }
  for(const kind of ['escada','rampa']){
    await visit('basilica-'+kind+'-da-rua-uberaba')
    await p.locator('#visit').click()
    await p.locator('#world').waitFor()
    if(kind==='rampa')await p.waitForFunction(()=>document.querySelector('#hint')?.textContent.includes('com D'))
    await p.keyboard.press('Shift')
    await p.keyboard.down('w')
    try{
      if(kind==='rampa'){
        await p.waitForFunction(()=>document.querySelector('#region')?.textContent==='Entrada lateral · Rua Uberaba')
        await p.keyboard.up('w')
        await p.keyboard.down('d')
      }
      await p.waitForFunction(()=>document.querySelector('#street')?.textContent==='Basílica de São Geraldo'&&
        document.querySelector('#region')?.textContent.includes('2 na Rua Uberaba'))
    }finally{
      await p.keyboard.up('w')
      await p.keyboard.up('d')
    }
    console.log('Rua Uberaba '+kind+' linked walk inside OK')
  }
  await visit('ponto-de-taxi-da-matriz')
  assert.equal(await p.locator('#sights').inputValue(),'Ponto de Táxi da Matriz')
  await p.locator('#visit').click()
  await p.locator('#world').waitFor()
  await p.keyboard.down('w')
  try{await indoors()}finally{await p.keyboard.up('w')}
  assert.equal(await p.locator('#street').innerText(),'Ponto de Táxi da Matriz')
  await p.keyboard.down('s')
  try{await p.waitForFunction(()=>!document.querySelector('#region')?.textContent.includes('Interior imaginado'))}
  finally{await p.keyboard.up('s')}
  console.log('Taxi booth entry and exit OK')
  for(const [slug,name] of [
    ['esquina-da-jk','Esquina da JK'],
    ['numero-20-da-jk','Número 20 da JK'],
    ['abrigo-da-praca-voluntarios','Abrigo da Praça Voluntários'],
    ['varandas-da-jk','Varandas da JK'],
    ['jardim-da-sete-de-setembro','Jardim da Sete de Setembro'],
    ['casa-das-grades-da-jk','Casa das grades da JK'],
    ['santa-cruz-esquina-das-tres-arvores','Santa Cruz · Esquina das três árvores'],
    ['igreja-quadrangular-som-do-ceu','Igreja Quadrangular Som do Céu'],
    ['largo-padre-renato-van-gessel','Largo Padre Renato Van Gessel'],
    ['arena-filho-do-vento','Arena Filho do Vento'],
    ['milton-joaquim-diniz-130','Milton Joaquim Diniz, 130'],
    ['sacadas-do-123','Sacadas do 123'],
    ['travessia-da-avenida-jk','Travessia da Avenida JK'],
    ['ponto-de-onibus-da-basilica','Ponto de ônibus da Basílica'],
    ['jardim-da-basilica','Jardim da Basílica'],
    ['patio-da-secretaria','Pátio da Secretaria'],
    ['casa-dos-idosos','Casa dos Idosos'],
    ['casa-luciano','Casa Luciano'],
    ['cruzeiro-da-praca-sao-geraldo','Cruzeiro da Praça São Geraldo'],
    ['rampa-da-praca-sao-geraldo','Rampa da Praça São Geraldo'],
    ['pergolado-da-praca','Pergolado da praça'],
    ['arvore-de-raizes-aereas','Árvore de raízes aéreas'],
    ['imagem-de-santo-antonio','Imagem de Santo Antônio'],
    ['marco-do-centenario','Marco do Centenário']
  ]){
    await visit(slug)
    assert.equal(await p.locator('#sights').inputValue(),name)
    await p.locator('#visit').click()
    await p.locator('#world').waitFor()
    await p.waitForFunction(name=>document.querySelector('#street')?.textContent===name,name)
    assert.doesNotMatch(await p.locator('#region').innerText(),/Interior imaginado/)
    console.log(name,'exterior viewpoint OK')
  }
  await visit('beco-manuel-rocha')
  assert.equal(await p.locator('#search').inputValue(),'Beco Manuel Rocha')
  await p.locator('#visit').click()
  await p.locator('#world').waitFor()
  await p.keyboard.press('Shift')
  await p.keyboard.down('w')
  try{
    for(const road of ['Beco Manuel Rocha','Rua Doutor Viriato Mascarenhas Gonzaga'])
      await p.waitForFunction(road=>document.querySelector('#street')?.textContent===road,road)
  }finally{await p.keyboard.up('w')}
  console.log('Linked walk through Beco Manuel Rocha to Viriato OK')
  const shops=[['fazendo-a-festa','Fazendo a Festa'],['bar-do-zalem','Bar do Zalem'],['sacolao-santo-antonio','Sacolão Santo Antônio'],
    ['lanchonete-do-toldo-verde','Lanchonete do toldo verde'],['oab-curvelo','OAB Curvelo'],['super-minas','Super Minas'],
    ['embalabem','EmbalaBEM'],['bom-paladar','Bom Paladar'],['hortifruti-central','Hortifruti Central'],
    ['mais-celular','Mais Celular'],['casa-de-carnes-rocha','Casa de Carnes Rocha'],['ponto-do-acai','Ponto do Açaí'],
    ['sitios-e-quintais','Sítios e Quintais'],['atacadao-do-bras','Atacadão do Brás'],
    ['magazine-luiza','Magazine Luiza'],['habitar-imoveis','Habitar Imóveis'],['nelliu-s-lanches','Nelliu’s Lanches'],
    ['auto-escola-do-povo','Auto Escola do Povo'],['posto-sao-geraldo','Posto São Geraldo'],
    ['tok-final','Tok Final'],
    ['delicias-da-empada','Delícias da Empada'],
    ['rota-do-corpo','Rota do Corpo'],
    ['musilar','Musilar'],
    ['eletronica-curvelo','Eletrônica Curvelo'],
    ['gerencia-de-recursos-humanos','Gerência de Recursos Humanos'],
    ['itau','Itaú'],
    ['pastelaria-oriental','Pastelaria Oriental'],
    ['galeria-grao-mogol','Galeria Grão Mogol'],
    ['loja-yan','Loja Yan'],
    ['creditiva','Creditiva'],
    ['bradesco','Bradesco'],
    ['lojas-carvalho','Lojas Carvalho'],
    ['rede-albatroz','Rede Albatroz'],
    ['sicoob-uniao-central','Sicoob União Central'],
    ['edificio-santo-antonio','Edifício Santo Antônio'],
    ['doce-cia','Doce & Cia'],
    ['auto-escola-santa-helena','Auto Escola Santa Helena'],
    ['bela-gula','Bela Gula'],
    ['lr-celular-acessorios','LR Celular & Acessórios'],
    ['secretaria-de-estado-de-fazenda','Secretaria de Estado de Fazenda'],
    ['lojas-americanas','Lojas Americanas'],
    ['tim','TIM'],
    ['vamos-sorrir','Vamos Sorrir'],
    ['clinica-santo-antonio','Clínica Santo Antônio'],
    ['central-imagem','Central Imagem'],
    ['casas-bahia','Casas Bahia'],
    ['hospital-do-dente','Hospital do Dente'],
    ['pernambucanas','Pernambucanas'],
    ['santander','Santander'],
    ['preciosa','Preciosa'],
    ['contabilidade-caldeira','Contabilidade Caldeira'],
    ['triska','Triska'],
    ['kase','Kase'],
    ['help','help!'],
    ['edificio-geraldo-diniz','Edifício Geraldo Diniz'],
    ['ellen-modinha','Ellen Modinha'],
    ['corlaite','Corlaite'],
    ['rabello-calcados','Rabello Calçados'],
    ['tecno-loja-outlet','Tecno Loja Outlet'],
    ['vitrine-do-jeans','Vitrine do Jeans'],
    ['ed-geraldo-diniz-irineu','Ed. Geraldo Diniz · Irineu'],
    ['agibank','Agibank'],
    ['monfarma','Monfarma'],
    ['mega-beef-frigorifico','Mega Beef Frigorífico'],
    ['hotel-chale-centro','Hotel Chalé Centro'],
    ['cabocla-modas','Cabocla Modas'],
    ['passo-certo-calcados','Passo Certo Calçados'],
    ['h-fashion','H Fashion'],
    ['bsw-calcados','BSW Calçados'],
    ['a-ideal-modas','A Ideal Modas'],
    ['drogaria-cristina','Drogaria Cristina'],
    ['cooperativa-dedo-de-gente','Cooperativa Dedo de Gente'],
    ['protege-jp','Protege JP'],
    ['nucleo-de-medicina','Núcleo de Medicina'],
    ['rc-agro-pet-center','RC Agro Pet Center'],
    ['sucos-salgados-sao-geraldo','Sucos & Salgados São Geraldo'],
    ['churrasquinho-jk','Churrasquinho JK'],
    ['secretaria-e-loja-da-basilica','Secretaria e Loja da Basílica'],
    ['restaurante-tradicao','Restaurante Tradição']]
  for(const [slug,name] of shops){
    await visit(slug)
    assert.equal(await p.locator('#sights').inputValue(),name)
    await p.locator('#visit').click()
    await p.locator('#world').waitFor()
    await p.keyboard.down('w')
    try{await indoors()}finally{await p.keyboard.up('w')}
    assert.equal(await p.locator('#street').innerText(),name)
    if(name==='Casas Bahia'||name==='Secretaria e Loja da Basílica')assert.match(await p.locator('#region').innerText(),/3 saídas/)
    if(/Geraldo Diniz|Restaurante Tradição|Sucos & Salgados/.test(name))
      assert.match(await p.locator('#region').innerText(),/2 saídas/)
    await p.locator('#mini').click()
    await p.locator('#sights:enabled').waitFor()
    await p.locator('#saved-tab').click()
    // Keep the production limit. Make room when testing more than ten stops.
    if(await p.locator('#saved-count').textContent()==='10/10')
      await p.locator('#saved-list button[title="Remover dos favoritos"]').first().click()
    await p.locator('#save-here').click()
    await p.locator('#tour-tab').click()
    await p.locator('.place').last().click()
    await p.locator('#mini').click()
    await p.locator('#sights:enabled').waitFor()
    await p.locator('#saved-tab').click()
    await p.locator('.warp').last().click()
    await indoors()
    assert.equal(await p.locator('#street').innerText(),name)
    console.log(name,'linked approach and indoor favourite OK')
  }
  await p.keyboard.press('t')
  await p.waitForFunction(()=>document.querySelector('#era span')?.textContent==='1963')
  await visit('bar-do-zalem')
  assert.match(await p.locator('#map-tip').textContent(),/1963/)
  await p.locator('#visit').click()
  await p.locator('#world').waitFor()
  assert.equal(await p.locator('#era span').textContent(),'1963')
  await p.keyboard.press('t')
  await p.waitForFunction(()=>document.querySelector('#street')?.textContent==='Bar do Zalem')
  await visit('unknown-place')
  assert.equal(await p.locator('#visit').isVisible(),false)
  assert.deepEqual(errors,[])
  console.log('1963 preference, return to Hoje and unknown viewpoint OK')
}finally{await browser.close()}
