import type {Batch} from './kit'
import type {Ground} from './landmarks'

// Northern end of Av. Dom Pedro II, facing São Geraldo. These treatments
// follow individual roof edges. Side coordinates run left to right as seen
// from the pavement, with positive Z towards the viewer.
const white=0xfff9e9,gray=0x717d81,iron=0x393d3b,wine=0x803f42
export const streetColors:Record<number,number>={
  13715:0xfffdfa,18081:0xf7f4ee,1308:0xe8e6e1,5274:0xd9d6c6,11830:0xbabac3,
  850:0xffdc9e,8174:0xefe8d1,4309:0xededeb,1397:0xf7f2e9,9211:0xffebaa
}

function grille(b:Batch,x:number,y:number,w:number,h:number,close:boolean){
  b.box(iron,x,y,.081,w+.14,h+.14,.16)
  b.add('window',0x697773,x,y,.173,w,h,.064)
  b.box(white,x,y-h/2-.09,.16,w+.28,.105,.48)
  if(close){
    b.box(iron,x,y,.24,.057,h,.067)
    for(let j=1;j<7;j++)b.box(iron,x,y+h*(j/7-.5),.238,w,.032,.046)
  }
}

function office(b:Batch,w:number,h:number,edge:number,close:boolean){
  const ledge=h*.48
  // The upper floor projects over the parking apron.
  b.box(white,0,ledge+.16,.19,w+.13,.38,.7)
  b.box(white,0,h-.24,.076,w+.13,.52,.29)
  const n=Math.max(1,Math.round(w/5.8)),span=w/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*span-w/2
    if(edge!==1||i===0){
      for(const s of [-1,1])grille(b,x+s*span*.162,h*.714,span*.286,h*.205,close)
    }
    if(edge!==0)continue
    b.box(white,x-span*.45,ledge/2,.38,.38,ledge,.83)
    if(i===0){
      b.add('glass',0x465657,x,1.45,.07,2.47,2.94,.12)
      b.box(iron,x,1.46,.165,.063,2.92,.068)
      b.box(white,x,3.08,.89,4,.2,1.85)
      b.box(iron,x,3.19,1.77,3.67,.5,.12)
      b.add('civil',0xffffff,x,3.19,1.838,3.61,.46,1)
    }else grille(b,x,1.93,span*.52,1.39,close)
  }
}

// Corner across Rua João Camilo. The red return conceals the ends of the
// slab. Vertical fins divide the pale recessed bays above the shop glazing.
function corner(b:Batch,w:number,h:number,edge:number,close:boolean,ground:Ground){
  if(edge===11){
    b.box(iron,0,1.4,.09,w,3,.24)
    b.add('window',0x465359,0,1.4,.226,w-.39,2.74,.05)
    b.box(wine,0,h*.68,.16,w+.34,h*.64,.46)
    for(const s of [-1,1])b.box(iron,s*.49,h*.74,.413,.41,.54,.063)
    return
  }
  const n=Math.max(2,Math.round(w/3.9)),s=w/n
  const sign=edge===12?-1:1
  b.box(wine,0,h-.51,.18,w+.12,1.02,.51)
  b.box(wine,sign*(w*.5-.64),h*.68,.16,1.28,h*.63,.43)
  b.box(gray,0,h*.39,.31,w+.1,.18,.79)
  for(let j=0;j<n;j++){
    const x=(j+.5)*s-w/2
    const m=b.transform.elements,foot=ground(m[12]+m[0]*x,m[14]+m[2]*x)-m[13]-.17
    const height=h*.39-foot
    b.box(iron,x,foot+height*.5,.09,s-.14,height,.24)
    b.add('window',0x4f6566,x,foot+height*.5,.224,s-.3,height-.25,.044)
    b.box(gray,x,foot+height*.5,.26,.068,height,.065)
    b.box(white,x+s*sign*.48,h*.685,.35,.24,h*.65,.86)
    const shift=sign*x<0?0:-sign*.43
    grille(b,x+shift,h*.613,s*.51,1.48,close)
    b.box(white,x,h*.431,.18,s-.23,.38,.44)
    if(j===1&&close){
      b.box(0xe0ddd2,x+shift+.29,h*.736,.47,.87,.54,.47)
      b.add('disk',gray,x+shift+.4,h*.736,.717,.406,.406,1)
    }
  }
}

