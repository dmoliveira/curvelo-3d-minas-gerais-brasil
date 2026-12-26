import type {Ground} from './landmarks'
import type {Batch} from './kit'
import {davi} from './miltonPlan'
import {streetTree} from './streetTree'
import {clay,damp,gate,number,tiles,painted as wall} from './miltonDetails'
import {span} from './streetEdge'
import {pollard} from './miltonTrees'

const pi=Math.PI,white=0xf6f6ed,putty=0xcac5bb,slate=0x474745
const frame=(b:Batch,g:Ground,a:number,c:number,h:number,yaw=0)=>{
  const [x,z]=davi.world(a,c)
  return b.at(x,g(x,z)+h,z,davi.yaw+yaw)
}

export function fanPalm(b:Batch,h:number,seed:number,detail:boolean){
  b.add('trunk',0x807564,0,h/2,0,.373,h,.36)
  b.add('post',0x7d674a,0,h-.325,0,.381,.461,.381)
  const count=detail?18:9
  for(let i=0;i<count;i++){
    const a=i*2.427+seed,r=1.358-.588*i/count,dy=.229+1.181*i/count
    const p=b.at(0,h,0,a)
    p.add('trunk',0x9e9972,0,dy/2,r/2,.058,Math.hypot(r,dy),.054,0,0,Math.atan2(r,dy))
    const tint=[0x94a388,0x859475,0x707958,0x97ac90][i%4]
    const size=.874+Math.sin(i*7.47)*.082
    p.add('fanFrond',tint,0,dy,r,size,size,size,.228*Math.sin(i),.363*Math.cos(a),.711-i/count)
  }
}

// The slab has a shallow arc in plan. Its lip and the underside use
// the same chord ends, so there is no gap when seen from the pavement.
function curvedRoof(b:Batch,w:number,z:number){
  const depth=(x:number)=>z+.672*(1-(2*x/w)**2)
  for(let j=0;j<14;j++){
    const l=w*(j/14-.5),r=l+w/14,m=(l+r)/2
    const dz=depth(l)-depth(r),yaw=Math.atan2(dz,r-l)
    b.add('stucco',0xf8f6ee,m,0,depth(m),Math.hypot(r-l,dz)+.046,.506,.174,yaw)
    b.box(0xe0d9c8,m,.023,depth(m)/2,r-l+.011,.432,depth(m)+.067)
  }
}

