import type {Batch,Walls} from './kit'
import {random} from './kit'
import {streetFrame} from './placement'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {featherPalm} from './civicGarden'

const white=0xfdf8e9,glass=0x484747,concrete=0xcac2af,rust=0x8c5141,iron=0x57372d
const ink=0x304158,aluminium=0x9e9f9b,steel=0x7b7b76,sides=[-1,1]
const office=streetFrame(10381,0),gate=-1.27
const f=office.frame

function ribbons(b:Batch,w:number,base:number,h:number,close:boolean){
  const slab=(y:number,d:number,t:number,color=concrete)=>{
    b.add('wall',color,0,y,d*.43,w,t,d)
    b.box(0x807b74,0,y-t/2+.027,d*.87,w,.057,d*.143)
  }
  const width=w-.58
  for(const s of sides)b.add('wall',concrete,s*(w/2-.151),h/2-.22,.479,.282,h+.511,1.182)
  // Two recessed ribbons of glazing, divided by a lighter fascia.
  const sill=base+1.143,divide=(h+sill)/2-.163
  for(let i=0;i<2;i++){
    const start=i?divide+.39:sill,end=i?h-.771:divide-.388,mid=(start+end)*.5
    b.add('window',glass,0,mid,.197,width,end-start+.067,.157)
    const n=16
    for(let j=0;j<=n;j++)
      b.box(i?steel:iron,(j/n-.5)*width,mid,.319,j%4?.046:.111,end-start+.029,.13)
    if(i){
      if(close)for(let j=1;j<48;j++)
        b.box(0x757067,(j/48-.5)*width,mid,.454,.021,end-start+.075,.038)
      for(let j=-3;j<=3;j++)b.box(steel,0,mid+j*(end-start)/7,.451,width,.032,.056)
    }else{
      b.box(iron,0,end-.471,.392,width,.077,.081)
      for(let j=0;j<4;j++)b.box(rust,width*(j-1.5)/4,mid,.397,.154,end-start,.115)
    }
  }
  slab(divide,1.103,.802,0xe6e3d9)
  slab(h-.359,1.767,.838,0xb3ac9e)
  slab(base+.552,1.359,1.171)
  // Raised metal lettering casts a small shadow below each line.
  for(const [dy,d,c] of [[0,1.304,0x514c49],[.047,1.336,0x738396]])
    b.letters('SECRETARIA DE ESTADO DE FAZENDA',c,0,base+.558+dy,d,w*.835,.692)
  if(!close)return
  const rng=random(10381)
  for(let i=0;i<46;i++){
    const size=.045+rng()*.376,x=(rng()-.5)*(w-.141)
    b.box(0x958977,x,h-.748+size/2,1.652,.023+rng()*.039,size,.023)
  }
}

export function fazendaFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===3){
    // The exposed north side along the narrow drive has smaller
    // panes and a service window. Keep the south wall solid.
    for(let j=0;j<7;j++){
      const x=w/2-1.852-j*3.201
      for(const y of [5.028,8.221]){
        b.add('window',0x546473,x,y,.144,2.824,1.673,.164)
        b.box(aluminium,x,y-.782,.264,2.892,.147,.226)
        b.box(steel,x,y+.42,.246,2.84,.056,.073)
        for(const s of sides)b.box(steel,x+s*.486,y,.247,.067,1.602,.057)
      }
    }
  }
  if(edge!==0)return
  ribbons(b,w,3.007,h,close)
  for(const [x,width] of [[-5.524,4.927],[1.791,2.75]]){
    b.add('window',0x39423f,x,1.513,.112,width,2.973,.125)
    for(let j=-5;j<=5;j++)b.box(iron,x+j*width/11,1.459,.221,.038,2.987,.064)
    for(let j=0;j<3;j++)b.box(rust,x,.66+j*1.064,.261,width,.061,.09)
  }
  b.add('wall',0xcac2ae,5.622,1.375,.224,4.761,3.327,.515)
  for(const s of sides)b.box(iron,gate+s*1.579,1.487,.207,.173,3.088,.329)
  b.box(iron,gate,2.85,.166,3.299,.207,.258)
  b.letters('510',white,gate,2.86,.319,.406,.216)
  b.box(white,gate-.995,1.547,.13,.347,.488,.042)
  for(let i=0;i<6;i++)b.box(steel,gate-.994,1.687-i*.056,.159,.261,.013,.014)
}

