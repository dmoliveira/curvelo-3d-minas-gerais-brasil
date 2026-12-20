import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'

const milk=0xfcfcf6,shade=0xbfbeb5,iron=0x353438
const pale=0xf0dfae,orange=0xd45c28,green=0x196043

export function shutter(b:Batch,w:number,height:number,color:number,close:boolean){
  b.box(iron,0,height*.5-.09,.089,w+.131,height+.225,.134)
  b.box(color,0,height*.5-.09,.169,w,height+.124,.063)
  if(close)for(let i=0;i<height/.122;i++)b.box(0x686960,0,i*.122,.208,w,.013,.034)
  b.box(iron,0,.081,.217,w,.066,.049)
}

function planter(b:Batch,x:number){
  const pot=b.at(x,0,.599)
  pot.add('post',0xb9aea0,0,.245,0,.431,.548,.431)
  pot.add('post',milk,0,.497,0,.467,.083,.467)
  for(let i=0;i<8;i++){
    const sprout=pot.at(0,.511,0,i*2.411)
    sprout.add('blade',i%2?0x3c622d:0x70823d,.164,.327,0,.163,.927,.139,0,-.411)
  }
}

// The clipped corner is a real wall of the plan. Wrap the overhangs
// over all three faces but keep the blue fabric on Fleury.
export function whiteCorner(b:Batch,w:number,h:number,edge:number,close:boolean,ground:Ground){
  const side=edge===6,left=-w/2
  const span=w+(edge===5?1.066:.627)
  b.box(0x707479,0,.033,.095,w,.427,.174)
  b.box(milk,0,2.914,.556,span,.183,1.274)
  b.box(milk,0,4.058,.31,w+.383,1.053,.748)
  b.box(0xe6e3dc,0,5.389,.282,w+.331,1.637,.604)
  if(close)for(let i=1;i<13;i++)b.box(0xc8c9c2,0,4.579+i*.122,.589,w+.293,.014,.022)
  b.box(milk,0,h-.331,.504,span,.653,1.19)
  if(edge===5)return
  for(let j=0;j<(side?3:1);j++){
    const x=left+(side?4.785:3.989)+j*5.533
    b.box(iron,x,5.461,.606,3.68,1.374,.087)
    for(let i=-1;i<=1;i++){
      b.add('window',0x37454d,x+i*1.136,5.43,.656,1.064,1.188,.05)
      b.box(shade,x+.561+i*1.136,5.43,.713,.047,1.28,.065)
    }
    for(const s of [-1,1])b.box(iron,x+s*2.284,5.819,.61,.454,.548,.099)
  }
  if(side){
    for(const x of [left+2.591,left+5.648]){
      shutter(atGrade(b,x,ground),2.622,2.688,0xaaaead,close)
      b.box(0xb4b3ae,x,3.203,.054,2.313,.269,.048)
    }
    b.box(0x334f9c,left+4.22,2.759,1.348,8.157,.119,.517,0,0,.373)
    b.box(0x27418d,left+4.22,2.611,1.587,8.157,.146,.059)
    b.add('window',0x5b5c53,left+8.459,1.372,.167,1.164,2.891,.187)
    for(let j=0;j<2;j++){
      const unit=atGrade(b,left+11.691+j*2.222,ground)
      unit.box(0x974029,0,1.394,.117,2.173,3.147,.193)
      unit.add('wood',0x532d22,0,1.385,.25,1.539,2.876,.119)
    }
  }else{
    const store=atGrade(b,left+2.43,ground)
    store.box(orange,0,1.438,.144,4.835,3.13,.244)
    store.add('window',0x23201d,0,1.148,.32,4.274,2.522,.094)
    store.box(orange,0,2.912,.776,4.845,.164,1.693)
    store.box(0x582717,0,2.778,1.338,4.522,.137,.209)
    for(const s of [-1,1])planter(store,s*2.11)
    shutter(atGrade(b,w*.305,ground),2.343,2.656,0xadafa9,close)
  }
}

function produceBins(b:Batch,x:number,close:boolean){
  const display=b.at(x,0,.585)
  display.box(0xb8b8a6,0,.364,0,1.937,.801,.882)
  display.box(milk,0,.755,0,1.969,.078,.945)
  for(let i=0;i<3;i++){
    const tray=display.at((i-1)*.626,0,0)
    tray.add('wood',0x714131,0,.827,0,.609,.139,.862)
    const color=[0xe59122,0x83a542,0xc0341c][x<0?i:2-i]
    if(close)for(let j=0;j<15;j++)
      tray.add('produce',color,(j%3-1)*.171,.964+.025*(j%2),Math.floor(j/3)*.148-.308,.179,.197,.18)
    else tray.add('body',color,0,.935,0,.578,.218,.74)
  }
}

