import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {matrizFrame as f} from './placement'
import {car,motorcycle} from './motor'
import {markings} from './pedroStreet'
import {featherPalm} from './civicGarden'

const pi=Math.PI,metal=0x474848,ivory=0xebe5d3,grass=0x73803d
const cm=([u,v]:Pair):Pair=>[u*100,v*100]

// East kerb of the forecourt follows w123296198 as far as the bend.
// A constant 4 m offset after that would intersect the sacristy. The
// shoulder narrows here, then swings around the seating by the taxis.
export function churchCurb(z:number){
  if(z<=-278.02)return 186.145-(z+278.02)*14.3/38.12
  if(z<=-269)return 186.145-(z+278.02)*.247
  if(z<=-266)return 183.917-(z+269)*.272
  return 183.101-(z+266)*.56
}
export const forecourtTrees=[
  [-302.26,5.622,4.861],[-297.514,5.872,5.015],[-283.077,6.911,5.342],[-278.276,6.882,5.215]
]

function planted(b:Batch,h:number,r:number){
  // Round ridged concrete planters on both sides of the paved square.
  for(let i=0;i<7;i++){
    const w=.426+.178*Math.sin(.211+.422*i)
    b.add('post',i%2?0xd9d2bf:ivory,0,.086+i*.071,0,w,.079,w)
    b.add('post',0xf7f3e8,0,.111+i*.071,0,w+.025,.036,w+.025)
  }
  b.add('post',0x674128,0,.556,0,.481,.028,.481)
  featherPalm(b.at(0,.558,0),h,r)
}

// Clipped boxwood with small red flowers. Keep the perimeter thin by
// the two narrow trees south of the five steps.
function border(b:Batch,walls:Walls,ground:Ground,a:Pair,c:Pair,bloom:boolean){
  const dx=c[0]-a[0],dz=c[1]-a[1],w=Math.hypot(dx,dz),n=Math.ceil(w/.392)
  for(let i=0;i<=n;i++){
    const t=i/n,x=a[0]+dx*t,z=a[1]+dz*t
    const q=b.at(x,ground(x,z)+.32,z,i*1.211)
    q.add('trunk',0x634934,0,-.146,0,.066,.35,.056)
    for(let j=0;j<3;j++)q.add('leaf',j===1?grass:0x56662c,0,.041*Math.sin(i*2.19+j),0,.853,.591,.659,j*1.047)
    if(bloom)for(let j=0;j<5;j++){
      const t=j*1.231+i*.551
      q.add('ball',j%2?0xcc3f28:0xfe8352,.244*Math.cos(t),.206+.072*Math.sin(3*t),.225*Math.sin(t),.057,.065,.059)
    }
  }
  walls.add(a[0]+dx/2,a[1]+dz/2,w+.364,.617,Math.atan2(-dz,dx))
}

function lighting(b:Batch,walls:Walls,ground:Ground,lights:Pair[],x:number,z:number,yaw:number,high=false){
  const h=high?7.741:4.273
  const p=b.at(x,ground(x,z),z,yaw)
  p.add('post',metal,0,h/2,0,.092,h,.092)
  p.add('post',0x50514c,0,.119,0,.164,.296,.164)
  for(const s of high?[-1,1]:[1]){
    p.box(metal,0,h,.238*s,.098,.061,.547)
    for(const n of high?[-1,1]:[0]){
      p.box(metal,n*.13,h,.378*s,.241,.084,.475,0,0,s*.188)
      p.box(0xffefc1,n*.13,h-.042,.373*s,.192,.036,.373,0,0,s*.188)
    }
  }
  walls.add(x,z,.108,.103)
  lights.push([x,z])
}

function bin(b:Batch,walls:Walls,ground:Ground,x:number,z:number){
  const p=b.at(x,ground(x,z),z,-.367)
  for(const s of [-1,1])p.add('post',0x2d6546,s*.243,.492,0,.036,.991,.036)
  p.add('arch',0x2d6546,0,.954,0,.521,.506,.41)
  p.add('post',ivory,0,.697,0,.394,.437,.394)
  p.add('post',0xc2c6ba,0,.934,0,.422,.072,.422)
  p.add('post',metal,0,.976,0,.336,.009,.336)
  walls.add(x,z,.488,.363)
}