export function fanHouse(b:Batch,g:Ground,detail:boolean){
  const q=frame(b,g,-13.68,185.548,.309,-pi/2)
  const p=q.at(-7.948,0,0)
  wall(p.at(0,0,-3.479),1.828,12.594,6.659,putty,-1.143,16.273)
  wall(p.at(0,0,-3.478),6.209,12.594,7.152,putty,6.431,7.979)
  wall(p.at(0,0,-19.744),1.299,14.86,3.388,white,-1.514,5.443)
  wall(p.at(0,0,-25.075),9.19,15.774,3.176,white,-1.884,13.149)
  // A shaded terrace opens above the long bright beam.
  const deck=p.at(0,3.014,-.151)
  deck.box(white,8.038,.027,-1.658,11.947,.116,3.583)
  deck.add('balcony',0xa2cacf,10.194,.558,0,7.226,1.02,.036)
  for(let j=0;j<=6;j++)deck.add('brass',0xaeb1af,6.599+j*1.196,.41,.013,.044,.816,.066)
  deck.add('glass',0x3b4454,8.161,.952,-3.291,2.083,1.869,.091)
  deck.box(slate,8.157,.949,-3.246,.066,1.875,.076)
  deck.add('wood',0xe3be90,10.331,1.833,-3.266,2.194,3.886,.178)
  deck.box(white,12.067,1.894,-3.281,1.284,3.891,.149)
  deck.box(white,5.174,3.599,-2.991,7.023,.431,2.336)
  curvedRoof(deck.at(10.402,3.964,-3.537),5.961,1.109)
  if(detail){
    for(let j=0;j<=11;j++)deck.box(putty,11.434+j*.105,1.85,-3.175,.041,3.81,.082)
    for(let j=0;j<16;j++)deck.box(0x9c764f,10.331,.142+j*.228,-3.174,2.173,.012,.012)
  }
  // From the end of the road the glazing turns the corner above a
  // stepped return of bare blockwork.
  const flank=p.at(15.633,0,0,pi/2)
  for(const [l,r,h] of [[0,3.466,3.064],[3.466,7.89,3.472],[7.89,12.413,3.764]]){
    flank.add('wall',0x999489,(l+r)/2,(h-.971)/2,-.144,r-l+.008,h+.971,.291)
    flank.box(0xbdb8ac,(l+r)/2,h,-.142,r-l+.032,.117,.349)
    if(!detail)continue
    damp(flank,l,r,-.3,1.562,0x766b57)
    for(let j=0;j<h/.204;j++)flank.box(0x81807a,(l+r)/2,.204*j,.003,r-l,.009,.014)
  }
  flank.add('balcony',0xacc8c9,3.529,3.671,-.137,6.773,1.026,.04)
  for(let j=0;j<=5;j++)flank.add('brass',0xadb5ab,.151+j*1.356,3.536,-.157,.046,.836,.073)
  const side=flank.at(0,0,-2.961)
  wall(side,3.452,8.311,7.136,white,3.288,.314)
  side.add('glass',0x7c9499,5.657,5.505,.039,3.849,2.96,.063)
  side.box(slate,5.656,5.457,.095,.077,3.051,.089)
  for(const x of [3.593,7.686])side.box(white,x,5.428,.09,.237,3.529,.375)
  side.box(white,5.693,7.135,.149,4.95,.281,1.079)
  side.add('wood',0x987659,9.713,5.474,.012,2.91,2.763,.157)
  if(detail)for(let i=0;i<19;i++){
    const x=i<9?3.781+i*.109:6.496+(i-9)*.111
    side.box(i%2?0xe3ddd0:0xc9c7bf,x,5.472,.074,.112,2.807,.036)
  }
  fanPalm(p.at(4.284,.194,-1.639),3.812,6.74,detail)
  wall(p,0,.353,2.974,white)
  wall(p.at(0,0,-.363),.334,6.628,2.791,0xb9b8b4)
  wall(p.at(0,0,-.364),6.628,8.286,2.688,0x9e9789)
  wall(p,8.271,9.405,2.836,putty,-.84,.471)
  wall(p,15.073,15.583,2.941,white,-1,.563)
  wall(p,0,15.583,3.061,white,2.527,.678)
  p.box(white,7.843,3.058,-.324,15.672,.082,.809)
  p.add('wood',0xbb7c4b,7.427,1.248,-.279,1.438,2.546,.107)
  p.add('brass',0xe4c891,7.934,1.134,-.148,.045,1.081,.041)
  p.box(0x626265,12.239,1.147,-.352,5.665,2.773,.138)
  for(const x of [10.811,13.661])for(let j=0;j<4;j++)
    p.box(0xeceae5,x,.292+j*.647,-.226,2.797,.607,.085)
  p.letters('51',0x716352,8.717,2.006,.016,.287,.178)
  if(!detail)return
  for(let j=0;j<10;j++)p.box(0x7c482b,7.427,.139+j*.237,-.212,1.394,.014,.019)
  p.box(slate,8.134,1.285,-.271,.147,.218,.166)
  for(const x of [.785,1.563,2.298,3.694]){
    p.add('trunk',0x534734,x,1.025,-.169,.072,2.212,.065)
    for(let i=0;i<8;i++)p.add('leaf',i%3?0x28472a:0x586931,x,1.288,-.113,.621,2.451,1,i*1.999)
  }
  for(const x of [2.875,4.751])for(let i=0;i<7;i++)
    p.add('leaf',0x597331,x,.128+.136*i,-.184,.136,.254,1,i)
}

