import * as T from 'three'
import {Batch,pi,random,type Walls,type Materials,type Part} from './kit'
import {prefs,distance,type Pair} from './places'
import type {City} from './city'
import {car,pickup,van} from './motor'
import {idealWalk,lot} from './idealPlan'
import {onMilton} from './miltonWalk'
import {inGarden} from './centenaryPlan'
import {inSquare,diagonal,portal} from './plazaRows'
import {parkingSpots,basilicaFrame as church,gardenWall} from './placement'
import {jkSouth,jkKerb} from './jkPlan'

const ink=0x211e1b,ivory=0xffedcf
const clothes=[0xc9894b,0x76a8ac,0xebe3c4,0xad4b3c,0x62785d,0x456579,0xf2cb72]
const skins=[0xbf754c,0x84472c,0xedac7a,0x6a3f2b,0xd49768]
const vehicles=[0x7baeb4,0xe6ca94,0x5f7e63,0x944335,0x467581,0xd9d1c2]
const modern=[0xf4f3ec,0x3e5f82,0x495058,0xb12820,0x263134,0xbfc2c5]
const sides=[-1,1]
const vector=new T.Vector3()
const transform=new T.Matrix4()
const matrix=new T.Matrix4()
const joint=new T.Matrix4()
const temp=new T.Color()

