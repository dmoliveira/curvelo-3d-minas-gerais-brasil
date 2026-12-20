import {pi,type Batch,type Walls} from './kit'
import {cream,trim,wood,iron,sides} from './geraldoDetails'
import {chancelGarden} from './chancelGarden'
import {courtBenches,courtBins,courtWall,portal} from './plazaRows'
import type {Ground} from './landmarks'

const stone=0xc1bbb0,ivory=0xfff1cd

function rail(b:Batch,n:number){
  b.box(iron,0,1.091,0,n*.146,.038,.039)
  for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*.146
    b.add('post',iron,x,1.446,0,.022,1.134,.022)
    b.add('spire',iron,x,2.031,0,.044,.092,.044)
    if(i%2===0)b.add('arch',iron,x+.073,1.909,0,.163,.271,.29)
  }
}

function leaf(b:Batch){
  b.add('wood',wood,0,.562,0,1.228,1.036,.074)
  for(const s of sides)b.box(iron,s*.597,1.018,0,.05,1.974,.077)
  rail(b,8)
}

function arch(b:Batch){
  for(const s of sides){
    const post=b.at(s*1.426,0,0)
    post.box(trim,0,1.137,0,.384,2.332,.408)
    post.box(ivory,0,2.308,0,.487,.159,.512)
    post.box(cream,0,2.417,0,.414,.083,.445)
    post.box(trim,0,.441,0,.492,.893,.466)
  }
  // Solid semicircular voussoirs with a small projecting moulding.
  for(let i=0;i<32;i++){
    const a=pi*(i+.5)/32
    b.box(ivory,Math.cos(a)*1.41,2.412+Math.sin(a)*1.41,0,.341,.162,.331,0,a)
    b.box(cream,Math.cos(a)*1.513,2.412+Math.sin(a)*1.513,.172,.083,.156,.037,0,a)
  }
  b.add('arch',ivory,0,2.412,.173,3.111,3.111,1.098)
  b.add('wall',trim,1.944,.442,0,.821,.895,.312)
  b.box(ivory,1.944,.942,.019,.846,.148,.409)
  rail(b.at(1.944,0,0),6)
  leaf(b.at(-.628,0,0))
  leaf(b.at(1.226,0,0).at(0,0,0,1.747).at(.615,0,0))
}

function bench(b:Batch){
  for(const s of sides){
    b.add('marble',stone,.563*s,.233,0,.114,.472,.492)
    b.box(0x747371,.563*s,.572,-.214,.044,.539,.053,0,0,-.18)
  }
  b.add('marble',stone,0,.494,0,1.669,.088,.494)
  b.add('marble',stone,0,.879,-.244,1.641,.284,.071,0,0,-.118)
}

function bins(b:Batch){
  for(const s of sides){
    b.box(iron,.426*s,.551,0,.029,1.081,.03)
    b.box(iron,.426*s,.032,0,.039,.061,.348)
    const bin=b.at(.204*s,.766,0)
    const color=s<0?0xd63d2a:0x7e8281
    bin.add('body',color,0,0,0,.361,.543,.347)
    bin.add('ball',color,0,.245,0,.354,.348,.34)
    bin.add('disk',0x2c2926,0,.307,.157,.231,.126,1,0,0,-.456)
  }
  b.box(iron,0,.987,-.129,.865,.043,.052)
}

function noRight(b:Batch){
  b.add('post',iron,0,1.357,0,.064,2.762,.064)
  b.add('post',0x6a6963,0,2.617,0,.672,.055,.672,0,0,pi/2)
  b.add('disk',0xb9342c,0,2.617,.034,.676,.676,1)
  b.add('disk',ivory,0,2.617,.037,.546,.546,1)
  b.box(iron,-.078,2.585,.047,.052,.292,.013)
  b.box(iron,.018,2.708,.047,.224,.053,.014)
  b.add('gable',iron,.137,2.708,.051,.207,.096,.017,0,-pi/2)
  b.box(0xbb342c,0,2.617,.068,.062,.607,.014,0,.788)
}

export function secretariaCourt(batch:Batch,walls:Walls,ground:Ground,close:boolean){
  const [x,z]=portal.world(15.194,-5.466)
  const b=batch.at(x,ground(x,z),z,portal.yaw)
  arch(b)
  chancelGarden(b.at(-15.194,0,0),close)
  for(const [u,v,w,d,yaw] of courtWall)walls.add(...portal.world(u,v),w,d,portal.yaw+yaw)
  b.add('wall',cream,.444,2.551,-5.637,5.073,5.712,.246)
  b.add('wall',trim,.444,.411,-5.467,5.073,1.071,.141)
  b.box(ivory,.444,.954,-5.432,5.073,.071,.222)
  for(let i=0;i<2;i++){
    const bay=b.at(.925+i*1.37,1.681,-5.441)
    bay.add('wood',wood,0,0,0,1.187,3.413,.149)
    for(let j=0;j<6;j++)bay.box(0x734534,(j-2.5)*.194,0,.091,.157,3.268,.075)
  }
  for(const x of courtBenches)bench(b.at(x-15.194,0,.629))
  for(const x of courtBins)bins(b.at(x-15.194,0,.58))
  noRight(b.at(5.977-15.194,0,2.165,-pi*.5+.168))
  b.add('post',0x939188,8.522,4.71,2.148,.258,9.481,.258)
  b.add('post',ivory,8.522,.956,2.148,.268,1.962,.268)
  b.add('post',0x555855,8.522,8.934,3.452,.061,3.169,.061,0,0,1.06)
  b.add('body',0x626266,8.522,9.714,4.969,.474,.182,.829)
  b.add('light',0xe4dcc5,8.522,9.636,4.969,.401,.087,.72)
  for(const y of [7.416,7.846])b.add('ring',iron,8.493,y,2.398,.526,.526,.86)
}
