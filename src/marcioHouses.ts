import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {davi} from './miltonPlan'
import {damp,gate,number,painted as wall,tiles} from './miltonDetails'
import {pickup} from './motor'
import {coil} from './indaiaHill'
import {pollard} from './miltonTrees'

const pi=Math.PI,white=0xf2f0e9,iron=0x646566

// Local x runs from left to right on the street face. On the opposite
// side of the road the sequence of entrances runs downhill.
export function front(b:Batch,g:Ground,a:number,c:number,side=1){
  const [x,z]=davi.world(a,c)
  return b.at(x,g(x,z)+.174,z,davi.yaw-side*pi/2)
}

export function grille(p:Batch,x:number,w:number,h:number,tint:number,detail:boolean){
  for(const j of [-1,1])p.box(tint,x+j*(w/2-.037),h/2,-.023,.072,h,.114)
  for(const y of [.042,h-.041])p.box(tint,x,y,-.023,w,.076,.123)
  const n=Math.round(h/(detail?.052:.151))
  for(let j=0;j<n;j++)p.box(tint,x,h*(j+.5)/n,-.054,w-.108,.029,.041)
  const cols=Math.ceil(w/1.821)
  for(let i=1;i<cols;i++)p.box(0x73726c,x+w*(i/cols-.5),h/2,-.081,.045,h,.069)
}

// Beside the gates the walls carry a small electricity enclosure and
// a low vent. Their positions also distinguish the two white houses.
export function meter(p:Batch,x:number,h:number,detail:boolean){
  p.box(0xdbd6cb,x,h,.034,.322,.439,.074)
  p.box(0x505259,x,h+.043,.092,.149,.151,.059)
  p.box(0x5b5854,x,.298,.032,.371,.328,.045)
  if(detail)for(let i=0;i<6;i++)p.box(0xbabdbb,x,.167+i*.052,.064,.338,.021,.03)
}

export function house41(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-92.85,159.72)
  const end=14.47
  // The older partly plastered wall beside the cream garage has a
  // brown sliding leaf, a raised brick course and a worn corner.
  wall(p,0,1.283,2.398,0xb7afa2)
  wall(p,1.283,4.592,2.398,0xb7afa2,2.163)
  gate(p,2.954,.007,3.289,2.149,0x995f3e,detail)
  p.box(0x8d5533,2.969,1.138,.028,1.853,.948,.143)
  p.box(0xb8734e,2.969,1.138,.101,1.683,.827,.035)
  p.box(0x725749,2.243,2.412,-.117,4.649,.177,.344)
  p.add('brick',0xc99a79,3.896,2.849,-2.231,3.192,1.281,.239)
  p.add('wall',0xf1ebdf,8.659,1.389,-6.853,8.721,6.577,12.612)
  wall(p,4.592,6.932,2.587,0xafa999)
  wall(p,6.932,10.031,2.587,0xd3d1cc,2.356)
  wall(p,10.031,end,2.587,0xe6e4df,2.277,1.057)
  p.add('wall',0x39393a,8.516,1.206,-.237,3.151,2.376,.113)
  grille(p,8.496,3.027,2.378,0xe6e1d6,detail)
  p.add('wall',0xe8e5da,12.237,1.181,-1.036,4.426,2.769,.165)
  p.add('stucco',0xd8d4cd,10.047,1.104,-.569,.254,2.461,1.124)
  gate(p.at(0,0,-.917),13.78,.063,.968,2.158,0xb9b7aa,detail)
  p.add('terracotta',0xb9ae9a,12.258,-.012,-.47,4.387,.216,1.107)
  p.box(0xe1dbd0,10.469,2.594,-.063,8.041,.148,.479)
  number(p.at(0,0,-.934),'41',12.481,1.964,.361,.198,.08)
  meter(p.at(0,0,-.931),11.937,1.363,detail)
  if(!detail)return
  for(const [a,c] of [[.058,1.18],[4.648,6.82]])damp(p,a,c,-.146,1.363,0x695442)
  p.add('rainMarks',0xab9a8b,.629,1.866,.013,1.173,1.119,1,0,pi)
  for(let i=0;i<6;i++)p.box(0x8f5935,2.301+i*.255,1.131,.141,.021,.744,.022)
  p.box(0x6e6960,12.618,1.443,-.909,.195,.132,.121)
  p.box(0x423c36,12.643,1.475,-.851,.113,.043,.025)
}

