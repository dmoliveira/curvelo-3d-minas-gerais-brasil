import {type Batch,random} from './kit'
import type {Ground} from './landmarks'
import {davi} from './miltonPlan'
import {front115} from './diamantePlan'
import {clay,damp,gate,oxide,tiles,wall} from './miltonDetails'
import {featherPalm} from './miltonCorner'

const pi=Math.PI,cream=0xe7dfc9,iron=0x5e4841,peach=0xd78756,apricot=0xe7ab85
const white=0xe6e5de

// The tiled pavilion sits well behind the palms. A hipped end looks
// down Indaiá. The roof continues across a lower wing in the back.
export function palmPavilion(b:Batch,g:Ground,detail:boolean){
  const base=g(...davi.world(24.13,114.24))+.126
  const p=b.at(davi.east,base,davi.south,davi.yaw)
  wall(p.at(0,0,113.336),22.442,46.754,3.379,cream,-1.74,12.957)
  wall(p.at(0,0,100.379),34.738,41.009,3.088,cream,-2,9.816)
  wall(p.at(0,0,100.379),41.009,46.371,3.088,cream,-2,6.85)
  tiles(p,40.446,3.102,100.56,11.805,7.459,.856,clay,false)
  const deck=p.at(34.528,3.37,106.919)
  deck.box(oxide,0,0,0,25.147,.169,13.592)
  // Two end pyramids meet the short ridge of the long roof.
  for(const s of [-1,1]){
    deck.add('pyramid',s<0?0xb76345:0xae5941,s*5.748,.873,0,13.632,1.746,13.632)
    const plane=deck.at(0,.069,s*6.816,s===1?0:pi)
    tiles(plane,0,0,0,11.509,6.816,1.675,clay,false)
    for(const k of [-1,1])
      deck.add('post',0xc56b4e,s*9.156,.935,k*3.408,.148,9.802,.147,-s*k*pi/4,s*1.391)
  }
  deck.add('post',0xc56b4e,0,1.754,0,.149,11.72,.145,0,pi/2)
  // Dark doorway angled into a shallow return. Leave daylight through
  // the three freestanding fins at the downhill corner.
  const front=p.at(0,0,114.442)
  wall(front,19.752,22.771,2.777,cream,-1.241,.266)
  wall(front,25.007,47.344,2.777,cream,-1.411,.243)
  wall(front,22.771,25.007,2.777,cream,2.288,.822)
  for(const s of [-1,1]){
    front.add('wall',cream,23.889+s*1.035,.497,-.415,.172,3.631,.937,-s*.245)
    front.box(0xaca392,23.889+s*.472,1.094,-.722,.779,2.378,.113)
  }
  gate(front.at(0,0,-.553),24.122,.068,.989,2.156,0x475868,detail)
  front.box(0xc9bda2,23.889,-.101,-.336,2.13,.331,.817)
  front.box(white,33.513,2.834,-.062,27.658,.172,.318)
  front.box(white,19.93,2.839,.807,.511,.177,1.974)
  for(let j=0;j<3;j++)front.box(white,19.926,1.296,.326+j*.523,.321,3.066,.256)
  front.box(0x3c3735,19.598,.677,-1.307,.142,.432,.572)
  if(!detail)return
  front.letters('80',0x343133,23.448,2.054,-.637,.294,.18)
  front.box(iron,23.299,1.655,-.643,.133,.174,.083)
  damp(front,25.1,34.69,.097,.669,0x9f8c6d)
  front.add('rainMarks',0xa8734c,28.893,1.557,.021,2.19,1.063,1,0,pi)
  deck.add('post',0x55524c,-3.264,2.159,1.477,.068,2.286,.068)
  for(let j=0;j<4;j++)deck.add('ring',0xd4d0bb,-3.264,3.213,1.477,j*.334+.541,j*.334+.541,.018,.88,0,-1.079)
}

// Folded diagonal steel panels. Clip every stripe against the jambs
// instead of letting it extend onto the neighbouring masonry.
function diagonal(p:Batch,left:number,right:number,y:number,h:number,detail:boolean){
  const w=right-left
  p.box(0x533f32,left+w/2,y+h/2,-.136,w+.053,h+.154,.091)
  p.box(apricot,left+w/2,y+h/2,-.065,w-.046,h-.028,.057)
  p.box(0x9e7c67,left+w/2,y-.546,-.086,w+.033,1.097,.154)
  if(!detail)return
  for(let u=.198;u<w+h;u+=.216){
    const x=Math.max(.032,w-u),r=Math.min(w-.032,w-u+h-.022)
    if(r-x<.073)continue
    const height=y+u-w+(x+r)/2
    p.box(0x925f46,left+(x+r)/2,height,-.028,Math.SQRT2*(r-x),.023,.028,0,pi/4)
    p.box(0xf3bc94,left+(x+r)/2,height+.024,-.018,Math.SQRT2*(r-x),.026,.016,0,pi/4)
  }
}