// A single instance stream per shape, even when parts belong to different walkers.
class Stream {
  meshes=new Map<Part,T.InstancedMesh>()
  constructor(public root:T.Group, public m:Materials){}
  reset(){
    for(const mesh of this.meshes.values()) mesh.count=0
  }
  write(batch:Batch,pose:T.Matrix4){
    for(const [name,items] of batch.parts) {
      let mesh=this.meshes.get(name)
      if(!mesh) {
        const [geo,mat]=this.m.types[name]
        mesh=new T.InstancedMesh(geo,mat,2048)
        mesh.count=0;mesh.frustumCulled=false
        mesh.castShadow=true
        mesh.receiveShadow=true
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        this.meshes.set(name,mesh);this.root.add(mesh)
      }
      for(const {matrix:local,color} of items) {
        if(mesh.count>=mesh.instanceMatrix.count)break
        mesh.setMatrixAt(mesh.count,matrix.multiplyMatrices(pose,local))
        mesh.setColorAt(mesh.count++,temp.set(color))
      }
    }
  }
  finish(){
    for(const mesh of this.meshes.values()) {
      mesh.visible=!!mesh.count
      if(!mesh.count)continue
      for(const attr of [mesh.instanceMatrix,mesh.instanceColor!]){
        attr.clearUpdateRanges()
        attr.addUpdateRange(0,mesh.count*attr.itemSize);attr.needsUpdate=true
      }
    }
  }
}
function person(id:number,period:boolean) {
  const b=new Batch(),limbs:Batch[]=[]
  const shirt=clothes[id%7],skin=skins[id%5],hair=id%4?0x39241b:0x594233
  const skirt=period&&id%2===0
  const trousers=skirt?shirt:[0x503c31,0x2c3b4f,0x68604d][id%3]
  b.add('ball',shirt,0,1.19,0,.43,.67,.279)
  b.add('trunk',shirt,0,1.12,0,.35,.41,.245,0,0,pi)
  b.add('ball',trousers,0,.907,0,.36,.29,.252)
  if(skirt)b.add('trunk',shirt,0,.71,0,.56,.57,.47)
  b.add('post',skirt?ivory:ink,0,.994,0,.347,.046,.258)
  b.add('post',skin,0,1.49,0,.145,.21,.144)
  b.add('ball',skin,0,1.63,.014,.235,.303,.236)
  b.add('ball',hair,0,1.716,-.018,.25,.18,.25)
  b.add('ball',hair,0,1.646,-.075,.23,.214,.141)
  b.add('ball',skin,0,1.605,.131,.034,.054,.045)
  if(!(id%2))b.add('ball',hair,0,1.604,-.144,.17,.208,.163)
  if(period&&id%3!==1) {
    b.add('post',0xd4b77b,0,1.757,0,.433,.027,.41)
    b.add('trunk',0xedd19a,0,1.813,0,.278,.15,.268)
    b.add('post',0x704832,0,1.79,0,.258,.037,.254)
  }
  for(const s of sides) {
    b.add('ball',ink,s*.049,1.645,.123,.019,.015,.019)
    b.add('ball',skin,s*.115,1.62,0,.033,.067,.04)
    b.add('ball',ivory,s*.074,1.433,.09,.143,.047,.11,0,s*.41)
    const leg=new Batch()
    leg.add('trunk',skirt?skin:trousers,s*.092,-.411,0,.119,.819,.139,0,0,pi)
    leg.add('ball',0x35271e,s*.092,-.84,.053,.136,.119,.252)
    const arm=new Batch()
    arm.add('ball',shirt,s*.213,-.109,0,.137,.34,.159,0,s*.12)
    arm.add('trunk',skin,s*.237,-.375,.027,.099,.327,.098,0,s*.056,-.12)
    arm.add('ball',skin,s*.245,-.571,.059,.089,.165,.104)
    limbs.push(leg,arm)
  }
  return {b,limbs}
}
function dog() {
  const b=new Batch(),limbs:Batch[]=[]
  b.add('ball',ivory,0,.39,0,.25,.29,.72)
  b.add('ball',0xaf632c,0,.437,-.135,.253,.24,.42)
  b.add('ball',0xca7838,0,.563,.309,.245,.267,.283)
  b.add('ball',ivory,0,.521,.432,.177,.154,.209)
  b.add('ball',ink,0,.55,.518,.091,.064,.074)
  b.add('post',0xc63323,0,.468,.239,.248,.04,.246)
  b.add('trunk',ivory,0,.51,-.411,.07,.351,.073,0,0,-.82)
  for(const s of sides) {
    b.add('ball',ink,s*.061,.603,.423,.034,.033,.03)
    b.add('ball',0x5b321b,s*.117,.563,.28,.113,.239,.136,0,s*.25)
    for(const k of sides) {
      const leg=new Batch()
      leg.add('trunk',ivory,s*.082,-.159,k*.202,.089,.33,.094,0,0,pi)
      leg.add('ball',ivory,s*.082,-.312,k*.202+.02,.093,.076,.136)
      limbs.push(leg)
    }
  }
  return {b,limbs}
}
function pigeon() {
  const b=new Batch(),limbs:Batch[]=[]
  b.add('ball',0x69717a,0,.175,0,.144,.167,.32)
  b.add('ball',0x2c534d,0,.245,.111,.115,.18,.132)
  b.add('ball',0x323b48,0,.301,.13,.113,.116,.135)
  b.box(0xef9e4a,0,.299,.201,.028,.018,.079)
  b.box(0x414854,0,.178,-.154,.115,.04,.172,0,0,.24)
  for(const s of sides) {
    b.box(0xac543f,s*.029,.064,0,.014,.12,.018)
    const wing=new Batch()
    wing.add('ball',0x495264,s*.154,0,0,.329,.029,.174)
    limbs.push(wing)
  }
  return {b,limbs}
}
function vehicle(id:number,period:boolean) {
  const b=new Batch(),color=(period?vehicles:modern)[id%6]
  if(id%6===1)van(b,color,period)
  else if(!period&&id%6===5)pickup(b,color)
  else if(!period&&id%6===4)car(b,color,false,true)
  else car(b,color,period)
  return {b,limbs:[]}
}

