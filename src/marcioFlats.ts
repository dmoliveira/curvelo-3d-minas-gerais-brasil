import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {damp,gate,number,painted as wall,tiles} from './miltonDetails'
import {coil} from './indaiaHill'
import {wire} from './streetEdge'
import {front,meter} from './marcioHouses'
import {featherPalm} from './miltonCorner'
import {pollard} from './miltonTrees'

const pi=Math.PI,white=0xf4f1e6,metal=0xbcc1c0,slate=0x464a4d

function window(p:Batch,x:number,y:number,w:number,h:number,open=false){
  p.box(0xd1d0c8,x,y,-.011,w+.087,h+.076,.094)
  p.add('window',0x435262,x,y,.036,w,h,.079)
  p.box(0xd2d4cc,x,y,.074,.053,h,.034)
  if(open){
    const top=p.at(x,y+h*.493,.074)
    top.add('glass',0x3a4d5a,0,-h*.436,h*.223,w,.931*h,.067,0,0,-.481)
    top.box(0xd8d6c3,0,-h*.831,h*.432,w,.064,.083)
  }
}

function balcony(p:Batch,x:number,y:number,w:number,detail:boolean){
  const q=p.at(x,y,0)
  q.add('stucco',0xb1b0a9,0,-.173,.678,w,.411,1.516)
  q.box(0x8b8b84,0,.034,.62,w+.042,.057,1.386)
  q.box(white,0,-.397,.688,.324,.026,.311)
  q.box(metal,0,1.021,1.417,w,.046,.069)
  for(const side of [-1,1]){
    q.box(metal,side*(w/2-.021),.515,.758,.041,1.036,1.327)
    q.box(0x7b8080,side*(w/2-.017),1.031,.727,.064,.052,1.411)
  }
  const n=detail?22:8
  for(let i=1;i<n;i++)q.box(0xbfc2c0,0,i/n,1.419,w,.029,.031)
  for(let i=0;i<=4;i++)q.box(0x767c80,w*(i/4-.5),.517,1.441,.048,1.041,.054)
  const sash=q.at(0,0,.071)
  sash.box(0xd8d7d6,0,1.077,0,2.507,2.151,.105)
  for(const i of [-1,0,1])sash.add('window',0x435567,.816*i,1.101,.061,.759,2.036,.057)
  sash.box(0xc6c8c3,0,2.114,.107,2.501,.084,.078)
}

