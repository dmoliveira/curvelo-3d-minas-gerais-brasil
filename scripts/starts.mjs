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
    for(const [query,place] of [
      ['Abrigo da Praça Voluntários','Abrigo da Praça Voluntários'],['JK com Voluntários','Esquina da JK'],
      ['Praça Voluntários','Praça Voluntários da Pátria'],['Voluntários','Praça Voluntários da Pátria']]){
      await p.locator('#search').fill(query)
      await p.locator('#search').press('Enter')
      assert.equal(await p.locator('#sights').inputValue(),place,query)
    }
    await press('#visit')
    await p.locator('#world').waitFor()
    const view=await p.evaluate(()=>{
      const g=window.walk
      return [...g.position, -Math.sin(g.yaw), -Math.cos(g.yaw)]
    })
    assert.deepEqual(view.slice(0,2),[131,-700])
    assert(view[2]>.2&&view[3]>.95)
    const gap=await p.evaluate(()=>{
      const g=window.walk
      g.pause()
      const place=spawn=>({name:'Dom Pedro II',entry:[148,-570],spawn,pitch:.05,custom:true})
      g.travel(place([147,-594]))
      g.life.update(0,g.position)
      const actor=g.life.actors.find(a=>a.lane&&Math.abs(a.pos[0]-147)<6&&a.pos[1]>-640&&a.pos[1]<-560)
      if(!actor)throw Error('Expected avenue traffic')
      const pin=[...actor.pos]
      g.travel(place(pin))
      g.life.update(0,g.position)
      return [Math.hypot(g.position[0]-pin[0],g.position[1]-pin[1]),
        Math.hypot(g.position[0]-actor.pos[0],g.position[1]-actor.pos[1])]
    })
    assert(gap[0]<.01&&gap[1]>4,'moving vehicle covers a map arrival')
    await p.reload()
    await press('#home [data-open=map]')
    await ready()
    await pick(-72,36)
    assert(await p.locator('#visit').isVisible())
    assert.match(await p.locator('#visit').textContent(),/Começar aqui/)
    await press('#visit')
    await p.locator('#world').waitFor()
    const position=(named=false)=>p.evaluate(named=>{
      const g=window.walk
      const [x,z]=g.position
      const arrival=named?!g.destination.custom&&x===g.destination.spawn[0]&&z===g.destination.spawn[1]
        :g.destination.custom
      return {x,z,ok:arrival&&!g.walls.blocked(x,z)&&!g.city.walls.blocked(x,z)
        &&g.city.lakes.every(lake=>lake.bank(x,z)>0)}
    },named)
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
    for(const [name,actual,street=false] of [
      ['Creche Santa Cruz','Creche Municipal Irany Augusta Menezes'],['Largo Padre Renato, 175','Creche Municipal Irany Augusta Menezes'],
      ['Santa Cruz daycare','Creche Municipal Irany Augusta Menezes'],['Guardería Santa Cruz','Creche Municipal Irany Augusta Menezes'],
      ['Parquinho de Santa Cruz','Parquinho do Largo'],['Outdoor gym','Parquinho do Largo'],['Gimnasio al aire libre','Parquinho do Largo'],
      ['Campo dos Romeiros','Campo Santa Cruz'],['Santa Cruz football field','Campo Santa Cruz'],['Cancha Santa Cruz','Campo Santa Cruz'],
      ['Rua Dr. Márcio de Carvalho Lopes','Rua Doutor Márcio de Carvalho Lopes',true],
      ['Rua Contria','Rua Contria',true],['Rua Davi Siqueira','Rua Davi Pereira da Silva',true],
      ['Som do Céu','Igreja Quadrangular Som do Céu'],['Davi Pereira da Silva, 215','Igreja Quadrangular Som do Céu'],
      ['Largo de Santa Cruz','Largo Padre Renato Van Gessel'],['Van Gessel','Largo Padre Renato Van Gessel'],
      ['Arena Santa Cruz','Arena Filho do Vento'],['Milton Joaquim Diniz, 89','Arena Filho do Vento'],
      ['Santa Cruz','Santa Cruz · Esquina das três árvores'],['Milton Joauim Diniz #130','Milton Joaquim Diniz, 130'],
      ['Avenida Milton Joaquim Diniz, 94','Santa Cruz · Esquina das três árvores'],['Av. Milton Joaquim Diniz, 130','Milton Joaquim Diniz, 130'],
      ['Rua Diamante, 177','Rua Diamante · Esquina das palmeiras'],['Rua Contria, 20','Rua Contria · Jardim de pedra'],
      ['Rua Dr. Márcio de Carvalho Lopes, 59','Rua Dr. Márcio · Sacadas do 59'],
      ['Rua Doutor Márcio de Carvalho Lopes, 59','Rua Dr. Márcio · Sacadas do 59'],
      ['Rua Dr. Márcio de Carvalho Lopes','Rua Doutor Márcio de Carvalho Lopes',true],
      ['Av. JK, 89','Casa das grades da JK'],['Av. JK, 117','Sacadas do 123'],
      ['Av. JK, 123','Sacadas do 123'],['Balcones del 123','Sacadas do 123'],['Balconies at 123','Sacadas do 123'],
      ['Av. JK, 97','Sucos & Salgados São Geraldo'],['Av. JK, 107','Churrasquinho JK'],
      ['Avenida Juscelino Kubitschek, 107','Churrasquinho JK'],['Avenida Juscelino Kubitschek, 97','Sucos & Salgados São Geraldo'],
      ['Av. JK, 42','Varandas da JK'],['Avenida Juscelino Kubitschek, 42','Varandas da JK'],
      ['Av. JK, 20','Número 20 da JK'],['Avenida Juscelino Kubitschek, 20','Número 20 da JK'],
      ['Rua Uberaba, 1','RC Agro Pet Center'],['Rua Juvenal Gonzaga, 132','RC Agro Pet Center'],
      ['Rua Uberaba, 21','Núcleo de Medicina'],['Rua Uberaba, 39','Casa dos Idosos'],
      ['Rua Uberaba, 49','Protege JP'],['Rua Uberaba, 65','Cooperativa Dedo de Gente'],
      ['Silveira Lobo','Rua Doutor Viriato Mascarenhas Gonzaga',true],
      ['R. Des. Barata','Rua Desembargador Barata',true],
      ['R. Raim Marq.','Rua Raimunda Souza Marques',true],['Rua Levindo Augusto Pereira','Rua Coronel Levindo Augusto Pereira',true],
      ['Beco Manuel Rocha','Beco Manuel Rocha',true],['Beco Manoel Rocha','Beco Manuel Rocha',true]]){
      await p.locator('#search').fill(name)
      await p.locator('#search').press('Enter')
      await press('#visit')
      assert.equal(await p.evaluate(()=>window.walk.destination.name),actual)
      // Named sights and numbered addresses lead to the modelled door, street-only
      // queries to a free custom pin near the centre of that street.
      assert((await position(!street)).ok,name)
      await press('#mini')
      await ready()
    }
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