const atFront=(b:Batch,g:Ground,x:number)=>
  b.at(front115.east,g(...front115.world(x,.316))+.269,front115.south,front115.yaw)
export function blockHouse(b:Batch,g:Ground,detail:boolean){
  const p=atFront(b,g,-3.45)
  const block=0xaaa08b
  wall(p.at(0,0,-6.034),-11.745,-1.681,3.244,0x8b8579,-1.735,19.651)
  // Split ridge, with the two planes at visibly different heights.
  p.add('gable',0x948771,-6.631,3.817,-16.031,10.218,1.199,19.658)
  tiles(p.at(-1.226,0,-15.895,pi/2),0,3.389,0,20.538,4.849,1.357,clay,false)
  tiles(p.at(-12.218,0,-15.895,-pi/2),0,3.195,0,20.535,6.211,.994,clay,false)
  p.box(0x77695e,-6.098,4.312,-15.795,.148,.91,20.225)
  wall(p,-12.201,-11.882,3.041,block)
  wall(p,-11.882,-8.856,3.041,block,2.499)
  wall(p,-8.856,-5.467,3.041,block)
  wall(p,-5.467,-2.892,2.634,block)
  wall(p,-2.892,-2.103,2.634,block,2.002)
  wall(p,-2.103,0,2.634,block)
  diagonal(p,-11.882,-8.856,.289,2.193,detail)
  diagonal(p,-2.892,-2.103,.027,1.953,detail)
  p.letters('65',0xf8f4ea,-2.503,2.119,.018,.219,.14)
  if(!detail)return
  for(let j=0;j<15;j++){
    const y=.199*j+.091
    for(const [left,right] of [[-12.201,-11.882],[-8.856,-5.467],[-5.467,-2.892],[-2.103,0]]){
      if(y>2.631&&left>=-5.467)continue
      p.box(0x807562,(left+right)/2,y,.007,right-left,.013,.012)
      for(let x=left+(j%2?.219:.437);x<right-.036;x+=.437)
        p.box(0x918779,x,y+.092,.007,.013,.181,.012)
    }
  }
  damp(p,-8.856,-2.925,-.035,.687,0x716753)
  for(const x of [-12.137,-8.795,-5.465,-2.963,-2.019,-.062])
    p.box(0xb6ac98,x,1.369,.008,.126,x< -5.5?3.24:2.517,.043)
  p.box(0xece0c8,-1.068,1.225,.031,.606,.724,.066)
  p.box(0xaa5230,-1.068,1.225,.072,.354,.47,.037)
  p.box(0x383530,-1.714,1.525,.043,.151,.222,.087)
  featherPalm(p.at(-6.063,.132,-2.988),2.13,8.5)
}

// One building with two quite different street faces. The low roof
// above the garage stops against a tall upright volume. A shadow gap
// separates it from the long eave above the stone wall.
export function terracottaGarage(b:Batch,g:Ground,detail:boolean){
  const p=atFront(b,g,3.004)
  wall(p.at(0,0,-.381),0,5.844,2.914,0xd59570,-1.4,21.113)
  tiles(p,2.924,2.965,.034,6.154,4.525,.825,0xe2b982,detail)
  tiles(p,2.99,2.995,-4.347,5.687,16.793,.985,clay,false)
  wall(p,0,2.218,2.963,peach)
  wall(p,2.218,5.118,2.963,peach,2.563)
  wall(p,5.118,5.844,2.963,peach)
  p.box(0xe79d67,2.907,2.923,.042,5.984,.104,.182)
  gate(p,3.668,.114,2.891,2.177,iron,detail)
  p.box(0x392e26,3.668,2.415,-.124,2.896,.317,.066)
  if(!detail)return
  for(let j=0;j<19;j++)p.box(iron,2.301+j*.151,2.414,-.048,.023,.31,.041)
  for(let j=0;j<3;j++)p.box(0x7a5e4c,3.668,2.296+j*.107,-.045,2.89,.026,.033)
  for(let j=0;j<18;j++)for(const y of [.326,2.043])
    p.add('disk',0x342b28,2.315+j*.158,y,.001,.047,.047,1)
  p.box(0x453730,.567,1.619,.017,.121,.087,.042)
  for(let j=0;j<12;j++)for(let i=0;i<10;i++)
    p.add('disk',0xa85939,.159+i*.189+.049*(j%2),.278+j*.218,.017,.032,.032,1)
}