function forecourt(b:Batch,walls:Walls,ground:Ground,lawn:Surface,lights:Pair[],modern:boolean){
  const palm=(x:number,z:number,h:number,r:number,pot=false)=>{
    const plant=b.at(x,ground(x,z)+(pot?.02:.078),z,x*.63)
    if(pot)planted(plant,h,r)
    else featherPalm(plant,h,r)
    walls.add(x,z,pot?.532:.216,pot?.532:.216)
  }
  const bed=(x:number,z:number,w:number,d:number)=>{
    const c:Pair[]=[]
    for(let i=0;i<28;i++){
      const a=i*pi/14
      c.push([x+w*Math.cos(a),z+d*Math.sin(a)])
    }
    lawn.patch(c.map(cm),ground,.061,.72)
    for(let i=0;i<c.length;i++){
      const [u,v]=c[i],[p,q]=c[(i+1)%c.length],h=ground(u,v)
      b.box(0xc78e62,(u+p)/2,h+.06,(v+q)/2,Math.hypot(u-p,v-q)+.021,.093,.096,Math.atan2(v-q,p-u))
    }
  }
  bed(183.049,-308.27,2.246,1.694)
  for(const [x,z,h] of [[181.719,-308.753,2.391],[183.038,-307.994,2.808],[184.259,-308.749,2.521]])
    palm(x,z,h,1.649)
  border(b,walls,ground,[181.717,-307.331],[184.341,-307.249],false)
  border(b,walls,ground,[184.383,-307.251],[184.93,-308.422],false)
  // Small forward-leaning marker between the planting and light mast.
  const plaque=b.at(185.616,ground(185.616,-308.888),-308.888,1.118)
  plaque.box(0x8b8273,0,.543,0,.964,1.111,.185,0,0,-.372)
  plaque.box(0x555b58,0,.604,.092,.818,.822,.034,0,0,-.372)
  plaque.letters('Santo Antônio',ivory,0,.731,.079,.69,.105)
  for(let i=0;i<5;i++)plaque.box(0xa19f89,0,.612-i*.059,.13+i*.023,.579-i%2*.123,.018,.009)
  walls.add(185.616,-308.888,.981,.511,1.118)
  bed(187.114,-302.772,.701,.666)
  bed(193.114,-305.478,1.307,1.712)
  border(b,walls,ground,[192.518,-304.655],[193.743,-304.894],false)
  palm(192.568,-305.048,2.377,1.503)
  palm(193.285,-306.012,2.625,1.65)
  for(const [x,z,h,r] of [[194.567,-306.623,2.264,1.428],[195.312,-307.354,2.229,1.532],
    [190.546,-295.72,1.334,1.035],[191.447,-295.759,1.251,1.085],
    [182.128,-280.481,1.115,1.164],[182.174,-279.406,1.092,1.086]])palm(x,z,h,r,true)
  const curb=churchCurb
  border(b,walls,ground,[curb(-294.876)-1.873,-294.876],[curb(-287.353)-1.873,-287.353],true)
  border(b,walls,ground,[185.277,-281.306],[184.016,-278.475],true)
  const table=b.at(curb(-287.061)-1.214,ground(curb(-287.061)-1.214,-287.061),-287.061,-.359)
  table.box(ivory,0,.478,0,.429,.139,1.692)
  for(const s of [-1,1])table.box(0xab7752,0,.238,s*.599,.319,.417,.236)
  walls.add(curb(-287.061)-1.214,-287.061,.417,1.641,-.359)
  if(modern){
    lighting(b,walls,ground,lights,185.126,-309.664,pi/2,true)
    lighting(b,walls,ground,lights,190.734,-295.163,-.393)
    lighting(b,walls,ground,lights,183.025,-281.334,-.441)
    bin(b,walls,ground,194.203,-301.314)
  }
}

function cars(b:Batch,walls:Walls,ground:Ground){
  for(const [z,c] of [[-303.213,0xecece6],[-295.46,0xefe8dd],[-290.173,0xe5e5e3],
    [-281.616,0xacafb4],[-276.526,0x434948]]){
    const x=churchCurb(z)+1.183,angle=pi-(z< -278?.359:.243)
    const auto=b.at(x,ground(x,z)+.023,z,angle)
    car(auto,c,false)
    auto.add('shade',metal,0,.016,0,2.34,1,4.4)
    walls.add(x,z,1.824,4.094,angle)
  }
  const x=churchCurb(-298.827)+1.134
  motorcycle(b.at(x,ground(x,-298.827)+.024,-298.827,1.177),0x313a4b)
  walls.add(x,-298.827,.644,1.89,1.177)
}

