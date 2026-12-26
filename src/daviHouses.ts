import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {davi} from './miltonPlan'
import {wall,gate,number,tiles,gable,damp,oxide,clay,ivory} from './miltonDetails'

const pi=Math.PI,ink=0x282829
function level(batch:Batch,ground:Ground,x:number){
  return batch.at(davi.east,ground(...davi.world(x,0)),davi.south,davi.yaw)
}

export function shutter(b:Batch,x:number,sill:number,w:number,h:number,tint:number,detail:boolean,raised=false){
  const p=b.at(x,sill,-.096)
  p.box(0x282622,0,h/2,-.056,w+.035,h+.047,.084)
  if(!raised)p.box(0x685c52,0,-.514,0,w,1.032,.163)
  p.box(tint,0,h/2,0,w-.063,h-.049,.067)
  for(const side of [-1,1])p.box(ink,side*(w/2-.039),h/2,.04,.067,h,.104)
  if(!detail)return
  const n=Math.ceil(h/.104)
  for(let i=1;i<n;i++)p.box(tint,0,i*h/n,.042,w-.121,.054,.039,0,0,-.288)
  p.box(0x484743,0,.056,.062,w-.08,.088,.069)
}

// The finished side on the descent is a stepped silhouette. Behind
// the upper front wall there are two taller returns with a lower screen
// in between and a pale stairwell. These depths are estimates.
function upperWall(b:Batch,detail:boolean){
  const skin=0xe5e3dc,edge=0xd6d2c9
  const side=b.at(34.055,0,-.127,-pi/2)
  wall(side,-29.72,0,10.128,skin,-2.663,.233)
  const upper=side.at(0,0,.117)
  for(const [a,c,h] of [[-16.634,-9.483,13.637],[-21.016,-16.634,13.112],[-29.72,-27.493,13.751]]){
    wall(upper,a,c,h,skin,8.217,.255)
    wall(upper.at(0,0,.009),a,c,h,edge,h-.214,.269)
    // Perpendicular returns behind the two open notches.
    b.add('wall',0x8d8c83,39.702,(9.71+h)/2,c-.224,11.539,h-9.71,.263)
  }
  // Close the landing toward JK and the rear lot as well.
  b.add('wall',0xb7b3a7,39.924,10.443,-29.628,11.817,6.632,.236)
  b.add('wall',0xc1b6a8,45.681,10.334,-19.728,.308,6.579,20.199)
  b.box(0x81796e,39.907,12.219,-19.663,11.415,.179,20.22)
  b.add('wall',0xcecbc1,37.433,12.026,-17.114,4.271,9.064,5.226)
  b.box(skin,37.436,16.587,-17.114,4.331,.122,5.257)
  b.add('wall',0x685f51,38.734,11.316,-24.125,4.597,2.816,6.966)
  b.add('wall',0x82755f,38.021,11.411,-7.223,3.958,2.853,4.752)
  for(const [x,z] of [[-23.946,-2.086],[-7.026,-1.82]]){
    side.box(0x595648,x,10.644,z,6.68,.623,.116)
    side.box(0x958a76,x,11.212,z,6.767,.324,.379)
  }
  if(!detail)return
  for(const h of [3.644,5.091,7.881,9.332])side.box(0xd1cfc7,-14.871,h,.017,29.618,.029,.026)
  for(const [x,y,w] of [[-1.22,10.15,1.639],[-5.97,10.15,.927],[-12.565,13.643,2.119],[-24.719,10.15,.721]]){
    side.add('rainMarks',0x928575,x,y-1.917,y>13?.133:.011,w,3.731,1,0,pi)
  }
  for(const x of [-4.197,-12.117,-19.83,-26.715])side.box(0xd4d4cd,x,5.264,.007,.021,8.347,.026)
  side.add('post',ink,-1.21,3.89,.215,.084,7.923,.088)
  side.add('post',ink,-1.327,3.923,.241,.047,8.179,.043)
  side.box(ink,-1.242,7.743,.212,.343,.382,.321)
}

