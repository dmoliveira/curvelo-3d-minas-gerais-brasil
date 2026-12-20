import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import {basilicaFrame as f} from './placement'
import {workshop,jkBin,jkSign,workshopTree} from './jkPlan'
import {noParking} from './eastCorner'
import {clippedTree} from './aerialRoots'

const metal=0x494e53,silver=0xb6bdbe,lead=0x616667,ink=0x283037
const {width:w,depth:d,x,z,apron}=workshop,half=w/2
const sides=[-1,1]
const eave=6.302,peak=eave+.542,vent=5.762
const top=(u:number)=>peak-(peak-eave)*Math.abs(u)/half

function truss(p:Batch){
  p.box(ink,0,vent,0,w,.099,.136)
  const n=30,step=w/n
  for(let j=0;j<n;j++){
    const x=step*(j+.5)-half,delta=top(x)-vent
    p.box(0x32363b,x,vent+delta/2,0,Math.hypot(step,delta),.044,.047,0,(j%2?-1:1)*Math.atan2(delta,step))
  }
}

function canopy(p:Batch,detail:boolean){
  const rise=peak-eave,span=Math.hypot(half,rise)
  for(const s of sides){
    const pitch=-s*Math.atan2(rise,half)
    const roof=p.at(s*w/4,(peak+eave)/2,-d/2+.516)
    roof.box(0x9f9c91,0,0,0,span+.091,.088,d+1.245,0,pitch)
    roof.box(0x696964,0,-.069,d/2+.578,span+.089,.079,.088,0,pitch)
    if(detail)for(let j=0;j<16;j++){
      const u=(j-7.5)*half/16
      roof.box(0xb1b1a7,u,u*Math.tan(pitch)-.06,0,.093,.078,d+1.185,0,pitch)
    }
    const wall=p.at(s*(half-.065),0,-d/2)
    wall.add('wall',0xbbb8ad,0,2.468,0,.122,7.669,d)
    wall.box(ink,0,2.891,d/2,.225,6.849,.206)
  }
  p.box(0x373331,0,2.622,-d+.063,w,8.616,.127)
  truss(p)
  if(detail){
    truss(p.at(0,0,-2.963))
    for(let j=-4;j<=4;j++){
      const u=j*half*.243
      p.box(metal,u,top(u)-.128,-.945,.085,.107,4.117)
    }
  }
}

function shutter(b:Batch,width:number,detail:boolean){
  b.box(metal,0,2.638,0,width,4.697,.126)
  b.box(silver,0,3.716,.071,width-.125,2.304,.063)
  for(let j=0;j<6;j++){
    const y=.509+j*.367
    b.box(lead,0,y,.097,width-.123,.345,.073)
    b.box(ink,0,y-.175,.097,width-.122,.025,.021)
  }
  if(!detail)return
  for(let j=-17;j<=17;j++){
    const x=(width-.25)*j/34
    b.box(j%2?0xbec2c0:0xb4bdbd,x,3.714,.113,.031,2.316,.037,.222)
  }
  for(const s of sides){
    const x=s*(width/2-.025)
    b.box(0x424644,x,2.636,.108,.039,4.688,.066)
    for(const y of [.789,2.183])b.add('post',0x725d49,x,y,.144,.044,.143,.044)
  }
}

export function steelWorkshop(batch:Batch,walls:Walls,ground:Ground,detail:boolean){
  const [u,v]=f.world(x,z),y=ground(...f.world(x-half,z))
  const b=batch.at(u,y,v,f.yaw+pi)
  walls.add(...f.world(x,z+(d-apron)/2),w,d+apron,f.yaw)
  canopy(b,detail)
  const width=(w-.398)/4
  for(let i=0;i<4;i++)shutter(b.at((i-1.5)*width,0,0),width,detail)
  // Horizontal silver band and the open strip below the overhang.
  b.box(metal,0,5.339,.049,w,.801,.177)
  for(let j=0;j<=5;j++)b.box(silver,0,4.995+j*.142,.172,w,.131,.121,0,0,.329)
  b.box(0x685f52,0,-.386,-.037,w,1.433,.275)
  const pieces=24
  for(let i=0;i<pieces;i++){
    const a=(i+.5)*w/pieces-w/2
    const h=ground(...f.world(x-a,z-apron))-y,rise=.346-h
    b.add('wall',i%7===2?0x816d58:0x998568,a,(h+.346)/2-.068,apron/2,
      w/pieces+.008,.129,Math.hypot(rise,apron)+.012,0,0,Math.atan2(rise,apron))
  }
  if(detail)for(const a of [-4.617,-3.593,.132,2.8,4.733]){
    const tuft=b.at(a,.316,.231)
    for(let j=0;j<7;j++)
      tuft.add('blade',j%3?0x798143:0xa2a64d,.035*(j-3),.042,.027,.044,.115,.17,j*2.4,0,-.636)
  }
  const pole=b.at(half-.584,0,.289)
  pole.add('post',0xd7cdba,0,3.167,0,.126,6.409,.126)
  pole.add('post',0xd7cdba,0,4.494,.398,.116,.769,.116,0,0,pi/2)
  pole.box(0xb4b5aa,0,1.155,.04,.347,.577,.272)
  pole.box(0x4b514f,0,1.221,.184,.154,.145,.027)
  const [a,c]=f.world(...jkSign)
  noParking(batch.at(a,ground(a,c),c,f.yaw-pi/2-.273))
  walls.add(a,c,.074,.074)
  const [bx,bz]=f.world(...jkBin)
  const bin=batch.at(bx,ground(bx,bz),bz,f.yaw)
  bin.add('pot',0x33659b,0,.014,0,.443,.496,.399)
  bin.add('post',0x346ca7,0,.504,0,.48,.065,.42)
  bin.add('post',0xd1d2c5,0,.536,0,.413,.013,.365)
  bin.add('post',0x16334b,0,.544,0,.312,.004,.29)
  walls.add(bx,bz,.48,.42,f.yaw)
  const [tx,tz,h,crown]=workshopTree,[east,south]=f.world(tx,tz)
  clippedTree(batch.at(east,ground(east,south),south),h,crown,165)
  walls.add(east,south,.536,.536)
}
