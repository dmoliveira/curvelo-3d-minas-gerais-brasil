import {Matrix4} from 'three'
import type {Ground} from './landmarks'
import type {Batch} from './kit'
import type {Surface} from './city'
import {largo,wallTurn} from './largoPlan'
import {davi} from './miltonPlan'
import {blueBin} from './contriaGardenPlan'
import {centimetres,homeRise} from './miltonWalk'
import {along,front102,depth102,width102,right102,nextBay,greyFrame,porchLeft,porchRight,porchDepth,contriaWalk,contriaRoad,
  upperKerb,highGate} from './contriaPlan'
import {damp,gate,ivory,number,tiles,wall} from './miltonDetails'
import {streetTree} from './streetTree'
import {kerb,span} from './streetEdge'
import {markings} from './pedroStreet'

const pi=Math.PI,cream=0xfff4c9,olive=0x94a376,metal=0xb2b3a7,slate=0x495152

function balcony(b:Batch,w:number,detail:boolean){
  wall(b,0,w,9.418,olive,5.342)
  for(const y of [5.342,8.697]){
    b.add('wall',cream,w/2,y,.541,w+.076,.211,1.247)
    b.box(0xc2c0a7,w/2,y+.102,1.161,w+.071,.036,.044)
    if(detail)damp(b.at(0,y,1.151),0,w,-.093,.19,0x887c67)
  }
  for(const x of [1.522,5.139]){
    const width=x<2?1.451:1.842
    b.box(ivory,x,6.61,.014,width,2.413,.068)
    b.add('window',0x4a6358,x,6.626,.054,width-.108,2.278,.048)
    b.box(metal,x,6.626,.082,.046,2.326,.037)
  }
  b.box(0xdfd8c3,2.826,8.094,.303,.864,.632,.557)
  b.add('disk',0x6c6860,2.703,8.096,.592,.503,.503,1)
  if(detail)for(let j=1;j<5;j++)b.add('ring',0xd2cbba,2.703,8.096,.606,j*.103,j*.103,.032)
  for(const y of [5.563,6.474])b.box(metal,w/2,y,1.086,w-.069,.045,.053)
  for(let i=0;i<7;i++){
    b.box(0x787f75,.063+i*(w-.126)/6,5.975,1.086,.047,1.095,.062)
    if(i<6)b.add('glass',0x88aaa1,.063+(i+.5)*(w-.126)/6,6.013,1.085,(w-.126)/6-.033,.879,.029)
  }
  for(const x of [.068,w-.05]){
    b.add('window',0x91afa0,x,6.019,.551,.032,.896,1.044)
    b.box(metal,x,6.477,.545,.045,.034,1.111)
  }
}

// A double-height stair slit and the step down to the short covered
// terrace are visible from both Davi and the opposite side of the avenue.
function sideWall(b:Batch,d:number,detail:boolean){
  const left=5.51,right=6.884,edge=14.392
  wall(b,0,left,11.773,cream,-5.216)
  wall(b,right,edge,11.773,cream,-5.216)
  wall(b,edge,d,10.154,cream,-5.216)
  wall(b,left,right,5.157,cream,-5.216)
  wall(b,left,right,8.014,cream,7.629)
  wall(b,left,right,11.773,cream,11.225)
  b.add('wall',0x615339,6.197,8.284,-.924,1.54,6.451,.117)
  for(const x of [left,right])b.box(0xc3bb9e,x,8.192,-.493,.089,6.267,1.011)
  for(const y of [6.509,9.754])b.add('window',slate,6.213,y,-.834,1.069,1.869,.066)
  b.box(0x9c9686,edge/2,11.775,-.09,edge,.068,.247)
  b.box(0x969788,(edge+d)/2,10.156,-.09,d-edge,.074,.246)
  if(!detail)return
  for(const x of [2.716,10.417,14.327])damp(b,x-2.533,x+2.532,-.411,4.237)
  for(const x of [2.717,10.65,15.89])damp(b,x-2.62,x+2.619,4.784,4.658,0x918264)
  b.add('rainMarks',0xc5bc98,(edge+d)/2,8.32,.009,d-edge,3.583,1,0,pi)
  const terrace=b.at(edge+.017,10.147,-.293)
  terrace.add('wall',olive,.131,.388,-1.198,.308,1.913,2.442)
  terrace.add('roof',0xce8660,1.757,.837,-1.511,3.542,.098,3.169,0,-.321)
  for(let i=0;i<5;i++)terrace.box(0x613b23,1.738,.747,-i*.741,3.599,.092,.076,0,-.321)
  terrace.add('post',metal,1.416,1.061,-.742,.065,2.174,.065)
  const dish=terrace.at(1.416,2.31,-.742,.499)
  dish.transform.multiply(new Matrix4().makeRotationX(-.604))
  dish.add('disk',0xc9c4b3,0,0,0,1.426,1.426,1)
  dish.add('ring',metal,0,0,.019,1.474,1.474,.056)
  for(let j=0;j<4;j++)dish.box(0x988c7b,0,0,.024,1.404,.017,.035,0,j*pi/4)
  dish.add('post',slate,0,0,.274,.033,.658,.033,0,0,pi/2)
}

