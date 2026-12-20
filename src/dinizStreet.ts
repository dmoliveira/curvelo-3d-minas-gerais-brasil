import {Matrix4} from 'three'
import {felicioCurb,irineu,irineuBays,taxiBikes} from './dinizPlan'
import type {Pair} from './places'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {bicycle} from './squareLane'
import {car,motorcycle} from './motor'
import {markings,powerLine} from './pedroStreet'
import {signal} from './domPedroStreet'

// Follow the commercial block from west to east on Joaquim Felício,
// around the shoe shop and uphill towards Prefeito Irineu.
const pi=Math.PI,white=0xf7f2e6,grey=0x929392,red=0xba303b,iron=0x343339
const pt=irineu.world
const turn:Pair[]=[]
for(let k=0;k<=10;k++)turn.push([139.432+4.577*Math.sin(k*pi/20),
  felicioCurb(139.432)-4.577*(1-Math.cos(k*pi/20))])
const edge:Pair[]=[[104.91,felicioCurb(104.91)],[118.221,felicioCurb(118.221)],
  [137.718,felicioCurb(137.718)],...turn,[144.43,-221.538],[144.619,-225.598],
  [144.326,-226.483],[143.341,-227.082],[142.479,-227.276],[139.885,-228.18],
  [138.151,-228.678],pt(12.008,2.788),pt(23.848,2.788)]
const cm=(pts:Pair[])=>pts.map(([x,z]):Pair=>[x*100,z*100])
export function dinizWalk(x:number,z:number){
  if(x<104.4||x>145.303||z< -239.053||z> -208.282)return false
  if(z> -215)return true
  const [u,v]=irineu.local(x,z)
  return u<24.188&&v> -1.767
}
export const dinizTrees=[
  [106.774,-209.26,5.633,5.491],[122.041,-209.488,6.432,5.118],
  [128.585,-209.575,5.73,5.277],[135.478,-209.628,5.436,4.222],
  [143.242,-217.358,6.217,4.425],[140.412,-224.765,6.773,5.317],
  [...pt(12.38,2.037),6.114,5.128],[...pt(20.183,2.108),5.187,4.425]
] as const

function paving(b:Batch,ground:Ground,road:Surface,walk:Surface){
  walk.patch(cm([...edge,pt(23.845,-.087),[140.241,-216.779],[136.441,-211.914],
    [120.062,-211.744],[104.919,-211.607]]),ground,.061,1.178)
  // Fill the carriageway between the mapped road axes and the
  // rounded corner. The parked cars sit within this recessed apron.
  road.patch(cm([[141.584,-206.929],...edge.slice(2),pt(23.846,7.528),
    [137.84,-234.45],[143.42,-231.36],[148.284,-230.192],[147.739,-205.229]]),ground,.018,1.21)
  for(let i=1;i<edge.length;i++){
    const [x,z]=edge[i-1],[u,v]=edge[i]
    const l=Math.hypot(u-x,v-z),n=Math.ceil(l/1.211),step=l/n
    for(let k=0;k<n;k++){
      const dx=(u-x)/n,dz=(v-z)/n,a=x+(k+.5)*dx,c=z+(k+.5)*dz
      if(a>139.117&&a<141.217&&c> -210.217||a>143.541&&c> -211.107&&c< -209.513||
        a>140.107&&a<142.22&&c< -227.124)continue
      const p=ground(a-dx/2,c-dz/2),q=ground(a+dx/2,c+dz/2)
      const curb=b.at(a,(p+q)/2,c,Math.atan2(u-x,v-z)),slope=Math.atan2(p-q,step)
      curb.box(k%3?0xbfb6a2:0xcec7bb,0,.019,0,.166,.195,step-.007,0,0,slope)
      curb.box(0x79756f,-.217,.024,0,.301,.018,step-.005,0,0,slope)
    }
  }
  for(const [x,z,yaw] of [[140.177,-209.635,.097],[143.136,-210.576,.757],[141.197,-227.037,2.769]]){
    const apron=b.at(x,ground(x,z),z,yaw)
    apron.box(0xc7987f,0,.054,0,1.697,.022,1.113)
    for(let j=-5;j<=5;j++)apron.box(0xdca47f,j*.135,.071,.051,.062,.016,.722)
  }
  const paint=markings(b,ground)
  for(const sign of [-1,1])paint(104.921,-204.441+sign*.121,136.296,-204.749+sign*.121,.107,0xe6ad43)
  paint(136.387,-204.864,136.416,-201.511,.398)
  paint(105.04,-206.661,134.98,-206.952,.093)
  for(const x of [110.224,133.433]){
    const z=felicioCurb(x)+.306,grate=b.at(x,ground(x,z),z,.01)
    grate.box(iron,0,.03,0,.734,.034,.352)
    for(let j=-4;j<=4;j++)grate.box(grey,j*.079,.051,0,.032,.022,.327)
  }
}

