import {inDiniz} from './dinizPassage'
import {insideEntry,entryFloor} from './entries'
import {salesRise} from './department'
import {porchHeight} from './quintais'
import {terraceHeight} from './terrace'
import {clearArrival,nearestStreet} from './arrivals'
import {cartography} from './cartography'
import {t,language,waypointLabel} from './locale'
import {west,east,north,south} from './grid'
import {visitSector} from './exploration'
import {Flock} from './birds'
import {Blossoms} from './aquarela'
import {Optics} from './optics'
import {approach,inside,roomFloor,furnishLights,type Room} from './rooms'
import * as T from 'three'
import {City, elevation} from './city'
import {clamp,materials,pi,random,Walls,type Materials} from './kit'
import {landmarks} from './landmarks'
import {Life} from './life'
import {Soundscape} from './soundscape'
import {lighting,skyDome} from './daylight'
import {weather,type Look} from './looks'
import {Minimap} from './minimap'
import {underSportsRoof} from './sports'
import {onLanding} from './basilicaPlan'
import {schoolName} from './crechePlan'
import {inPlay,playView} from './playPlan'
import {inField,fieldView} from './fieldPlan'
import {milton} from './miltonPlan'
import {inChapel,somView} from './somPlan'
import {somLights} from './somChurch'
import {arenaView,inArena} from './arenaPlan'
import {plazaViews,outsideGate,basilicaEntries,basilicaFrame,avenueStops,taxiView,taxiBooth,inBooth,matrizFrame,matrizEntries,cinemaFrame,cinemaScale,stationFrame,stationEnds,localSights} from './placement'
import {escapeNewLot} from './miltonWalk'
import {blocks,distance,places,prefs,streets,type Blocks,type Pair,type Streets,type Waypoint,type Viewpoint} from './places'