type Kind='person'|'dog'|'car'|'bird'
interface Actor {
  kind:Kind; id:number; b:Batch; limbs:Batch[]; from:Pair; to:Pair; pos:Pair
  length:number; phase:number; angle:number; speed:number; flight:number; size:number
  lane?:T.CatmullRomCurve3
}
export class Life {
  root=new T.Group()
  stream:Stream
  shadows:T.InstancedMesh
  actors:Actor[]=[]
  time=0
  follow:Actor|undefined
  near:Actor|undefined
  traffic=0
  arriving=false
  anchor:Pair=[Infinity,Infinity]
  era=''
  constructor(public city:City,private sites:Walls){
    city.scene.add(this.root)
    this.stream=new Stream(this.root,city.m)
    const c=document.createElement('canvas');c.width=c.height=64
    const ctx=c.getContext('2d')!,g=ctx.createRadialGradient(32,32,1,32,32,32)
    g.addColorStop(0,'#000b');g.addColorStop(.47,'#0006');g.addColorStop(1,'#0000')
    ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
    this.shadows=new T.InstancedMesh(new T.PlaneGeometry().rotateX(-pi/2),new T.MeshBasicMaterial({
      map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2
    }),180)
    this.shadows.frustumCulled=false
    this.root.add(this.shadows)
  }
  populate(player:Pair) {
    this.anchor=[...player]
    this.era=prefs.era
    const period=this.era==='1963',rng=random(1887)
    this.actors=[]
    this.follow=undefined
    const put=(kind:Kind,from:Pair,to:Pair,speed:number,phase=rng(),id=this.actors.length,angle=0,lane?:T.CatmullRomCurve3)=>{
      if(!lane&&distance(player,from)>150&&distance(player,to)>150)return
      const model=kind==='person'?person(id,period):kind==='dog'?dog():kind==='car'?vehicle(id,period):pigeon()
      const actor:Actor={...model,kind,id,from,to,pos:[...from],lane,length:lane?.getLength()??distance(from,to),phase,angle,speed,flight:0,size:kind==='person'?.92+(id%6)*.026:1}
      this.actors.push(actor)
      return actor
    }
    // A clear pair of endpoints can straddle a tree, a parked car or a
    // curved seating bay. Walk the longest continuous free stretch of each
    // path. The extra 8 cm on either side covers the sampling interval.
    // A pavement from a side street can end in the JK carriageway.
    // Stop it at the kerb even if the midpoint is far from the junction.
    const inJK=(x:number,z:number)=>{
      if(period||x<135||x>290||z< -767||z> -687)return false
      const [u,v]=church.local(x,z)
      return u>24&&u<167&&v>jkKerb(u)-.29&&v<jkSouth(u)+.29
    }
    const walk=(a:Pair,b:Pair,count:number,spacing=.64)=>{
      const length=distance(a,b),n=Math.ceil(length/.154)
      const far=distance(a,player)>153&&distance(b,player)>153
      for(let i=0;i<count;i++){
        const speed=.82+rng()*.58
        if(far||n<1)continue
        const shift=(i%3)*spacing,x=a[0]+shift,z=a[1]+shift
        const dx=(b[0]-a[0])/n,dz=(b[1]-a[1])/n
        let start=0,end=-1,first=0
        for(let j=0;j<=n;j++){
          const u=x+dx*j,v=z+dz*j
          if(inJK(u,v)||this.city.walls.blocked(u,v,true)||this.sites.blocked(u,v,true)){
            first=j+1
          }else if(j-first>end-start){start=first;end=j}
        }
        if((end-start)*length/n<3.21)continue
        put('person',[x+dx*start,z+dz*start],[x+dx*end,z+dz*end],speed,(i/count+.08)%1/2+(i%2)*.5)
      }
    }
    walk([108,-718],[131,-720],7)
    walk([92,-690],[104,-711],3)
    walk([-15,355],[-14.8,441],13)
    walk([-1.6,379],[-1.6,429],5)
    walk([-10,452],[-10,495],3)
    walk([107,-19],[106,5],7)
    walk([48,-7],[94,-6],7)
    walk([171.9,-322.2],[172.8,-359],5)
    walk([166.67,-341.625],[178.89,-340.45],3)
    walk([157.74,-256.543],[176.811,-257.655],1)
    walk([176.283,-257.421],[160.671,-256.542],1)
    walk([158.343,-310.174],[155.912,-260.119],1)
    walk([190.756,-299.274],[184.645,-282.461],1)
    for(const {frame,side,w,d} of this.city.fields){
      walk(frame.world(side*(w/2+2),-22),frame.world(side*(w/2+2),22),5)
      walk(frame.world(-20,d/2+3),frame.world(20,d/2+3),3)
    }
    for(const [x,z] of [[109,-718],[-6,400],[79,-13],[52,-12],[174,-336]]){
      put('dog',[x,z],[x+6,z+2],.82,.08)
      for(let i=0;i<6;i++){
        const a=x+rng()*5-2,c=z+rng()*6-3
        put('bird',[a,c],[a+1,c-2],.27)
      }
    }
    // Cars on long circuits can enter the current block from outside it.
    for(const {curve,cars,speed,length,phase} of this.city.traffic.routes){
      for(let i=0;i<cars;i++){
        const t=(phase+i/cars+this.time*speed/length)%1
        const start=curve.getPointAt(t),at:Pair=[start.x,start.z]
        put('car',at,at,speed,t,i,0,curve)
      }
    }
    for(const {at,yaw,id} of parkingSpots)put('car',at,at,0,0,period&&id===2?1:id,yaw)
    walk([80,370],[77,431],5)
    walk([242,657],[266,658],4)
    let count=0
    for(const {x,z,u,v,w,l,localTraffic,works} of this.city.near) {
      if(works||w<5||l<24||count>32)continue
      const side=rng()>.5?1:-1
      const point=(n:number,d:number):Pair=>[x+(n*u+side*d*v)/l,z+(n*v-side*d*u)/l]
      const a=point(3,w*.5+.75),b=point(l-3,w*.5+.75)
      if(distance(a,player)>120&&distance(b,player)>120)continue
      const mid:Pair=[(a[0]+b[0])/2,(a[1]+b[1])/2]
      const [east,south]=church.local(...mid)
      const byGate=east> -4&&east<115&&south>18&&south<73
      if(!period&&onMilton(...mid))continue
      if(period||!byGate&&!inSquare(...mid)&&!inGarden(...mid)&&!idealWalk(...mid))walk(a,b,2)
      if(localTraffic&&l>32) {
        // Drive on the right, independent of the chosen pedestrian sidewalk.
        const lane=(n:number,k:number)=>{
          const [a,b]=point(n,-side*w*k)
          return new T.Vector3(a,0,b)
        }
        const curve=new T.CatmullRomCurve3([
          lane(4,.23),lane(l/2,.23),lane(l-4,.23),lane(l-2,0),
          lane(l-4,-.23),lane(l/2,-.23),lane(4,-.23),lane(2,0),
        ],true)
        const phase=rng(),start=curve.getPointAt(phase)
        const car=put('car',[start.x,start.z],[start.x,start.z],4.8+rng()*3,phase)
        if(car){car.lane=curve;car.length=curve.getLength()}
      }
      count++
    }
    if(!period){
      // The street centre line misses the wider shoulder by more than
      // two metres. Use both measured kerbs and the path behind the trees.
      walk(church.world(21.444,jkSouth(21.444)+1.162),church.world(73.986,jkSouth(73.986)+1.162),1)
      walk(church.world(74.008,35.482),church.world(112.344,35.476),2,.377)
      walk(church.world(95.727,22.97),church.world(111.317,23.126),1)
      walk(church.world(114.815,23.765),church.world(132.216,24.103),1)
      walk(church.world(132.23,24.113),church.world(161.62,24.693),1)
      walk(church.world(17.778,jkKerb(17.778)-.991),church.world(41.096,jkKerb(41.096)-.991),1)
      walk(church.world(47.056,jkKerb(47.056)-1.355),church.world(76.271,jkKerb(76.271)-1.355),1)
      walk(gardenWall.world(1.844,4.095),gardenWall.world(37.199,4.095),2)
      walk(diagonal.world(5,-8.69),diagonal.world(62.2,-8.69),3)
      walk(portal.world(24,12.652),portal.world(68,12.652),2)
      // Here the mapped road shoulder runs through two parking bays.
      // Keep both lines of pedestrians on the shop side of the rack.
      walk(lot.world(-23.595,3.153),lot.world(1.242,3.203),2)
      walk(lot.world(.775,2.814),lot.world(25.852,2.751),2)
      walk([152.902,-247.265],[150.98,-213.241],1)
      walk([171.008,-248.117],[163.338,-231.064],1)
      walk([158.737,-217.613],[163.462,-230.617],1)
    }
  }
  act() {
    if(this.near?.kind==='dog'){
      this.follow=this.follow?undefined:this.near
      return this.follow?'O cachorro agora acompanha você.':'O cachorro voltou a passear.'
    }
    return ['Boa tarde! O trem parava aqui antes de seguir viagem.','A praça enche quando os sinos tocam.','Já viu as luzes do Cine Virgínia?','Um café depois da caminhada cai bem, né?'][this.near!.id%4]
  }
  update(dt:number,player:Pair){
    const streaming=this.era!==prefs.era||distance(this.anchor,player)>81
    if(streaming)this.populate(player)
    const arrival=this.arriving||streaming
    this.arriving=false
    this.near=undefined
    this.time+=dt
    this.traffic=0
    this.stream.reset()
    this.shadows.count=0
    for(const actor of this.actors) {
      const {id,kind,from,to,pos,speed,length,limbs,size}=actor
      const dog=kind==='dog', car=kind==='car', bird=kind==='bird'
      // A pin or a warp can land directly in a moving vehicle. If it
      // stopped here its body could mask the camera indefinitely. Move
      // it forward along its own lane before the first frame at the pin.
      if(arrival&&actor.lane&&distance(pos,player)<4.4){
        for(let i=0;i<8;i++){
          actor.phase=(actor.phase+4.6/length)%1
          const p=actor.lane.getPointAt(actor.phase,vector)
          pos[0]=p.x;pos[1]=p.z
          if(distance(pos,player)>=4.4)break
        }
      }
      const d=distance(pos,player)
      if(bird&&d<2.7&&actor.flight===0)actor.flight=6
      actor.flight=Math.max(0,actor.flight-dt)
      const flying=actor.flight>0
      const stop=d<(car?3.6:2.4)&&!bird
      if(!stop&&length)actor.phase=(actor.phase+dt*speed/((actor.lane?1:2)*length))%1
      if(this.follow===actor) {
        if(d>2) {
          pos[0]+=(player[0]-pos[0])*dt*4/d
          pos[1]+=(player[1]-pos[1])*dt*4/d
        }
      } else if(actor.lane){
        const p=actor.lane.getPointAt(actor.phase,vector)
        pos[0]=p.x;pos[1]=p.z
        const dir=actor.lane.getTangentAt(actor.phase,vector)
        actor.angle=Math.atan2(dir.x,dir.z)
      } else if(length){
        const t=1-Math.abs(2*actor.phase-1)
        pos[0]=from[0]+t*(to[0]-from[0]);pos[1]=from[1]+t*(to[1]-from[1])
        actor.angle=Math.atan2(to[0]-from[0],to[1]-from[1])+(actor.phase>.5?pi:0)
      }
      if(d>95||(!car&&this.city.walls.blocked(...pos)))continue
      if(car&&speed)this.traffic=Math.max(this.traffic,1/(1+d*.27))
      if(!bird&&!car&&(stop||this.follow===actor)){
        actor.angle=Math.atan2(player[0]-pos[0],player[1]-pos[1])
        if(d<2.6)this.near=actor
      }
      const [x,z]=pos
      const ground=this.city.streetLevel(x,z)
      const wave=Math.sin(this.time*(dog?9:5.7)+id)*Number(!stop)
      const lift=flying?Math.sin(actor.flight*pi/6):0
      const offset=car?0:bird?lift*(5+id%4):.022*wave*wave
      const px=x+lift*(id%2?4:-4)
      const pz=z-lift*6
      transform.makeRotationY(actor.angle)
      if(car) {
        const u=Math.sin(actor.angle),v=Math.cos(actor.angle)
        const slope=(this.city.streetLevel(x-u,z-v)-this.city.streetLevel(x+u,z+v))*.5
        transform.multiply(joint.makeRotationX(Math.atan(slope)))
      }
      transform.scale(vector.setScalar(size)).setPosition(px,ground+.018+offset,pz)
      this.stream.write(actor.b,transform)
      for(let i=0;i<limbs.length;i++){
        const swing=(i===0||i===3?1:-1)*wave
        if(bird)joint.makeRotationZ((i?1:-1)*(flying?Math.sin(this.time*22):-.98)).setPosition(0,.22,0)
        else joint.makeRotationX(swing*(dog?.39:.43)).setPosition(0,dog?.341:i%2?1.39:.91,0)
        this.stream.write(limbs[i],joint.premultiply(transform))
      }
      const w=car?2.96:bird?.46:1.1
      if(!flying&&this.shadows.count<this.shadows.instanceMatrix.count) {
        matrix.copy(transform).scale(vector.set(w,1,car?5.8:w))
        matrix.setPosition(x,ground+.036,z)
        this.shadows.setMatrixAt(this.shadows.count++,matrix)
      }
    }
    this.shadows.instanceMatrix.needsUpdate=true
    this.stream.finish()
  }
}