function umbrella(b:Batch){
  // Low white plastic set at the motorcycle stand, just off the curb.
  const cream=0xe6ded2
  b.box(white,0,.726,0,.657,.061,.657)
  b.add('post',grey,0,1.224,0,.042,2.491,.042)
  for(const s of [-1,1])for(const t of [-1,1])b.box(cream,.244*s,.361,.245*t,.046,.71,.046)
  for(const [x,z,yaw] of [[-.584,.057,.164-pi/2],[.638,0,1.515],[.067,-.54,3.185],[-.083,.518,-.193]]){
    const chair=b.at(x,0,z,yaw)
    chair.add('body',cream,0,.425,0,.418,.076,.435)
    for(const s of [-1,1]){
      chair.box(cream,s*.172,.388,.177,.043,.773,.044)
      chair.box(white,s*.17,.214,-.167,.04,.432,.048)
      chair.box(white,s*.078,.654,.177,.038,.423,.033)
    }
    chair.add('body',white,0,.833,.176,.407,.132,.061)
  }
  const l=1.039,h=.423,r=.96
  for(let k=0;k<8;k++){
    const part=b.at(0,2.046,0,k*pi/4)
    const tint=k%2?red:white
    part.add('gable',tint,0,h/2,r/2,.802,l,.012,0,0,-Math.atan2(r,h))
    part.box(tint,0,-.057,r,.802,.123,.034)
    part.box(cream,0,h/2-.021,r/2,.026,.031,l,0,0,Math.atan2(h,r))
  }
  b.add('ball',red,0,2.471,0,.098,.117,.098)
}

function banner(b:Batch,school:boolean){
  b.add('post',iron,0,.069,0,.442,.107,.442)
  b.add('post',grey,0,1.073,0,.038,2.141,.038)
  const hue=school?0x273988:red
  // The foot stays on the pole. The tip curves inward over the cloth.
  for(let j=0;j<12;j++){
    const w=j<10?.498-j*.013:j===10?.291:.152
    b.box(hue,w*.5,.574+j*.144,0,w,.146,.036)
  }
  b.add('ball',hue,.088,2.173,0,.185,.196,.053)
  const title=b.at(.192,1.332,.027)
  title.transform.multiply(new Matrix4().makeRotationZ(pi/2))
  title.letters(school?'Estácio':'OFERTAS',white,0,0,0,1.032,.259)
  if(school)b.box(0xf7ce38,.237,.621,.027,.443,.188,.048,0,.167)
}

