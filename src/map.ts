import {alley,beco,roadAliases,travessa} from './avenueRoads'
import {explored} from './exploration'
import {sectors,sectorAt,west,east,north,south,cellWidth,cellHeight} from './grid'
import {favorites} from './favorites'
import {inCity,nearestStreet,pin} from './arrivals'
import {t,waypointLabel} from './locale'
import {cartography} from './cartography'
import {schoolName} from './crechePlan'
import {playName} from './playPlan'
import {fieldName} from './fieldPlan'
import {somName} from './somPlan'
import {largoName} from './largoParking'
import {arenaName} from './arenaPlan'
import {forkName,redRoofName} from './miltonPlan'
import {diamanteView} from './diamanteCrestPlan'
import {stoneView} from './contriaGardenPlan'
import {balconyView} from './marcioPlan'
import {blocks,distance,places,prefs,seen,streets,type Pair,type Viewpoint,type Waypoint} from './places'
import {basilicaEntries,matrizEntries,lakeName,chimneyName,localSights,sportsName,squareName} from './placement'

export const mapPanel=`
  <div class="map-frame">
    <canvas id="map" aria-label="Mapa de Curvelo. Arraste para mover, use + e − para ampliar."></canvas>
    <div class="map-search">
      <label><i data-i="Search"></i><input id="search" autocomplete="off" type="search" placeholder="Rua ou lugar" aria-label="Buscar rua ou lugar"></label>
      <div id="matches" hidden></div>
    </div>
    <button id="sectors" title="Áreas exploradas" aria-label="Áreas exploradas" aria-controls="sector-list" aria-expanded="false">
      <i data-i="Grid2X2"></i><span></span><i data-i="X"></i>
    </button>
    <div id="sector-list" aria-label="Escolha uma área" role="group" hidden></div>
    <div class="map-tools">
      <button id="zoom-in" title="Ampliar" aria-label="Ampliar"><i data-i="Plus"></i></button>
      <button id="zoom-out" title="Reduzir" aria-label="Reduzir"><i data-i="Minus"></i></button>
      <button id="locate" class="ingame" title="Minha posição" aria-label="Minha posição"><i data-i="LocateFixed"></i></button>
      <button id="overview" title="Ver todo o roteiro" aria-label="Ver todo o roteiro"><i data-i="Route"></i></button>
    </div>
    <span id="ruler"></span>
    <span id="map-tip" role="status">Toque no mapa para escolher um ponto</span>
    <span role="status" id="pin-feedback" hidden></span>
    <div class="map-actions">
      <button id="save-point" hidden><i data-i="Star"></i></button>
      <button id="visit" hidden><i data-i="MapPin"></i>Visitar</button>
      <button id="set-guide" hidden><i data-i="Navigation2"></i>Guiar até aqui</button>
    </div>
  </div>`

type Player={position:Pair,yaw:number,pitch:number,destination:Waypoint,room?:{name:string},city:{street:(x:number,z:number)=>string}}
type Label={name:string,at:Pair,angle:number,length:number,major:boolean}
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n))
const normalize=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[,\s]+/g,' ').trim()
const fromCM=([x,z]:Pair):Pair=>[x/100,z/100]
const names=['Estação','Leque e Palco','Cine Virgínia','Prefeitura','Matriz','Basílica']
// Replace the handoff's approximate road-node arrivals with model entrances.
const replaced=new Set([0,2,3,4,8,9,10,12,14,15,16,19,22,26,29,30,31])

