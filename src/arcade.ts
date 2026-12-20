import {random,type Batch,type Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'
import {car} from './motor'

const cream=0xf8f3e6,pale=0xe2e4d5,stone=0x8d9188,iron=0x373935,wood=0x684832
const clay=0xb97352,sides=[-1,1],pi=Math.PI

function windowBay(b:Batch,w:number,door=false){
  b.add('ogive',stone,0,1.773,.101,w+.262,2.783,.185)
  b.add('ogive',cream,0,1.733,.209,w+.181,2.72,.107)
  b.add('ogive',wood,0,1.741,.275,w,2.591,.076)
  b.add('ogive',0x384142,0,1.728,.324,w-.123,2.483,.046)
  b.box(wood,0,2.298,.39,w,.094,.128)
  b.box(wood,0,1.693,.388,.067,2.473,.098)
  for(let j=-3;j<=3;j++)b.box(iron,j*w*.113,1.477,.412,.026,1.638,.043)
  if(door){
    for(const s of sides){
      b.add('wood',wood,s*w*.25,1.271,.454,w*.467,2.026,.103)
      b.add('glass',0x526361,s*w*.25,1.686,.516,w*.354,.98,.062)
      b.add('wood',0x7d5741,s*w*.25,.733,.508,w*.333,.682,.052)
    }
  }else{
    b.box(pale,0,.663,.339,w+.123,.151,.458)
    b.box(cream,0,.38,.237,w+.024,.623,.366)
  }
}

// The porch on the left has paired pointed openings. The deeper end
// next to the driveway has an open arch on the front and on its return.
export function arcadeFront(b:Batch,w:number,h:number,close:boolean){
  const span=w/3,porch=2.873
  b.add('terracotta',0xcfa98a,0,.016,porch*.5,w,.427,porch+.216)
  b.box(pale,0,3.194,1.454,w,.146,3.214)
  for(let i=-1;i<=1;i++){
    const bay=b.at(span*i,0,0)
    windowBay(bay,i===1?1.714:2.014,i===1)
    bay.add('vault',stone,0,2.481,porch,span-.205,.626,.289)
    bay.add('vault',cream,0,2.541,porch+.036,span-.191,.654,.275)
    bay.add('wall',cream,-span*.5,1.607,porch,.217,3.424,.359)
    bay.box(pale,-span*.5,2.548,porch,.312,.146,.449)
    bay.add('roof',0xffdbb1,0,3.705,1.721,span+.037,.125,3.143,0,0,.333)
    if(close)for(let j=0;j<18;j++)
      bay.add('post',clay,span*((j+.5)/18-.5),3.235,3.213,.154,.213,.151,0,0,pi/2+.333)
  }
  for(const d of sides){
    const side=b.at(d*w/2,0,1.511,d*pi/2)
    side.add('vault',cream,0,2.452,0,2.716,.741,.245)
    side.box(cream,-1.345*d,1.599,0,.295,3.378,.235)
    side.add('gable',cream,.047,3.693,0,3.066,1.057,.132)
    side.box(stone,0,3.184,.128,3.147,.138,.142)
  }
  b.box(0xb0a997,0,3.11,3.084,w+.162,.188,.291)
  b.box(cream,0,3.052,3.198,w+.14,.062,.181)
  b.box(cream,0,h+.064,.189,w+.261,.194,.412)
  if(close){
    for(const d of sides)b.box(cream,span+d*.701,.101,3.206,.146,.304,.624)
    b.add('marble',0xd1b69e,span,.021,3.226,1.364,.198,.431)
    b.add('post',0x8f8068,span,2.996,1.636,.043,.326,.043)
    b.add('globe',0xffe6bc,span,2.866,1.636,.183,.231,.183)
  }
}

export function arcadeRear(b:Batch,w:number){
  const bay=b.at(w*.5-1.604,0,0)
  windowBay(bay,2.601,true)
  bay.box(stone,0,4.801,.044,2.668,1.772,.14)
  bay.add('window',0x5e625b,0,4.802,.128,2.464,1.529,.083)
  bay.box(cream,0,3.986,.201,2.951,.136,.424)
  for(let j=-3;j<4;j++)bay.box(iron,j*.342,4.81,.234,.038,1.674,.036)
}

export function arcadeGarden(batch:Batch,walls:Walls,walk:Surface,lawn:Surface,ground:Ground,close:boolean){
  const f=streetFrame(3636,0).frame
  const depth=5.052,left=-5.148,right=9.031,gate=2.672
  const b=batch.at(f.east,0,f.south,f.yaw)
  const level=(u:number,v:number)=>ground(...f.world(u,v))
  lawn.grid(...f.world(-1.43,3.467),7.224,3.53,f.yaw,-.013,ground,1.61)
  walk.grid(...f.world(3.292,3.426),1.549,3.311,f.yaw,.031,ground,1.241)
  walk.grid(...f.world(6.983,-.193),3.963,10.932,f.yaw,.014,ground,1.631)
  const x=(right+left)*.5
  walls.add(...f.world(x,depth),right-left,.122,f.yaw)
  for(const [a,c] of [[left,gate],[gate,4.508],[4.508,5.687],[5.687,right]]){
    const w=c-a,side=b.at((a+c)/2,level((a+c)/2,depth),depth)
    side.box(iron,-w/2,1.171,0,.081,2.633,.096)
    for(const h of [.328,1.039,2.095])side.box(iron,0,h,0,w,.044,.064)
    const n=Math.round(w/(close?.147:.243))
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,u=a+t*w
      const h=2.268+(a===gate||a>=5.68?.271*Math.sin(pi*t):.075*(i%2))
      const bar=b.at(u,level(u,depth),depth)
      bar.box(iron,0,h/2,0,.033,h,.037)
      if(close){
        bar.add('spire',iron,0,h+.085,0,.094,.158,.094)
        if(i%3===0)bar.box(iron,0,h-.062,0,.136,.024,.034)
      }
    }
  }
  b.box(iron,right,level(right,depth)+1.236,depth,.082,2.612,.124)
  const m=level(left,depth/2)
  b.add('wall',pale,left,m+1.942,depth/2,.227,4.66,depth)
  b.box(stone,left,m+4.309,depth/2,.276,.154,depth+.069)
  walls.add(...f.world(left,depth/2),.196,depth,f.yaw)
  walls.add(...f.world(right,.46),.154,9.156,f.yaw)
  b.add('wall',cream,right,level(right,.46)+.933,.46,.149,2.483,9.189)
  const covered=b.at(7.273,level(7.273,1.177)+.032,1.177,.012)
  car(covered,0xadada3,false)
  covered.add('body',0xccc5b6,0,1.183,-.262,1.843,.875,2.987,0,0,.065)
  covered.add('body',0xbbb7a8,0,.939,.759,1.867,.512,2.279,0,0,.131)
  // Separate clipped hedge outside the ironwork from the taller garden.
  const rng=random(3636)
  for(let i=0;i<23;i++){
    const u=left+.205+i*.332,y=level(u,depth)
    const h=.935+rng()*.208
    const plant=b.at(u,y,depth+.103,(rng()-.5)*.221)
    plant.box(0x364f2b,0,h*.448,0,.382,h*.944,.314)
    plant.add('ball',rng()<.47?0x46642e:0x537538,0,h*.848,.021,.521,.415+rng()*.187,.554)
    if(!close)continue
    for(let j=0;j<5;j++){
      const a=rng()-.5,k=rng()*.94
      const color=k>.715?0x729446:rng()>.57?0x4c7137:0x55783b
      plant.add('leaf',color,.28*a,.197+h*.774*k,.206+rng()*.064,.436+rng()*.243,
        .468+rng()*.275,1,a*1.46,rng()*2.34,-.323)
      if(rng()<.38)plant.add('blade',0xa49c51,.301*a,.423,.303,.049,.561+rng()*.407,.039,
        a*.791,(rng()-.5)*.59,.088)
    }
  }
  for(const u of [-4,1.77,4.736]){
    const plant=b.at(u,level(u,4.231),4.231)
    plant.add('trunk',wood,0,1.161,0,.089,2.494,.089)
    for(let j=0;j<8;j++)plant.add('frond',j%2?0x68913b:0x97ab53,0,2.379,0,.148,.191,.126,2.431*j,j*.074)
  }
}