// 56. The pedestrian door and small black roller are under a deep
// two-storey cutout. On the uphill half the lintel projects over the walk.
export function workshop(batch:Batch,ground:Ground,detail:boolean){
  const b=level(batch,ground,39.48),raw=0xa6a7a5,light=0xb7b8b5,deep=0x858581
  upperWall(b,detail)
  b.add('wall',raw,39.98,2.812,-15.744,11.82,9.94,28.164)
  b.add('wall',raw,43.17,2.741,-32.284,5.433,9.77,5.196)
  b.box(0x837f74,39.986,7.835,-14.916,11.72,.183,28.844)
  b.box(0x777268,40.056,8.211,-5.34,11.423,.171,10.168)
  for(const [x,w,top] of [[34.208,.281,9.399],[38.762,.432,7.91],[45.715,.356,8.583]]){
    b.add('wall',raw,x,(top-1.54)/2,-1.014,w,top+1.54,2.028)
    if(detail)damp(b,x-w*.48,x+w*.48,-.196,.772,deep)
  }
  wall(b,34.321,38.722,8.29,raw,6.856,.376)
  wall(b,38.712,45.725,8.29,raw,6.296,.447)
  b.box(light,40.011,7.103,-.183,11.473,.101,.442)
  for(const x of [34.441,38.283,42.252,45.292])b.box(deep,x,5.419,-1.047,.288,2.371,1.935)
  for(const x of [40.584,43.841])b.box(0x302e2b,x,5.662,-1.623,3.038,1.504,.17)
  b.box(0x1d2226,36.392,5.362,-1.55,3.144,1.161,.259)
  b.box(ink,36.457,5.362,-1.397,.064,1.162,.054)
  const lobby=b.at(0,0,-1.378)
  wall(lobby,34.232,38.742,4.834,deep,2.323,.405)
  shutter(lobby,35.629,-.079,2.608,2.447,0x3a3c3b,detail)
  b.box(0x282626,37.719,1.049,-1.453,1.386,2.708,.244)
  b.box(raw,37.033,1.137,-1.046,.246,2.541,.715)
  b.box(0x907353,37.833,1.158,-1.234,.162,2.391,.236,0,.061)
  b.box(deep,36.402,-.281,-.751,4.465,.462,1.508)
  b.add('wall',raw,36.419,3.375,-1.07,4.496,2.052,1.022)
  b.add('wall',raw,37.274,3.399,-.661,.183,2.439,1.236)
  wall(b,38.971,40.626,4.865,raw,2.503,1.74)
  wall(b,40.121,40.654,2.511,raw)
  gate(b,39.551,.154,1.154,2.367,0x343330,detail)
  wall(b,40.59,45.551,4.865,raw,4.096,1.816)
  shutter(b,43.075,.26,4.922,3.868,0x595653,detail)
  b.add('wall',light,42.298,4.916,-.164,7.14,.15,2.532)
  b.box(deep,42.297,4.849,1.041,7.161,.063,.147)
  if(!detail)return
  number(b,'56',40.355,1.965,.271,.182,.421)
  number(b,'56',34.212,1.524,.206,.153,.081)
  damp(b,40.14,40.602,-.126,.802)
  damp(b,34.471,45.408,6.746,.945,0x9d9688)
  for(let x=34.51;x<45.631;x+=.432)b.box(0x817e78,x,6.872,-1.018,.076,.164,1.822)
  for(const [x,y,colour] of [[35.413,3.923,0xf5f0df],[35.868,4.171,0x394955],[36.4,4.298,ink]]){
    const board=b.at(x,y,-.505)
    board.box(colour,0,0,0,.485,.614,.08,0,.057)
    for(let j=-1;j<=1;j++)board.box(colour===ink?0x857960:0x988879,0,.127*j,.055,.369,.035,.014)
  }
  b.box(0x646159,35.636,-.026,-.733,1.18,.057,.73)
}