export function receptionHall(b:Batch,desk:Batch){
  b.box(ink,0,1.934,-5.994,2.938,.837,.079)
  b.letters('ADMINISTRAÇÃO FAZENDÁRIA',white,0,1.943,-5.939,2.633,.347)
  for(const s of sides){
    const board=b.at(s*1.436,1.593,-2.384,-s*Math.PI/2)
    board.add('wood',0x83583b,0,0,0,1.809,1.241,.105)
    board.box(0xc7a883,0,0,.067,1.727,1.156,.072)
    for(const [i,x] of [-.566,0,.566].entries()){
      board.box(white,x,0,.137,.46,.677,.054,0,.066-i*.037)
      for(let j=0;j<8;j++)board.box(steel,x,.248-j*.056,.169,j%3?.308:.216,.019,.022)
    }
  }
  desk.box(0x84614a,0,.543,.363,2.891,.729,.089)
  desk.letters('ATENDIMENTO',white,0,.565,.421,1.823,.381)
  desk.box(ink,.683,1.336,-.094,.517,.33,.079)
  desk.box(ink,.683,1.207,-.097,.098,.29,.122)
  for(let i=0;i<3;i++)desk.box(white,-.747+i*.044,1.071+i*.025,-.063,.412,.016,.334,.167*i)
}

// The plan fixes the public threshold, the gate gap and the axis of
// the map arrival together, leaving the paved strip open between beds.
export function fazendaCourt(batch:Batch,walls:Walls,ground:Ground,walk:Surface,lawn:Surface){
  const at=(u:number,v:number,angle=0)=>{
    const [x,z]=f.world(u,v)
    return batch.at(x,ground(x,z),z,f.yaw+angle)
  }
  const fence=(x:number,z:number,width:number,angle=0)=>{
    const [xx,zz]=f.world(x,z),yaw=f.yaw+angle,n=Math.ceil(width/.148)
    walls.add(xx,zz,width,.092,yaw)
    const rail=at(x,z,angle)
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*width
      const altitude=ground(xx+u*Math.cos(yaw),zz-u*Math.sin(yaw))-ground(xx,zz)
      rail.box(rust,u,altitude+.988,0,j%10?.028:.076,2.274,.061)
    }
    for(const h of [.236,1.899]){
      const left=ground(xx-width/2*Math.cos(yaw),zz+width/2*Math.sin(yaw))
      const right=ground(xx+width/2*Math.cos(yaw),zz-width/2*Math.sin(yaw))
      rail.box(iron,0,h+(left+right)*.5-ground(xx,zz),0,width,.052,.08,0,Math.atan((right-left)/width))
    }
  }
  const from=-8.279,to=11.348,depth=4.236
  const left=gate-.851,right=gate+.851
  fence((from+left)/2,depth,left-from)
  fence((to+right)/2,depth,to-right)
  fence(from,depth/2,depth,Math.PI/2)
  fence(to,depth/2,depth,Math.PI/2)
  // Fold the gate inward against the border of the right bed.
  fence(right,depth-.817,1.653,Math.PI/2)
  const pad=(surface:Surface,x:number,y:number,w:number,d:number,level:number)=>
    surface.grid(...f.world(x,y),w,d,f.yaw,level,ground,.967)
  pad(walk,gate,2.652,2.948,5.452,.024)
  const rng=random(510)
  for(const [a,z] of [[from,gate-1.367],[gate+1.367,to]]){
    const x=(a+z)/2,w=z-a
    pad(lawn,x,2.189,w,3.884,.056)
    walls.add(...f.world(x,2.302),w,3.614,f.yaw)
    for(let j=0;j<31;j++){
      const tx=a+.181+rng()*(w-.374),tz=.697+rng()*3.266
      const bush=at(tx,tz)
      bush.add('produce',j%3?0x5c6b44:0x879353,0,.116,0,.321,.226,.297)
      if(tz<2.08)bush.add('tuft',0x839243,0,.137,0,.779,.831,.772)
    }
    for(let i=0;i<3;i++){
      const x=a+.15+(w-.299)*(.5+i)/3
      at(x,3.844).add('ball',0x596e3b,0,.4,0,.961,.668,1.018)
    }
  }
  pad(walk,2.649,3.147,4.926,1.891,.082)
  for(const [x,z,h,r] of [[1.615,1.581,4.73,1.711],[2.476,1.816,3.582,1.652],[4.601,2.19,4.563,1.63],
    [-5.662,2.628,2.546,1.209],[-6.784,1.076,1.148,.871]])featherPalm(at(x,z),h,r)
  for(const u of [-3.19,.616]){
    const pot=at(u,.654)
    pot.add('trunk',0x846044,0,.371,0,.469,.714,.477,0,Math.PI)
    pot.add('ball',0x445a2e,0,1.173,0,1.229,1.288,1.063)
  }
}
