import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {cristinaBays,curb,gateEnd,idealTrees,lot,metalEnd,wallEnd} from './idealPlan'
import {markings,powerLine} from './pedroStreet'
import {curvedLamp,poleSign} from './felicioStreet'
import {bicycle} from './squareLane'
import {car,motorcycle,pickup} from './motor'

const pi=Math.PI,sides=[-1,1],pt=lot.world
const white=0xeaece4,ink=0x292e34,steel=0x999993,green=0x237b59
const red=0xba393e,blue=0x3267ac,yellow=0xebb945
const cm=(pairs:Pair[])=>pairs.map(([u,v]):Pair=>{
  const [x,z]=pt(u,v)
  return [x*100,z*100]
})

// Blue access marking on the ground and the smaller copy on the upright sign.
function access(b:Batch){
  b.box(blue,0,0,0,1.369,1.345,.013)
  b.add('disk',white,-.123,.417,.012,.23,.23,1)
  b.add('ring',white,-.139,-.167,.011,.721,.701,.193)
  b.box(blue,.068,.142,.021,.475,.274,.014)
  b.box(white,-.097,.129,.036,.107,.476,.013,0,.133)
  b.box(white,.048,.136,.04,.34,.084,.013)
  b.box(white,.093,-.066,.039,.415,.101,.013)
  b.box(white,.365,-.219,.041,.095,.428,.013,0,.452)
  b.box(white,.491,-.379,.043,.159,.087,.013,0,.429)
}

function paving(b:Batch,ground:Ground,road:Surface,walk:Surface){
  const row:Pair[]=[-24.081,-23.268,-10.352,-3.369,7.912,18.416,wallEnd].map(u=>[u,curb(u)])
  walk.patch(cm([...row,[wallEnd,-.069],[-13.1,-.088],[-24.185,.417]]),ground,.061,1.106)
  const gutter:Pair[]=row.map(([u,v])=>[u,v-.146])
  road.patch(cm([...gutter,[wallEnd,12.39],[-19.716,12.13],[-24.311,11.438]]),ground,.018,1.166)
  // Continue the mapped service lane behind the closed, corrugated gate.
  road.patch(cm([[.273,-.041],[metalEnd,-.041],[metalEnd,-7.349],[6.511,-9.176],[.739,-6.591]]),ground,.014,1.359)
  const paint=markings(b,ground)
  for(let j=0;j<51;j++){
    const u=-24.081+j*.995
    if(Math.abs(u+.497+6.602)<.982||u>1&&u<6.29)continue
    const [x,z]=pt(u,curb(u)),[a,c]=pt(u+.995,curb(u+.995))
    const y=ground(x,z),h=ground(a,c),yaw=Math.atan2(z-c,a-x)
    const slab=b.at((x+a)/2,(y+h)/2,(z+c)/2,yaw)
    const tilt=Math.atan2(h-y,.995)
    slab.box(j%4===1?0xaaa49a:0xbcb6a8,0,.032,0,.989,.189,.163,0,tilt)
    slab.box(0x6e6964,0,.028,.207,.994,.021,.263,0,tilt)
  }
  const ramp=-6.638
  for(let j=-8;j<=8;j++){
    const u=ramp+j*.117
    const [x,z]=pt(u,curb(u)-.661)
    const strip=b.at(x,ground(x,z),z,lot.yaw)
    strip.box(0xd2c7b7,0,.055,0,.117,.046,1.529,0,0,.034)
    strip.box(yellow,0,.078,-.159,.115,.022,.637,0,0,.034)
    for(let i=-1;i<=1;i++)strip.add('post',0xe7ae34,0,.095,-.151+i*.191,.049,.019,.049)
  }
  for(const [u,v] of [[-14.683,-7.827],[-3.746,1.127],[11.942,23.778]]){
    paint(...pt(u,curb(u)+2.276),...pt(v,curb(v)+2.276),.119,white,.043)
    for(const t of [u,v])paint(...pt(t,curb(t)+.137),...pt(t,curb(t)+2.29),.097,white,.043)
  }
  for(let k=0;k<6;k++){
    const t=ramp-.967+k*.342
    paint(...pt(t,curb(t)+.157),...pt(t+.185,curb(t)+2.19),.102,white,.042)
  }
  const [x,z]=pt(-11.531,curb(-11.531)+1.191)
  const mark=b.at(x,ground(x,z)+.049,z,lot.yaw+pi/2)
  mark.transform.multiply(new Matrix4().makeRotationX(-pi/2))
  access(mark)
}

