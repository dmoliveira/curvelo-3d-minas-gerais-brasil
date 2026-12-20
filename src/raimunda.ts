import type {Batch} from './kit'
import {shutter} from './fleuryShops'

type Barrier=(x:number,z:number,w:number,d:number)=>void
const pi=Math.PI,cream=0xf9f2df,grey=0x919389,irons=0x5b5a57,charcoal=0x2f302f,wood=0x774728
const green=0x427550,beige=0xdab88a,sides=[-1,1]

export function awning(b:Batch,w:number,color:number,close:boolean){
  b.box(color,0,0,.637,w,.067,1.544,0,0,.578)
  b.box(color,0,-.462,1.266,w,.179,.063)
  for(const s of sides){
    b.box(grey,s*(w/2-.075),-.417,.612,.031,.035,1.247)
    b.box(cream,s*(w/2-.034),0,.647,.034,.056,1.517,0,0,.578)
  }
  if(!close)return
  const n=Math.ceil(w/.221)
  for(let j=0;j<n;j++)
    b.add('fanlight',color,w*((j+.5)/n-.5),-.545,1.289,w/n,.189,1,0,pi)
}

function guitar(b:Batch,c:number,close:boolean){
  b.add('ball',c,0,.209,0,.409,.431,.107)
  b.add('ball',c,0,.439,0,.314,.291,.096)
  b.add('disk',wood,0,.347,.061,.143,.143,1)
  b.add('disk',0x231912,0,.347,.064,.105,.105,1)
  b.box(wood,0,.174,.054,.153,.032,.016)
  b.box(0x4c3330,0,.695,.024,.067,.536,.041)
  b.box(wood,0,.978,.028,.086,.141,.036)
  if(!close)return
  for(let i=-1;i<=1;i++){
    for(const s of sides)b.box(cream,s*.043,.978+.049*i,.027,.043,.015,.022)
    b.box(cream,.018*i,.539,.071,.003,.719,.003)
  }
}

export function musicShop(b:Batch,w:number,close:boolean){
  b.box(cream,1.931,3.524,1.525,4.958,.992,.141)
  b.letters('MUSILAR',0x604f54,1.917,3.628,1.617,2.984,.471)
  b.letters('Instrumentos musicais',wood,1.917,3.257,1.62,2.696,.187)
  guitar(b.at(3.701,3.068,1.648,0),0xab6631,false)
  for(let j=0;j<9;j++)b.box(j%2?charcoal:0xb65d3e,-.07+j*.078,3.524,1.628,.071,.528,.123)
  awning(b.at(2.093,2.917,.189),3.984,0xceb38f,close)
  const span=w/2-4.535,watch=b.at(w/2-span/2,0,0)
  watch.box(green,0,2.632,.089,span,2.759,.218)
  watch.box(0xa6a195,0,.411,.071,span,1.755,.203)
  shutter(watch.at(.314,.009,.171),2.901,2.768,0x938c80,close)
  watch.box(cream,-.227,3.408,.436,span+.111,.145,1.192)
  watch.add('body',0xddd8c7,-1.866,3.706,.363,.874,.591,.372)
  for(let j=-3;j<=3;j++)watch.box(grey,-1.866,3.706+.058*j,.573,.793,.022,.047)
  awning(watch.at(.267,2.864,.359),3.432,beige,close)
  watch.box(0x393737,2.021,1.917,.207,.367,.243,.039,0,.163)
  watch.letters('17',cream,2.021,1.916,.241,.311,.196)
  const sign=watch.at(-.246,3.04,.984,pi/2)
  sign.box(0xdf9e37,0,0,0,1.194,.566,.093)
  for(const s of sides)sign.at(0,0,s*.063,s>0?0:pi).letters('TECHNOS',charcoal,0,0,0,1.074,.276)
}

export function instruments(b:Batch,table:Batch,block:Barrier){
  for(const s of sides){
    const x=s*1.645
    b.box(wood,x,1.88,-1.79,.072,.065,3.102)
    for(let j=0;j<6;j++){
      const z=-3.112+j*.511
      guitar(b.at(x,1.011,z,-s*1.136),[0xc5883d,0x894329,0x413439,0xefbd6d][(j+1+s)%4],true)
    }
    b.box(charcoal,x,.404,-1.799,.461,.681,3.192)
    block(x,-1.799,.473,3.211)
  }
  table.box(charcoal,0,1.136,0,2.411,.163,.462)
  for(let j=-11;j<=11;j++){
    table.box(cream,j*.098,1.225,.017,.092,.035,.383)
    if(![1,4].includes((j+11)%7))table.box(charcoal,j*.098+.049,1.25,-.077,.053,.055,.221)
  }
  table.letters('MUSILAR',cream,0,.543,.321,2.359,.348)
}

