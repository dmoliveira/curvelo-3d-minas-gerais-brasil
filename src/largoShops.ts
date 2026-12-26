import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {largo} from './largoPlan'
import {damp,ivory,number,tiles,wall} from './miltonDetails'
import {shutter} from './daviHouses'
import {platesPanel} from './jkBlock'

const coral=0xffaa73,azure=0x447fd7,white=0xf5f3e9,timber=0x663e26,ink=0x333135,pi=Math.PI
function highLight(b:Batch,x:number,y:number,w:number,h:number,n:number,detail:boolean){
  b.box(0x59392a,x,y,.012,w+.068,h+.072,.066)
  b.add('window',0x776e64,x,y,.051,w,h,.056)
  if(!detail)return
  for(let i=1;i<n;i++)b.box(0xae9071,x+w*(i/n-.5),y,.087,.018,h,.025)
  b.box(0xae9071,x,y,.087,w,.018,.026)
}

function bays(b:Batch,detail:boolean){
  const shutterBay=35.354,door=40.989
  wall(b,33.885,34.246,3.838,coral)
  wall(b,34.246,36.462,3.838,coral,2.584)
  wall(b,36.462,38.148,3.838,coral)
  wall(b,38.148,40.316,3.838,coral,2.586)
  wall(b,40.316,41.76,3.838,coral)
  shutter(b,shutterBay,.297,2.225,2.297,0xc7c3bc,detail)
  shutter(b,39.232,2.321,2.179,.281,0xb8b5b6,detail,true)
  b.box(0xb8b4a6,39.232,-.621,-2.302,2.175,1.804,4.619)
  b.box(0xddc6a2,39.232,.309,-2.14,2.195,.041,4.562)
  for(const x of [38.039,40.426])b.add('wall',0xf5e7ce,x,1.144,-2.298,.209,3.039,4.565)
  b.add('wall',0xd4c7a4,39.232,1.264,-4.636,2.327,3.282,.177)
  b.box(0x917567,39.232,2.734,-2.35,2.21,.119,4.69)
  b.box(0x73493b,39.232,.789,-4.183,2.04,.961,.529)
  b.add('wood',0xca9b68,39.232,1.285,-4.172,2.169,.079,.694)
  b.box(0x687a68,39.41,1.879,-4.495,1.24,.672,.077)
  if(detail){
    // The only interior shown is an interpretation of the visible
    // service recess. Nothing extends behind the counter or upstairs.
    for(let j=0;j<9;j++)b.box(0xad9d85,39.233,.332,-.44*j,2.177,.006,.011)
    for(const x of [38.564,38.998,39.432,39.866])b.box(0xb9a48b,x,.332,-1.78,.011,.006,3.667)
    for(const x of [38.17,40.294]){
      b.add('wood',0x907057,x,.412,-2.134,.037,.149,4.127)
      b.box(0xeee4ce,x,2.616,-2.118,.093,.126,4.11)
    }
    for(const z of [-.876,-2.712]){
      b.box(ink,39.237,2.648,z,.733,.085,.167)
      b.add('light',0xffedcc,39.237,2.583,z,.653,.034,.129)
    }
    b.box(0xefe9d3,38.587,1.313,-4.167,.424,.052,.268)
    b.add('post',0x9a5236,39.906,1.39,-4.16,.196,.19,.194)
    b.add('tuft',0x49864a,39.906,1.484,-4.16,.491,.467,.457)
    b.add('ring',0x523e2e,38.857,2.185,-4.479,.293,.294,.056)
    b.add('disk',0xf8ecd3,38.857,2.185,-4.461,.265,.265,1)
    b.box(ink,38.888,2.197,-4.454,.073,.015,.004,0,.38)
    b.box(ink,38.842,2.143,-4.454,.011,.114,.004,0,-.309)
  }
  for(const x of [35.343,39.232])highLight(b,x,3.179,2.124,.324,11,detail)
  b.box(white,door,1.929,.03,.994,3.082,.054)
  for(const y of [2.339,3.184]){
    b.box(ink,door,y,.068,.88,.379,.048)
    for(let i=0;i<6;i++)b.box(white,door,y+.161-i*.066,.105,.909,.029,.026)
  }
  b.box(0x937866,door-.372,1.191,.124,.029,.877,.046)
  for(const y of [1.387,.966])b.box(0x796556,door,y,.061,.94,.011,.017)
  for(const [x,h] of [[36.79,.361],[37.19,.523],[45.284,.504]]){
    b.box(0xebece7,x,1.562,.067,.314,h,.11)
    b.box(0x42464b,x,1.644,.128,.128,.133,.019)
  }
  number(b,'137',37.103,2.419,.286,.168,0)
  number(b,'149',45.13,2.677,.298,.167,.296)
  wall(b,41.76,42.349,3.664,azure)
  wall(b,42.349,44.571,3.664,azure,2.552)
  wall(b,44.571,45.435,3.664,azure)
  shutter(b,43.46,.292,2.237,2.271,0x39383a,detail)
  platesPanel(b.at(43.579,3.737,.119))
}