function stoneFacing(p:Batch,x:number,y:number,z:number,w:number,h:number,detail:boolean){
  p.box(0xc99566,x+w/2,y+h/2,z-.118,w,h,.23)
  if(!detail)return
  const rng=random(115),n=Math.ceil(h/.168)
  for(let j=0;j<n;j++){
    let u=0
    while(u<w){
      const width=Math.min(w-u,.331+.375*rng())
      if(width>.012){
        const warm=[0xcd9460,0xd6a36e,0xe9b67b,0xe3c198,0xd49b5e,0xe9d6b2]
        p.box(warm[Math.floor(rng()*warm.length)],x+u+width/2,y+(j+.5)*h/n,z,
          width-.009,h/n-.009,.034+.016*rng())
      }
      u+=width
    }
  }
}

export function terracottaHouse(b:Batch,g:Ground,detail:boolean){
  const p=atFront(b,g,8.651)
  wall(p.at(0,0,-5.359),5.818,13.645,3.268,0xb2784f,-1.263,15.478)
  p.add('gable',0xa06443,8.01,4.685,-13.428,11.382,3.218,16.787)
  wall(p.at(0,0,-4.434),5.62,8.259,7.725,peach,-1.272,3.161)
  p.box(0x583d31,6.944,7.733,-6.008,2.721,.098,3.266)
  p.box(0x423531,7.12,3.705,-4.377,.506,1.439,.117)
  p.box(0x1f2729,7.12,3.699,-4.301,.433,1.317,.052)
  p.box(0x402d22,8.998,4.061,-4.787,1.681,3.397,.395)
  p.box(0x273031,9.003,4.034,-4.563,1.144,3.017,.095)
  stoneFacing(p,9.828,1.964,-4.997,3.809,1.708,detail)
  // The low side of the gable starts above the inset doorway.
  tiles(p.at(13.994,0,-12.774,pi/2),0,3.481,0,17.59,5.837,2.235,0xd09260,false)
  tiles(p.at(2.221,0,-13.072,-pi/2),0,3.405,0,16.377,4.797,2.395,0xce8957,false)
  const edge=p.at(13.994,3.481,-3.956,pi/2)
  edge.box(0x9e5a3b,0,1.049,-2.959,.163,.203,6.381,0,0,.369)
  edge.box(0xf4e6c3,0,1.207,-2.937,.174,.061,6.348,0,0,.369)
  stoneFacing(p,5.821,-.196,0,5.524,2.709,detail)
  p.box(0xd18450,8.601,2.578,.056,5.619,.131,.219)
  wall(p,11.345,12.395,2.143,peach)
  wall(p.at(0,0,-1.317),12.394,14.692,2.173,peach)
  for(const x of [12.424,14.582])p.add('wall',0xc67a49,x,.951,-.672,.182,2.697,1.399)
  p.box(peach,12.974,2.174,-.594,3.511,.176,1.589)
  p.box(0xf8cfaa,12.971,2.277,-.594,3.541,.045,1.647)
  p.box(0xc09876,13.511,-.164,-.628,2.031,.314,1.35)
  const doorway=p.at(0,0,-1.199)
  gate(doorway,13.021,-.052,.981,2.073,0x352922,detail)
  doorway.letters('115',0xf2dcc1,13.991,1.814,.023,.479,.213)
  doorway.box(iron,13.884,1.178,.029,.451,.178,.076)
  doorway.add('gable',0x775844,13.884,1.296,.031,.47,.087,.081)
  // The smaller white sliding gate belongs to the next lot.
  const t=atFront(b,g,17.043)
  gate(t,16.583,.061,3.766,2.131,white,detail)
  for(let j=0;j<4;j++){
    const left=18.466+j*3.384
    const h=3.05-j*.129,w=j===3?1.952:3.384
    wall(t,left,left+w,h,0xb0adab)
    t.box(0xa08b75,left+.031,h/2-.19,.033,.111,h+.422,.089)
    t.box(0x8b7a66,left+w/2,h+.023,0,w+.017,.047,.262)
  }
  t.letters('129',0xfffff5,19.147,2.241,.048,.494,.257)
  t.box(0xcdd0ca,19.192,1.536,.024,.406,.159,.096)
  if(!detail)return
  for(let i=0;i<32;i++){
    const x=5.883+i*.17
    p.add('leaf',i%3?0x637037:0x949049,x,.151,.19,.448,.556+.21*Math.sin(i),1,i*2.94,.18,.11)
  }
  for(let i=0;i<8;i++)p.add('leaf',i%2?0x656d33:0x859141,14.164,.126,-.56,.526,.822,1,i*.716,.21,.135)
  for(let j=0;j<4;j++)p.box(0x7b6454,8.418,2.73+j*.217,.008,5.312,.012,.012)
  for(let i=0;i<25;i++)t.box(white,14.837+i*.146,2.264,-.033,.039,.472,.066)
  t.box(white,16.584,2.512,-.047,3.79,.067,.082)
  damp(t,18.466,30.563,-.126,.552)
}
