import type {Surface} from './city'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const bone=0xf9f1df,ochre=0xdeac65,iron=0x39393a,rose=0xc37d66,white=0xf8f8ef
const both=[-1,1]

// The ochre house is set well back. Its left-hand canopy ends above
// the weeds, several metres short of the public sidewalk.
export function ochreHouse(b:Batch,w:number,h:number,close:boolean){
  b.add('wall',0x996737,0,.327,.067,w,.846,.128)
  b.box(ochre,0,h+.072,.066,w+.178,.472,.215)
  for(const x of [-4.535,-2.185]){
    b.add('wood',0x714635,x,1.831,.104,2.203,2.586,.139)
    b.add('window',0x555144,x,2.049,.201,1.893,1.886,.063)
    for(const u of [-.938,0,.938])b.box(0x986441,x+u,2.091,.26,.064,1.982,.072)
  }
  b.box(0xece0c2,-3.427,3.39,1.289,6.294,.141,2.585)
  for(const x of [-6.361,-3.436,-.519])b.add('post',0xf6eacf,x,1.571,2.283,.126,3.664,.126)
  b.add('window',0x5a5654,3.124,2.018,.079,2.788,1.762,.074)
  b.box(bone,3.124,1.092,.199,2.971,.131,.394)
  if(close){
    for(let j=-5;j<=5;j++)b.box(bone,3.124+j*.264,2.019,.17,.034,1.821,.047)
    for(const y of [1.188,2.023,2.863])b.box(bone,3.124,y,.181,2.811,.041,.058)
  }
}

function spearPanel(b:Batch,w:number,gate:boolean){
  const base=gate?.125:1.008
  const gold=0xd8b174,count=Math.round(w/.177)
  if(!gate){
    b.add('brick',0x856546,0,.394,0,w+.037,1.182,.267)
    b.box(0x575246,0,.992,0,w+.038,.093,.34)
    b.add('wall',0x595142,0,.091,.139,w+.01,.387,.048)
  }
  b.box(gold,0,base+.078,0,w,.051,.077)
  b.box(gold,0,1.811,0,w,.042,.061)
  for(let j=0;j<count;j++){
    const a=(j+.5)/count-.5,x=a*w,y=2.275-.895*a*a
    b.box(gold,x,(y+base)/2,0,.032,y-base,.036)
    b.add('blade',gold,x,y+.032,0,.083,.176,.046)
  }
  for(let i=0;i<6;i++){
    const a=(i+.5)/6-.5
    b.box(gold,w*a,2.187-.895*a*a,.011,w/6+.027,.034,.043,0,-Math.atan(1.79*a/w))
  }
  b.box(gold,w*.5,1.049,0,.061,2.178,.068)
}

// Two low houses share the roof line. The left-hand entrance is above
// five tiled steps. The garage gates and the recess to the right are
// separate from the flight, at street level.
export function pinkPorch(b:Batch,w:number,h:number,close:boolean){
  const end=w*.5
  b.add('wall',0x686762,2.92,h/2,.084,2*(end-2.92),h,.135)
  b.add('wood',0x452c26,-.571,2.064,.119,1.406,2.7,.156)
  b.box(0xc59359,-.096,1.881,.231,.106,.081,.106)
  b.add('window',0x423737,-3.121,2.286,.117,3.156,1.93,.154)
  b.add('window',0x504749,2.776,1.947,.201,2.906,2.461,.075)
  b.add('terracotta',0xe6a394,-2.512,.259,1.631,4.934,1.281,3.297)
  b.add('terracotta',0xefb1a1,-3.363,1.313,3.121,3.22,.936,.154)
  b.box(bone,-3.359,1.783,3.155,3.271,.087,.243)
  for(const x of [-4.834,-1.668,.131,1.488,end-.19]){
    b.add('wall',x<0?rose:x>1?0x747374:bone,x,1.769,3.137,.235,3.758,.286)
    b.box(bone,x,3.501,3.132,.329,.109,.389)
  }
  b.box(bone,0,3.991,1.622,w+.162,.274,3.548)
  b.add('roof',0xb25b3a,0,3.991,1.981,w+.253,.143,3.691,0,0,.139)
  b.add('wood',0x674733,0,3.686,3.652,w+.213,.151,.198)
  if(!close)return
  for(let j=0;j<6;j++)b.box(rose,-4.511+.515*j,2.322,3.112,.136,2.58,.165)
  for(let j=0;j<11;j++)b.box(bone,1.277+.288*j,1.916,.288,.034,2.526,.042)
  for(let j=0;j<7;j++)b.box(bone,2.724,.661+.408*j,.321,2.976,.034,.047)
  for(let j=0;j<29;j++)b.add('post',j%3?0xb15c3f:0x95452f,.349*(j-14),3.773,3.611,.119,.565,.121,0,0,1.441)
  b.box(white,-2.877,2.567,3.243,1.149,.757,.035)
  b.letters('ALUGA-SE',0x852924,-2.877,2.569,3.276,1.061,.325)
}

const porch=streetFrame(1209,0).frame
const stairs={x:-.708,landing:3.249,start:5.16,height:.899}
export function porchHeight(x:number,z:number,ground:Ground){
  if(Math.abs(x-172)>6||Math.abs(z+440)>6)return 0
  const [u,v]=porch.local(x,z)
  if(u< -5||u>0||v<0||v>stairs.start)return 0
  if(v>stairs.landing&&Math.abs(u-stairs.x)>.911)return 0
  const t=Math.min(1,(stairs.start-v)/(stairs.start-stairs.landing))
  return t*(ground(porch.east,porch.south)+stairs.height-ground(x,z))
}

