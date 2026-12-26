import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {davi,homes,milton,wall130} from './miltonPlan'
import {clay,coping,damp,gate,gable,ivory,lime,number,oxide,pearl,tiles,wall} from './miltonDetails'

const pi=Math.PI

export function featherPalm(b:Batch,h:number,seed:number){
  const thin=h>6
  const scale=thin?1.08:Math.min(.681,h*.183),diameter=thin?.329:Math.min(.367,h*.081)
  b.add('trunk',0x746751,0,h/2,0,diameter,h,diameter)
  for(let i=1;i<=h*3;i++){
    const d=thin?.328-.125*i/(h*3):diameter*(1-.31*i/(h*3))
    b.add('post',0x827462,0,i/3,0,d,.056,d)
  }
  for(let i=0;i<20;i++)
    b.add('frond',[0x547739,0x6c8d39,0x405c32][i%3],0,h,0,scale,scale,scale,i*2.4+seed,.028+1.324*(i/20)**2,.17*Math.cos(i*2.9))
}

// One uninterrupted red roof above a lower garden wall and a pair of
// higher gate bays. Keep the garage sill level as the street climbs.
export function avenue130(batch:Batch,ground:Ground,detail:boolean){
  const {left,door,garage,right}=wall130
  const base=ground(...homes.world(door,0)),b=batch.at(homes.east,base,homes.south,homes.yaw)
  const high=3.238,garden=2.821,entry=.204,sill=.656
  const stucco=0xf2f5f9,enamel=0xe7e9e4
  wall(b,left,-11.01,garden,stucco)
  wall(b,-11.01,door-.441,high,stucco)
  wall(b,door+.441,garage-1.31,high,stucco)
  wall(b,garage+1.31,right,high,stucco)
  wall(b,door-.441,door+.441,high,stucco,entry+2.231)
  wall(b,garage-1.31,garage+1.31,high,stucco,sill+2.1)
  gate(b,door,entry,.887,2.231,enamel,detail)
  gate(b,garage,sill,2.629,2.103,enamel,detail)
  b.box(0xdfd8c6,garage,sill+2.187,-.029,2.819,.147,.204)
  b.box(0x9a7758,garage,sill-.041,.016,2.61,.067,.143)
  coping(b,left,-11.01,garden,detail)
  coping(b,-11.01,right,high,detail)
  number(b,'130',-9.31,2.774,.485,.281,.48)
  if(detail){
    b.box(0xd5cdbc,-11.432,1.316,.032,.388,.137,.054)
    b.box(0x706251,-11.432,1.337,.066,.331,.019,.037)
    damp(b,left,door-.45,-.028,1.016,0x928e65)
    damp(b,left,door-.45,-.041,.424,0x768054)
    b.box(0xa57c62,-14.872,.481,.014,.201,.286,.033)
    b.box(0xc3b3a1,-14.872,.485,.038,.157,.257,.016)
    b.add('post',0x625047,-8.542,1.214,.038,.044,.115,.047,0,0,pi/2)
    damp(b,door+.46,garage-1.33,.089,.82)
    const patch=b.at(-11.66,.344,.016)
    for(let i=0;i<8;i++)patch.add('disk',i%2?0x967258:0x895f45,Math.cos(i*3.45)*.136,.089*Math.sin(i*5),.001*i,.177,.172,1,0,i)
  }
  // The palm rises in the recess at the west end of the veranda. Behind
  // it the roof narrows to the long, deeper wing in the roof survey.
  wall(b.at(0,0,-3.61),-13.65,-3.41,3.247,0xe7dbbd,-.66,8.3)
  wall(b.at(0,0,-11.9),-13.15,-3.64,3.334,0xf9eee1,-1.35,14.91)
  gable(b,-8.395,3.32,-9.53,9.61,17.47,1.592,clay,false)
  b.add('wall',0xe7ddcd,-6.471,2.62,-9.851,6.219,4.79,2.083)
  tiles(b,-8.64,3.592,-1.023,10.353,5.252,1.47,clay,detail)
  tiles(b.at(-8.64,0,-11.526,pi),0,3.592,0,10.353,5.252,1.47,clay,false)
  b.add('post',0xb76341,-8.64,5.139,-6.274,.185,10.428,.185,0,pi/2)
  b.box(0x9d9d93,-8.64,3.531,-1.035,10.43,.082,.094)
  for(const x of [-13.16,-8.67,-3.79])b.box(oxide,x,1.77,-1.259,.119,3.619,.119)
  featherPalm(b.at(-11.936,-.095,-.599),8.347,1.12)
  if(detail)featherPalm(b.at(-13.861,-.06,-2.12),3.18,2.47)
}