// Three residential levels behind the entrance to 59. The dark spine
// divides two identical stacks. The corner windows are much smaller.
export function flats59(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-92.529,191.749)
  const w=12.327
  const skin=0xb3b2ab
  const rear=p.at(.563,0,-2.483)
  const width=11.147,depth=16.324
  rear.add('wall',skin,width/2,5.236,-depth/2,width,12.834,depth)
  rear.add('wall',0x484b4f,width/2,7.299,.081,.791,9.141,.229)
  rear.box(0x95989a,width/2,7.862,.279,.321,9.872,.424)
  rear.add('wall',0xa8a9a4,width/2,12.137,-depth/2,width+.146,1.361,depth+.226)
  rear.box(0x8f918d,width/2,12.791,-depth/2,width+.232,.126,depth+.398)
  rear.add('wall',0xa3a6a3,4.312,13.146,-7.273,4.004,1.234,4.471)
  for(const side of [-1,1]){
    const x=width/2+side*2.519
    rear.add('wall',0xc1bdb3,x,12.218,.796,3.863,1.391,1.587)
    rear.box(0x9b9992,x,11.509,.795,3.899,.112,1.629)
    rear.box(0x777677,x,12.914,.796,3.928,.094,1.656)
    for(let j=0;j<3;j++){
      const y=2.836+j*2.963
      balcony(rear,x,y,3.826,detail)
      window(rear,width/2+side*4.833,y+1.814,.893,.923,j===0)
    }
    const returnWall=rear.at(side>0?width:0,0,-depth/2,side*pi/2)
    for(let j=0;j<3;j++){
      const y=4.498+j*2.961
      for(const offset of [-6.106,-1.329,3.56,6.832])
        window(returnWall,offset,y,offset>3?1.217:1.748,1.227,j===2&&offset< -1)
    }
    returnWall.box(0x898b88,-2.984,6.712,.081,.269,11.279,.188)
    returnWall.add('wall',0x868887,0,11.654,.114,depth,.314,.202)
  }
  const grey=0xbcb4a8
  wall(p,0,.312,2.842,grey)
  wall(p,.312,6.057,2.842,grey,2.468)
  wall(p,6.057,w,2.842,grey)
  p.add('wall',0x494746,3.141,1.082,-2.348,5.653,2.796,.215)
  p.add('wall',0x666463,.254,1.242,-1.317,.241,2.731,2.509)
  p.add('wall',0x777373,6.044,1.133,-1.226,.161,2.774,2.543)
  p.add('wall',0x6f6c61,3.076,-.057,-1.213,6.229,.159,2.471)
  p.box(0xb9b3a9,3.136,2.622,.159,6.367,.353,.547)
  p.box(0xe2d8c9,3.143,2.789,.161,6.378,.078,.583)
  p.box(0xa89b8a,9.214,2.857,-.061,6.376,.069,.399)
  number(p.at(0,0,.422),'59',2.451,2.633,.414,.229,0)
  gate(p.at(0,0,-1.701),1.199,.023,1.517,2.198,0x555350,detail)
  p.add('wall',0x68655e,2.493,1.149,-.023,1.016,2.713,.276)
  for(const y of [1.166,1.278,1.701,1.821])p.box(0xb3b2aa,2.489,y,.139,.346,.048,.036)
  p.box(0x424341,2.508,.435,.094,.741,.581,.111)
  if(!detail)return
  damp(p,6.123,12.309,-.152,.949,0x82776c)
  p.add('rainMarks',0x948b7b,9.238,2.514,.017,6.114,.747,1,0,pi)
  for(const x of [7.623,9.098,10.507])p.box(0x826d54,x,1.426,.017,.026,2.763,.042)
}

// Solid diagonal bands separate the two parts of each white garage.
function diagonalDoor(p:Batch,x:number,w:number,h:number,side:number,detail:boolean){
  const q=p.at(x,0,-.043)
  const steel=0xdddcd6
  q.box(0x555551,0,h/2,-.076,w,h,.093)
  wire(q.at(0,0,-.018),w,h*.057,h*.886,0,0x7f7d73)
  q.box(steel,0,h*.482,.099,Math.hypot(w,.985),.396,.092,0,side*Math.atan2(.985,w))
  for(const s of [-1,1]){
    q.box(steel,s*(w/2-.042),h/2,.141,.132,h,.139)
    q.box(steel,0,s===1?h-.086:.043,.097,w,.126,.108)
  }
  if(!detail)return
  const n=Math.round(w/.071)
  for(let i=0;i<n;i++){
    const t=(i+.5)/n-.5,y=h*.433+.977*t*side
    q.box(steel,t*w,y/2,.064,.028,y,.056)
  }
}