// The return of 129 has no doors at the kerb on this street.
// A low row of red tiles is visible above the weathered concrete.
export function redReturn(b:Batch,g:Ground,detail:boolean){
  const p=frame(b,g,-12.363,150.24,.079,-pi/2)
  wall(p,0,13.291,3.944,0xb8654d,-1.44,13.497)
  p.add('gable',0xa56954,6.645,4.251,-6.616,13.287,1.061,13.313)
  tiles(p.at(-.39,0,-6.681,-pi/2),0,3.722,0,14.524,7.24,1.042,clay,false)
  tiles(p.at(13.641,0,-6.681,pi/2),0,3.722,0,14.524,6.838,1.042,clay,false)
  tiles(p.at(0,0,-.681),6.618,3.355,.991,14.297,5.513,.694,clay,false)
  if(detail){
    p.box(0xab6b4a,7.672,4.396,-3.238,2.081,1.09,1.902)
    p.add('post',slate,9.639,4.364,-2.033,.037,1.889,.036)
    p.add('disk',0xb8b9b2,9.631,5.123,-2.031,1.178,1.18,1,.426,0,-1.097)
    p.add('ring',0xddddce,9.634,5.136,-2.025,1.279,1.279,.028,.426,0,-1.097)
  }
}

function chevrons(p:Batch,l:number,w:number,y:number,h:number){
  p.box(0x373836,l+w/2,y+h/2,-.091,w+.017,h+.014,.122)
  for(let u=.006;u<w+h;u+=.198){
    const x=Math.max(.018,u-h),r=Math.min(w-.018,u)
    if(r-x<.047)continue
    const k=(x+r)/2
    p.box(0xe5e7e5,l+k,y+u-k,-.052,(r-x)*Math.SQRT2,.117,.095,0,-pi/4)
    p.box(0x818589,l+k+.035,y+u-k+.035,.004,(r-x)*Math.SQRT2,.026,.039,0,-pi/4)
  }
}

export function steppedHouse(b:Batch,g:Ground,detail:boolean){
  const p=frame(b,g,-30.321,145.684,.129,pi/2)
  wall(p,-8.461,6.518,3.055,white,-1.637,12.021)
  // An open columned veranda under the longer side of the red roof.
  p.add('gable',0xe4e3d8,0,3.858,-5.939,16.776,2.116,11.892)
  for(const s of [-1,1]){
    const r=p.at(s*(s<0?9.161:10.989),0,-5.978,s*pi/2)
    tiles(r,0,s<0?2.703:2.567,0,13.214,s<0?9.161:10.989,s<0?2.491:2.627,clay,false)
    r.box(0x653b2d,0,s<0?2.676:2.541,-.113,13.22,.153,.135)
  }
  p.box(0x71412e,0,5.19,-5.975,.188,.16,13.339)
  for(const z of [-.431,-4.118,-8.214,-11.905])p.box(white,9.734,1.08,z,.329,3.699,.349)
  if(detail)for(let i=0;i<20;i++)p.box(0x955337,0,5.318,.445-i*.675,.186,.052,.617)
  // The street face drops twice with the hill, in line with the grey
  // diagonal garage and the two tiled steps to the inset door.
  const q=frame(b,g,-27.853,128.48,.142,pi)
  wall(q,0,4.388,2.692,white,-1.63,.252)
  wall(q,4.388,7.157,2.712,white,2.269,.317)
  wall(q,7.157,10.584,2.697,white)
  wall(q,10.584,12.92,2.369,white,1.966,.979)
  wall(q.at(0,0,-1.062),10.55,12.89,2.152,putty)
  wall(q,12.906,14.803,2.386,white)
  wall(q,14.803,18.144,2.011,white)
  for(const x of [10.641,12.846])q.box(white,x,.752,-.552,.17,2.876,1.109)
  for(const [l,r,h] of [[0,10.584,2.752],[10.569,14.815,2.423],[14.823,18.154,2.057]]){
    q.box(white,(l+r)/2,h,-.079,r-l+.052,.139,.363)
    q.box(0x98948e,(l+r)/2,h-.428,.026,r-l,.024,.037)
  }
  const bevel=frame(b,g,-27.474,128.852,.174,pi*.753)
  bevel.add('stucco',white,0,.872,-.093,1.137,3.671,.251)
  bevel.box(white,0,2.677,-.093,1.141,.143,.333)
  const edge=(c:number)=>davi.world(-27.08,c)
  span(b,g,edge(158.968),edge(129.237),4.37,(v,w,r)=>{
    v.add('stucco',0xf1f1ed,0,.973,-.157,w+.013,3.038,.326,0,r)
    v.box(white,0,2.527,-.123,w+.021,.101,.349,0,r)
    if(detail)damp(v,-w/2,w/2,-.129,.573,0x898277)
  })
  chevrons(q,4.388,2.767,-.117,2.391)
  chevrons(q.at(0,0,-.953),10.932,1.243,-.149,2.069)
  number(q,'149',10.287,1.357,.246,.117,0)
  q.box(0xe0aa86,11.782,-.243,-.372,2.419,.377,1.333)
  q.box(0xd69772,11.778,-.461,.331,2.449,.486,.44)
  if(!detail)return
  for(const x of [.536,2.616])q.box(0x72706b,x,2.333,.034,.125,.173,.14)
  for(let j=0;j<15;j++){
    const x=7.438+j*.207
    q.add('tuft',0x758739,x,-.288,.318,.475,1.21,.529,j)
    q.add('tuft',0x929344,x+5.854,-.559,.347,.442,1.034,.516,j)
  }
  q.box(0x515152,11.055,1.317,-.989,.173,.291,.104)
  q.box(0x847262,12.708,1.312,-.684,.19,.125,.396)
  pollard(p.at(-2.094,.033,.446),4.392,1.82,1774,true)
}