function furniture(b:Batch,walls:Walls,ground:Ground){
  const anchor=(x:number,z:number,yaw=0,w=.116,d=w)=>{
    walls.add(x,z,w,d,yaw)
    return b.at(x,ground(x,z)+.064,z,yaw)
  }
  const feeder:Pair=[137.096,-209.641]
  powerLine(b,walls,ground,[[105.098,-209.52,pi/2],[116.964,-209.631,pi/2],
    [...feeder,pi/2],[143.825,-221.122,.086],[...pt(16.389,2.386),irineu.yaw-pi/2]],
    [[0,1],[1,2],[2,3],[3,4]])
  const curb=anchor(116.998,-209.423,.336,.07)
  curb.box(white,0,2.323,.011,.475,.843,.061)
  curb.add('ring',red,0,2.475,.064,.402,.402,.315)
  curb.letters('E',iron,0,2.476,.081,.213,.296)
  curb.letters('MOTOS',iron,0,2.158,.058,.371,.119)
  curb.box(red,0,2.048,.053,.328,.046,.029)
  const bench=anchor(131.736,-211.17,.01,4.924,.479)
  for(const x of [-2.091,.01,2.091]){
    bench.box(iron,x,.201,0,.099,.448,.373)
    bench.box(iron,x,.067,0,.169,.086,.465)
  }
  for(const s of [-1,0,1])bench.add('wood',0x946644,0,.463,.155*s,4.962,.072,.148)
  const box=anchor(129.594,-211.18,.013,.914,.511)
  box.box(0xad6958,0,.247,0,1.121,.556,.522)
  box.box(0x714039,0,.456,.266,1.128,.063,.039)
  box.box(iron,.021,.383,.287,.081,.101,.057)
  const bin=anchor(133.723,-209.513,-.619,.412,.298)
  for(const s of [-1,1])bin.add('post',0x486452,.246*s,.502,0,.038,1.063,.038)
  bin.add('arch',0x345745,0,1.028,0,.526,.526,.399)
  bin.add('body',white,0,.776,0,.382,.467,.314)
  bin.add('body',0x46705a,0,.984,0,.403,.127,.331)
  bin.box(iron,0,.948,.166,.293,.077,.019)
  umbrella(anchor(125.258,-209.914,.046,1.669,1.491))
  banner(anchor(117.339,-211.02,.45,.407),true)
  banner(anchor(138.384,-209.975,.897,.421),false)
  const sign=anchor(139.857,-211.295,1.17,.729,.476)
  for(const s of [-1,1]){
    const board=sign.at(0,0,0,s<0?pi:0)
    board.transform.multiply(new Matrix4().makeRotationX(-.138))
    for(const u of [-.341,.341])board.box(grey,u,.63,.194,.035,1.257,.043)
    board.box(white,0,.717,.213,.677,1.053,.046)
    board.letters('MOTO',iron,0,1.039,.239,.542,.222)
    board.letters('TÁXI',iron,0,.791,.239,.497,.273)
    board.letters('AQUI',red,0,.568,.239,.504,.213)
    board.box(red,0,.351,.24,.446,.051,.023)
    board.add('gable',red,-.219*s,.351,.241,.189,.137,.024,0,s*pi/2)
  }
  for(const [x,z,a] of [[141.877,-210.022,-.014],[140.071,-227.248,2.775]]){
    signal(anchor(x,z,a,.14))
  }
  const stop=anchor(143.134,-226.494,-2.188)
  stop.add('post',grey,0,1.44,0,.091,2.919,.091)
  stop.add('octagon',white,0,2.756,.066,.792,.053,.792,0,0,pi/2)
  stop.add('octagon',red,0,2.756,.101,.74,.036,.74,0,0,pi/2)
  stop.letters('PARE',white,0,2.763,.125,.578,.261)
  stop.add('disk',white,0,2.014,.067,.604,.604,1)
  stop.add('ring',red,0,2.014,.079,.618,.618,.291)
  stop.box(iron,0,2.027,.103,.296,.072,.033)
  stop.add('gable',iron,.143,2.027,.107,.208,.129,.033,0,-pi/2)
}

function parking(b:Batch,walls:Walls,ground:Ground){
  const colors=[0xb63537,0x303032,0xf2ede1,0x373f43,0x242831,0x8d8f8c,0x34393e]
  const paint=markings(b,ground)
  for(const [i,{x,z,yaw:angle,width,depth}] of taxiBikes.entries()){
    const bike=b.at(x,ground(x,z)+.017,z,angle)
    motorcycle(bike,colors[(i*3+1)%7])
    walls.add(x,z,width,depth,angle)
    if(i%5===1)bike.add('body',iron,0,1.039,-.566,.561,.426,.479)
    if(i%4===3){
      bike.add('ball',colors[(i+5)%7],0,.989,-.344,.32,.359,.357)
      bike.add('body',iron,0,1.014,-.19,.271,.124,.112)
    }
  }
  const [x,z]=pt(4.309,2.481)
  const rack=b.at(x,ground(x,z)+.062,z,irineu.yaw)
  rack.box(grey,0,.124,0,4.012,.061,.077)
  for(let i=-4;i<=4;i++)rack.add('ring',grey,i*.473,.235,0,.484,.51,.421,pi/2)
  walls.add(x,z,4.086,.18,irineu.yaw)
  for(let i=0;i<6;i++){
    const [u,v]=pt(2.526+.695*i,i%2?2.792:2.453)
    const angle=irineu.yaw+(i%2?pi+.076:-.117)
    bicycle(b.at(u,ground(u,v)+.069,v,angle),colors[(i+1)%7])
    walls.add(u,v,.459,1.749,angle)
  }
  // Leave a clear way from each shop and keep the upper end of
  // each stall outside the curve of the moving traffic.
  for(const [i,{x,z,u,yaw:angle,width,depth}] of irineuBays.entries()){
    const tint=[0x343742,white,0x848889,0xb5b7b0][i]
    const vehicle=b.at(x,ground(x,z)+.034,z,angle)
    const slope=ground(...pt(u,2.803))-ground(...pt(u,6.803))
    vehicle.transform.multiply(new Matrix4().makeRotationX(-Math.atan2(slope,4)))
    car(vehicle,tint,false)
    vehicle.add('shade',iron,0,.01,0,2.21,1,4.507)
    walls.add(x,z,width,depth,angle)
    for(const s of [-1,1])paint(...pt(u+s*1.273-.081,2.971),...pt(u+s*1.273+.129,6.94),.072)
  }
}

export function dinizStreet(b:Batch,walls:Walls,ground:Ground,road:Surface,walk:Surface){
  paving(b,ground,road,walk)
  furniture(b,walls,ground)
  parking(b,walls,ground)
}
