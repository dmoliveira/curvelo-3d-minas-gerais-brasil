import type {Pair} from './places'
import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {matrizFrame as f,frontage,taxiBooth} from './placement'
import {parishWall} from './parishWall'
import {featherPalm} from './civicGarden'
import {churchCurb} from './churchPaving'
import {markings} from './pedroStreet'
import {bicycle} from './squareLane'
import {car} from './motor'

const ochre=0xd59c57,milk=0xf3ecdc,steel=0x555451,ink=0x292827
const cm=([x,z]:Pair):Pair=>[x*100,z*100]

// The aperture faces the Travessa. Leave room to step inside beside the
// white louvred door. The lettering identifies the stand without publishing
// the telephone number painted on the real fascia.
function booth(b:Batch,walls:Walls,ground:Ground){
  const {east:x,south:z,yaw,world}=taxiBooth
  const q=b.at(x,ground(x,z),z,yaw)
  for(const s of [-1,1]){
    q.box(ochre,s*.841,1.219,0,.14,2.439,1.693)
    walls.add(...world(s*.841,0),.14,1.686,yaw)
    for(const h of [1.872,2.172])
      q.box(ink,s*.913,h,0,.01,.071,.867)
    q.box(0xe8ba78,s*.901,1.142,0,.076,.064,1.73)
  }
  q.box(ochre,0,1.189,-.762,1.781,2.477,.153)
  q.box(0x9d866b,0,.052,0,1.797,.135,1.743)
  q.box(ochre,0,2.307,.757,1.797,.281,.221)
  q.box(0xc5b197,0,2.471,0,2.182,.091,2.034)
  q.add('gable',0xb98040,0,2.629,0,2.201,.287,2.07)
  for(const s of [-1,1])q.box(0xb68748,s*.556,2.65,0,1.148,.056,2.111,0,-s*.258)
  walls.add(...world(0,-.762),1.811,.157,yaw)
  q.letters('TÁXI',ink,0,2.306,.876,.707,.255)
  const angle=-1.052
  const dx=.792+.394*Math.cos(angle),dz=.879-.394*Math.sin(angle)
  const door=q.at(dx,0,dz,angle)
  door.box(milk,0,1.144,0,.79,2.028,.055)
  for(const h of [.314,.481,1.826,1.978])door.box(steel,0,h,0,.583,.056,.063)
  door.box(steel,.289,1.09,.036,.047,.144,.049)
  walls.add(...world(dx,dz),.803,.056,yaw+angle)
  q.box(0x66482b,0,.945,-.518,1.592,.115,.328)
  q.box(0x947c56,0,1.642,-.667,1.208,.765,.054)
  q.box(milk,0,1.642,-.632,1.134,.694,.019)
  q.letters('Praça Tiradentes',ink,0,1.873,-.613,.857,.105)
  q.add('post',steel,0,1.572,-.591,.05,.341,.02,0,Math.PI/2)
  for(let i=0;i<6;i++)q.box(0x948562,0,1.367+i*.068,-.605,.768-i%3*.103,.013,.011)
  q.box(0x383436,-.48,1.084,-.49,.362,.136,.229)
  q.box(ink,-.484,1.173,-.49,.385,.073,.112)
  q.box(ink,-1.921,.473,1.118,1.768,.123,.395)
  for(const s of [-1,1])q.box(ink,-1.928+s*.587,.262,1.113,.125,.391,.308,0,-s*.136)
  walls.add(...world(-1.921,1.118),1.771,.417,yaw)
  bicycle(q.at(2.179,.07,1.123,yaw+1.672),0x404839)
  walls.add(...world(2.179,1.123),1.721,.477,yaw+Math.PI-.04)
}