function balcony(b:Batch,detail:boolean){
  b.add('wall',white,39.654,5.111,-6.108,11.55,3.132,12.354)
  b.box(white,37.802,3.669,.551,7.929,.176,1.396)
  for(const x of [33.952,37.843,41.612]){
    b.box(timber,x,4.983,1.113,.143,2.838,.144)
    b.box(white,x,3.464,.529,.221,.315,1.372)
  }
  for(const x of [35.874,39.769]){
    b.add('wood',timber,x,4.938,.102,2.344,2.327,.075)
    for(const s of [-3,-1,1,3])b.add('window',0x4e4642,x+s*.273,5.067,.167,.492,1.752,.067)
  }
  highLight(b,43.358,5.211,1.81,1.364,4,detail)
  // The panels are frosted glass with a timber border on all sides.
  for(let i=0;i<4;i++){
    const x=34.909+i*1.922
    b.add('balcony',0xedffff,x,4.186,1.097,1.885,.719,.048)
    b.box(0xe5f5ed,x,4.183,1.057,1.873,.721,.042)
    b.add('wood',timber,x-.949,4.172,1.122,.091,.88,.094)
  }
  for(const x of [33.95,41.605]){
    b.add('glass',0xc7e0d8,x,4.188,.593,.064,.72,1.014)
    for(const y of [3.812,4.584])b.box(timber,x,y,.609,.093,.079,1.132)
  }
  for(const y of [3.812,4.584])b.box(timber,37.793,y,1.138,7.815,.088,.097)
  b.box(timber,37.775,6.215,1.129,8.149,.129,.144)
  tiles(b,37.781,6.127,1.755,8.754,2.024,.542,ivory,detail)
  if(detail)for(let i=0;i<16;i++)b.box(timber,33.573+i*.565,6.254,.794,.043,.072,1.889,0,0,.268)
  tiles(b,39.66,6.506,.776,12.834,6.943,1.424,ivory,detail)
  tiles(b.at(39.66,0,-12.884,pi),0,6.502,.214,12.834,6.941,1.428,ivory,detail)
  b.add('post',ivory,39.66,7.998,-6.172,.207,12.932,.207,0,pi/2)
  for(const s of [-1,1]){
    const p=b.at(39.66+s*5.751,0,-6.175,s*pi/2)
    p.add('gable',white,0,7.154,0,12.362,1.426,.088)
  }
}

// Public face of the narrow outside stair and its sign on the return.
function stair(b:Batch,detail:boolean){
  const p=b.at(45.435,0,0,pi/2)
  p.letters('ESTAMPADORA DE PLACAS',ink,2.695,6.081,.029,5.116,.651)
  p.letters('AUTOMOTIVAS',ink,2.695,5.494,.029,3.894,.653)
  p.letters('SÃO GERALDO',0xad4937,2.695,4.812,.029,3.412,.597)
  for(const x of [8.426,11.012])highLight(p,x,4.872,1.427,1.049,3,detail)
  highLight(p,6.153,4.771,1.046,2.13,2,detail)
  const metal=0x56493d
  for(let j=0;j<13;j++)p.box(metal,2.49+j*.263,.52+j*.244,.634,.297,.082,1.03)
  p.box(metal,6.041,3.49,.646,.956,.134,1.066)
  for(const x of [5.65,6.47])for(const z of [.127,1.139])p.box(metal,x,1.919,z,.082,4.919,.082)
  for(const y of [1.965,2.576,2.997])p.box(metal,4.069,y,1.127,4.714,.063,.054,0,.746)
  if(!detail)return
  p.box(0xadb0af,1.229,2.91,.277,1.007,.624,.479)
  p.add('disk',ink,1.435,2.915,.533,.527,.527,1)
  p.add('ring',0x8f918d,1.435,2.915,.547,.447,.447,.078)
  for(let i=0;i<5;i++)p.box(metal,5.996,3.664+i*.193,1.137,1.008,.024,.037)
}

export function platesShop(batch:Batch,ground:Ground,detail:boolean){
  const k=ground(...largo.world(39.264,.031))
  const b=batch.at(largo.east,k,largo.south,largo.yaw)
  b.add('wall',0xc2bdb3,39.648,1.124,-8.478,11.565,5.626,7.741)
  b.add('wall',0xe1dccc,35.982,1.033,-2.376,4.147,5.36,4.053)
  b.add('wall',0xd3cbb9,42.887,1.034,-2.378,5.082,5.33,4.067)
  b.add('wall',0xc5baab,37.892,1.289,-16.437,5.458,6.511,8.122)
  tiles(b,37.894,4.496,-12.16,5.827,8.427,.434,0xb9744c,false)
  b.transform.elements[5]*=1.062
  bays(b,detail)
  balcony(b,detail)
  stair(b,detail)
  damp(b,41.76,42.298,.125,.526)
}