// The next low mint frontage is set under a separate tiled roof.
// A straight grey gate and flowering shrub flank the recessed entry.
export function hibiscusHouse(b:Batch,g:Ground,detail:boolean){
  const p=frame(b,g,-45.997,128.48,.203,pi)
  const mint=0xc4e4d3
  wall(p.at(0,0,-6.354),.684,12.421,3.227,mint,-1.814,19.431)
  tiles(p,6.542,3.178,-5.902,12.187,8.121,1.053,clay,false)
  tiles(p.at(0,0,-26.439,pi),-6.542,3.178,.036,12.187,12.46,1.053,clay,false)
  p.box(0x6b7166,6.132,2.657,-3.207,10.726,.217,6.491)
  wall(p,0,3.134,2.936,mint)
  wall(p,3.134,6.04,2.936,mint,2.016)
  wall(p,6.04,7.243,2.936,mint)
  wall(p,7.243,10.641,2.639,mint,2.126,.419)
  wall(p.at(0,0,-2.446),7.243,10.641,2.716,0x7f9b77)
  p.box(0xdce9d4,3.585,2.937,-.102,7.415,.277,.319)
  p.box(0x88948a,3.578,3.12,-.119,7.44,.117,.366)
  p.box(0x82928b,8.742,2.69,-.126,3.28,.139,.387)
  p.box(mint,10.175,.792,-1.204,.437,3.617,2.517)
  p.box(0x607161,5.147,3.312,-2.834,1.857,.794,1.851)
  gate(p,4.584,-.213,2.913,2.231,0xa2a4a5,detail)
  p.box(0x919494,4.584,-.365,-.09,2.882,.483,.086)
  p.letters('165',0x6c7569,6.593,2.165,.019,.273,.128)
  const hedge=p.at(9.748,-.253,.139)
  pollard(hedge.at(0,-1.976,0),4.162,2.448,652,detail)
  if(!detail)return
  for(const [a,r] of [[0,3.122],[6.104,7.169]])damp(p,a,r,-.151,.723,0x837761)
  p.add('post',slate,5.049,3.934,-2.849,.05,1.133,.041)
  p.add('ring',0xb6b2a8,5.046,4.374,-2.867,1.326,1.315,.039,.408,0,-.714)
  for(let j=0;j<29;j++){
    const x=Math.sin(2.32*j),y=1.614+.431*Math.cos(2.21*j),z=.771*Math.cos(2.32*j)
    hedge.add('leaf',j%2?0x4a7129:0x75943d,x,y,z,.816,.72,1,j*.516,.36,.231)
    if(j%4===1)for(let k=0;k<3;k++)hedge.add('produce',k%2?0xc62122:0xeb4443,
      x+.136*Math.sin(k*2),y+.3+.118*Math.sin(k*3),z+.232,.183,.195,.165)
  }
  const tree=p.at(-3.365,-.313,-5.281)
  streetTree(tree,8.644,5.191,427,true,true)
  for(let j=0;j<19;j++)tree.add('leaf',j%3?0x607635:0x748f42,
    Math.sin(2.37*j)*2.044,5.344+Math.sin(j*2.36)*.944,Math.cos(2.37*j)*2.5,2.971,5.517,1,j*.614)
}