// The lower weathered door, tucked side entry and mustard garage share
// the same eave. Leave the return open so the reveal casts a real shadow.
export function goldenGarage(batch:Batch,ground:Ground,detail:boolean){
  const b=level(batch,ground,53.74),bone=0xe4dbce
  b.add('wall',bone,53.542,1.104,-12.203,11.672,5.787,16.352)
  gable(b,53.549,3.97,-4.032,11.666,16.395,1.157,0x9c573f,detail)
  b.add('wall',0xbfb4a1,46.842,.781,-2.381,1.923,4.465,3.464)
  wall(b,45.89,46.191,2.703,bone)
  gate(b,46.653,-.221,.963,2.187,0x996e47,detail)
  wall(b,47.117,51.399,2.727,bone)
  wall(b,46.101,47.177,2.729,bone,1.914)
  wall(b,51.39,53.19,2.775,bone,2.331,1.533)
  for(const x of [51.481,53.081])b.add('wall',bone,x,.985,-.836,.171,2.778,1.694)
  wall(b.at(0,0,-1.615),51.393,53.118,2.367,bone)
  b.add('wood',0xc6a376,51.59,1.17,-.923,.078,2.119,.83)
  b.box(0xd1c1af,52.318,-.15,-.76,1.612,.69,1.69)
  wall(b,53.132,56.123,2.781,bone)
  wall(b,56.089,59.42,2.794,bone,2.435,.458)
  wall(b,59.002,59.42,2.796,bone)
  gate(b,57.568,.298,2.91,2.154,0xe6c279,detail)
  b.add('wall',bone,59.283,.68,-2.108,.263,4.579,4.238)
  tiles(b,52.74,2.809,.459,13.731,5.272,.996,0xf1d299,detail)
  b.box(oxide,52.723,2.708,.343,13.681,.136,.129)
  if(!detail)return
  number(b,'44',54.834,2.219,.337,.239)
  damp(b,47.059,51.411,-.154,.886,0x6b6459)
  const stains=b.at(49.239,2.646,.018)
  for(let i=0;i<3;i++)stains.add('rainMarks',0x716d60,-1.407+i*1.411,-1.16+i*.127,0,1.449,2.414-i*.247,1,0,pi)
  damp(b,53.196,56.19,.023,.785,0x554b3e)
  b.box(0x40362c,55.012,.451,.031,.509,.432,.038)
  for(let i=-2;i<=2;i++){
    b.box(0xb39868,55.012+i*.108,.46,.067,.019,.462,.022)
    b.box(0xb39868,55.012,.463+i*.094,.069,.501,.019,.022)
  }
  b.box(ink,52.226,1.686,-1.539,.327,.135,.127)
}

function roundTop(b:Batch,x:number,y:number,w:number,h:number,frame:number){
  b.add('window',0x57514a,x,y,.024,w,h,.084)
  b.add('disk',0x343431,x,y+h/2,.016,w,.467,1)
  b.add('arch',frame,x,y+h/2,.093,w+.148,.537,.783)
  for(const i of [-1,0,1])b.box(frame,x+i*w/2,y,.099,.059,h+.128,.087)
  for(const s of [-1,1])b.box(frame,x,y+s*h/2,.102,w,.057,.072)
}

export function roseVeranda(batch:Batch,ground:Ground,detail:boolean){
  const b=level(batch,ground,64.582),rose=0xc77c65
  b.add('wall',rose,64.755,.865,-9.08,10.672,4.686,10.468)
  b.add('wall',rose,62.377,.696,-16.52,5.914,4.254,4.479)
  tiles(b,64.69,3.078,-3.258,10.871,6.201,1.354,0xac6249,detail)
  tiles(b.at(64.69,0,-14.636,pi),0,3.027,0,10.861,5.314,1.414,clay,false)
  b.add('wall',rose,59.55,.842,-2.042,.273,4.895,4.074)
  tiles(b.at(63.628,2.57,-2.326,pi/2),0,0,0,5.43,4.22,1.203,clay,detail)
  b.box(oxide,63.562,2.496,-2.317,.115,.097,5.491)
  for(const x of [63.342,68.237])b.add('fieldstone',0xfef3df,x,1.063,-.179,.181,3.091,.23)
  b.box(0xe2c8ac,64.884,-.221,-1.893,10.203,.645,3.86)
  const facade=b.at(0,0,-3.843)
  roundTop(facade,64.448,1.183,1.158,2.112,ivory)
  for(const x of [66.434,68.483])roundTop(facade,x,1.639,1.031,1.122,ivory)
  const steel=0xf2ead9
  for(let i=0,n=detail?64:31;i<=n;i++){
    const x=59.61+i*10.401/n
    b.add('post',steel,x,1.181+(x-64.5)*.032,-.046,.037,2.238,.037)
  }
  for(const y of [.122,1.888,2.222])b.box(steel,64.814,y,-.038,10.426,.052,.071,0,.032)
  if(!detail)return
  b.box(0xf5ecd7,64.969,1.549,.015,1.153,.668,.047)
  b.letters('ALUGA-SE',0x393536,65.08,1.61,.043,.854,.229)
  b.box(0xb43e2e,64.535,1.552,.044,.191,.559,.015)
  for(const x of [68.674,69.321])b.add('tuft',0x507039,x,.161,-.694,.689,.783,.651,x)
}