export function greenBalcony(batch:Batch,g:Ground,detail:boolean){
  const w=width102,d=depth102
  const base=g(...largo.world(83.364,-23.203))
  const b=batch.at(front102.east,base,front102.south,front102.yaw)
  b.add('wall',0xe4dbb9,w/2-.529,2.06,-d/2-.153,w-1.345,14.716,d-.307)
  b.add('wall',cream,w/2-.523,10.379,-(d+4.232)/2,w-1.339,2.73,d-4.232)
  b.box(0x8e8d80,w/2,11.745,-(d+4.223)/2,w,.088,d-4.216)
  sideWall(b.at(w,0,0,pi/2),d,detail)
  b.add('wall',cream,.104,3.001,-d/2,.213,16.577,d)
  wall(b,0,.294,5.376,cream)
  wall(b,.294,2.712,5.376,cream,3.538)
  wall(b,2.712,2.961,5.376,cream)
  wall(b,2.961,w-.119,5.376,cream,4.697)
  wall(b,w-.119,w,5.376,cream)
  gate(b,1.508,.587,2.445,2.951,ivory,detail)
  b.add('glass',0x62716b,1.507,4.151,.015,2.433,.875,.065)
  gate(b,4.838,.596,3.737,4.087,0xeff1e7,detail)
  for(let j=0;j<8;j++)b.box(0xb9b4ac,4.83,4.19+j*.063,.009,3.705,.036,.073)
  b.box(0xd7d6c7,4.83,2.361,.004,3.663,.048,.069)
  number(b,'102',.181,2.454,.412,.151,.29)
  balcony(b,w,detail)
}

// At 88 the concrete frame projects over the walk. Continue the
// paving inside the recess and put the collision edge at the door.
export function greyGate(batch:Batch,g:Ground,detail:boolean){
  const base=g(...davi.world(-78.011,44.548))+.126
  const b=batch.at(greyFrame.east,base,greyFrame.south,greyFrame.yaw)
  const grey=0xcdcbc8,w=Math.hypot(nextBay[0]-right102[0],nextBay[1]-right102[1])
  const l=porchLeft,r=porchRight,depth=porchDepth
  b.add('wall',grey,w/2,.742,-9.461,w,5.969,15.947)
  b.add('wall',0xc5bfa9,w/2,.014,-26.463,9.731,6.681,17.404)
  wall(b,0,.253,3.184,grey)
  wall(b,.253,3.336,3.184,grey,1.858)
  wall(b,3.336,l,3.184,grey)
  wall(b,l,r,3.184,grey,2.391,depth)
  wall(b,r,w,3.184,grey)
  gate(b,1.798,-.41,3.128,2.283,0x848886,detail)
  b.box(0xb9b8b0,w/2,3.16,-.097,w+.042,.113,.378)
  b.box(0x989991,w/2,2.957,.016,w,.042,.056)
  b.add('wall',0xb4b3aa,(l+r)/2,.984,-depth-.056,r-l,2.854,.162)
  for(const x of [l,r])b.add('wall',0xc2beb3,x,.838,-depth/2,.252,3.173,depth)
  gate(b.at(0,0,-depth+.101),r-.557,-.012,.816,2.131,0x474947,detail)
  number(b,'88',(l+r)/2,2.698,.384,.248,0)
  b.add('terracotta',0xc6af94,(l+r)/2,.061,-depth/2,r-l-.129,.116,depth,0,0,.047)
  b.add('light',0xf1dfac,(l+r)/2,2.346,-.271,.179,.083,.143)
  b.box(0x777872,r-.155,1.399,-1.11,.085,.254,.168)
  b.box(0x686865,r+.468,.493,.016,.499,.438,.05)
  b.box(0xf1ece4,1.815,1.924,.004,3.462,.142,.139)
  for(const x of [.139,3.467,l-.062,r+.063])
    b.box(0xe2ddd3,x,1.034,.013,.135,2.203,.104)
  // The small light above the garage opens into the taller return.
  b.box(0x343637,1.917,3.513,-.629,3.848,.588,.157)
  tiles(b,w/2,3.79,-1.686,w+.251,5.416,.904,0xf2dbb5,detail)
  tiles(b,w/2,3.802,-12.353,w+.251,5.251,.895,0xf2dbb5,detail)
  b.box(0xafa893,w/2,3.473,-1.736,w+.091,.089,.212)
  if(!detail)return
  for(let i=0;i<5;i++)b.box(0xadafa8,.052+.935*i,3.525,-.532,.041,.581,.045)
  for(let i=0;i<4;i++)b.box(0xb7b8af,1.894,3.348+.127*i,-.518,3.768,.026,.027)
  for(let i=0;i<9;i++)b.box(0xc9c6bf,r+.245+.056*i,.489,.045,.019,.423,.026)
  for(const y of [.277,.472,.711])b.box(0xc4bdb1,r+.469,y,.052,.491,.019,.027)
  for(const [a,c] of [[.109,.256],[3.374,l-.204],[r+.137,w]]){
    damp(b,a,c,-.391,1.239,0x8e887d)
    b.add('rainMarks',0xc7c4be,(a+c)/2,2.51,.009,c-a,1.111,1,0,pi)
  }
  for(const x of [1.015,2.661,4.122,6.028,7.131,9.224])b.box(0x8d8e86,x,3.216,-.085,.017,.058,.352)
}

