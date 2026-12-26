import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Lettering} from './lettering'

export const lime=0xf6fbff,pearl=0xeff4fa,clay=0xb66142,ivory=0xfaf8ed
export const slate=0x424038,oxide=0x693d2d
const pi=Math.PI

// All wall sections use the pavement face as z=0. Keep a deep footing
// where the terrain falls away from a horizontal gate or wall cap.
export function wall(b:Batch,left:number,right:number,top:number,tint:number,base=-1.7,depth=.22){
  b.add('wall',tint,(left+right)/2,(top+base)/2,-depth/2,right-left,top-base,depth)
}

// Recently painted fronts catch light with less mottling. Keep the
// wall dimensions and origin identical to the older limewash.
export function painted(b:Batch,left:number,right:number,top:number,tint:number,base=-1.7,depth=.22){
  b.add('stucco',tint,(left+right)/2,(top+base)/2,-depth/2,right-left,top-base,depth)
}

export function damp(b:Batch,left:number,right:number,bottom:number,high:number,colour=0xc2bfb4){
  b.add('rainMarks',colour,(left+right)/2,bottom+high/2,.009,right-left,high,1)
}

export function number(b:Batch,value:Lettering,x:number,y:number,w:number,h:number,angle=.36){
  const plaque=b.at(x,y,.026)
  plaque.transform.multiply(new Matrix4().makeRotationZ(angle))
  plaque.letters(value,0x99897f,.016,-.014,-.008,w,h)
  plaque.letters(value,0x302f2c,0,0,0,w,h)
}

// Project the leading edge beyond the supporting fascia. Pitch is set
// by horizontal run and rise, keeping courses aligned on adjacent bays.
export function tiles(b:Batch,x:number,y:number,z:number,w:number,run:number,rise:number,tint:number,detail:boolean){
  const deck=b.at(x,y+rise/2,z-run/2)
  const length=Math.hypot(run,rise)
  deck.transform.multiply(new Matrix4().makeRotationX(Math.atan2(rise,run)))
  deck.box(tint===ivory?0x9e9886:0x603a2a,0,-.043,-.046,w-.04,.099,length-.092)
  if(!detail){
    if(tint===ivory)deck.add('wall',tint,0,.033,0,w,.076,length)
    else deck.add('roof',0xfff3d7,0,.033,0,w,.076,length)
    return
  }
  const n=Math.max(1,Math.round(w/1.31)),m=Math.max(1,Math.round(length/1.34))
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
    deck.add('pantiles',tint,w*((i+.5)/n-.5),.011,length*((j+.5)/m-.5),w/n,.076,length/m)
  deck.box(tint===ivory?0x73695c:0x41291e,0,-.018,length/2-.061,w-.066,.083,.063)
}

// A single line of smaller curved coping tiles over the gate lintels.
export function coping(b:Batch,left:number,right:number,y:number,detail:boolean){
  const mid=(left+right)/2,w=right-left
  b.box(oxide,mid,y-.016,-.109,w,.057,.313)
  if(!detail)return
  const count=Math.max(1,Math.round(w/1.32))
  for(let i=0;i<count;i++)
    b.add('pantiles',clay,left+(i+.5)*w/count,y+.014,-.096,w/count,.068,.386,0,0,.092)
}

// Folded sheet steel. Inset leaves, their direction and the open grille
// below the white garage next door are separate from the plaster jambs.
export function gate(b:Batch,x:number,base:number,w:number,h:number,tint:number,detail:boolean,openFoot=false){
  const leaf=b.at(x,base,-.064)
  const lower=openFoot?.24:.063
  leaf.box(0x433d35,0,h/2,-.048,w+.031,h+.053,.073)
  leaf.box(tint,0,(h+lower)/2,0,w-.029,h-lower,.048)
  for(const s of [-1,1]){
    leaf.box(tint,s*(w/2-.032),h/2,.016,.06,h,.074)
    leaf.box(tint,0,s>0?h-.028:.04,.013,w,.054,.061)
  }
  leaf.box(0x7f776e,0,-.53,.002,w,1.062,.174)
  if(!detail)return
  const n=Math.max(3,Math.round(w/.134))
  for(let i=1;i<n;i++){
    const dx=w*(i/n-.5)
    leaf.box(0x746f68,dx,(h+lower)/2,.031,.017,h-lower-.116,.007)
    leaf.box(tint,dx+.014,(h+lower)/2,.036,.021,h-lower-.126,.018)
    if(openFoot)leaf.box(tint,dx,.149,.017,.021,.18,.023)
  }
  if(openFoot){
    leaf.box(tint,0,.12,.019,w,.025,.032)
    leaf.box(tint,0,lower,.023,w,.042,.032)
  }
  if(w<1.2){
    leaf.add('brass',0xa9976f,-w*.347,1.023,.046,.06,.117,.03)
    leaf.box(slate,-w*.347+.033,1.039,.077,.128,.026,.032)
  }
}

export function gable(b:Batch,x:number,base:number,front:number,w:number,d:number,rise:number,tint:number,detail:boolean){
  b.add('gable',pearl,x,base+rise/2,front-d/2,w,rise,d)
  for(const s of [-1,1]){
    const plane=b.at(x+s*(w/2+.28),base-.066,front-d/2,s*pi/2)
    tiles(plane,0,0,0,d+.697,w/2+.285,rise+.067,tint,detail)
  }
  b.add('post',tint,x,base+rise+.077,front-d/2,.167,d+.765,.167,0,0,pi/2)
}