const el=(id:string)=>document.getElementById(id)!
const mobile=matchMedia('(pointer:coarse)').matches
const input=new Set(['KeyW','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight','ControlLeft','ControlRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'])
export class Game {
  static async create(canvas:HTMLCanvasElement,open:(name:string)=>void,discover:(i:number)=>void) {
    const resources=await Promise.all([materials(),blocks(),streets()])
    const game=new Game(canvas,open,discover,...resources)
    game.sites=await landmarks(game.scene,game.m,game.city.ground,game.walls,game.city.atlas,game.city.blocks)
    game.setup()
    return game
  }
  scene=new T.Scene()
  camera=new T.PerspectiveCamera(65,1,.06,840)
  renderer:T.WebGLRenderer
  optics?:Optics
  blossoms=new Blossoms()
  flock=new Flock()
  sun=new T.DirectionalLight()
  sky=new T.HemisphereLight(0xfffaff,0xffd9af)
  lamps=Array.from({length:3},()=>new T.PointLight(0xffbe7b,0,28))
  dome:ReturnType<typeof skyDome>
  mini:Minimap
  nextSky=0
  night=0
  private conditions=weather.Sol
  private fixedTime='Tarde'
  room?:Room
  lastLamp:Pair=[Infinity,Infinity]
  lightDirection=new T.Vector3()
  rain:T.LineSegments<T.BufferGeometry,T.LineBasicMaterial>
  city:City
  private reducedMotion=matchMedia('(prefers-reduced-motion:reduce)')
  sights:ReturnType<typeof localSights>
  walls=new Walls()
  sites!:Awaited<ReturnType<typeof landmarks>>
  life:Life
  fx=new Soundscape()
  destination:Waypoint=places[5]
  labels:HTMLElement[]=[]
  era=''
  active=false
  audible=false
  position:Pair=[0,0]
  yaw=0
  pitch=0
  height=0
  vy=0
  stride=0
  keys=new Set<string>()
  touch:Pair=[0,0]
  pace=0
  togglePace(requested:1|2){
    this.pace=this.pace===requested?0:requested
    for(const suffix of ['','-key']){
      el('run'+suffix).setAttribute('aria-pressed',String(this.pace===1))
      el('sprint'+suffix).setAttribute('aria-pressed',String(this.pace===2))
    }
    el('hud').dataset.pace=String(this.pace)
    const pace=el('pace')
    pace.hidden=this.pace===0
    pace.textContent=t(this.pace===1?'Correndo':this.pace===2?'Sprint':'')
    this.hint(this.pace===0?'Caminhando':mobile?'Toque de novo para caminhar':'Pressione de novo para caminhar',1130)
  }
  lastTime=0
  ticks=0
  frame=0
  hintTimer=0
  target=-1
  lastHUD=0
  lastShadow:Pair=[Infinity,Infinity]
  nextLight=0
  lastBell=-Infinity
  constructor(public canvas:HTMLCanvasElement,public open:(name:string)=>void,public discover:(i:number)=>void,
              public m:Materials,blocks:Blocks,atlas:Streets) {
    this.renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'})
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate=false
    this.dome=skyDome(m.sky)
    this.scene.environment=m.sky
    this.scene.fog=new T.FogExp2(0xffe4bf,.007)
    this.scene.add(this.flock.mesh,this.blossoms.mesh,this.dome,this.sky,this.sun,this.sun.target,...this.lamps)
    this.sun.castShadow=true
    const shadow=this.sun.shadow
    Object.assign(shadow.camera,{near:2,far:221,left:-55,right:55,top:55,bottom:-55})
    shadow.camera.updateProjectionMatrix()
    shadow.normalBias=.033;shadow.bias=-.00019;shadow.radius=3.05
    this.city=new City(this.scene,m,blocks,atlas,elevation(blocks.terrain))
    this.sights=localSights(atlas,prefs.era==='Hoje')
    this.mini=new Minimap(this.city)
    this.life=new Life(this.city,this.walls)
    const rng=random(14), positions=[]
    for(let i=0;i<2100;i++){
      const x=rng()*30-15,y=rng()*18-9,z=rng()*30-15
      positions.push(x,y,z,x+.05,y+.45,z)
    }
    const drops=new T.BufferGeometry()
    drops.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    this.rain=new T.LineSegments(drops,new T.LineBasicMaterial({color:0xe0ebff,transparent:true,opacity:.32}))
    this.scene.add(this.rain)
  }
  sound(on:boolean){this.audible=on;this.fx.set(on&&this.active)}
  guide(target:Waypoint){
    this.destination=target
    this.lastHUD=0
    this.hint(t('Bússola')+' · '+target.name)
  }
  applyEra(){
    if(this.era===prefs.era)return
    const present=prefs.era==='Hoje'
    this.era=prefs.era
    const previous=this.sights?.find(s=>s.name===this.destination.name)
    this.sights=localSights(this.city.atlas,present)
    if(!present&&previous&&!this.sights.some(s=>s.name===previous.name))
      this.destination={name:previous.square,entry:previous.entry}
    const shop=!present&&insideEntry(...this.position)
    if(shop)this.position=shop.frame.world(0,1.49)
    if(!present&&inChapel(...this.position))this.position=[...somView.entry]
    if(!present&&inArena(...this.position))this.position=[...arenaView.entry]
    if(!present&&inBooth(...this.position))this.position=taxiBooth.world(0,1.917)
    if(!present&&this.sites.coaches.blocked(...this.position)){
      this.position=stationFrame.world(stationFrame.local(...this.position)[0],-8.5)
    }
    if(present)this.position=outsideGate(...this.position)??escapeNewLot(this.position)
    // A modern exercise station or swing may appear under a walker returning
    // from 1963. Resolve the overlap before the next movement step.
    this.city.update(...this.position)
    if(present&&this.city.walls.blocked(...this.position)){
      const [x,z]=this.position
      escape:for(let r=.25;r<=4;r+=.25)for(let j=0;j<16;j++){
        const p:Pair=[x+r*Math.cos(j*pi/8),z+r*Math.sin(j*pi/8)]
        if(!this.city.walls.blocked(...p)&&!this.walls.blocked(...p)){
          this.position=p
          break escape
        }
      }
    }
    this.sites.era(present)
    el('era').querySelector('span')!.textContent=t(this.era)
    this.lastShadow=[Infinity,Infinity]
    this.lastHUD=0
    localStorage.setItem('curvelo-prefs',JSON.stringify(prefs))
  }
  switchEra(){
    prefs.era=prefs.era==='1963'?'Hoje':'1963'
    this.applyEra()
    this.hint(prefs.era==='Hoje'?'Curvelo hoje':'Curvelo em 1963')
    this.fx.tone(330,495,.35,.08)
  }
  compass(){
    const heading=-this.yaw*180/pi
    const turn=(deg:number)=>T.MathUtils.euclideanModulo(deg+180,360)-180
    this.labels.forEach((e,i)=>{
      const angle=turn(i*15-heading)
      e.style.left=`${50+angle*.68}%`
      e.hidden=Math.abs(angle)>77
    })
    const p=this.destination
    const [x,z]=this.position,angle=Math.atan2(p.entry[0]-x,z-p.entry[1])*180/pi
    const d=Math.round(distance(this.position,p.entry))
    const guide=el('guide')
    guide.querySelector('svg')!.style.transform=`rotate(${turn(angle-heading)}deg)`
    const label=waypointLabel(p)
    const destination=label.length>31?label.slice(0,29)+'…':label
    const text=`${destination} · ${d} m`
    if(guide.lastElementChild!.textContent!==text)guide.lastElementChild!.textContent=text
  }
  light(look:Look=prefs) {
    const {cloud,rain,fog}=this.conditions=weather[look.weather]??weather.Sol
    const wet=rain>0,storm=rain>1,mist=look.weather==='Neblina'
    const {key,day,high,sun,lunar,moonlight,live,time,sunColor}=lighting(new Date(),look.time)
    const night=this.night=1-day
    if(look===prefs&&!live)this.fixedTime=look.time
    this.nextSky=live?Date.now()+10000:Infinity
    el('clock').classList.toggle('live',live)
    el('clock').querySelector('span')!.textContent=time
    this.sites.setTime(time,night)
    const u=this.dome.material.uniforms
    u.daylight.value=day;u.solar.value.copy(sun);u.moon.value.copy(lunar)
    u.high.value=high;u.cover.value=cloud;u.litMoon.value=moonlight
    u.mist.value=mist?.88:0;u.storm.value=Number(storm)
    this.lightDirection.copy(key)
    this.scene.environmentRotation.y=Math.atan2(-sun.x,-sun.z)
    this.scene.environmentIntensity=.128+day*(storm?.14:wet?.36:.37-.1*cloud)
    const painted=look.style==='Aquarela',real=look.style==='Realista'
    this.m.finish(look.style)
    u.realistic.value=Number(real)
    this.sun.shadow.radius=real?1.65+cloud*4.2:3.05
    this.sky.intensity=.435+day*(storm?.39:wet?.78:.49+.38*cloud)
    this.sky.color.set(0x8ba6f8).lerp(new T.Color(0xe5efff),day)
    this.sky.groundColor.set(painted?0xffc7a1:real?0xdac7ad:0xffd9af)
    if(painted)this.sky.color.lerp(new T.Color(0x91c9ff),.56)
    if(real)this.sky.color.lerp(new T.Color(0xa6c9ef),.38*day)
    const direct=storm?.18:wet?.84:(3.42+high*1.05)*(1-cloud)
    this.sun.intensity=(.56+moonlight*.52)*night*(1-.74*cloud)+day*direct*(real?1.14:1)
    this.sun.color.copy(sunColor)
    for(const glass of ['lancet','ruby','sapphire'] as const)this.m.types[glass][1].color.setScalar(.19+day*1.5)
    this.m.lamp.emissiveIntensity=.36+night*5
    this.m.panes.night.value=night
    this.m.rain.value=Number(wet)
    this.m.pavers.roughness=this.m.stone.roughness=wet?.22:.82
    this.m.paving.roughness=wet?.35:1
    this.m.tar.roughness=wet?.5:1
    this.rain.geometry.setDrawRange(0,storm?4200:2600)
    this.rain.material.opacity=storm?.51:.32
    const clear=new T.Color(0xffcf9d).lerp(new T.Color(0xcadcea),high)
    const overcast=new T.Color(storm?0x68798c:mist?0xdde5e5:0xa1b0b6)
    const haze=new T.Color(mist?0x35485e:0x182843).lerp(clear.lerp(overcast,cloud),day)
    u.haze.value.copy(haze)
    this.scene.fog=new T.FogExp2(haze,fog+.00209*night*(1-cloud))
    this.renderer.toneMappingExposure=real?1.08+night*.18:1.02+night*.16
    const size=prefs.quality==='Leve'?1024:2048
    if(this.sun.shadow.mapSize.x!==size) {
      this.sun.shadow.map?.dispose()
      this.sun.shadow.map=null
      this.sun.shadow.mapSize.set(size,size)
    }
    this.lastShadow=this.lastLamp=[Infinity,Infinity]
    return time
  }
  resize(style=prefs.style,photo=false) {
    this.camera.zoom=1
    this.camera.aspect=innerWidth/innerHeight
    this.camera.fov=this.camera.aspect<1?77:63
    this.camera.updateProjectionMatrix()
    // Bound the extra colour, depth and antialiasing buffers on Retina screens.
    const budget=Math.sqrt(3_200_000/Math.max(1,innerWidth*innerHeight))
    const limit=prefs.quality==='Leve'&&!photo?.84:1.5
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,limit,budget))
    this.renderer.setSize(innerWidth,innerHeight,false)
    this.useOptics(style)
  }
  private useOptics(style:string) {
    const detailed=prefs.quality==='Alta'&&this.renderer.extensions.has('EXT_color_buffer_float')
    const enabled=detailed||style!=='Natural'
    if(this.optics&&(!enabled||this.optics.detailed!==detailed)){
      this.optics.dispose()
      this.optics=undefined
    }
    if(enabled)this.optics??=new Optics(this.renderer,detailed)
  }
  travel(index:number|Viewpoint) {
    const place=typeof index==='number'?places[index]:index
    const spawn=place.spawn
    this.city.update(...spawn)
    let arrival=spawn
    if(place.custom){
      const map=cartography(this.city.atlas,this.city.blocks)
      const clear=(p:Pair)=>!this.walls.blocked(...p)&&!this.city.walls.blocked(...p)
        &&(prefs.era!=='1963'||!this.sites.coaches.blocked(...p))
        &&(!map.obstructed(p)||!!inside(this.sites.rooms,...p)||prefs.era==='Hoje'&&(!!insideEntry(...p)||inBooth(...p)))
      let safe=clearArrival(spawn,clear)
      if(!safe){
        const street=nearestStreet(this.city.atlas,spawn)!.at
        this.city.update(...street)
        safe=clearArrival(street,clear)
      }
      if(!safe){
        this.travel(5)
        this.hint('Local bloqueado. Partida na Basílica.',4000)
        return
      }
      arrival=safe
    }
    this.destination=place
    this.fx.nextFoot=0
    this.position=[...arrival]
    this.life.arriving=true
    const look=place.look??place.entry
    this.yaw=Math.atan2(spawn[0]-look[0],spawn[1]-look[1])
    this.pitch=place.pitch
    this.height=this.vy=this.stride=0
    this.lastHUD=0
    if(arrival!==spawn){this.hint('Chegada ajustada para um ponto livre.',3200);return}
    if(place.name===schoolName){this.hint('Obra em janeiro de 2026 · Vista da calçada',5200);return}
    if(place.name==='Pátio da Secretaria'){
      this.hint('Entre pelo arco e vire à esquerda para a loja.',5500)
      return
    }
    if(place.name===plazaViews[1].name){
      this.hint(mobile?'Suba a rampa e vire à esquerda na grade do fundo.':'Suba com W e vire à esquerda com A no fim da rampa.',5500)
      return
    }
    if(place.name===basilicaEntries[0].name){
      this.hint(mobile?'Suba a rampa e vire à direita para entrar.':'Suba a rampa com W e entre pela direita com D.',5500)
      return
    }
    const open=place.name===basilicaEntries[1].name||this.sites.rooms.some(r=>r.name===place.name)||matrizEntries.some(p=>p.name===place.name)||place===taxiView||place.name===somView.name||place.name===fieldView.name||place.name===playView.name
    this.hint(open?(mobile?'Avance para entrar · Arraste para olhar':'W para entrar · Arraste para olhar · H para controles')
      :(mobile?'Arraste para olhar · Toque em Correr ou Sprint':'Arraste para olhar · H mostra todos os comandos'),3200)
  }
  hint(message:string,ms=2400) {
    const label=el('hint')
    label.textContent=t(message)
    label.hidden=false
    clearTimeout(this.hintTimer)
    this.hintTimer=window.setTimeout(()=>{label.hidden=true},ms)
  }
  clearInput() {
    this.keys.clear();this.touch=[0,0]
    el('stick').firstElementChild!.removeAttribute('style')
  }
  pause() {
    this.active=false
    this.fx.set(false)
    cancelAnimationFrame(this.frame)
    this.clearInput()
    if(document.pointerLockElement)document.exitPointerLock()
  }
  resume() {
    if(this.active)return
    this.active=true
    this.applyEra()
    this.fx.set(this.audible)
    this.resize();this.light()
    this.lastTime=performance.now()
    this.ticks=0
    this.draw(this.lastTime)
  }
  updateLanguage(){
    const directions=language==='en'?['N','NE','E','SE','S','SW','W','NW']:
      ['N','NE',language==='es'?'E':'L','SE','S','SO','O','NO']
    this.labels.forEach((tick,i)=>{if(i%3===0)tick.textContent=directions[i/3]})
    el('era').querySelector('span')!.textContent=t(this.era||prefs.era)
    this.lastHUD=0
  }
  setup() {
    el('guide').querySelector('svg')!.setAttribute('aria-hidden','true')
    for(let i=0;i<24;i++) {
      const tick=document.createElement('span')
      el('scale').append(tick)
      this.labels.push(tick)
    }
    this.updateLanguage()
    el('era').onclick=()=>this.switchEra()
    el('clock').onclick=()=>{
      prefs.time=prefs.time==='Hora de Curvelo'?this.fixedTime:'Hora de Curvelo'
      localStorage.setItem('curvelo-prefs',JSON.stringify(prefs))
      const time=this.light()
      this.hint(prefs.time==='Hora de Curvelo'?'Hora de Curvelo · ao vivo':prefs.time===time?time:t(prefs.time)+' · '+time)
    }
    const interact=()=>{
      if(!this.active)return
      if(this.target>=0) {
        this.discover(this.target)
      }
      else if(this.life.near)this.hint(this.life.act(),3900)
      else this.hint('Aproxime-se de um ponto histórico para interagir.')
    }
    el('interact').onclick=interact
    window.addEventListener('resize',()=>{if(this.active)this.resize()})
    window.addEventListener('blur',()=>this.clearInput())
    window.addEventListener('keydown',e=>{
      if(!this.active||e.metaKey||e.altKey)return
      if(input.has(e.code))e.preventDefault()
      if(e.repeat)return
      if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();this.open('pause');return}
      if(e.code==='KeyE')interact()
      if(e.code==='KeyT')this.switchEra()
      if(e.code==='Space')this.jump()
      if(e.key==='Shift')this.togglePace(1)
      if(e.key==='Control'||e.code==='KeyR'&&!e.ctrlKey)this.togglePace(2)
      this.keys.add(e.code)
    })
    window.addEventListener('keyup',e=>this.keys.delete(e.code))
    let drag:number|undefined,dx=0,dy=0,dragged=false
    const look=(x:number,y:number)=>{
      this.yaw-=x*prefs.sensitivity*.0027
      this.pitch=clamp(this.pitch-y*prefs.sensitivity*.0027,-1.44,1.44)
    }
    this.canvas.onpointerdown=e=>{
      if(!this.active||document.pointerLockElement||drag!==undefined)return
      this.canvas.setPointerCapture(e.pointerId)
      drag=e.pointerId;dx=e.clientX;dy=e.clientY;dragged=false
    }
    this.canvas.onpointermove=e=>{
      if(e.pointerId!==drag||!this.active)return
      look((e.clientX-dx)*(mobile?1.8:1),(e.clientY-dy)*(mobile?1.8:1))
      dx=e.clientX;dy=e.clientY;dragged=true
    }
    this.canvas.onpointerup=e=>{
      if(drag!==e.pointerId)return
      drag=undefined
      if(!dragged&&e.pointerType==='mouse'&&this.canvas.requestPointerLock) {
        Promise.resolve(this.canvas.requestPointerLock()).catch(()=>this.hint('Arraste para olhar ao redor.'))
      }
    }
    this.canvas.onpointercancel=()=>{drag=undefined}
    document.addEventListener('mousemove',e=>{
      if(this.active&&document.pointerLockElement===this.canvas)look(e.movementX,e.movementY)
    })
    document.addEventListener('pointerlockchange',()=>{
      if(this.active&&!document.pointerLockElement)this.open('pause')
    })
    const stick=el('stick')
    const move=(e:PointerEvent)=>{
      if(!stick.hasPointerCapture(e.pointerId))return
      const rect=stick.getBoundingClientRect()
      const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2
      const len=Math.max(35,Math.hypot(x,y))
      this.touch=[x/len,y/len]
      stick.firstElementChild!.setAttribute('style',`transform:translate(${35*x/len}px,${35*y/len}px)`)
    }
    stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);move(e)}
    stick.onpointermove=move
    stick.onlostpointercapture=()=>this.clearInput()
    el('jump').onclick=()=>this.jump()
    el('run-key').onclick=el('run').onclick=()=>this.togglePace(1)
    el('sprint-key').onclick=el('sprint').onclick=()=>this.togglePace(2)
  }
  jump() {
    if(this.height===0) this.vy=4.6
  }
  step(dt:number) {
    const key=(k:string)=>Number(this.keys.has(k))
    this.yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.91
    this.pitch=clamp(this.pitch+(key('ArrowUp')-key('ArrowDown'))*dt*1.39,-1.44,1.44)
    const speed=this.pace===2?16.5:this.pace===1?8.2:2.8
    const sx=key('KeyD')-key('KeyA')+this.touch[0],sz=key('KeyS')-key('KeyW')+this.touch[1]
    const ds=dt*speed/Math.max(1,Math.hypot(sx,sz))
    const cos=Math.cos(this.yaw),sin=Math.sin(this.yaw)
    const [x,z]=this.position
    // A slow frame at sprint speed can cover a doorway or a thin wall.
    // Sweep in short steps, preserving the same total distance on open ground.
    const dx=(cos*sx+sin*sz)*ds,dz=(cos*sz-sin*sx)*ds
    const steps=Math.ceil(Math.hypot(dx,dz)/.201)
    const blocked=(a:number,b:number)=>this.walls.blocked(a,b)||this.city.walls.blocked(a,b)
      ||(prefs.era==='1963'&&this.sites.coaches.blocked(a,b))
    for(let i=0;i<steps;i++){
      const u=clamp(this.position[0]+dx/steps,west,east)
      const v=clamp(this.position[1]+dz/steps,north,south)
      const [a,b]=this.position
      const hit=this.walls.slide(a,b,u,v)||this.city.walls.slide(a,b,u,v)
        ||(prefs.era==='1963'&&this.sites.coaches.slide(a,b,u,v))
      if(!hit){
        this.position[0]=u
        this.position[1]=v
      }else if(hit===true){
        // Polygonal banks and enclosed beds have no single planar normal.
        if(!blocked(u,b))this.position[0]=u
        if(!blocked(this.position[0],v))this.position[1]=v
      }else if(!blocked(...hit)){
        this.position[0]=hit[0]
        this.position[1]=hit[1]
      }
    }
    this.vy-=11.5*dt
    this.height=Math.max(0,this.height+this.vy*dt)
    if(!this.height){
      this.vy=0
      this.stride+=Math.hypot(this.position[0]-x,this.position[1]-z)*(speed>10?1.3:speed>5?2:3.6)
    }
  }
  hud() {
    let nearest=Infinity,id=0,aimed=-1,best=.94
    const [x,z]=this.position
    places.forEach(({entry},i)=>{
      const d=distance(this.position,entry)
      if(d<nearest){nearest=d;id=i}
      const facing=((x-entry[0])*Math.sin(this.yaw)+(z-entry[1])*Math.cos(this.yaw))/Math.max(.1,d)
      if(d<37&&facing>best){best=facing;aimed=i}
    })
    // Prefer the façade under the reticle until we reach a threshold.
    const near=this.life.near
    const facingActor=near&&((x-near.pos[0])*Math.sin(this.yaw)+(z-near.pos[1])*Math.cos(this.yaw))>.7*distance(near.pos,this.position)
    this.target=nearest<8?id:Math.abs(this.pitch)<.94&&!facingActor?aimed:-1
    if(this.room?.frame===matrizFrame||matrizEntries.some(p=>distance(p.entry,this.position)<4.5))this.target=4
    if(this.room?.frame===basilicaFrame||basilicaEntries.some(p=>distance(p.entry,this.position)<4.5))this.target=5
    if(this.target>=0)id=this.target
    const prompt=el('interact')
    prompt.hidden=this.target<0&&!near
    const name=!id&&prefs.era==='Hoje'?'Centro Cultural':places[id].name
    const action=this.target>=0?`${t('Conhecer')} ${name}`:near?.kind==='dog'?this.life.follow?'Despedir-se':'Chamar cachorro':'Conversar'
    if(!prompt.hidden)prompt.textContent=`${mobile?'':'[ E ]  '}${t(action)}`
    if(this.room){
      el('street').textContent=this.room.name
      el('region').textContent=t(this.room.octagonal?'Praça Tiradentes · Saída pela escada':
        this.room.frame===basilicaFrame?'Interior imaginado · 3 saídas na praça e 2 na Rua Uberaba':
        this.room.frame===matrizFrame?'Interior imaginado · 4 saídas laterais':'Interior imaginado · Saia pela entrada')
      return
    }
    if(this.target===5&&onLanding(...basilicaFrame.local(x,z))){
      el('street').textContent=places[5].name
      el('region').textContent=t('Entrada lateral · Rua Uberaba')
      return
    }
    const shop=this.era==='Hoje'&&insideEntry(x,z)
    if(this.era==='Hoje'&&inPlay(x,z)){
      el('street').textContent=t(playView.name)
      el('region').textContent=t('Academia ao ar livre ao lado das árvores')
      return
    }
    if(this.era==='Hoje'&&inField(...milton.local(x,z))){
      el('street').textContent=fieldView.name
      el('region').textContent=t('Saída pela lateral, perto da trave de cima')
      return
    }
    if(this.era==='Hoje'&&inChapel(x,z)){
      el('street').textContent=somView.name
      el('region').textContent=t('Interior aproximado · Saia pelo portão da frente')
      return
    }
    if(this.era==='Hoje'&&inBooth(x,z)){
      el('street').textContent=taxiView.name
      el('region').textContent=t('Interior imaginado · Saia pela entrada')
      return
    }
    if(shop&&shop.frame.local(x,z)[1]<0){
      el('street').textContent=shop.name||avenueStops.find(stop=>stop.roof===shop.id)!.name
      const twoExits=inDiniz(shop.id,shop.edge)||shop.name==='Restaurante Tradição'||shop.id===11256
      el('region').textContent=t(twoExits?'Interior imaginado · 2 saídas':
        shop.id===16663||shop.name==='Casas Bahia'?'Interior imaginado · 3 saídas':'Interior imaginado · Saia pela entrada')
      return
    }
    // A sheltered entrance can be more than 34 m from its viewpoint.
    // Nearby gates use a shorter radius so the label changes as you
    // pass the next door. Always include the selected camera position.
    const local=this.sights.find(p=>p.name===this.destination.name&&
      distance(this.position,p.entry)<Math.max(p.labelRadius??34,distance(p.spawn,p.entry)+.5))
      ??(this.target<0?this.sights.find(p=>distance(p.entry,this.position)<Math.min(16,nearest)):undefined)
    el('street').textContent=local?t(local.name):(nearest<45?name:this.city.street(...this.position))
    el('region').textContent=local?.square.replace('Reconstrução aproximada',t('Reconstrução aproximada'))??(nearest<45?places[id].square:'Curvelo · Minas Gerais')
  }
  draw=(now:number)=>{
    if(!this.active)return
    const dt=Math.min(.115,Math.max(0,(now-this.lastTime)/1000))
    this.lastTime=now
    const stride=this.stride
    this.ticks+=dt
    while(this.ticks>=1/60) {this.step(1/60);this.ticks-=1/60}
    const [x,z]=this.position
    this.city.update(x,z)
    if(this.era==='Hoje')this.sites.updateDoor(x,z)
    visitSector(x,z)
    if(Date.now()>=this.nextSky)this.light()
    this.camera.rotation.set(this.pitch,this.yaw,0,'YXZ')
    const {indoors,birds}=this.stage(dt,prefs.style)
    this.life.update(dt,this.position)
    if(!this.reducedMotion.matches)this.m.waterTime.value+=dt
    this.sites.spray(dt,this.night,this.era==='Hoje')
    if(now-this.lastBell>45000&&[4,5].some(i=>distance(this.position,places[i].entry)<12)){
      this.fx.bell();this.lastBell=now
    }
    const detailed=prefs.quality==='Alta'
    for(const mesh of this.life.stream.meshes.values())mesh.castShadow=detailed
    if(detailed&&now>this.nextLight){
      this.renderer.shadowMap.needsUpdate=true
      this.nextLight=now+110
    }
    this.fx.update(this.life.traffic,indoors,this.stride,this.stride!==stride,this.conditions.rain,birds)
    this.compass()
    this.mini.draw(this.position,this.yaw,this.destination)
    if(now-this.lastHUD>100||!this.lastHUD){this.hud();this.lastHUD=now}
    this.render(prefs.style)
    this.frame=requestAnimationFrame(this.draw)
  }

  // A photo can relight the current frame without advancing the walk,
  // traffic, clock ticks, discoveries or the ambient soundscape.
  preview(look:Look) {
    this.useOptics(look.style)
    const time=this.light(look)
    this.stage(0,look.style)
    return time
  }
  render(style:string) {
    if(this.optics)this.optics.render(this.renderer,this.scene,this.camera,this.night,this.rain.visible,style)
    else this.renderer.render(this.scene,this.camera)
  }
  private stage(dt:number,style:string) {
    const [x,z]=this.position
    const shop=this.era==='Hoje'?insideEntry(x,z):undefined
    const ground=shop?entryFloor(shop,x,z,this.city.ground):this.city.streetLevel(x,z)+(this.era==='Hoje'?terraceHeight(x,z)+porchHeight(x,z,this.city.ground)+salesRise(x,z,this.city.ground):0)
    const [cx,cz]=cinemaFrame.local(x,z),[sx,sz]=stationFrame.local(x,z)
    const room=inside(this.sites.rooms,x,z)
    if(room!==this.room){
      this.lastLamp=[Infinity,Infinity];this.lastHUD=0
      this.room=room
    }
    const chapel=this.era==='Hoje'&&inChapel(x,z)
    const indoors=!!room||!!shop||chapel||this.era==='Hoje'&&inArena(x,z)||(cz<3&&cz>-48&&Math.abs(cx)<13*cinemaScale)||(Math.abs(sz)<9&&sx>stationEnds[0]&&sx<stationEnds[1])||underSportsRoof(x,z)
    const {rain,cloud}=this.conditions
    this.rain.visible=rain>0&&!indoors
    const birds=!indoors&&this.night<.6&&cloud<.89
    this.blossoms.update(this.city.bloom,x,z,dt,style==='Aquarela'&&!indoors&&!this.rain.visible&&this.night<.6)
    this.camera.position.set(x,ground+1.62+this.height+(room?roomFloor(room,x,z):approach(this.sites.rooms,x,z))+(prefs.bob?Math.sin(this.stride)*.032:0),z)
    this.flock.update(dt,this.camera.position,this.yaw,birds)
    if(distance(this.position,this.lastShadow)>14){
      this.lastShadow=[x,z]
      this.sun.target.position.set(x,ground,z)
      this.sun.position.copy(this.sun.target.position).addScaledVector(this.lightDirection,106)
      this.sites.updateRange(x,z)
      this.renderer.shadowMap.needsUpdate=true
    }
    this.dome.position.copy(this.camera.position)
    if(room){
      furnishLights(room,this.lamps,ground)
    }else if(this.era==='Hoje'&&distance(this.position,somView.entry)<30){
      somLights(this.lamps,this.city.ground,this.night)
      this.lastLamp=[Infinity,Infinity]
    }else if(distance(this.position,this.lastLamp)>6){
      this.lastLamp=[x,z]
      const nearest=this.city.lights.slice().sort((a,b)=>distance(a,this.position)-distance(b,this.position))
      this.lamps.forEach((lamp,i)=>{
        const p=nearest[i]
        lamp.color.set(0xffbe7b);lamp.distance=28
        lamp.intensity=p?175*this.night:0
        if(p)lamp.position.set(p[0],this.city.ground(...p)+4.1,p[1])
      })
    }
    if(this.rain.visible){
      this.rain.position.copy(this.camera.position)
      const attr=this.rain.geometry.getAttribute('position')
      const storm=rain>1
      for(let i=0;i<this.rain.geometry.drawRange.count;i+=2){
        const y=(attr.getY(i)+27-dt*(storm?24:18))%18-9
        attr.setY(i,y);attr.setY(i+1,y+(storm?.67:.45))
        attr.setX(i+1,attr.getX(i)+(storm?.22:.05))
      }
      attr.needsUpdate=true
    }
    return {indoors,birds}
  }
}