function whiteDoor(b:Batch,detail:boolean){
  // Deep square reveal with a narrow leaf on the left. The lintel and
  // two slender shadow lines turn the corner above the recess.
  const w=2.566,h=2.287
  wall(b,0,w,2.693,lime,h,.168)
  wall(b.at(0,0,-1.096),-.081,w+.081,2.771,0xe5dfd6)
  for(const x of [-.067,w+.067])
    b.add('wall',pearl,x,.984,-.543,.164,2.963,1.129)
  b.box(0x776c5e,w/2,-.371,-.486,w,.74,1.141)
  b.box(pearl,w/2-.034,h+.028,-.061,w+.423,.148,.251)
  b.box(0xe3dbd0,w/2-.019,h+.151,-.007,w+.633,.094,.243)
  b.box(0xf2ede5,w/2,h-.011,-.498,w,.053,1.044)
  b.box(0x756b5b,w/2,.011,-.552,w,.039,1.105)
  b.box(0xcec7b5,.889,1.12,-1.051,.886,2.239,.085)
  b.box(lime,.889,1.132,-.991,.809,2.217,.088)
  b.add('window',0x887861,.889,1.765,-.941,.61,.597,.061)
  if(!detail)return
  for(let i=-5;i<=5;i++){
    b.box(0xc6c2b6,.889+i*.055,1.765,-.904,.014,.603,.019)
    b.box(0xc7c1b4,.889,1.765+i*.055,-.896,.603,.011,.014)
  }
  for(const x of [.639,.805,.971,1.137]){
    b.box(0xbeb8ab,x,.75,-.943,.036,1.222,.032)
    b.box(lime,x+.02,.75,-.923,.024,1.209,.023)
  }
  b.add('brass',0x827d6e,.543,.978,-.92,.056,.139,.073)
  b.add('disk',0xdeb978,.543,.989,-.873,.047,.047,1)
  b.box(0x655b4b,.191,1.662,-1.039,.147,.202,.121)
  for(let i=0;i<6;i++)b.box(0xbbb4a5,.191,1.627+i*.019,-.971,.119,.006,.013)
}