// The blue drum sits in a wire cradle on a single post near the kerb.
function basket(b:Batch,foot:Ground){
  const [x,z]=davi.world(...blueBin)
  const p=b.at(x,foot(x,z),z,davi.yaw)
  p.add('post',0x595750,0,.384,0,.059,.798,.061)
  p.add('post',0x316688,0,1.242,0,.489,.546,.484)
  p.add('post',0x1f4253,0,1.521,0,.457,.012,.454)
  for(const y of [1.006,1.501])p.add('post',0x53819d,0,y,0,.496,.041,.505)
  for(const s of [-1,1]){
    p.box(0x777974,0,.954,s*.24,.534,.027,.028)
    p.box(0x777974,s*.267,.954,0,.03,.026,.483)
    for(let i=0;i<9;i++){
      p.box(0x747771,-.256+i*.064,.841,s*.212,.018,.261,.019,0,0,s*.239)
      p.box(0x838581,s*.236,.846,-.227+i*.057,.019,.239,.014,0,-s*.212)
    }
  }
  p.box(0x85857d,0,.716,0,.484,.031,.403)
}

export function contriaStreet(b:Batch,g:Ground,road:Surface,cement:Surface,lawn:Surface,detail:boolean){
  const pavement:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(contriaRoad.map(centimetres),g,.028,1.482)
  cement.patch(contriaWalk.map(centimetres),pavement,.013,.436)
  const gateEnd=along(highGate[1]),corner=along(highGate[2])
  const verge=[along(highGate[0]),gateEnd,corner,along(upperKerb[4]),along(upperKerb[3])]
  lawn.patch(verge.map(centimetres),pavement,.028,.312)
  span(b,g,gateEnd,corner,3.871,(p,w,r)=>{
    p.add('wall',0x58819a,0,.607,0,w,1.563,.13,0,r)
    p.add('wall',0xe1d8ae,0,1.728,0,w,.763,.137,0,r)
    p.box(0x4f493d,0,2.123,0,w+.057,.064,.152,0,r)
  })
  const [tx,tz]=largo.world(74.827,-15.724)
  streetTree(b.at(tx,g(tx,tz),tz),5.622,4.821,444,true,detail)
  kerb(b,g,upperKerb.slice(1).map(along))
  if(!detail)return
  basket(b,pavement)
  const from=along(wallTurn[wallTurn.length-1]),to=along(wallTurn[wallTurn.length-2])
  span(b,g,to,from,15,(p,w,r)=>{
    p.transform.multiply(new Matrix4().makeRotationZ(r))
    p.letters('REAL',0x65534b,-3.826,2.091,.187,3.433,.691)
    p.letters('AUTOMOTIVO',0xad6651,1.949,2.077,.188,6.693,.617)
    p.letters('LANTERNAGEM E PINTURA EM GERAL',0x9f4d3d,-.062,1.452,.189,w-2.094,.729)
    p.box(0x51504a,2.73,.134,.23,1.624,.134,.328)
  })
  const line=markings(b,pavement)
  for(let d=-4.91;d> -27;d-=1.325){
    if(d< -14&&d> -17.328)continue
    line(...largo.world(d> -14?76.106:77.849,d),...largo.world(79.305-.028*d,d),.017,0x898070,.02)
  }
  // Short, light square slabs between 102 and the olive wall.
  for(let c=36.89;c<46.901;c+=.394)
    line(...davi.world(-78.003,c),...davi.world(-80.131,c),.013,0x948570,.029)
  for(const a of [-78.357,-78.745,-79.136,-79.517,-79.91])
    line(...davi.world(a,36.752),...davi.world(a,46.907),.011,0x938570,.028)
  for(let i=0;i<28;i++){
    const [x,z]=largo.world(77.743+Math.sin(i*5.97)*1.187,-14.937-.059*i)
    b.add('tuft',i%3?0x7e9039:0x93a449,x,pavement(x,z)+.066,z,.426,.39,.413,i*3.8)
  }
}