function boundary(b:Batch,walls:Walls,ground:Ground){
  const at=(u:number,v=0)=>{
    const [x,z]=pt(u,v)
    return b.at(x,ground(x,z),z,lot.yaw)
  }
  const pillar=at(.214)
  pillar.add('wall',0x53b8ab,0,1.539,0,.46,3.233,.473)
  pillar.box(0x97d2c9,0,3.151,0,.506,.136,.528)
  walls.add(...pt(wallEnd/2,.03),wallEnd,.244,lot.yaw)
  for(const [i,[a,c]] of [[.421,gateEnd],[gateEnd,metalEnd]].entries()){
    const w=c-a,h=i?2.68:2.522
    const sheet=at((a+c)/2,i?0:.097)
    sheet.box(i?0xc3c5c0:0xa3a7a9,0,h/2,0,w,h-.109,.084)
    for(let k=0;k<17;k++){
      const y=.136+k*(h-.269)/16
      sheet.box(i?0xd5d4c8:0xc7cbc8,0,y,.048,w,.055,.038)
      sheet.box(0x858783,0,y-.032,.045,w,.016,.037)
    }
    for(const s of sides)sheet.box(steel,s*(w/2-.046),h/2,.016,.086,h,.13)
    sheet.box(white,0,h,.028,w,.067,.117)
    sheet.box(0x706959,0,.104,.024,w,.067,.123)
    if(i)sheet.box(0x614a41,-w*.113,h*.5,.11,.064,h+.259,.106)
  }
  const w=(wallEnd-metalEnd)/3
  for(let i=0;i<3;i++){
    const panel=at(metalEnd+(i+.5)*w)
    panel.add('wall',0xd6ccb2,0,1.147,0,w+.01,2.557,.224)
    panel.box(0x6c6755,0,2.425,0,w+.023,.136,.291)
    panel.add('wall',0x988e75,0,.203,.036,w,.311,.224)
    if(i===2){
      panel.box(0x746e64,.506,1.317,.163,.428,.58,.108)
      panel.box(ink,.509,1.463,.227,.174,.112,.032)
    }
    for(let j=0;j<27;j++){
      const h=.072+.479*Math.cos(j*.815+i)**6
      panel.box(0xb5ac97,(j-13)*w/28,2.356-h/2,.118,w/28,h,.021)
    }
  }
}