export function house55(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-92.766,174.19)
  const w=17.559
  p.add('wall',0xe0d9c8,8.311,1.244,-10.653,15.782,5.357,15.14)
  p.add('brick',0xc88962,8.419,3.911,-3.136,13.226,1.026,.296)
  p.box(0xa49b91,8.419,4.437,-3.172,13.336,.139,.383)
  wall(p,0,5.141,2.847,white)
  wall(p,5.141,11.604,2.847,white,2.301,1.134)
  wall(p,11.604,w,2.847,white)
  p.box(0xdad4c8,8.809,2.842,-.087,w,.127,.391)
  const porch=p.at(0,0,-1.123)
  wall(porch,6.233,8.531,2.389,0xeae6d8)
  wall(porch,5.182,6.241,2.389,0xeae6d8,2.245)
  wall(porch,8.531,11.611,2.389,0xeae6d8,2.245)
  coil(p.at(8.697,0,-.107),17.431,2.837,detail)
  for(const x of [5.141,11.604])p.box(0xe1dbcb,x,1.111,-.513,.221,2.488,1.132)
  gate(porch,5.722,.071,1.012,2.197,0x989d89,detail)
  grille(porch,9.963,2.871,2.284,0xb3b5a6,detail)
  p.add('wall',0x727562,9.933,1.121,-1.291,2.865,2.247,.096)
  p.add('terracotta',0xb8aa92,8.348,-.019,-.482,6.496,.177,1.216)
  number(porch,'55',6.698,1.765,.297,.208,.27)
  meter(p,13.787,1.314,detail)
  p.box(0x4c4843,6.776,1.475,-1.091,.272,.144,.117)
  p.add('shade',0x47443a,7.867,.127,-.464,2.797,1,1.045)
  for(let i=0;i<13;i++){
    const x=6.453+i*.183
    p.add('ball',i%2?0x4e6339:0x54642d,x,.321,-.486,.464,.537,.582)
    if(detail)p.add('ball',0xc73b49,x,.565+.089*Math.sin(i),-.187,.117,.121,.111)
  }
  if(detail){
    damp(p,1.093,4.883,-.313,1.187,0x7f7868)
    damp(p,12.307,16.843,-.318,1.114,0x817567)
  }
}

// The pale house with the blue disc on the garage has a low tile
// canopy in front of a flatter, higher rear wall.
export function house44(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-105.742,175.362,-1)
  const w=15.109
  wall(p,0,w,2.939,0xd1d2cf,2.319)
  coil(p.at(w/2,0,-.111),w,2.963,detail)
  // The wall between 229 and the garage wraps around the palm.
  wall(p,w,21.721,3.013,0xe4e1d6,-1.897,.257)
  wall(p,21.721,22.875,3.013,0xe4e1d6,2.274)
  wall(p,22.875,25.011,3.013,0xe4e1d6)
  gate(p,22.326,.096,1.121,2.181,0xe3dfd9,detail)
  p.box(0xc5bfb5,20.092,3.041,-.076,9.929,.104,.333)
  p.add('wall',0xd3d0c2,19.246,1.317,-3.982,7.777,5.276,4.177)
  p.box(0xbeb8af,19.244,3.972,-3.981,7.913,.098,4.328)
  wall(p,0,7.479,2.319,0xd1d2cf)
  wall(p,10.871,w,2.319,0xd1d2cf)
  gate(p,9.176,.052,3.381,2.266,0xe0ded5,detail)
  p.add('disk',0x496485,9.182,1.786,.053,.261,.248,1)
  p.add('ring',0xb7cad7,9.182,1.785,.064,.239,.239,.042)
  p.box(0xd8d3c8,w/2,2.949,-.073,w+.096,.093,.324)
  p.add('wall',0xf3ebdf,6.995,1.629,-9.699,13.437,6.376,15.134)
  p.add('wall',0xe7e7de,9.647,2.248,-7.379,7.799,5.149,9.098)
  p.box(0xb2b1aa,6.913,4.838,-9.742,13.682,.092,15.282)
  p.add('wall',0xe3e0d7,9.398,5.399,-9.112,3.788,1.267,4.718)
  p.box(0x969da0,9.429,6.031,-9.122,3.966,.111,4.816)
  tiles(p,6.616,3.176,-.421,12.867,5.843,1.189,0xe4b399,detail)
  for(const x of [1.337,4.961,10.247])p.box(0x876249,x,2.954,-1.931,.149,.178,3.613)
  meter(p,.669,1.467,detail)
  const palm=p.at(14.998,.176,-.861)
  for(let j=-5;j<=5;j++){
    const r=j*.191
    palm.add('trunk',0x82784c,r*.717,1.806,0,.097,3.833,.09,0,-r*.439)
    palm.add('blade',j%2?0x647635:0x859348,r*1.713,4.431,.034*Math.sin(j),
      .535,2.199,.231,.327*Math.cos(j),-r*.951,.322*Math.sin(j))
    palm.add('blade',0x6b8439,r*1.414,4.257,.144,.566,1.783,.172,.081,-r*.573,-.128)
  }
  if(detail)damp(p,2.369,6.993,-.129,.841,0xa19b93)
}