function table(b:Batch,walls:Walls,ground:Ground,x:number,z:number,yaw:number){
  const round=b.at(x,ground(x,z)+.044,z,yaw)
  round.add('post',steel,0,.36,0,.071,.72,.071)
  round.add('post',0x856045,0,.735,0,.928,.085,.928)
  round.add('post',0xe0c995,0,.781,0,.949,.016,.949)
  walls.add(x,z,.818,.818)
  for(let j=0;j<5;j++){
    const a=j*Math.PI*.4
    const seat=round.at(.802*Math.sin(a),0,.802*Math.cos(a),a)
    seat.add('post',steel,0,.209,0,.058,.442,.058)
    seat.add('post',0xb1895c,0,.424,0,.373,.083,.373)
    seat.add('post',0xeed5a9,0,.468,0,.369,.023,.369)
    walls.add(x+.802*Math.sin(a+yaw),z+.802*Math.cos(a+yaw),.351,.351)
  }
}

function rank(b:Batch,walls:Walls,ground:Ground){
  const stand=frontage([156.623,-255.568],[176.107,-256.684],0)
  const mark=markings(b,ground)
  for(let j=0;j<=8;j++){
    const u=2.386*(j-4)
    mark(...stand.world(u,0),...stand.world(u+.53,4.363),.089,0xded8c4)
  }
  // Parked cabs vary through the day. A gap in front of the open
  // booth and another towards the end keep the footway connected.
  for(const [bay,tint] of [[0,0x27282c],[1,0xf5f4ee],[4,0xdfdedd],[6,0xd9d5cb],[7,0x373640]]){
    const [x,z]=stand.world((bay-3.5)*2.386+.296,2.184)
    const yaw=stand.yaw+.119
    const taxi=b.at(x,ground(x,z)+.027,z,yaw)
    car(taxi,tint,false)
    taxi.add('shade',ink,0,.013,0,2.293,1,4.428)
    taxi.box(0x345a49,0,1.554,-.208,.477,.058,.233)
    taxi.box(milk,0,1.656,-.208,.429,.153,.194)
    for(const s of [0,Math.PI])
      taxi.at(0,1.649,-.208,s).letters('TÁXI',0x215d4c,0,0,.103,.371,.153)
    walls.add(x,z,1.804,4.093,yaw)
  }
}

function board(b:Batch,walls:Walls,ground:Ground,x:number,z:number,a:number,extra=false){
  const q=b.at(x,ground(x,z),z,a)
  q.add('post',steel,0,1.418,0,.057,2.843,.057)
  q.box(milk,0,2.344,.035,.604,.964,.027)
  q.add('ring',0xb03527,0,2.49,.066,.559,.559,.535)
  q.letters('E',ink,0,2.496,.067,.278,.427)
  q.letters('TÁXI',ink,0,2.088,.067,.467,.159)
  q.box(0xb53f2e,0,1.926,.068,.612,.116,.029)
  if(extra){
    q.add('disk',milk,0,1.452,.054,.657,.657,1)
    q.add('ring',0xb7382c,0,1.452,.083,.64,.64,.43)
    q.box(ink,.083,1.382,.091,.072,.243,.016)
    q.box(ink,0,1.489,.091,.224,.064,.024)
    q.add('gable',ink,-.129,1.489,.097,.221,.119,.032,0,Math.PI/2)
    q.box(0xb7382c,0,1.452,.126,.578,.043,.019,0,-.837)
  }
  walls.add(x,z,.071,.074)
}