export function flats65(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-92.271,204.076)
  const w=9.003,cream=0xe6cfae
  const upper=p.at(.284,0,-1.268)
  upper.add('wall',cream,4.218,3.726,-8.107,8.349,10.364,13.671)
  upper.add('wall',0xc7b79d,4.181,3.246,-14.142,8.319,9.173,3.006)
  upper.add('wall',cream,4.296,9.295,-7.042,8.528,1.829,14.072)
  upper.box(0xc5b293,4.246,10.232,-6.969,8.511,.113,14.007)
  upper.add('wall',0xe1cfb0,.23,6.506,.071,.434,7.288,.267)
  upper.add('wall',0xe8d0b1,6.137,6.409,.098,4.772,7.346,.333)
  upper.add('wall',cream,4.261,9.621,.728,8.487,1.271,1.436)
  upper.box(0xcebb9e,4.231,10.259,.728,8.572,.084,1.526)
  for(const y of [3.67,6.568]){
    const terrace=upper.at(.413,y,0)
    terrace.box(0xbf9050,1.681,1.146,.189,3.371,2.359,.184)
    terrace.box(0xe3bb7e,.101,1.199,.761,.193,2.551,1.423)
    terrace.box(0xe3bb7e,3.284,1.199,.746,.182,2.547,1.371)
    terrace.box(0xf4edd6,1.689,2.413,.783,3.497,.236,1.516)
    terrace.add('window',0x465760,1.818,1.147,.307,2.179,2.003,.053)
    terrace.box(0xc9bfad,1.823,1.076,.349,.045,2.032,.043)
    terrace.box(0xf3eedc,1.709,-.136,.719,3.521,.331,1.534)
    terrace.box(0x334151,1.7,.523,1.389,3.295,1.041,.111)
    terrace.box(metal,1.698,1.055,1.396,3.337,.052,.088)
    for(let i=0;i<5;i++)terrace.box(0xabb1ae,.184+.751*i,.524,1.432,.044,1.052,.043)
    window(upper,6.329,y+1.389,1.829,1.177)
  }
  for(const x of [0,8.319])upper.box(0xe6ded1,x,5.683,-.123,.087,9.438,.073)
  tiles(upper,4.129,9.629,-1.912,8.715,13.982,.755,0xcc8460,detail)
  for(const x of [.363,3.866,7.88])upper.box(0x6f5135,x,8.791,-2.73,.181,1.919,.181)
  wall(p,0,w,2.679,0xc3bdb3,2.251,1.242)
  wall(p,0,.139,2.269,0xc8c6c1)
  wall(p,1.328,1.572,2.269,0xc8c6c1)
  wall(p,4.924,5.241,2.269,0xc8c6c1)
  wall(p,8.639,w,2.269,0xc8c6c1)
  diagonalDoor(p,3.241,3.337,2.289,1,detail)
  diagonalDoor(p,6.958,3.389,2.289,-1,detail)
  p.box(0x5d5e58,.647,1.099,-1.267,1.178,2.616,.139)
  p.box(0xaa9d92,.686,.049,-.587,1.275,.109,1.213)
  gate(p.at(0,0,-1.114),.76,.036,.999,2.147,0x656760,detail)
  number(p,'65',1.486,1.907,.242,.161,0)
  p.box(0x75583e,4.556,2.512,.177,9.179,.152,.287)
  tiles(p,4.514,2.526,.375,9.241,2.083,.386,0xffefcc,detail)
  if(detail)damp(p,8.706,w,-.304,1.127,0x968375)
}

export function ochre73(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-92.184,213.079)
  const ochre=0xc98a3c,w=7.663
  p.add('wall',0xd1ac78,3.847,1.379,-7.123,7.384,5.435,10.417)
  p.add('wall',ochre,3.841,3.048,-.217,w,1.592,.436)
  p.box(0xc58e53,w/2,2.889,.253,w+.194,.469,.588)
  p.add('wall',ochre,.593,3.698,-.173,.687,3.838,.402)
  p.box(0x926f47,.594,5.619,-.113,.776,.091,.461)
  p.box(0x43423b,w/2,2.453,-.081,w-.325,.387,.119)
  for(let j=0;j<40;j++)p.box(white,.163+j*.184,2.467,-.011,.044,.378,.077)
  wall(p,0,1.549,2.331,ochre,-.278,1.627)
  wall(p,1.549,1.807,2.331,ochre)
  wall(p,5.918,6.178,2.331,ochre)
  wall(p,7.239,w,2.331,ochre)
  diagonalDoor(p,3.85,4.103,2.263,-1,detail)
  gate(p,6.714,.079,.989,2.214,white,detail)
  p.box(0x474644,6.724,1.528,.046,.785,1.118,.077)
  wire(p.at(6.722,.977,.097),.786,0,1.133)
  p.box(0x886347,1.136,1.137,.024,.319,.433,.066)
  p.box(0xb79e75,1.132,1.184,.059,.201,.206,.047)
  if(detail)damp(p,.153,1.464,-.224,.846,0x837052)
}