export function churchPaving(b:Batch,walls:Walls,ground:Ground,plaza:Surface,lawn:Surface,lights:Pair[],modern:boolean){
  const curb:Pair[]=[[197.79,-312.07],[198.266,-311.851],[198.453,-311.363],[198.46,-310.947]]
  for(const z of [-310.174,-278.02,-269,-266])curb.push([churchCurb(z),z])
  const edge:Pair[]=[[180.49,-312.466],...curb,[181.827,-265.925],f.world(-8.714,-20.992),f.world(-8.732,18.161)]
  plaza.patch(edge.map(cm),ground,.055,.74)
  const mark=markings(b,ground)
  for(let i=1;i<curb.length;i++){
    const [u,v]=curb[i-1],[x,z]=curb[i]
    const n=Math.ceil(Math.hypot(x-u,z-v)/1.17),dx=(x-u)/n,dz=(z-v)/n
    for(let j=0;j<n;j++){
      const a=u+dx*(j+.5),c=v+dz*(j+.5)
      b.box(j%3?0xd4c6b2:0xcabfae,a,ground(a,c)+.048,c,Math.hypot(dx,dz)-.009,.133,.184,Math.atan2(-dz,dx))
    }
  }
  // Paired bands turn from the front portal into the circle beside the ramp.
  for(const [offset,color,width] of [[0,0xbd7552,.174],[.239,0xd7a36e,.236]]){
    mark(180.93,-311.537+offset,197.557,-311.956+offset,width,color,.066)
    const arc=(t:number):Pair=>[181.326+(8.741-offset)*Math.sin(t),-303.02-(8.741-offset)*Math.cos(t)]
    for(let i=0;i<22;i++)mark(...arc(i*.137),...arc((i+1)*.137),width,color,.066)
    mark(...arc(0),180.873,-311.537+offset,width,color,.066)
  }
  forecourt(b,walls,ground,lawn,lights,modern)
  if(modern){
    cars(b,walls,ground)
    sacristy(b.at(f.east,ground(f.east,f.south),f.south,f.yaw))
  }
}

// Equipment visible just above the tiled returns. These and the two
// small identification plates appear only on the present-day walk.
function sacristy(b:Batch){
  for(const [s,v] of [[1,-4.663],[-1,-9.107]]){
    const unit=b.at(s*6.38,6.394,v,s*pi/2)
    unit.box(0xd1cdbf,0,0,.414,.939,.711,.691)
    unit.box(0x454345,.108,0,.775,.657,.581,.036)
    unit.add('disk',0x857f74,.107,0,.796,.543,.543,1)
    for(let j=-4;j<=4;j++)unit.box(0xebeae1,.111,j*.051,.809,.586,.013,.022)
    for(const side of [-1,1])unit.box(0x645d53,side*.309,-.391,.363,.077,.058,.838)
    unit.add('post',0xddd5bd,-.632,.336,.082,.061,1.21,.063,0,-.167)
  }
  for(const [u,v,a] of [[-9.12,-20.847,-pi/2],[-8.864,-21.256,pi]]){
    const plate=b.at(u,2.197,v,a)
    plate.add('disk',0x497691,0,0,.062,.302,.312,1)
    for(let i=-2;i<=2;i++)plate.box(0xf1e8d9,0,.035*i,.068,i%2?.162:.117,.013,.008)
  }
  const vent=b.at(-9.018,2.036,-20.021,-pi/2)
  vent.box(0x494545,0,0,0,.491,.363,.035)
  for(const y of [-.069,.049])vent.box(0xc0b599,0,y,.026,.491,.038,.037)
  const pipe=b.at(-8.411,1.87,-21.315)
  pipe.add('post',0x585457,0,.35,0,.108,5.873,.118)
  for(const y of [-.568,.681,2.081])pipe.add('post',0x252427,0,y,0,.132,.061,.133)
}