export function house50(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-105.568,189.52,-1)
  const w=14.158
  // A broad grille gives a view of the light pickup, under a short
  // cream canopy. The left-hand screen is faced with pink stone.
  wall(p,0,2.562,3.091,0xd4bfa7)
  wall(p,2.562,4.067,3.091,0xd4bfa7,2.236,.814)
  wall(p,4.067,w,3.091,white,2.271)
  wall(p,4.067,9.076,2.271,white)
  wall(p,13.481,w,2.271,white)
  p.add('fieldstone',0xdba97f,1.217,1.529,.023,2.416,3.146,.083)
  p.add('fieldstone',0xeac6a3,3.785,1.619,.023,.64,3.08,.067)
  gate(p.at(0,0,-.716),3.219,.027,1.182,2.207,0xd2c9bb,detail)
  p.box(0xe2dacf,3.121,1.167,-.842,1.514,2.453,.202)
  p.box(0xb1ada2,7.085,3.091,-.067,w,.086,.267)
  grille(p,11.275,4.427,2.284,0xc7c3b9,detail)
  number(p,'50',4.489,2.121,.328,.239,0)
  meter(p,13.786,1.628,detail)
  for(const y of [.791,1.751])p.box(0xb2b1a7,6.479,y,.011,4.841,.034,.037)
  const rear=p.at(0,0,-4.337)
  rear.add('wall',0xf1eddd,7.428,1.374,-11.354,13.642,6.288,23.181)
  rear.add('wall',0xf7f1e3,6.938,2.512,-1.007,8.938,4.382,2.826)
  rear.box(0xcac9c1,7.363,4.674,-11.758,14.856,.393,24.964)
  rear.add('wall',0xe4dfd3,9.375,5.514,-7.129,4.351,1.721,3.862)
  rear.box(0xc4c3b8,9.369,6.412,-7.154,4.538,.109,4.042)
  rear.box(0x938b7d,10.872,1.603,.148,4.507,3.042,.229)
  rear.add('wall',0xadaaa5,10.586,.007,2.345,5.188,.155,4.879)
  pickup(rear.at(11.863,.091,.148,pi+.016),0xe7e4db,true)
  rear.add('wall',0xeae3d6,10.671,2.792,1.222,4.637,.284,5.148)
  for(const x of [8.482,12.929])rear.box(0xc5bcb1,x,1.433,3.557,.233,2.821,.293)
  for(const [x,z,h] of [[5.662,-1.753,5.812],[3.29,-2.787,4.578],[6.418,-3.152,4.932]])
    pollard(p.at(x,-.197,z),h,1.362,x*137,detail)
  if(detail)for(const x of [1.671,7.754,12.922])damp(rear.at(0,0,.756),x-1.43,x+1.426,4.243,.609,0x76716a)
}

export function house68(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,-105.361,203.763,-1)
  const w=14.243,beige=0xe3c7a8
  wall(p,0,w,2.776,beige,2.299)
  wall(p,0,1.164,2.299,beige)
  wall(p,4.686,7.598,2.299,beige)
  wall(p,8.756,w,2.299,beige)
  gate(p,2.928,.071,3.527,2.194,0xd7c8b6,detail)
  gate(p,8.193,.048,1.142,2.243,0xb5aea2,detail)
  p.box(0xb9ac9d,w/2,2.791,-.064,w+.107,.129,.332)
  number(p,'68',8.927,2.024,.271,.204,.097)
  meter(p,13.822,1.208,detail)
  p.add('wall',0xe9d8c6,6.859,1.292,-11.708,11.791,4.221,17.528)
  tiles(p,6.762,3.396,-2.567,12.754,9.003,.948,0xf8e7c2,detail)
  tiles(p.at(0,0,-20.577,pi),-6.762,3.396,0,12.754,9.003,.948,0xf8e7c2,detail)
  p.box(0x998977,6.762,3.257,-2.727,12.911,.139,.296)
  p.add('disk',0x957263,7.611,4.567,-11.643,.892,.891,1,.398)
  p.add('post',iron,7.633,4.186,-11.691,.041,.941,.041)
  if(detail){
    damp(p,4.693,7.562,-.234,1.146,0xa19281)
    damp(p,9.215,w-.597,-.219,1.396,0x9b8a77)
  }
}