export async function drawMap(canvas:HTMLCanvasElement,player:Player|undefined,visit:(i:number|Viewpoint)=>void,guide:(p:Waypoint)=>void,linkedPlace?:string){
  const [atlas,data]=await Promise.all([streets(),blocks(),document.fonts.ready])
  if(!canvas.isConnected||!canvas.closest('dialog')?.open)return
  const base=cartography(atlas,data)
  const ctx=canvas.getContext('2d')!
  const root=canvas.parentElement!
  const ui=(id:string)=>root.querySelector<HTMLButtonElement>('#'+id)!
  const search=root.querySelector<HTMLInputElement>('#search')!
  const results=root.querySelector<HTMLElement>('#matches')!
  const tip=root.querySelector<HTMLElement>('#map-tip')!
  const startButton=ui('visit')
  if(!player)startButton.lastChild!.textContent=t('Começar aqui')
  const ruler=root.querySelector<HTMLElement>('#ruler')!
  const toggle=ui('sectors')
  const grid=root.querySelector<HTMLElement>('#sector-list')!
  const count=explored.size+'/'+sectors.length
  const current=player&&sectorAt(...player.position)
  toggle.querySelector('span')!.textContent=count
  let region:typeof current
  function showGrid(open:boolean){
    grid.hidden=!open
    root.classList.toggle('exploring',open)
    toggle.setAttribute('aria-expanded',String(open))
    toggle.title=t(open?'Voltar ao mapa':'Áreas exploradas')
    toggle.setAttribute('aria-label',toggle.title+' · '+count)
    tip.textContent=t(open?'Escolha uma área':'Toque no mapa para escolher um ponto')
    region=undefined
  }
  showGrid(false)
  const labels:Label[]=[]
  const avenues:Label[]=[]
  const index=new Map<string,Waypoint>()
  for(const p of places)index.set(p.name,p)
  // Search also accepts visitor terms. The marker keeps the local name.
  const aliases=[['Railway station','Estación de tren'],['Fan stage','Escenario'],['Cinema','Cine'],
    ['City Hall','Ayuntamiento'],['Parish church','Iglesia matriz'],['Basilica of Saint Gerard','Basílica de San Gerardo']]
  aliases.forEach((terms,i)=>terms.forEach(term=>index.set(term,places[i])))
  index.set('Centro Cultural',places[0])
  index.set('Praça da Estação',places[0])
  index.set('Cine Virgínia',places[2])
  index.set('Edifício Sede Prefeito Olavo de Matos',places[3])
  const sideEntries=new Set<Waypoint>([...matrizEntries,...basilicaEntries])
  const sights=localSights(atlas,prefs.era==='Hoje')
  const more=root.parentElement!.querySelector<HTMLSelectElement>('#sights')!
  // Keep the address list separate. One street can have many destinations
  // and even an identical number on two different streets (e.g. 615).
  const addresses:[string,Waypoint][]=[[travessa+', 520',places[4]]]
  for(const p of [...places,...sights])if(/, \d/.test(p.square))addresses.push([p.square,p])
  const visitorTerms:Record<string,string[]>={
    [diamanteView.name]:['Diamante, 177','Esquina das palmeiras','Palm corner','Esquina de las palmeras'],
    [stoneView.name]:['Contria, 20','Jardim de pedra','Stone garden','Jardín de piedra'],
    [balconyView.name]:['Rua Dr. Márcio de Carvalho Lopes, 59','Rua Márcio de Carvalho Lopes, 59','Sacadas do 59','Balconies at 59','Balcones del 59'],
    [forkName]:['Santa Cruz','Bifurcação de Santa Cruz','Esquina das três árvores','Milton com Rua David Pereira da Silva','Av. Milton Joaquim Diniz, 94'],
    [somName]:['Igreja do Evangelho Quadrangular','Som do Céu','Davi Siqueira, 215','Igreja de Santa Cruz','Foursquare Church','Iglesia Cuadrangular','Som do Céu Church'],
    [largoName]:['Largo Padre Renato','Padre Renato Van Gessel','Largo de Santa Cruz','Davi Pereira da Silva, 137','Davi Pereira da Silva, 149','Van Gessel Square','Plaza Van Gessel'],
    [playName]:['Parquinho de Santa Cruz','Academia ao ar livre','Parque infantil do Largo','Santa Cruz playground','Outdoor gym','Parque infantil de Santa Cruz','Gimnasio al aire libre'],
    [schoolName]:['Creche Santa Cruz','Creche Municipal Santa Cruz','Largo Padre Renato, 175','Santa Cruz daycare','Guardería Santa Cruz','R. Diamante com Largo Padre Renato'],
    [fieldName]:['Campo dos Romeiros','Campo do Santa Cruz','Campo de Santa Cruz','Santa Cruz football field','Cancha Santa Cruz'],
    [arenaName]:['Campo society','Arena Santa Cruz','Av. Milton Joaquim Diniz, 89','Covered football pitch','Cancha cubierta'],
    [redRoofName]:['Avenida Milton Joaquim Diniz, 130','Av. Milton Joaquim Diniz, 130','Milton Diniz, 130','Santa Cruz, 130'],
    'Sucos & Salgados São Geraldo':['Av. JK, 97','JK 97','Sucos e Salgados São Geraldo','Água de coco','Juice bar','Bar de jugos'],
    'Churrasquinho JK':['Av. JK, 107','JK 107','Churrasquinho','JK grill','Parrilla JK'],
    'Secretaria e Loja da Basílica':['Secretaria da Basílica','Loja da Basílica','Praça do Santuário','Basilica shop','Tienda de la basílica'],
    'Cooperativa Dedo de Gente':['Artesanato','Dedo de Gente','Craft cooperative','Cooperativa artesanal'],
    'Protege JP':['EPI','Equipamentos de proteção','Safety equipment','Equipo de protección'],
    'Casa dos Idosos':['Praça São Geraldo, 39','SSVP','Senior home mural','Mural del hogar de ancianos'],
    'Núcleo de Medicina':['Clissof','Medical centre','Centro de medicina'],
    'RC Agro Pet Center':['Rua Uberaba, 1','Rua Juvenal Gonzaga, 132','Agro Pet','Veterinário','Vet shop','Tienda veterinaria'],
    'Esquina da JK':['Avenida JK corner','Esquina de la Avenida JK','JK com Voluntários','Muro de pedra'],
    'Número 20 da JK':['20 Avenida JK','Avenida JK 20','JK 20','Galpão da JK','Avenida Juscelino Kubitschek, 20','Av. JK, 20'],
    'Abrigo da Praça Voluntários':['Praça Voluntários bus shelter','Parada de la Praça Voluntários','Ponto da Praça Voluntários'],
    'Varandas da JK':['Avenida JK verandas','Porches de la Avenida JK','Avenida Juscelino Kubitschek, 42','Av. JK, 42','JK 42'],
    'Jardim da Sete de Setembro':['Sete de Setembro garden','Jardín de Sete de Setembro','Jardim da JK'],
    'Casa das grades da JK':['Avenida JK grilles','Rejas de la Avenida JK','Av. JK, 89','Avenida Juscelino Kubitschek, 89','JK 89'],
    'Sacadas do 123':['Balconies at 123','Balcones del 123','Av. JK, 123','Avenida Juscelino Kubitschek, 123','JK 123','Av. JK, 117','Avenida Juscelino Kubitschek, 117'],
    'Travessia da Avenida JK':['Avenida JK crossing','Cruce de la Avenida JK','Faixa da JK','BR-259'],
    'Ponto de ônibus da Basílica':['Basilica bus stop','Parada de autobús de la basílica','Abrigo de ônibus','Ponto da JK'],
    'Jardim da Basílica':['Basilica garden','Jardín de la basílica','Jardim dos ciprestes'],
    'Pátio da Secretaria':['Arco da Secretaria','Parish office courtyard','Patio de la secretaría'],
    'Pergolado da praça':['Pérgola','Pergola','Pergolado','Jardim da praça'],
    'Árvore de raízes aéreas':['Raízes','Aerial roots','Raíces aéreas','Juvenal Gonzaga'],
    'Cruzeiro da Praça São Geraldo':['Altar da praça','Cruz da praça','Outdoor altar','Cruz de la plaza','Palco da praça'],
    'Rampa da Praça São Geraldo':['Rampa do palco','Plaza ramp','Rampa de la plaza'],
    'Basílica · Rampa da Rua Uberaba':['Rampa da Basílica','Basilica ramp','Rampa de la basílica'],
    'Basílica · Escada da Rua Uberaba':['Escada da Basílica','Basilica steps','Escalera de la basílica'],
    'A Ideal Modas':['Bicicletas','A Ideal','Bikes','Bicicletas e roupas'],
    'Drogaria Cristina':['Farmácia 394','Drogaria e Perfumaria Cristina','Pharmacy','Farmacia'],
    'Monfarma':['Farmácia de manipulação','Farmácia 405','Compounding pharmacy','Farmacia magistral'],
    'Mega Beef Frigorífico':['Mega Beff','Açougue','Butcher','Carnicería'],
    'Hotel Chalé Centro':['Hotel Chalé da Prata','Chalé Hotel'],
    'Cabocla Modas':['Brinquedos','Toy store','Juguetería'],
    'BSW Calçados':['BSW Calçados e Acessórios'],
    'H Fashion':['Hering'],
    'Rabello Calçados':['Rabelo Calçados','Praça Tiradentes 429','Shoe shop','Zapatería'],
    'Triska':['Triska Moda Íntima','Loja 09'],
    'Kase':['Acessórios e assistência técnica','Phone accessories','Accesorios para móviles'],
    'help!':['BMG','Banco BMG'],
    'Edifício Geraldo Diniz':['Centro Comercial Geraldo Diniz','Commercial arcade','Galería comercial'],
    'Ed. Geraldo Diniz · Irineu':['Edifício Geraldo Diniz Irineu','Rua Prefeito Irineu Moreira Gonzaga','Arcade north door','Entrada norte de la galería'],
    'Tecno Loja Outlet':['Artigos eletrônicos','Electronics outlet','Tienda de electrónica'],
    'Vitrine do Jeans':['Denim','Jeans'],
    'Agibank':['Agi','Banco Agibank'],
    'Marco do Centenário':['1875','1975','Centennial monument','Centenary marker','Monumento del centenario'],
    'Imagem de Santo Antônio':['Estátua de Santo Antônio','Saint Anthony statue','Estatua de San Antonio'],
    'Ponto de Táxi da Matriz':['taxi rank','taxi stand','parada de taxis'],
    'Cemitério das Palmeiras':['Cemetery','Cementerio'],
    'Lojas Americanas':['Avenida Dom Pedro II, 484','Americanas','Department store','Tienda por departamentos'],
    'TIM':['Avenida Dom Pedro II, 478','Loja TIM','Telefonia móvel'],
    'Vamos Sorrir':['Avenida Dom Pedro II, 470','Rua Sica Pio Fernandes, 17','Vamos Sorrir Odontologia','Dentist','Dentista'],
    'Pernambucanas':['Arthur Lundgren','Loja de departamentos','Department store','Tienda de ropa'],
    'Santander':['Banco Santander','Agência 3115','Bank','Banco'],
    'Preciosa':['Preciosa Store','Maquiagem','Cosméticos','Cosmetics','Maquillaje'],
    'Contabilidade Caldeira':['Rua Sicapio Fernandes, 16','Escritório contábil','Accountant','Contabilidad'],
    'Casas Bahia':['Praça Tiradentes, 446','Loja de eletrodomésticos','Appliance store','Electrodomésticos'],
    'Hospital do Dente':['Praça Tiradentes, 446','Consultório odontológico','Dental office','Consultorio dental'],
    'Central Imagem':['Rua Sicapio Fernandes, 53','Radiografia','Tomografia','Dental imaging','Radiología dental'],
    'Clínica Santo Antônio':['Santo Antônio + Vantagens','Rua Sicapio Fernandes, 27','Clínica médica','Medical clinic'],
    'Doce & Cia':['Avenida Dom Pedro II, 540','Sorveteria','Ice cream','Heladería'],
    'Auto Escola Santa Helena':['Avenida Dom Pedro II, 534','Autoescola Santa Helena'],
    'Bela Gula':['Avenida Dom Pedro II, 524','Lanchonete Bela Gula'],
    'LR Celular & Acessórios':['Avenida Dom Pedro II, 522','Capinhas'],
    'Secretaria de Estado de Fazenda':['Avenida Dom Pedro II, 510','Administração Fazendária','SEF MG','Tax office','Hacienda'],
    'Fazendo a Festa':['Party shop','Tienda de fiestas'],
    'Sacolão Santo Antônio':['Greengrocer','Frutería'],
    'Bom Paladar':['Restaurant','Restaurante'],
    'Hortifruti Central':['Produce','Verdulería'],
    'Mais Celular':['Cell phones','Teléfonos'],
    'Casa de Carnes Rocha':['Butcher','Carnicería'],
    'Ponto do Açaí':['Açaí bar','Jugos'],
    'Sítios e Quintais':['Pet Shop','Tienda de mascotas'],
    'Atacadão do Brás':['Clothes','Ropa'],
    'Posto São Geraldo':['Posto Petrobras','Lavamania','Lubrax','Fuel station','Gasolinera'],
    'Auto Escola do Povo':['Autoescola do Povo','Driving school','Autoescuela'],
    'Habitar Imóveis':['Caixa Aqui','Real estate','Inmobiliaria'],
    'Nelliu’s Lanches':['Nelliu','Nellius Lanches','Nelliu\'s Lanches','Snack bar','Cafetería'],
    'Magazine Luiza':['Magalu','Department store','Grandes almacenes'],
    'Gerência de Recursos Humanos':['RH da Prefeitura','Departamento de Pessoal','Human resources','Recursos humanos municipales'],
    'Casa Luciano':['Fachada da Casa Luciano','Casarão Luciano','Luciano House','Avenida Dom Pedro II, 507'],
    'Galeria Grão Mogol':['Edifício Grão Mogol','Galleria Grão Mogol','Shopping arcade'],
    'Loja Yan':['Presentes','Variedades','Regalos','Gifts'],
    'Pastelaria Oriental':['Pastel','Yakisoba','Salgados'],
    'Creditiva':['Crédito','Loans'],
    'Itaú':['Banco Itaú','Agência 3077','Itaú Unibanco'],
    'Musilar':['Instrumentos musicais','Music shop','Instrumentos musicales'],
    'Eletrônica Curvelo':['Consertos','Electronics','Electrónica'],
    'Tok Final':['Avenida Dom Pedro II, 577'],
    'Delícias da Empada':['Empadas','Savory pies','Empanadas'],
    'Rota do Corpo':['Rota do Corpo Atacado'],
    'Restaurante Tradição':['Comida caseira','Brazilian restaurant','Restaurante brasileño'],
    'Bar do Zalem':['Corner café','Café de la esquina'],
    'Caixa d’Água da Copasa':['Caixa d agua','Caixa dagua','Water tower','Torre de agua'],
    'Reservatórios do Tibira':['Rua Lino de Oliveira','Water tanks','Depósitos de agua'],
    [squareName]:['Voluntários','Praça Voluntários','Praça de São Geraldo','Saint Gerard square','Plaza de San Gerardo'],
    [lakeName]:['Sanitária lake','Laguna Sanitária'],
    [chimneyName]:['Oil factory chimney','Chimenea de la fábrica de aceite'],
    'Escola Municipal Maria Amália':['Maria Amália school','Escuela Maria Amália'],
    'Antigo Matadouro · Espaço Multiuso':['Former slaughterhouse','Antiguo matadero'],
    'Mercado Municipal':['Municipal market','City market'],
    'Pronto Atendimento Municipal':['Urgência','Emergency department','Urgencias'],
    'UBS Rubens Lucena':['Posto de saúde','Health clinic','Centro de salud'],
    'Hospital Santo Antônio':['Saint Anthony Hospital','Hospital San Antonio'],
    'Hospital Imaculada Conceição':['Immaculate Conception Hospital','Hospital Inmaculada Concepción'],
    'Escola Estadual São Vicente de Paulo':['São Vicente school','Escuela São Vicente'],
    'Escola Estadual Bolivar de Freitas':['Bolivar school','Escuela Bolivar'],
    'Escola Municipal Padre Celso de Carvalho':['Padre Celso school','Escuela Padre Celso'],
    'Supermercados BH · Centro':['Bretas','Downtown supermarket','Supermercado del centro'],
    'Supermercados BH · JK':['JK supermarket','Supermercado JK'],
    'Igreja Pentecostal Casa de Deus':['Casa de Deus church','Iglesia Casa de Deus'],
    'Igreja El Shadday':['El Shadday church','Iglesia El Shadday'],
    'Assembleia de Deus':['Assembly of God','Asamblea de Dios'],
    'Terminal Rodoviário':['Bus station','Terminal de autobuses'],
    'Museu da Cidade':['City museum','Museo de la ciudad'],
    'Biblioteca Pública Infantil':["Children’s library",'Biblioteca infantil'],
    'Coreto da Praça Tiradentes':['Bandstand','Quiosco de música'],
    'Capela do ISA':['ISA Chapel','Capilla del ISA'],
    'Fonte Luminosa · Leque':['Fountain','Fuente luminosa']
  }
  for(const sight of sights){
    index.set(sight.name,sight)
    for(const term of visitorTerms[sight.name]??[]){
      if(/, \d/.test(term))addresses.push([term,sight])
      else index.set(term,sight)
    }
    if(sight.translateLabel){
      index.set(t(sight.name,'en'),sight)
      index.set(t(sight.name,'es'),sight)
    }
    more.add(new Option(waypointLabel(sight),sight.name))
    if(sight.name==='Praça de Esportes')index.set(sportsName,sight)
    if(sight.name==='Estádio Paulo Salvo Filho')index.set('Estádio Salvo Filho',sight)
    if(sight.name==='Terminal Rodoviário')index.set('Rodoviária de Curvelo',sight)
  }
  for(const [i,[name,,entry]] of atlas.points.entries()){
    if(!replaced.has(i)&&name!==places[0].square&&!index.has(name))index.set(name,{name,entry})
  }
  for(const [width,line,name] of atlas.roads){
    if(!name)continue
    // Street names on the overview should span a series of almost straight
    // links, rather than disappearing whenever OSM has an intermediate node.
    const start=fromCM(line[0]),end=fromCM(line[line.length-1])
    const chord=distance(start,end)
    const halfway:Pair=[(start[0]+end[0])/2,(start[1]+end[1])/2]
    let total=0
    for(let i=1;i<line.length;i++){
      const a=fromCM(line[i-1]),b=fromCM(line[i])
      const length=distance(a,b)
      if(!length)continue
      total+=length
      const at:Pair=[(a[0]+b[0])/2,(a[1]+b[1])/2]
      const angle=Math.atan((b[1]-a[1])/(b[0]-a[0]))
      labels.push({name,at,angle,length,major:width>=8})
      // For a long avenue prefer the closest point on any of its mapped
      // segments. Keep that target fixed as the player starts walking.
      if(player){
        const [px,pz]=player.position,dx=b[0]-a[0],dz=b[1]-a[1]
        const t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(length*length),0,1)
        const entry:Pair=[a[0]+t*dx,a[1]+t*dz]
        const prev=index.get(name)
        if(!prev||prev.road&&distance(entry,player.position)<distance(prev.entry,player.position))
          index.set(name,{name,entry,road:true})
      }
    }
    if(chord>148&&chord>total*.985)avenues.push({
      name,at:halfway,angle:Math.atan((end[1]-start[1])/(end[0]-start[0])),length:chord,major:width>=8
    })
  }
  // When opened from the title screen there is no player position yet.
  labels.sort((a,b)=>Number(b.major)-Number(a.major)||b.length-a.length)
  if(!player)for(const {name,at} of labels)if(!index.has(name))index.set(name,{name,entry:at,road:true})
  for(const [alias,current] of Object.entries(roadAliases)){
    const target=index.get(current)
    if(target&&!index.has(alias))index.set(alias,target)
  }
  labels.unshift(...avenues)

  let w=0,h=0,x=0,z=0,scale=1,frame=0
  let selected:Waypoint|undefined=player&&!places.some(p=>p===player.destination)?player.destination:undefined
  let pins:Pair[]=[]
  let stars:[Pair,Viewpoint][]=[]
  const tags=new Map<Viewpoint,number[]>()
  const project=([a,b]:Pair):Pair=>[w/2+(a-x)*scale,h/2+(b-z)*scale]
  function render(){
    frame=0
    if(!grid.hidden){
      const fit=Math.min((w-20)/(east-west),(h-62)/(south-north))
      grid.style.width=fit*(east-west)+'px'
      grid.style.height=fit*(south-north)+'px'
      base.draw(ctx,(west+east)/2,(north+south)/2-21/fit,w,h,fit)
      return
    }
    x=clamp(x,west,east);z=clamp(z,north,south)
    base.draw(ctx,x,z,w,h,scale,false,selected)
    if(region){
      const [u,v]=project([region.x,region.z])
      ctx.save()
      ctx.strokeStyle='#ffda89';ctx.lineWidth=2;ctx.setLineDash([5,4])
      ctx.strokeRect(u,v,cellWidth*scale,cellHeight*scale)
      ctx.restore()
    }
    const metres=[10,20,50,100,200,500,1000].find(n=>n*scale>=42)??1000
    ruler.style.width=`${metres*scale}px`
    ruler.textContent=metres===1000?'1 km':`${metres} m`
    ctx.lineJoin='round';ctx.textBaseline='middle';ctx.textAlign='center'
    // Reserve space for controls and priority labels before placing street names.
    const occupied:number[][]=[[0,0,search.parentElement!.offsetWidth+24,54],[w-102,0,w,48],[w-60,48,w,242],[0,h-45,125,h]]
    if(selected)occupied.push([w-root.querySelector('.map-actions')!.clientWidth-16,h-60,w,h])
    const free=(u:number,v:number,dx:number,dy:number)=>{
      if(u-dx<2||u+dx>w-2||v-dy<2||v+dy>h-2)return false
      if(occupied.some(([l,t,r,b])=>u+dx>l&&u-dx<r&&v+dy>t&&v-dy<b))return false
      occupied.push([u-dx,v-dy,u+dx,v+dy])
      return true
    }
    const circle=(u:number,v:number,r:number,color:string)=>{
      ctx.beginPath();ctx.arc(u,v,r,0,2*Math.PI)
      ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#142523';ctx.lineWidth=1.8;ctx.stroke()
    }
    const text=(s:string,u:number,v:number,color:string,angle=0)=>{
      ctx.save();ctx.translate(u,v);ctx.rotate(angle)
      ctx.lineWidth=3.5;ctx.strokeStyle='#152d29';ctx.strokeText(s,0,0)
      ctx.fillStyle=color;ctx.fillText(s,0,0);ctx.restore()
    }
    if(player){
      const [u,v]=project(player.position)
      occupied.push([u-12,v-12,u+12,v+12])
    }
    pins=places.map((place,i)=>{
      const [u,v]=project(place.entry)
      if(u<0||v<0||u>w||v>h)return [-100,-100]
      const dir=i===1||i===3||i===0?-1:1
      const sign=u+dir*30>w-15||u+dir*30<15?-dir:dir
      let px=u+sign*30,py=v
      for(const offset of [0,-27,27,-54,54]){
        if(free(px,v+offset,14,14)){py=v+offset;break}
      }
      const active=place===player?.destination
      ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(px,py);ctx.lineWidth=1.6
      ctx.strokeStyle='#fed992';ctx.stroke()
      circle(u,v,3.5,'#ffe1a5')
      if(active)circle(px,py,15,'#fff9da')
      circle(px,py,11.5,seen.includes(i)?'#bae6c3':'#ffd18a')
      ctx.fillStyle='#172b27';ctx.font='800 13px "Manrope Variable"'
      ctx.fillText(`${i+1}`,px,py+.5)
      ctx.font='750 12px "Manrope Variable"'
      const half=ctx.measureText(names[i]).width/2
      const tx=px+sign*(21+half)
      if(free(tx,py,half+3,11))text(names[i],tx,py,'#fff0ce')
      return [px,py]
    })
    if(selected){
      const [u,v]=project(selected.entry)
      circle(u,v,7,'#67ece4')
      ctx.font='750 13px "Manrope Variable"'
      const label=waypointLabel(selected)
      const half=ctx.measureText(label).width/2
      const tx=clamp(u,half+8,w-66-half)
      if(u>=0&&u<=w&&free(tx,v-24,half+5,11))text(label,tx,v-24,'#99fff2')
    }
    ctx.font='700 11px "Manrope Variable"'
    tags.clear()
    const mark=(name:string,point:Pair,sight?:Viewpoint)=>{
      if(name===selected?.name)return
      if(sight)name=waypointLabel(sight)
      const [u,v]=project(point)
      const half=ctx.measureText(name).width/2
      if(sight){
        // Anchor the dot to the actual site. Its label may sit on either side.
        const side=[1,-1].find(s=>free(u+s*(half+5),v,half+11,14))
        if(!side)return
        circle(u,v,3.8,'#f2c983')
        const tx=u+side*(half+9)
        tags.set(sight,[Math.min(u,tx-half)-7,v-15,Math.max(u,tx+half)+7,v+15])
        text(name,tx,v,'#f6dba7')
        return
      }
      if(!free(u,v,half+6,13))return
      text(name,u,v,name.includes('Praça')?'#b1e4ac':'#e3ceab')
    }
    for(const sight of sights){
      if(scale<1.6&&sideEntries.has(sight))continue
      if(scale>=.54||sight.name===lakeName||sight.name==='Terminal Rodoviário')mark(sight.name,sight.at,sight)
    }
    for(const [i,[name,point]] of atlas.points.entries()){
      if(replaced.has(i)||scale<.54&&![13,24].includes(i))continue
      mark(name,fromCM(point))
    }
    const drawn=new Set<string>()
    for(const {name,at,angle,length,major} of labels){
      if(drawn.has(name)||name===selected?.name||length*scale<38)continue
      const [u,v]=project(at)
      if(u<0||u>w||v<0||v>h)continue
      const label=name.replace(/^Avenida /,'Av. ').replace(/^Rua /,'R. ').replace(/^Praça /,'Pç. ')
      ctx.font=`${major?'700 11.5':'600 10.5'}px "Manrope Variable"`
      const half=ctx.measureText(label).width/2+5
      if(length*scale<half*(major?1.12:1.32))continue
      const a=Math.abs(Math.cos(angle)),b=Math.abs(Math.sin(angle))
      if(!free(u,v,half*a+10*b,half*b+10*a))continue
      text(label,u,v,major?'#f3efdc':'#c9d4cb',angle)
      drawn.add(name)
    }
    stars=[]
    for(const {view} of saved.items()){
      const [u,v]=project(view.spawn)
      if(u<0||u>w||v<0||v>h)continue
      stars.push([[u,v],view])
      circle(u,v,9.5,'#443521')
      ctx.fillStyle='#ffda82';ctx.font='15px sans-serif'
      ctx.fillText('★',u,v+.5)
    }
    if(player){
      const [u,v]=project(player.position)
      ctx.save();ctx.translate(u,v);ctx.rotate(-player.yaw)
      circle(0,0,10,'#0a736e')
      ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(-6,6);ctx.lineTo(0,3);ctx.lineTo(6,6);ctx.closePath()
      ctx.fillStyle='#f5ffff';ctx.fill();ctx.restore()
    }
    ctx.font='800 12px "Manrope Variable"';text('N',w-28,14,'#f3e3c5')
    ctx.beginPath();ctx.moveTo(w-28,23);ctx.lineTo(w-34,39);ctx.lineTo(w-28,35);ctx.lineTo(w-22,39);ctx.closePath()
    ctx.fillStyle='#ffe3ac';ctx.fill()
  }
  const redraw=()=>{if(!frame)frame=requestAnimationFrame(render)}
  const here:Viewpoint|undefined=player&&{
    name:player.room?.name??player.city.street(...player.position),entry:[...player.position],spawn:[...player.position],
    pitch:player.pitch,custom:true,look:[player.position[0]-Math.sin(player.yaw),player.position[1]-Math.cos(player.yaw)]
  }
  const saved=favorites(root.parentElement!,places,sights,here,view=>{
    // Resolve the current edition of named stops after a city update.
    const known=!view.custom&&[...places,...sights].find(p=>p.name===view.name)
    visit(known||{...view,custom:true})
  },redraw)
  const overview=()=>{
    const [px,pz]=player?.position??[0,0]
    const left=Math.min(-90,px-60),right=Math.max(250,px+60)
    const top=Math.min(-795,pz-60),bottom=Math.max(475,pz+60)
    x=(left+right)/2;z=(top+bottom)/2
    scale=Math.min((w-96)/(right-left),(h-77)/(bottom-top))
    z-=16/scale
    redraw()
  }
  const zoom=(factor:number,u=w/2,v=h/2)=>{
    const next=clamp(scale*factor,.06,7)
    x+=(u-w/2)*(1/scale-1/next);z+=(v-h/2)*(1/scale-1/next)
    scale=next;redraw()
  }
  const resize=()=>{
    const dpr=Math.min(2,devicePixelRatio||1)
    const first=!w
    w=canvas.clientWidth;h=canvas.clientHeight
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
    if(first&&selected)focus(selected)
    else if(first)overview()
    else redraw()
  }
  const canVisit=(target:Waypoint):target is Viewpoint=>'spawn' in target
  const hideActions=()=>{ui('set-guide').hidden=ui('visit').hidden=true;saved.select()}
  const clear=()=>{
    showGrid(false)
    selected=undefined;results.hidden=true;hideActions();search.value='';more.value=''
    tip.hidden=false;tip.textContent=t('Toque no mapa para escolher um ponto')
  }
  function focus(target:Waypoint,zoomIn=true){
    showGrid(false)
    tip.hidden=true
    results.hidden=true;search.value=waypointLabel(target);search.blur()
    more.value=sights.some(p=>p.name===target.name)?target.name:''
    const arrival=canVisit(target)?target:pin(atlas,target.entry,false,target)
    selected=arrival
    saved.select(arrival)
    ui('set-guide').hidden=!player
    startButton.hidden=false
    if(zoomIn){
      ;[x,z]=target.entry
      scale=2
    }
    redraw()
  }
  toggle.onclick=()=>{
    const open=!!grid.hidden
    clear()
    showGrid(open)
    redraw()
  }
  for(const cell of sectors){
    const button=document.createElement('button')
    const visited=explored.has(cell.id)
    button.dataset.area=cell.id
    button.classList.toggle('visited',visited)
    if(cell===current)button.setAttribute('aria-current','location')
    const status=cell===current?'Minha posição':visited?'Já visitada':'Ainda por explorar'
    button.title=cell.id+' · '+t(status)
    button.setAttribute('aria-label',button.title)
    const label=document.createElement('span')
    label.textContent=cell.id+(visited?' ✓':'')
    button.append(label)
    button.onclick=()=>{
      showGrid(false)
      region=cell
      ;[x,z]=cell.center
      scale=Math.min((w-76)/cellWidth,(h-88)/cellHeight)
      z-=5/scale
      tip.textContent=cell.id+' · '+t('Toque no mapa para escolher um ponto')
      toggle.focus({preventScroll:true})
      redraw()
    }
    grid.append(button)
  }
  more.disabled=false
  more.onchange=()=>{
    const sight=sights.find(p=>p.name===more.value)
    if(sight)focus(sight)
    else{clear();overview()}
    root.scrollIntoView({block:'nearest'})
  }
  search.oninput=()=>{
    const query=normalize(search.value.replace(/(?:#|n[°º])\s*(?=\d)/gi,'')).replace(/\bmilton joauim\b/,'milton joaquim')
    if(!query){clear();overview();return}
    selected=undefined;more.value='';hideActions();redraw()
    // "Salvo Filho" names both a stadium and a street. Offer the visit
    // first, while a precise street query still selects that street.
    const numbered=/\d/.test(query)
    const rank=([name,target]:[string,Waypoint])=>{
      const value=normalize(name)
      if(value===query)return -2
      if(numbered&&name.endsWith(', '+query))return -1
      return value.indexOf(query)+(canVisit(target)?0:100)
    }
    const candidates=Array.from(index)
    if(numbered)candidates.push(...addresses)
    const matches=candidates.filter(([name])=>normalize(name).includes(query))
      .sort((a,b)=>rank(a)-rank(b))
      .filter(([,target],i,all)=>all.findIndex(([,other])=>other===target)===i).slice(0,6)
    results.hidden=false
    results.replaceChildren(...matches.map(([name,p])=>{
      const button=document.createElement('button')
      if(numbered&&name!==p.name){
        button.textContent=waypointLabel(p)
        const address=document.createElement('small')
        address.textContent=name
        button.append(address)
      }else button.textContent=normalize(p.name).includes(query)?waypointLabel(p):name
      button.onclick=()=>focus(p)
      return button
    }))
    if(!matches.length)results.textContent=t('Nenhum lugar encontrado.')
  }
  search.onkeydown=e=>{
    if(e.key==='Enter'&&!results.hidden)results.querySelector('button')?.click()
    if(e.key==='Escape'&&!results.hidden){e.preventDefault();results.hidden=true}
  }
  ui('set-guide').onclick=()=>{if(selected)guide(selected)}
  ui('visit').onclick=()=>{if(selected&&canVisit(selected))visit(selected)}
  ui('overview').onclick=()=>{clear();overview()}
  ui('locate').onclick=()=>{
    if(!player)return
    clear();focus(here!)
  }
  ui('zoom-in').onclick=()=>zoom(1.7)
  ui('zoom-out').onclick=()=>zoom(1/1.7)
  canvas.onwheel=e=>{
    e.preventDefault()
    if(grid.hidden)zoom(Math.exp(-clamp(e.deltaY,-240,240)*.003),e.offsetX,e.offsetY)
  }
  const pointers=new Map<number,Pair>()
  let tap:Pair|undefined
  canvas.onpointerdown=e=>{
    if(!grid.hidden)return
    results.hidden=true
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,[e.offsetX,e.offsetY])
    tap=pointers.size===1?[e.offsetX,e.offsetY]:undefined
  }
  canvas.onpointermove=e=>{
    const old=pointers.get(e.pointerId)
    if(!old)return
    const at:Pair=[e.offsetX,e.offsetY]
    if(tap&&distance(tap,at)>5)tap=undefined
    if(pointers.size===2){
      const other=Array.from(pointers.values()).find(p=>p!==old)!
      zoom(distance(at,other)/Math.max(1,distance(old,other)),...other)
    }else{
      x-=(at[0]-old[0])/scale;z-=(at[1]-old[1])/scale;redraw()
    }
    pointers.set(e.pointerId,at)
  }
  canvas.onpointerup=e=>{
    if(tap){
      const index=pins.findIndex(p=>distance(p,tap!)<17)
      const [px,py]=tap
      const marker=[...tags].find(([, [l,t,r,b]])=>px>=l&&px<=r&&py>=t&&py<=b)
      const star=stars.find(([at])=>distance(at,tap!)<12)
      if(star)focus(star[1])
      else if(index>=0)focus(places[index])
      else if(marker)focus(marker[0])
      else{
        const point:Pair=[x+(px-w/2)/scale,z+(py-h/2)/scale]
        if(!inCity(point)){
          clear();tip.textContent=t('Fora da área explorável');redraw()
        }else{
          const target=pin(atlas,point,base.openSpace(point))
          if(base.obstructed(target.spawn)){
            const street=nearestStreet(atlas,point)!.at
            target.spawn=target.entry=street
            target.look=point
          }
          focus(target,false)
          if(distance(target.spawn,point)>.4){
            tip.hidden=false;tip.textContent=t('Ponto na rua mais próxima')
            if(distance(target.spawn,point)*scale>Math.min(w,h)*.27)[x,z]=target.spawn
          }
        }
      }
    }
    tap=undefined;pointers.delete(e.pointerId)
  }
  canvas.onlostpointercapture=e=>{pointers.delete(e.pointerId);tap=undefined}
  resize()
  if(linkedPlace&&!player){
    // Resolve registered viewpoints and named streets only. Positions
    // always come from the local atlas, never from URL coordinates.
    const slug=(s:string)=>normalize(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
    const requested=slug(linkedPlace)
    const match=(p:Viewpoint)=>!!requested&&slug(p.name)===requested
    const current=[...places,...sights].find(match)
    const road=Array.from(index).find(([key,p])=>p.road&&inCity(p.entry)&&slug(key)===requested)?.[1]
    if(current)focus(current)
    else if(road?.name===beco){
      // Start by the opening on Dom Pedro II and face the full passage.
      const [west,east]=alley[1].map(fromCM)
      const spawn:Pair=[east[0]*.9+west[0]*.1,east[1]*.9+west[1]*.1]
      const entrance:Viewpoint={...road,entry:spawn,spawn,look:west,pitch:.036,custom:true}
      focus(entrance)
    }else if(road)focus(road)
    else if(prefs.era==='1963'){
      const modern=localSights(atlas,true).find(match)
      if(modern){
        focus({...modern,name:modern.square,custom:true} as Viewpoint)
        tip.hidden=false
        tip.textContent=t('Para ver este lugar, toque em 1963 durante o passeio.')
      }
    }
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  return ()=>{observer.disconnect();saved.dispose();cancelAnimationFrame(frame)}
}