function louvres(b:Batch,w:number){
  b.box(0x484a47,0,0,.146,w,.894,.151)
  for(const s of [-1,0,1])b.box(grey,s*w*.481,0,.273,.054,.91,.172)
  for(let i=-1;i<=1;i++)b.box(0xb6b7af,0,i*.291,.331,w,.044,.293,0,0,-.558)
}

export function tiledReturn(b:Batch,w:number,h:number,close:boolean){
  b.box(cream,0,(4.19+h)/2,.105,w,h-4.19,.212)
  b.box(0x9c9d96,0,h-.079,.265,w+.122,.142,.787)
  const start= -w/2+5.394,n=(w-5.394)/3
  for(const y of [4.347,7.568])b.box(grey,start+n*1.5,y,.42,n*3,.196,.943)
  for(let j=0;j<3;j++){
    const x=start+(j+.5)*n
    const bay=b.at(x,0,0)
    for(const y of [5.889,9.327]){
      bay.box(0xb6b6ac,0,y,.165,2.522,1.743,.202)
      bay.add('window',0x7f8a88,0,y,.248,2.344,1.558,.111)
      for(const s of [-1,0,1])bay.box(grey,s*.586,y,.319,.049,1.569,.038)
      bay.box(cream,0,y-.897,.321,2.637,.104,.341)
    }
    bay.add('glass',0x60605c,0,3.689,.183,n-.592,1.201,.164)
    for(let k=-6;k<=6;k++)bay.box(grey,k*.302,3.669,.274,.031,1.252,.045)
    bay.box(grey,0,3.698,.279,n-.601,.036,.038)
    awning(bay.at(0,2.91,.203),n-.179,j===2?0xc4a87c:0xe4c997,close)
    if(j===0){
      bay.box(0xd9cba9,0,3.519,.342,2.916,.668,.091)
      bay.letters('ELETRÔNICA CURVELO',charcoal,0,3.622,.403,2.747,.226)
      bay.letters('Consertos',wood,0,3.387,.404,1.74,.183)
    }else{
      bay.add('glass',j===1?0x4d5452:0x343838,0,1.321,.156,n-.542,3.491,.118)
      if(j===1)for(let k=0;k<4;k++){
        bay.box(0x91806c,0,.683+k*.431,.249,n*.774,.074,.178)
        for(let i=-5;i<=5;i++)bay.box((i+k)%3?0x9b5b4d:0xdec4ac,i*.299,.866+k*.431,.272,.207,.281,.104)
      }
      bay.box(irons,.023,1.345,.381,.062,3.221,.137)
    }
  }
  for(const y of [4.387,6.973,9.734])louvres(b.at(-5.528,y,.085),2.119)
  louvres(b.at(-8.014,6.664,.094),1.266)
  // Two shuttered bays and an independent grille under the staircase.
  b.box(cream,-6.898,1.656,.129,5.384,4.598,.297)
  for(const x of [-8.627,-6.866])shutter(b.at(x,0,.206),1.419,2.426,0xa59d87,close)
  b.box(0x433932,-5.126,1.297,.308,1.233,3.125,.088)
  for(let j=0;j<6;j++)for(const s of sides)
    b.box(grey,-5.125,.226+j*.475,.372,.029,1.298,.029,0,s*1.194)
  b.box(grey,-6.325,3.402,.519,4.621,.151,1.004)
  b.box(0x685b47,-7.728,2.802,.392,3.472,.731,.167)
  b.box(cream,-7.728,2.802,.495,3.356,.624,.054)
  b.letters('Délcio',irons,-8.672,2.801,.532,1.169,.353)
  b.letters('REFORMA DE CALÇADOS',charcoal,-7.117,2.809,.535,1.844,.146)
  if(close){
    // Grout lines in the ceramic surround continue around the grilles.
    for(let i=0;i<4;i++){
      const x=start+i*n
      for(let j=0;j<24;j++)b.box(0xc7c8bd,x,j*.179,.264,.45,.012,.021)
      b.box(0xc7c8bd,x,2.098,.264,.012,4.261,.023)
    }
  }
}

export function repair(b:Batch,table:Batch,block:Barrier){
  for(const s of sides){
    b.add('glass',0x47545b,s*1.371,1.474,.145,.842,2.747,.194)
    b.box(irons,s*.939,1.43,.208,.059,2.927,.233)
    block(s*1.353,.153,.922,.242)
  }
  table.box(irons,0,.527,.301,3.583,.842,.081)
  table.letters('Consertos',cream,0,.556,.359,2.31,.384)
  for(const s of sides){
    const set=table.at(s*.82,1.393,0,-.127*s)
    set.add('body',0x323334,0,0,0,1.037,.683,.534)
    set.add('glass',0x435966,-.055,0,.275,.806,.516,.079)
    for(const k of sides)set.add('disk',cream,.413,k*.114,.276,.058,.058,1)
  }
}
