import {Matrix4} from 'three'
import {pi,type Batch,type Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {busSign} from './busStop'
import {secretariaCourt} from './secretariaCourt'
import {crossing,raisedSign} from './travessia'
import {squareTables} from './raised'
import {markings,powerLine} from './pedroStreet'
import {car,motorcycle,pickup} from './motor'
import {sides} from './plazaPlan'
import {diagonal,portal,uberaba,northPoles,northPlots,seats,squareTrees,seedlings,imageSeat,type Edge} from './plazaRows'

const stone=0xede7d9,iron=0x353b3e,steel=0x878982,paint=0xf5edda,amber=0xe6ad42
const charcoal=0x29333b,mist=0xe8e5de,silver=0xa4a19d
type Tree=(b:Batch,h:number,bloom:boolean,seed:number,d:number,near:boolean,clearance:number)=>void
function slab(b:Batch){
  b.add('marble',stone,0,.47,0,2.071,.12,.477)
  for(const s of sides)b.box(0xd4cabc,.644*s,.19,0,.19,.479,.379)
}

function panel(b:Batch){
  slab(b)
  b.add('post',steel,0,1.543,0,.166,3.095,.166)
  const frame=b.at(0,3.457,0,pi*.5+.204)
  frame.box(iron,0,0,0,1.342,2.154,.128)
  for(const s of sides){
    const face=frame.at(0,0,0,s<0?pi:0)
    face.add('votive',0xffffff,0,0,.071,1.296,2.106,1)
    face.box(steel,.646,-.022,.089,.036,2.152,.051)
  }
}

function twinLight(b:Batch,sign:boolean){
  b.add('tapered',0x9b9b91,0,4.971,0,.289,10.371,.289)
  for(const s of sides){
    b.box(steel,1.163*s,10.391,0,2.425,.112,.113,0,s*.241)
    b.add('body',iron,s*2.47,10.685,0,.972,.162,.378)
    b.add('light',0xffefcb,s*2.47,10.61,0,.839,.097,.32)
  }
  if(!sign)return
  b.box(stone,0,2.969,.145,.513,.843,.057)
  b.add('disk',0xc52f29,0,3.111,.187,.448,.448,1)
  b.add('disk',stone,0,3.111,.193,.344,.344,1)
  b.letters('E',iron,0,3.111,.205,.142,.21)
  b.box(0xc42f27,0,3.111,.21,.046,.398,.014,0,-.794)
  b.add('body',iron,0,2.737,.192,.315,.049,.021)
  b.add('body',iron,-.041,2.648,.192,.231,.043,.019)
}

function streetFurniture(b:Batch,walls:Walls,ground:Ground,lights:Pair[],tree:Tree,close:boolean){
  const site=(f:Edge,x:number,z:number,w:number,d:number,a=0)=>{
    const [u,v]=f.world(x,z),yaw=a+f.yaw
    walls.add(u,v,w,d,yaw)
    return b.at(u,ground(u,v),v,yaw)
  }
  for(const [f,x,z] of seats)slab(site(f,x,z,2.071,.477))
  panel(site(portal,...imageSeat,2.071,.477))
  for(const [i,[f,x,z,h,d]] of squareTrees.entries()){
    const bed=site(f,x,z,.5,.5)
    bed.box(0x7f624a,0,.008,0,1.16,.074,1.186)
    for(const s of sides){
      bed.box(stone,.587*s,.044,0,.087,.091,1.246)
      bed.box(stone,0,.044,.582*s,1.144,.091,.088)
    }
    tree(bed,h,false,635+i*91,d,close,2.438)
  }
  for(const [i,[x,z]] of seedlings.entries()){
    const bed=site(uberaba,x,z,.66,.66)
    tree(bed,2.567,false,356+i,1.331,close,1.522)
    for(let j=0;j<4;j++){
      const side=bed.at(0,0,0,j*pi/2)
      side.box(iron,.31,.911,.31,.042,1.861,.042)
      for(const h of [.236,1.154,1.784])side.box(iron,0,h,.31,.631,.043,.038)
      if(close)for(let k=-2;k<=2;k++)side.box(steel,k*.103,.99,.31,.024,1.594,.028)
    }
  }
  for(const [f,x,z] of [[diagonal,61.402,-7.279],[diagonal,37.885,-6.738],
    [diagonal,15.831,-6.43],[portal,42.356,5.276],[uberaba,23.435,5.464]] as const){
    twinLight(site(f,x,z,.27,.27,f===diagonal?pi/2:-pi/2),x>60)
    lights.push(f.world(x,z))
  }
  for(const s of sides){
    const pole=site(diagonal,62.185-s*1.943,5.856*s,.083,.083,-s*pi/2)
    pole.add('post',iron,0,1.594,0,.078,3.443,.078)
    raisedSign(pole)
  }
  for(const x of [47.353,58.477]){
    const p=site(diagonal,x,-5.886,.082,.082,pi/2-.09)
    p.add('post',iron,0,1.367,0,.078,2.812,.078)
    busSign(p,0x1a487f)
  }
}

function parking(b:Batch,walls:Walls,ground:Ground){
  // The public side entrance and the foot of its ramp stay free.
  const cars:[Edge,number,number,number,number,('pickup'|'crew'|'classic'|'wagon')?][]=[
    [portal,67.672,-1.926,1,0xf5e3bb,'classic'],[portal,62.457,-1.89,1,charcoal,'wagon'],
    [portal,50.254,-1.936,1,silver],[portal,13.13,-1.931,1,0xa32d2b],
    [portal,64.76,2.933,-1,0x484445,'crew'],[portal,59.55,2.946,-1,charcoal,'wagon'],
    [portal,50.16,2.96,-1,0x38484c],[portal,42.752,2.912,-1,silver,'wagon'],
    [portal,36.913,2.985,-1,mist],[portal,30.817,2.933,-1,0x852421],
    [portal,24.538,2.948,-1,0x76787a,'wagon'],
    [diagonal,33.358,-4.071,-1,mist],[diagonal,27.876,-4.068,-1,0x373739],
    [diagonal,22.336,-4.074,-1,silver],[diagonal,16.154,-4.035,-1,charcoal],
    [diagonal,9.755,-4.131,-1,mist,'wagon'],[diagonal,4.082,-4.083,-1,0x171f2a],
    [diagonal,55.177,4.098,1,charcoal,'wagon'],[diagonal,49.78,4.135,1,silver],
    [diagonal,39.92,4.134,1,0x24313e],[diagonal,34.575,4.096,1,0x35383a],
    [diagonal,21.367,4.045,1,0xc6c4c1,'crew'],[diagonal,15.436,4.134,1,0x434040,'pickup'],
    [diagonal,9.043,4.023,1,charcoal],
    [uberaba,33.318,2.337,-1,0x343331]
  ]
  function parked(f:Edge,a:number,c:number,yaw:number,w:number,d:number){
    const [x,z]=f.world(a,c),dx=Math.sin(yaw),dz=Math.cos(yaw)
    const y=ground(x,z)
    const slope=(ground(x-dx,z-dz)-ground(x+dx,z+dz))*.5
    const vehicle=b.at(x,y+.023,z,yaw)
    vehicle.transform.multiply(new Matrix4().makeRotationX(Math.atan(slope)))
    walls.add(x,z,w,d,yaw)
    return vehicle
  }
  for(const [f,x,z,dir,color,kind] of cars){
    const truck=kind==='pickup'||kind==='crew'
    const vehicle=parked(f,x,z,f.yaw+dir*pi/2,kind==='classic'?1.61:1.821,truck?4.512:4.074)
    if(truck)pickup(vehicle,color,kind==='crew')
    else car(vehicle,color,kind==='classic',kind==='wagon')
  }
  for(let i=0;i<10;i++){
    const a=uberaba.yaw-.223+i%3*.098
    motorcycle(parked(uberaba,14.937+i*1.238,2.537,a,.711,1.98),
      [0x25282a,0x453f3a,0xab343b,0x35516c,0x721923][i%5])
  }
}

function edging(b:Batch,ground:Ground,f:Edge,a:number,c:number,start:number,end:number){
  const length=Math.hypot(c-a,end-start),n=Math.ceil(length/1.581)
  const at=(j:number)=>f.world(a+(c-a)*j/n,start+(end-start)*j/n)
  for(let i=0;i<n;i++){
    const [x,z]=at(i),[u,v]=at(i+1),h=ground(x,z),k=ground(u,v)
    b.box(stone,(x+u)/2,(h+k)/2+.023,(z+v)/2,Math.hypot(length/n,k-h)+.008,.166,.178,
      Math.atan2(z-v,u-x),Math.atan2(k-h,length/n))
  }
}

export function squareStreet(b:Batch,walls:Walls,ground:Ground,road:Surface,walk:Surface,plaza:Surface,
                            lights:Pair[],tree:Tree,close:boolean){
  // Keep the east kerb beside the nave. The extra parking width is
  // entirely on the plaza side, including on the rear one-way road.
  road.grid(...portal.world(40.42,3.528),75.48,1.335,portal.yaw,.014,ground,1.325)
  road.grid(...uberaba.world(32.94,3.334),54.82,.943,uberaba.yaw,.014,ground,1.131)
  walk.grid(...diagonal.world(37.765,7.693),66.572,4.813,diagonal.yaw,-.026,ground,1.515)
  walk.grid(...diagonal.world(32.282,-6.883),73.382,3.176,diagonal.yaw,-.026,ground,1.626)
  northFootway(b,walls,ground,walk,close)
  secretariaCourt(b,walls,ground,close)
  streetFurniture(b,walls,ground,lights,tree,close)
  parking(b,walls,ground)
  for(const deck of squareTables)crossing(b,ground,deck)
  for(const s of sides){
    const edge=s*5.397
    edging(b,ground,diagonal,s<0?-18.4:6.462,59.39,edge,edge)
    edging(b,ground,diagonal,64.975,s<0?69.83:75.44,edge,edge)
    const side=s<0?-3.076:4.247
    edging(b,ground,portal,4.73,71.219,side,side)
    if(s<0)edging(b,ground,portal,76.809,77.434,side,side)
  }
  const end:Pair[]=[diagonal.world(69.83,-5.397),[92.68,-721.053],[93.35,-720.753],
    [96.724,-720.029],[97.569,-720.087],[98.248,-720.439],[98.801,-721.045],portal.world(76.809,4.247)]
  // Round the point where a rectangular road segment would cut across
  // the plaza and clip the foot of the sign.
  for(let i=1;i<end.length;i++){
    const [a,c]=portal.local(...end[i-1]),[u,v]=portal.local(...end[i])
    edging(b,ground,portal,a,u,c,v)
  }
  plaza.patch([...end,portal.world(74.984,4.247),[91.897,-723.817]]
    .map(([x,z]):Pair=>[x*100,z*100]),ground,.027,1.446)
  edging(b,ground,uberaba,7.98,59.433,3.837,3.837)
  const mark=markings(b,ground)
  for(const s of sides){
    for(const [a,c] of [[3.417,59.353],[65.031,73.084]])
      mark(...diagonal.world(a,.133*s),...diagonal.world(c,.133*s),.112,amber)
    const x=62.185+3.546*s
    mark(...diagonal.world(x,0),...diagonal.world(x,-4.658*s),.312)
    for(let a=6.42;a<54;a+=4.523)
      mark(...diagonal.world(a,s*2.936),...diagonal.world(a+1.616,s*2.936),.081,0xcfc7b2)
  }
  for(const x of [51.297,55.989]){
    const [u,v]=diagonal.world(x,-4.036)
    const sign=b.at(u,ground(u,v)+.044,v,diagonal.yaw+pi/2)
    sign.transform.multiply(new Matrix4().makeRotationX(-pi/2))
    sign.letters('ÔNIBUS',0xe2d8c1,0,0,0,1.79,2.43)
  }
  for(let j=0;j<=10;j++)mark(...uberaba.world(14.61+j*1.238,1.224),...uberaba.world(14.257+j*1.238,3.564),.083)
  mark(...uberaba.world(14.61,1.224),...uberaba.world(26.99,1.224),.081)
  // Rectangular edge of the parking row, ending at the crosswalk.
  for(const z of [1.762,4.011])mark(...portal.world(58.122,z),...portal.world(71.14,z),.089)
  for(const a of [60.921,66.546,67.716,68.857,69.992,71.134])
    mark(...portal.world(a,1.766),...portal.world(a,4.014),.094)
  const paintLine=(a:Pair,c:Pair)=>mark(...a,...c,.229,0xd7cba9,.002)
  paintLine(uberaba.world(35.27,20.144),diagonal.world(64.833,-6.106))
  paintLine(uberaba.world(41.381,20.144),diagonal.world(68.645,-6.127))
  paintLine(uberaba.world(47.493,20.144),portal.world(75.94,7.243))
  mark(...diagonal.world(65.179,-4.82),...diagonal.world(69.807,-4.82),.119,paint)
  mark(...diagonal.world(65.147,4.823),...diagonal.world(74.434,4.823),.123,paint)
}

function northFootway(b:Batch,walls:Walls,ground:Ground,walk:Surface,close:boolean){
  // No intersection on this side of the T. Keep a continuous edge
  // in front of the co-op, with a drop at the clinic and at the garage.
  walk.grid(...uberaba.world(43.103,-4.514),78.824,2.886,uberaba.yaw,-.016,ground,1.313)
  edging(b,ground,uberaba,3.45,4.039,-3.964,-3.254)
  edging(b,ground,uberaba,4.039,4.615,-3.254,-3.079)
  for(const [a,c] of [[4.615,13.34],[16.748,25.021],[26.987,57.719],[61.84,83.34]])
    edging(b,ground,uberaba,a,c,-3.079,-3.079)
  for(const [x,z,w,d] of northPlots)walls.add(...uberaba.world(x,z),w,d,uberaba.yaw)
  powerLine(b,walls,ground,northPoles.map(p=>[...uberaba.world(...p),uberaba.yaw+pi/2]),[[0,1],[1,2]])
  const [corner,middle,last]=northPoles.map(p=>{
    const [x,z]=uberaba.world(...p)
    return b.at(x,ground(x,z),z,uberaba.yaw)
  })
  const sign=corner.at(0,0,0,pi/2-.118),red=0xb93e33
  sign.add('octagon',stone,0,2.964,.18,.791,.056,.791,0,0,pi/2)
  sign.add('octagon',red,0,2.964,.215,.737,.026,.737,0,0,pi/2)
  sign.letters('PARE',stone,0,2.965,.234,.571,.254)
  for(const h of [2.342,1.804]){
    sign.add('disk',red,0,h,.194,.573,.573,.03)
    sign.add('disk',stone,0,h,.202,.462,.462,.03)
  }
  sign.box(iron,-.086,2.326,.224,.053,.284,.032)
  sign.box(iron,-.008,2.441,.224,.192,.058,.032)
  sign.add('gable',iron,.109,2.446,.228,.187,.117,.036,0,-pi/2)
  sign.letters('E',iron,0,1.804,.223,.189,.348)
  sign.box(red,0,1.804,.242,.536,.058,.03,0,-.759)
  sign.box(stone,0,1.529,.202,.533,.122,.051)
  sign.letters('TÉRMINO',iron,0,1.529,.236,.471,.102)
  const mark=markings(b,ground)
  mark(...uberaba.world(5.532,-2.984),...uberaba.world(5.532,2.75),.239,0xc6bdb1,.028)
  mark(...uberaba.world(5.54,-2.687),...uberaba.world(15.31,-2.687),.096,0xc39657,.031)
  middle.add('post',0x848682,0,7.391,.477,.643,.981,.643)
  for(const h of [6.994,7.762,7.922])middle.add('post',steel,0,h,.477,.673,.051,.673)
  middle.add('post',iron,0,7.616,1.497,.071,3.147,.071,0,0,1.228)
  middle.add('body',iron,0,8.145,3.184,.268,.144,.676)
  middle.add('light',0xffefce,0,8.084,3.246,.227,.072,.491)
  const noParking=middle.at(0,0,0,1.042)
  noParking.box(stone,0,2.208,.189,.632,.723,.046)
  noParking.letters('E',iron,0,2.207,.227,.231,.364)
  noParking.add('ring',red,0,2.207,.236,.533,.533,.386)
  noParking.box(red,0,2.207,.274,.511,.046,.023,0,-.769)
  if(!close)return
  for(let i=0;i<4;i++){
    last.add('ring',iron,-.102+Math.sin(i)*.041,4.406+i*.287,.203,.614,1.011,.615)
    last.box(0x454340,-.157+i*.027,3.665,.103,.024,4.356,.042)
  }
  last.box(iron,-.117,4.282,.244,.302,.751,.163)
}