export function house91(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-91.893,220.742)
  const w=12.87
  p.add('wall',0xe7e4df,6.547,1.083,-12.435,13.032,5.661,19.895)
  p.box(0xd0d1cf,6.647,3.958,-12.461,13.323,.109,20.036)
  p.add('wall',0xf3f0e8,8.344,1.091,-4.239,9.035,5.546,5.416)
  wall(p,0,w,3.273,white,2.273)
  wall(p,0,.828,2.273,white)
  wall(p,5.926,9.584,2.273,white)
  wall(p,10.658,w,2.273,white)
  p.box(0xd0cec6,w/2,3.293,-.063,w+.018,.132,.329)
  for(const y of [.813,1.63]){
    for(const [l,r] of [[.029,.836],[.905,5.938],[5.957,9.567],[10.718,w]])
      p.box(0xaeaca3,(l+r)/2,y,.039,r-l,.033,.051)
  }
  for(const x of [2.069,4.683])p.box(0xe6e6df,x,1.181,-.034,2.617,2.274,.124)
  p.box(0xb0b1ad,3.382,1.193,.051,.043,2.306,.093)
  p.box(0x8f8d85,10.101,1.094,-.475,1.089,2.234,.261)
  gate(p.at(0,0,-.328),10.137,.094,.991,2.144,0xf4f4f0,detail)
  number(p,'91',9.222,1.874,.374,.227,0)
  p.box(0x474947,11.316,1.499,.016,.204,.114,.042)
  p.box(0x605c55,9.366,1.445,.021,.096,.124,.042)
  meter(p,.423,1.493,detail)
  coil(p.at(w/2,0,-.04),w,3.343,detail)
  featherPalm(p.at(6.359,.143,-3.715),8.174,41)
  pollard(p.at(4.771,.046,-2.928),6.173,3.651,762,detail)
  // The narrow vine climbs the front of the white wall beside 91.
  for(let j=0;j<23;j++){
    const y=.183*j,x=7.462+.174*Math.sin(j*.737)
    p.add('leaf',j%3?0x886234:0x785437,x,y,.166,.891,.794,1,j*.611,.64*Math.cos(j),.35*Math.sin(j))
  }
}