export function forkHouse(batch:Batch,ground:Ground,detail:boolean){
  const base=ground(...milton.world(0,0))
  const b=batch.at(homes.east,base,homes.south,homes.yaw)
  const garage=-.778,lower=.23,top=3.373
  wall(b,wall130.right,garage-1.559,top,pearl)
  wall(b,garage+1.559,4.18,top,pearl)
  wall(b,garage-1.559,garage+1.559,top,pearl,lower+2.088)
  gate(b,garage,lower,3.131,2.096,0xf8f9f4,detail,true)
  b.box(0xf4ebdb,.51,top,-.071,7.354,.132,.324)
  b.box(0xc5bcad,garage,lower+2.123,-.041,3.34,.081,.123)
  if(detail){
    b.add('post',0x3d4141,8.136,.574,-.072,.062,.134,.063,0,0,pi/2)
    b.box(0x60534b,-2.763,1.636,.027,.168,.177,.078)
    b.box(0xdfd1bf,-2.763,1.636,.068,.114,.114,.021)
    b.box(0x514539,-2.763,1.637,.086,.086,.093,.035)
    b.box(0x979990,1.468,.914,.014,.504,.338,.033)
    b.box(0x4b5256,1.468,.914,.033,.425,.269,.019)
    for(let j=-6;j<=6;j++)b.box(0xa6a69a,1.468+j*.032,.914,.044,.013,.267,.012)
    b.add('wall',0x9f9686,wall130.right+.072,1.368,-.062,.164,3.609,.263)
    b.add('post',0x54504a,-2.879,3.631,-.27,.073,2.196,.073)
    damp(b,1.151,4.17,-.092,.629)
  }
  // The wall turns twice before the entrance. A cap steps up beyond
  // the garage. Its last bay runs parallel to Rua Davi.
  const span=b.at(4.149,0,0,.013)
  wall(span,0,6.83,3.467,lime)
  span.box(pearl,3.415,3.457,-.087,6.839,.14,.342)
  span.box(0xbfb6a7,3.415,3.36,-.117,6.819,.054,.254)
  const side=batch.at(davi.east,base,davi.south,davi.yaw)
  wall(side,0,1.489,3.528,lime)
  wall(side,4.055,4.724,3.528,lime)
  wall(side,4.724,10.945,3.412,lime)
  side.box(pearl,2.349,3.497,-.087,4.852,.139,.353)
  side.box(pearl,7.846,3.401,-.092,6.29,.163,.322)
  whiteDoor(side.at(1.489,.882,0),detail)
  number(side,'94',4.445,3.169,.242,.177,.426)
  tiles(side,1.943,3.522,.119,4.832,2.415,.566,ivory,detail)
  side.box(0xb1a692,1.943,3.501,-.991,4.814,.101,2.193)
  if(detail){
    // Small circular plate to the left, clear of the two lintel steps.
    side.add('disk',0x666453,.903,3.103,.018,.353,.353,1)
    side.add('disk',0xeeeae1,.903,3.103,.023,.327,.327,1)
    side.box(0x4a5865,.903,3.189,.028,.263,.068,.015)
    side.box(0x6b6756,.903,3.084,.028,.207,.036,.012)
    side.box(0xbab5a9,1.181,3.953,-2.478,3.752,.147,.231)
    side.box(0xe3e1da,2.124,4.229,-2.719,4.497,.107,.219)
    side.add('post',0x8e8a77,4.041,3.947,-2.311,.024,.741,.025)
  }
  // The white gable runs across the terrace. Preserve the gap under it
  // and the square projection that rises above the garage wall.
  side.add('wall',0xafa99b,2.243,3.412,-4.28,4.754,2.166,3.228)
  const house=batch.at(milton.east,base,milton.south,milton.yaw).at(14.212,.312,-23.69,pi/2+.103)
  wall(house,-6.17,6.24,4.867,0xf5f1e7,-1.982,15.15)
  gable(house,0,4.864,0,12.533,15.243,2.136,ivory,detail)
  b.add('wall',lime,3.284,3.092,-5.404,1.995,6.923,2.858)
  b.box(0xe3ded3,3.284,6.576,-5.404,2.08,.133,2.958)
  b.add('wall',pearl,3.137,2.26,-6.971,10.321,5.068,3.518)
  tiles(b,2.381,5.076,-3.369,6.912,3.404,.962,ivory,detail)
  b.box(0xebe8dc,2.381,4.992,-3.482,6.897,.136,.191)
  b.add('wall',0xd7cdbb,.744,3.691,-4.589,3.138,2.613,1.974)
  b.box(0x968872,.634,4.931,-3.588,3.116,.098,.164)
  if(detail){
    for(const x of [1.414,2.004,6.64])side.add('post',pearl,x,3.932,-2.628,.064,1.527,.064)
    featherPalm(side.at(8.692,.911,-2.41),3.375,2.52)
    featherPalm(side.at(10.298,.76,-3.753),3.748,4.47)
  }
}