function crossPanel(b:Batch,x:number,y:number,z:number,w:number,h:number){
  for(const s of [-1,1])b.box(ink,x,y,z,.027,Math.hypot(w,h),.027,0,s*Math.atan2(w,h))
}

export function blueBalcony(batch:Batch,ground:Ground,detail:boolean){
  const b=level(batch,ground,73.681),blue=0x879ec5
  b.add('wall',blue,73.912,1.914,-6.116,7.644,7.399,12.224)
  gable(b.at(70.09,0,-6.115,-pi/2),0,5.586,0,12.233,7.644,.872,0x7e4835,detail)
  for(const [x,w] of [[72.046,1.766],[75.864,1.218]]){
    b.box(0x1f2324,x,1.259,.021,w+.132,2.19,.051)
    b.add('window',0x474445,x,1.354,.059,w,1.774,.046)
    b.box(0x424347,x,.523,.09,w,.667,.052)
    if(detail)for(const s of [-1,1]){
      crossPanel(b,x+s*w/4,1.528,.109,w/2,1.366)
      crossPanel(b,x+s*w/4,1.528,.113,w/2,.704)
    }
  }
  roundTop(b,72.063,4.302,1.055,1.094,ink)
  roundTop(b,75.829,3.882,1.279,1.936,ink)
  for(const s of [-1,1])b.add('wood',0x433231,72.066+s*.704,4.327,.31,.537,1.224,.054,s*1.082)
  b.add('fieldstone',0xfdeacc,72.066,3.602,.176,1.303,.268,.376)
  for(const x of [74.421,77.343])b.add('fieldstone',0xc7c2b4,x,1.109,.032,.716,2.594,.149)
  b.add('wall',blue,75.841,2.868,.523,3.562,.192,1.095)
  b.box(ink,75.841,3.894,1.041,3.575,.041,.047)
  for(const s of [-1,1])b.box(ink,75.841+s*1.738,3.894,.519,.047,.041,1.061)
  for(let i=0;i<=4;i++){
    const x=74.096+i*.871
    b.box(ink,x,3.421,1.042,.039,.948,.039)
    if(i<4)crossPanel(b,x+.436,3.421,1.036,.871,.955)
  }
  // Low masonry and a timber gate end before the open strip at JK.
  b.add('wall',0x9e9e8e,79.083,.716,-.117,2.699,3.033,.25)
  b.add('wood',0xbeb5a5,82.217,.906,-.122,3.637,2.709,.128)
  for(const x of [80.46,82.212,84.007])b.box(0x887d6e,x,1.205,-.01,.114,2.29,.13)
  for(const y of [.582,1.457,2.207])b.box(0x8c857d,82.229,y,-.01,3.584,.1,.087)
  if(!detail)return
  for(const dx of [-.287,.271])b.box(ink,72.051+dx,4.306,.112,.038,1.114,.051)
  for(const dy of [-.231,.104,.46])b.box(ink,72.051,4.301+dy,.113,1.056,.038,.044)
  number(b,'18',76.853,1.992,.221,.172,.046)
  for(const x of [70.677,73.506,74.612,77.035])b.box(ink,x,x<74?2.112:4.601,.083,.114,.136,.141)
  for(const s of [-1,1])for(let i=0;i<23;i++)
    b.box(0x333337,75.849+s*.243,3.061+i*.079,.137,.442,.066,.08,0,0,-.182)
  b.box(0x393329,73.656,1.581,.036,.294,.097,.074)
  b.add('pot',0x904c31,74.367,3.032,.77,.207,.246,.203)
  b.add('tuft',0x5b7c34,74.377,3.137,.771,.434,.56,.37)
}