function driveGate(b:Batch,w:number,close:boolean){
  b.add('wall',bone,0,.462,0,w,.87,.113)
  b.box(bone,0,1.471,0,w,.036,.053)
  if(!close)return
  const n=Math.round(w/.34)
  for(let j=0;j<n;j++){
    const x=((j+.5)/n-.5)*w
    b.add('ring',white,x,1.176,0,.179,.59,.31,0,-.361)
    if(j%3!==1)continue
    // Curved loops of white iron against the inset door panels.
    for(const s of both)b.add('ring',0xc5b6a2,x+s*.074,.501,.059,.144,.348,.262,0,.682*s)
  }
}

export function houseGardens(b:Batch,walls:Walls,walk:Surface,lawn:Surface,ground:Ground,close:boolean){
  const {frame:yard,width:w}=streetFrame(2802,0)
  const level=(u:number,v:number)=>{
    const [x,z]=yard.world(u,v)
    return b.at(x,ground(x,z),z,yard.yaw)
  }
  const d=6.634
  lawn.grid(...yard.world(0,d*.5),w,d,yard.yaw,.024,ground,.845)
  walls.add(...yard.world(0,d),w,.257,yard.yaw)
  // Guard the spaces between properties including the driveway between
  // the two gardens. The through route is on the other side of Dom Pedro.
  for(const s of both){
    const u=s*(w/2-.091)
    level(u,d/2).add('wall',s<0?ochre:bone,0,.964,0,.181,2.606,d+.12)
    walls.add(...yard.world(u,d/2),.181,d+.12,yard.yaw)
  }
  const span=w/5
  for(let j=0;j<5;j++){
    const fence=level((j-2)*span,d)
    if(close)spearPanel(fence,span,j===0||j===4)
    else{
      if(j>0&&j<4)fence.add('brick',0x856546,0,.391,0,span+.04,1.181,.248)
      for(const y of [.994,1.874])fence.box(ochre,0,y,0,span,.061,.062)
    }
  }
  for(let j=0;j<29;j++){
    const x=Math.sin(j*3.47)*6.78,z=4.134+Math.sin(j*1.582)*1.847
    const plant=level(x,z),h=(.493+Math.cos(.758*j)*.2)*(x<0?2.73:1.718)
    for(let k=0;k<3;k++)plant.add('leaf',j%3?0xb9be68:0x819545,0,h*.442,0,1.616,h,1,k*1.047)
    if(close)for(let i=0;i<7;i++){
      const angle=i*2.69
      plant.add('blade',i%2?0x8c9337:0xb5a358,Math.cos(angle)*.321,h*.523,Math.sin(angle)*.25,
        .083,h*(1.057+i*.081),.075,angle,.248)
    }
  }
  const v=5.178
  const p=b.at(porch.east,ground(porch.east,porch.south),porch.south,porch.yaw)
  const wall=(u:number,z:number,width:number,depth:number)=>walls.add(...porch.world(u,z),width,depth,porch.yaw)
  walk.grid(...porch.world(-.62,2.651),13.18,5.946,porch.yaw,-.011,ground,1.391)
  // Two sets of white gates and the ornamental bars on the garage passage.
  for(const x of [1.437,3.758]){
    const [a,z]=porch.world(x,v)
    const gate=b.at(a,ground(a,z),z,porch.yaw)
    driveGate(gate,2.19,close)
    if(x<2){
      gate.box(0xf1c965,0,.949,.099,1.035,.438,.057)
      gate.letters('GARAGEM',iron,0,.954,.144,.961,.2)
    }
    wall(x,v,2.265,.159)
  }
  for(const x of [.211,2.595,4.976]){
    const [a,z]=porch.world(x,v)
    const pier=b.at(a,ground(a,z),z,porch.yaw)
    pier.add('wall',x<2?bone:0x636361,0,.691,0,.198,1.938,.221)
    pier.box(white,0,1.673,0,.247,.082,.252)
    wall(x,v,.203,.211)
  }
  const [a,z]=porch.world(-6.318,v)
  const drive=b.at(a,ground(a,z),z,porch.yaw)
  drive.box(bone,0,1.144,0,2.793,.073,.134)
  for(const s of both)drive.add('wall',bone,1.319*s,1.064,0,.256,2.55,.362)
  for(let i=-6;i<=6;i++)drive.box(iron,i*.175,.656,0,.039,1.212,.051)
  wall(-6.318,v,2.96,.226)
  wall(-3.362,3.223,3.381,.211)
  wall(-4.894,2.529,.203,5.23)
  wall(.14,2.584,.231,5.32)
  wall(-3.282,4.194,3.291,1.866)
  p.add('brick',0x72614a,-3.282,.053,4.134,3.314,.261,1.931)
  for(let i=0;i<8;i++){
    const plant=p.at(-4.587+i*.38,.313,4.418+Math.sin(i)*.233)
    for(let j=0;j<3;j++)plant.add('leaf',0x718437,0,0,0,1.063,.791,1,j*1.05)
  }
  const {x,landing,start,height}=stairs,run=(start-landing)/5
  for(let j=0;j<5;j++){
    const h=height*(j+1)/5,t=start-(j+.5)*run
    p.add('terracotta',rose,x,h*.5-.178,t,1.726,h+.356,run+.015)
    p.box(bone,x,h-.033,t+run*.5,1.738,.066,.089)
  }
  for(const s of both){
    const u=x+s*.803
    for(const z of [landing,start-.197])p.add('post',bone,u,z===landing?1.314:.574,z,.058,.965,.058)
    p.box(white,u,1.433,4.123,.063,.064,2.013,0,0,.414)
    wall(u,4.231,.062,2.103)
  }
}