export function pedroFront(b:Batch,id:number,edge:number,w:number,h:number,close:boolean,ground:Ground){
  if(id===13715&&(edge===0||edge===1)){
    office(b,w,h,edge,close)
  }else if(id===13715&&edge===5){
    b.box(white,0,h-.26,.14,w+.14,.48,.46)
    b.box(white,0,3.21,.87,w,.21,1.85)
    b.add('glass',0x495555,0,1.54,.08,2.66,3.18,.18)
    b.box(iron,0,1.51,.21,.073,3.12,.063)
    for(const s of [-1,1]){
      grille(b,s*w*.312,1.83,2.24,1.56,close)
      b.box(white,s*w*.415,1.51,1.56,.29,3.41,.32)
    }
    for(let j=-2;j<=2;j++)grille(b,j*w/5,h*.727,w*.154,h*.17,close)
  }else if(id===18081&&(edge===0||edge===1)){
    office(b,w,h,edge,close)
  }else if(id===1308&&(edge===1||edge===2)){
    const n=edge===1?1:2
    b.box(white,0,h-.19,.15,w+.14,.51,.42)
    for(let i=0;i<n;i++)grille(b,(i-(n-1)/2)*w/n,2.13,2.19,1.49,close)
  }else if(id===5274&&edge>=10){
    corner(b,w,h,edge,close,ground)
  }else if(id===11830&&(edge===0||edge===3)){
    b.box(gray,0,.48,.059,w,.98,.14)
    b.box(0xd7d9de,0,h-.36,.13,w+.16,.74,.39)
    const s=edge===0?-1:1
    for(let j=0;j<3;j++){
      b.box(0xcecdd4,s*(w/2-.29-.34*j),h*.71,.22,.17,h*.64,.24)
      grille(b,(j-1)*w*.258,2.09,1.37,1.66,close)
    }
  }else if(id===850&&edge===5){
    b.add('brick',0xbc805f,0,.38,.055,w,.84,.13)
    for(let i=-2;i<=2;i++)grille(b,i*w/5,2.01,1.64,1.79,close)
  }else if(id===850&&edge===6){
    b.box(0xf9e7bd,0,h-.3,.18,w+.13,.34,.54)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*w/4
      b.add('wood',0x795239,x,2.13,.11,1.37,1.97,.22)
      b.add('glass',0x302c27,x,2.13,.24,1.12,1.75,.036)
      b.add('wood',0x714329,x,1.19,.42,1.52,.31,.47)
      for(let k=-1;k<=1;k++)b.add('leaf',0x62944d,x+.4*k,1.46,.41,.68,.47,1,k*.39)
    }
  }else if(id===8174&&edge===8){
    for(let i=-2;i<=2;i++)grille(b,i*w/5,1.83,1.68,1.76,close)
  }else if((id===4309||id===1397)&&edge===0){
    b.box(0x6c747d,0,h*.25,.09,w,h*.52,.21)
    b.box(white,0,h*.51,.16,w,.27,.47)
    b.add('brick',0xaf9378,0,.32,.23,w,.69,.19)
    for(const s of [-1,1]){
      grille(b,s*w*.262,1.91,w*.31,1.6,close)
      if(h>5.7)grille(b,s*w*.262,h*.72,w*.31,1.76,close)
    }
    b.add('glass',0x3c5454,0,1.34,.29,1.92,2.72,.12)
    b.box(white,0,2.81,.41,2.32,.16,.89)
  }else return false
  return true
}

// Thin green steel ribs support the curved cover. The central aisle
// remains open between the paired uprights and the bench.
export function shelter(b:Batch){
  const steel=0x166452
  for(const s of [-1,1]){
    const x=1.7*s
    b.add('post',steel,x,1.17,-.66,.118,2.46,.118)
    b.add('post',steel,x,.09,-.66,.24,.18,.24)
    b.box(steel,x,2.13,-.13,.08,1.34,.09,0,0,.92)
    b.box(steel,x,2.36,-.85,.08,.71,.09,0,0,-.57)
    b.add('post',steel,x*.65,.27,-.28,.135,.57,.135)
    b.box(steel,x*.65,.72,-.59,.08,.86,.075,0,0,-.22)
  }
  for(let j=0;j<5;j++){
    b.box(steel,0,.54,-.495+j*.113,2.98,.07,.09)
    b.box(steel,0,.71+j*.102,-.59-j*.019,2.98,.072,.057)
  }
  for(let i=-5;i<=5;i++){
    const a=i*.129,y=1.03+1.77*Math.cos(a),z=1.77*Math.sin(a)
    b.add('glass',0x88baa2,0,y,z,4.21,.055,.235,0,0,a)
    for(const x of [-2.07,-1.7,0,1.7,2.07])b.box(steel,x,y-.056,z,.078,.105,.24,0,0,a)
  }
  for(const s of [-1,1])b.box(steel,0,2.34,1.15*s,4.28,.13,.087)
  b.add('post',steel,2.41,1.31,.47,.074,2.75,.074)
  b.box(steel,2.41,2.29,.47,.53,.66,.09)
  // Bus pictogram
  b.box(white,2.41,2.3,.53,.405,.48,.045)
  b.box(steel,2.41,2.35,.56,.314,.19,.04)
  for(const s of [-1,1])b.add('disk',steel,2.41+s*.122,2.163,.568,.061,.061,1)
}

export function giveWay(b:Batch){
  b.add('post',gray,0,1.53,0,.086,3.02,.086)
  b.add('gable',0xc42c23,0,2.89,.047,1,.87,.069,0,Math.PI)
  b.add('gable',white,0,2.956,.086,.69,.598,.031,0,Math.PI)
  b.add('disk',0x235782,0,1.96,.071,.72,.72,1)
  const arrow=b.at(0,1.96,.082)
  arrow.box(white,0,0,0,.083,.479,.019,0,-.77)
  arrow.box(white,.06,.166,0,.254,.077,.019)
  arrow.box(white,.173,.079,0,.077,.247,.019)
}