export function parishRank(b:Batch,walls:Walls,ground:Ground,bank:Ground,corner:Pair,walk:Surface,lawn:Surface,
  parking:Surface,modern:boolean){
  const panel=parishWall(b,walls,ground)
  const curb:Pair[]=[[154.954,-258.195],[155.007,-257.156],[155.401,-256.243],[156.59,-255.566],
    [175.924,-256.694],[177.417,-256.983],[178.377,-257.823],[churchCurb(-266),-266]]
  const beds:Pair[]=[corner,[160.44,-257.829],[164.113,-258.009],[165.978,-258.114],
    [168.166,-258.46],[171.202,-258.753],[174.691,-258.966],[177.508,-259.317],
    [178.507,-260.21],[178.986,-261.237],[180.328,-264.444],[181.654,-268.331]]
  const curve:Pair[]=[corner]
  for(let i=1;i<beds.length;i++){
    const a=beds[i-1],c=beds[i]
    if(modern&&i===3){
      curve.push(taxiBooth.world(-.88,-.81),taxiBooth.world(.88,-.81),c)
      continue
    }
    const tableBay=[5,6,10].includes(i)
    const p=panel(a,c,tableBay,i===beds.length-1||i===2,tableBay?1.022:.55)
    curve.push(...p.slice(1))
  }
  // The existing bank on the Dom Pedro side meets this patch along
  // u=9. Lower the topsoil where the back meets the curved seating.
  const turf:Ground=(x,z)=>{
    const [u,v]=f.local(x,z)
    const ramp=Math.max(0,Math.min(1,(v+27.41)/6.408))
    const blend=ramp+(1-ramp)*Math.max(0,Math.min(1,(u-8)*.566))
    const low=ground(x,z)+.372
    return low+(bank(x,z)-low)*blend
  }
  const garden=[...curve,f.world(9.766,-21.015),f.world(9.766,-30.76)]
  lawn.patch(garden.map(cm),turf,0,.691)
  walls.enclose(garden)
  const paved:Pair[]=[...curb,[181.91,-266.096],[181.758,-268.458],[161.216,-265.861],[156.92,-259.944]]
  walk.patch(paved.map(cm),ground,.043,.814)
  const bays:Pair[]=[...curb.slice(1,7),[176.496,-251.491],[162.82,-250.871],[154.499,-251.147]]
  parking.patch(bays.map(cm),ground,.014,1.068)
  for(let i=1;i<curb.length;i++){
    const [x,z]=curb[i-1],[u,v]=curb[i]
    const l=Math.hypot(x-u,z-v),n=Math.ceil(l/1.284)
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,p=x+(u-x)*t,q=z+(v-z)*t
      b.box(j%2?0xccc4b3:0xd5cebe,p,ground(p,q)+.022,q,l/n-.006,.152,.177,Math.atan2(z-v,u-x))
    }
  }
  // The lower fronds and strap leaves form a single bed under the cross.
  for(const [x,z,h] of [[168.31,-265.15,3.164],[171.807,-264.783,3.388],[175.256,-265.164,3.022]]){
    const p=b.at(x,turf(x,z),z,h)
    featherPalm(p,h,2.437)
    walls.add(x,z,.314,.308)
    for(let j=0;j<15;j++){
      const a=j*2.144
      const u=x+1.381*Math.cos(a),v=z+1.24*Math.sin(a)
      b.add('tuft',j%2?0x737832:0x4d5b25,u,turf(u,v),v,1.251,.664+.227*Math.cos(3*a),1.045,a)
    }
  }
  // Narrow cabinet at the corner where the kerb comes up to the wall.
  if(modern){
    const service=b.at(181.954,ground(181.954,-268.304),-268.304,.496)
    service.box(0xbba584,0,.861,0,.753,1.724,.524)
    service.box(0xd8d3c6,0,1.204,.113,.697,.693,.52)
    service.box(steel,.198,1.337,.381,.114,.171,.036)
    service.box(milk,0,.391,.262,.392,.324,.062)
    walls.add(181.954,-268.304,.742,.716,.496)
    booth(b,walls,ground)
    rank(b,walls,ground)
    table(b,walls,ground,169.779,-258.289,1.16)
    table(b,walls,ground,173.057,-258.507,.036)
    table(b,walls,ground,179.993,-262.732,.943)
    board(b,walls,ground,178.628,-258.965,2.411)
    board(b,walls,ground,155.393,-267.684,-.052,true)
  }
}