export function grocer(b:Batch,w:number,h:number,close:boolean){
  b.box(0xd6be9c,0,3.631,.112,w,1.116,.187)
  for(const s of [-1,1]){
    produceBins(b,s*w*.299,close)
    b.box(milk,s*(w/2-.218),1.51,.194,.434,3.178,.311)
  }
  b.box(milk,0,1.598,.235,.232,3.346,.298)
  b.box(0xf2b053,0,3.416,.333,w,.889,.214)
  b.letters('Sacolão Santo Antônio',green,.114,3.431,.464,w-.628,.652)
  b.box(0x8f897b,0,3.878,1.039,w+.18,.127,2.37,0,0,.041)
  if(close)for(let j=-11;j<=11;j++)b.box(shade,j*w/23,3.937,1.021,.059,.047,2.38,0,0,.041)
  for(let i=0;i<2;i++){
    const y=4.103+i*2.953
    const width=w*(i?.761:.984)
    b.box(0xf1ecd5,0,y,.497,width+.128,.196,1.253)
    for(const s of [-1,1]){
      b.add('window',0x427768,s*w*.191,y+1.116,.153,w*.214,2.172,.124)
      b.add('glass',0x86dbb4,s*width*.251,y+.637,1.066,width*.491,1.012,.07)
      b.add('glass',0x94d7bb,s*(width/2-.05),y+.637,.526,.058,1.024,1.049)
    }
    for(let i=-2;i<=2;i++)b.box(milk,i*width*.245,y+.618,1.122,.055,1.051,.046)
    b.box(milk,0,y+1.163,1.119,width,.087,.097)
    b.box(milk,0,y+2.843,.311,w,.239,.791)
  }
  // Light metal rooftop canopy, carried by posts well above the parapet.
  b.box(pale,0,h+.416,-.159,w,.869,.244)
  for(const x of [-w*.449,w*.449])for(const z of [-.12,-6.392])
    b.box(0x665e53,x,h+1.185,z,.164,2.713,.149)
  b.box(0x898778,0,h+2.591,-3.108,w+.499,.131,8.111)
  if(close)for(let i=-6;i<=6;i++)b.box(0x514e45,i*w/13,h+2.498,-3.108,.068,.094,8.077)
}

export function cornerBar(b:Batch,w:number,h:number,edge:number,close:boolean,ground:Ground){
  const clay=0xa56640
  b.add('wood',0x573e2b,0,h-.055,.178,w+.213,.17,.574)
  b.add('roof',0xb56343,0,h+.008,.294,w+.229,.107,.601,0,0,.29)
  if(edge===3){
    b.add('wall',clay,0,.619,.089,w,1.718,.169)
    for(let i=0;i<5;i++){
      const bay=atGrade(b,w/2-1.661-i*2.951,ground)
      const tall=i===0||i===4
      bay.box(0xd7c9b2,0,tall?1.517:2.203,.136,1.395,tall?3.242:1.954,.177)
      bay.add('window',0x272622,0,tall?1.428:2.171,.263,1.116,tall?2.938:1.798,.099)
      if(close&&tall)for(let j=-3;j<=3;j++)bay.box(iron,j*.14,1.44,.344,.031,2.946,.043)
    }
    return
  }
  for(const x of [-w/2+.387,0,w/2-.387])b.box(clay,x,.593,.318,x?.782:.859,1.722,.098)
  b.box(green,0,3.258,.839,w+.142,.115,1.833,0,0,.113)
  for(let j=0;j<22;j++){
    const x=w*((j+.5)/22-.5)
    b.box(green,x,3.055,1.729,w/22,.214,.064)
    b.add('fanlight',green,x,2.962,1.758,w/22,.216,1,0,Math.PI)
  }
  if(close){
    for(const s of [-1,1]){
      const display=b.at(s*1.479,0,-2.379)
      display.box(0xf5eee1,0,.611,0,1.674,1.093,.557)
      display.add('glass',0xa1c7b8,0,.875,.291,1.513,.408,.046)
      display.box(iron,0,1.093,.314,1.689,.066,.051)
    }
  }
}

export function lowShops(b:Batch,w:number,h:number,close:boolean){
  const span=w*.391
  shutter(b.at(-w*.255,0,0),span*.79,2.876,0x85877a,close)
  shutter(b.at(w*.16,0,0),span,2.876,0x8b8a84,close)
  b.add('wood',0x572f26,w*.422,1.495,.106,.708,3.199,.163)
  b.add('wood',0x4c392c,0,h-.082,.305,w+.113,.174,.697)
  b.box(0xd4c6b1,0,3.352,.954,w,.112,1.996,0,0,.126)
  if(close)for(let i=0;i<24;i++)b.box(0xbfb3a1,w*((i+.5)/24-.5),3.359,.989,.063,.145,2.021,0,0,.126)
}