// The two low entrances here share a high veranda and a tiled ridge.
// The roof projects over the posts. The house itself sits back from
// the kerb, leaving a visible gap between the railing and the wall.
export function veranda90(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-104.789,226.14,-1)
  const w=22.377,grey=0xbcb7ae
  wall(p,0,w,2.828,grey,2.269)
  for(const [from,to] of [[0,3.377],[4.637,6.893],[10.362,10.592],[13.419,16.361],[17.502,18.361],[21.862,w]])
    wall(p,from,to,2.276,grey)
  p.box(0xc9c5b9,w/2,2.845,-.124,w+.032,.107,.381)
  for(const [l,r] of [[6.893,10.362],[10.592,13.419],[18.361,21.862]]){
    const mid=(l+r)/2
    gate(p,mid,.016,r-l,2.228,0xbebdb7,detail)
    p.box(0xe3dfd5,mid,2.275,-.048,r-l+.042,.079,.157)
  }
  for(const x of [4.007,16.925]){
    const panel=p.at(x,0,-.927)
    panel.box(0x6c685f,0,1.123,-.138,1.316,2.557,.254)
    panel.box(0x9c9183,0,.088,.371,1.264,.193,.981)
    for(const side of [-1,1])panel.box(0xcfcdc4,side*.623,1.119,.476,.136,2.319,.973)
    panel.box(0x80817e,0,2.201,0,1.172,.086,.141)
    for(let i=0;i<19;i++)panel.box(0xe1ded4,.055*i-.511,1.196,.067,.021,2.052,.041)
    panel.box(0xf2eee5,0,.167,.061,1.043,.114,.103)
    panel.box(0xede9de,0,1.109,.071,1.077,.056,.077)
    panel.box(slate,.391,1.262,.121,.091,.136,.071)
  }
  number(p,'90',3.071,2.213,.328,.269,.21)
  number(p,'76',16.079,2.037,.291,.206,.199)
  meter(p,15.546,.886,detail)
  const rear=p.at(1.951,0,-2.179)
  const width=19.912,depth=14.474
  rear.add('wall',0xe0d2c0,width/2,2.322,-depth/2-.972,width,7.316,depth-1.947)
  rear.add('wall',0xd6cec3,width/2,.673,-.944,width,4.188,1.961)
  rear.box(0xb1a998,width/2,2.827,-.956,width+.117,.136,2.071)
  rear.box(0xb9af9e,width/2,2.737,-.977,width+.039,.183,2.171)
  for(const x of [2.673,7.195,12.271,16.873]){
    const q=rear.at(x,0,-1.923)
    window(q,0,4.292,2.667,1.961)
    q.box(0xe3e3dd,.013,4.286,.084,.042,1.943,.033)
    for(let j=0;j<4;j++)q.box(0xd8dbda,(j-1.5)*.538,4.264,.087,.033,1.929,.032)
  }
  const right=rear.at(width,0,-2.008,pi/2)
  const left=rear.at(0,0,-2.008,-pi/2)
  for(const side of [-1,1]){
    const sideWall=side>0?right:left
    for(const [x,span] of [[2.117,2.448],[6.133,.964],[10.221,1.844]])
      window(sideWall,side*x,4.563,span,1.384)
  }
  for(const x of [.164,5.107,10.184,15.199,19.731]){
    rear.add('wall',0xf1eadb,x,4.442,-.149,.284,3.417,.344)
    rear.box(0xe0d9cc,x,2.921,-.153,.351,.237,.478)
  }
  for(const y of [3.218,3.945])rear.box(0xbbbdbb,width/2,y,-.123,width,.063,.059)
  for(let j=1;j<=(detail?92:26);j++)
    rear.box(0xb4b9b9,width*j/(detail?93:27),3.566,-.123,.032,.794,.041)
  rear.box(0xdbd3c4,width/2,6.096,-depth/2,width+.979,.176,depth+.973)
  const roof=rear.at(width/2,6.213,-depth/2)
  const clay=0xd7946e
  for(const s of [-1,1]){
    roof.add('pyramid',0xb96345,s*3.038,.782,0,15.513,1.569,15.513)
    tiles(roof.at(0,.093,s*7.74,s>0?0:pi),0,0,0,6.111,7.762,1.534,clay,detail)
    for(const k of [-1,1])roof.add('post',0xd18662,s*6.903,.847,k*3.863,.169,11.092,.169,-s*k*pi/4,s*1.424)
  }
  roof.box(0x754a36,0,1.763,0,5.873,.863,4.687)
  roof.box(0xd1ad90,0,2.147,0,6.051,.151,4.824)
  roof.add('pyramid',0xc67b56,0,2.468,0,6.531,.643,5.631)
  featherPalm(rear.at(13.947,.263,.812),4.411,79)
  for(const [a,c,h] of [[.911,.391,4.462],[5.523,.636,5.219],[16.521,.841,4.533],[18.229,.781,5.345]])
    pollard(rear.at(a,0,c),h,1.497,411+a,detail)
  if(detail){
    damp(p,.11,3.013,-.134,.835,0x817569)
    damp(p,13.67,16.331,-.177,.889,0x8c7f76)
    for(const x of [1.472,6.253,11.557,18.328])
      rear.box(0xd6d0bf,x,6.016,.417,.129,.192,.618)
  }
}