function fixtures(b:Batch,walls:Walls,ground:Ground){
  const at=(u:number,v:number,yaw=0,w=0,d=w)=>{
    const [x,z]=pt(u,v)
    if(w)walls.add(x,z,w,d,lot.yaw+yaw)
    return b.at(x,ground(x,z)+.064,z,lot.yaw+yaw)
  }
  for(const [x,z] of idealTrees){
    const bed=b.at(x,ground(x,z),z,lot.yaw)
    bed.box(0x6b5741,0,.072,0,1.61,.034,.965)
    for(const s of sides){
      bed.box(0xb9b0a1,s*.813,.085,0,.083,.109,1.064)
      bed.box(0xb9b0a1,0,.081,.501*s,1.687,.09,.086)
    }
  }
  const wires=-3.619
  const poles=[pt(wires,5.553),pt(5.018,5.698),pt(24.201,6.131)]
  const line=lot.yaw+pi/2
  powerLine(b,walls,ground,[
    [160.293,-196.523,-.306],
    [...poles[0],line],[...poles[1],line],[...poles[2],line]
  ],[[0,1],[1,2],[2,3]],1)
  for(const [x,z] of poles){
    const pole=b.at(x,ground(x,z),z,lot.yaw-pi/2)
    curvedLamp(pole)
    pole.add('ring',ink,0,6.369,.189,.594,.806,.585)
  }
  for(const s of sides){
    const panel=at(wires,5.553).at(s*.318,2.588,.239,-.416)
    panel.box(0xe9e8dc,0,0,0,.612,.914,.068)
    panel.add('disk',white,0,.193,.042,.419,.419,1)
    panel.add('ring',red,0,.193,.05,.405,.405,.286)
    panel.letters('E',ink,0,.188,.075,.227,.252)
    panel.letters('PCD',ink,0,-.154,.055,.396,.151)
    if(s>0){
      const icon=panel.at(0,-.334,.052)
      icon.transform.multiply(new Matrix4().makeScale(.144,.144,.232))
      access(icon)
    }else panel.box(red,0,.198,.086,.392,.052,.017,0,-.842)
    const bin=at(wires+s*.341,5.44,0,.442,.451)
    bin.add('body',green,0,.731,0,.466,.59,.443)
    bin.add('body',0x4e9d68,0,1.062,0,.529,.142,.501)
    bin.box(ink,0,.915,-.217,.336,.177,.029)
    bin.box(steel,0,.736,.201,.163,.437,.057)
  }
  const sign=at(-14.624,5.341,.489,.082)
  sign.add('post',steel,0,1.22,0,.062,2.429,.062)
  poleSign(sign.at(0,2.416,.061))
  const moto=at(18.143,5.891,-pi/2,.083)
  moto.add('post',steel,0,1.266,0,.073,2.51,.074)
  moto.box(steel,0,2.299,0,.548,.862,.053)
  moto.box(white,0,2.3,.033,.507,.811,.027)
  moto.letters('E',ink,0,2.429,.057,.226,.276)
  moto.add('ring',red,0,2.435,.051,.411,.411,.239)
  for(const [start,count] of [[-21.579,9],[18.701,3]]){
    const pitch=count===9?.622:1.071
    const mid=start+pitch*(count-1)/2
    const rack=at(mid,curb(mid)-.415,.03,pitch*count,.135)
    rack.box(steel,0,.189,0,pitch*count,.048,.078)
    for(let k=0;k<count;k++){
      const u=start+k*pitch
      rack.add('ring',steel,(u-mid)*.991,.189,0,.489,.431,.671,pi/2)
      const bike=at(u,curb(u)-.935,.478+(k%3)*.056+(k%4===0?pi:0),.51,1.733)
      bicycle(bike,[red,ink,0x3d8380,ink,blue,steel,0x495666,red,0x345955][k])
    }
  }
}

function parking(b:Batch,walls:Walls,ground:Ground){
  for(const [i,{kind,x,z,yaw,width,depth,u}] of cristinaBays.entries()){
    const model=b.at(x,ground(x,z)+.026,z,yaw)
    const dx=Math.sin(yaw)*depth/2,dz=Math.cos(yaw)*depth/2
    const pitch=Math.atan2(ground(x-dx,z-dz)-ground(x+dx,z+dz),depth)
    model.transform.multiply(new Matrix4().makeRotationX(pitch))
    if(kind==='bike')motorcycle(model,[ink,red,0x44464a,steel,ink,blue,ink,white][i%8])
    else{
      model.add('shade',ink,0,.019,0,width+.302,1,depth+.419)
      if(kind==='truck')pickup(model,0x7a848f,true)
      else car(model,u<10?0x30363d:white,false,true)
    }
    walls.add(x,z,width,depth,yaw)
  }
}

export function idealStreet(b:Batch,walls:Walls,ground:Ground,road:Surface,walk:Surface){
  paving(b,ground,road,walk)
  boundary(b,walls,ground)
  fixtures(b,walls,ground)
  parking(b,walls,ground)
}
