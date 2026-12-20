import * as T from 'three'
import {Batch,pi,sign,Walls} from './kit'
import type {Parish} from './placement'
import {barrier,pew,type Room} from './rooms'

const ivory=0xfff9e9,white=0xfffefa,pearl=0xdcdcd2,iron=0x373734,oak=0x81482d,gold=0xd8aa50
const sides=[-1,1]
type Block=ReturnType<typeof barrier>

function cross(b:Batch,x:number,y:number,z:number,h:number,c:number){
  b.box(c,x,y,z,h*.076,h,h*.065)
  b.box(c,x,y+h*.174,z,h*.58,h*.073,h*.069)
}

function window(b:Batch,x:number,y:number,w:number,h:number,trim:number,shutter=false){
  b.add('ogive',trim,x,y,.055,w+.18,h+.25,.14)
  b.add('ogive',shutter?0x3a3530:0x354853,x,y,.132,w,h,.045)
  b.box(pearl,x,y-h/2-.04,.105,w+.29,.132,.39)
  const n=shutter?12:5
  for(let j=0;j<n;j++){
    const t=j/n
    b.box(shutter?0x69615a:pearl,x,y+h*(t-.46),.175,w*(t>.71?.63:.945),shutter?.103:.036,.055,0,0,shutter?.22:0)
  }
  if(!shutter)b.box(pearl,x,y-.03,.163,.053,h-.12,.09)
}

// Crown parapet on the right corner and the six stepped lancets under
// the cross in the archdiocese's Imaculada Conceição photograph.
function imaculada(b:Batch,root:T.Group,block:Block){
  const mast=b.at(7.26,0,-1.32)
  mast.box(white,0,9.34,0,3.54,18.68,3.53)
  block(7.26,-1.32,3.55,3.53)
  for(let i=0;i<4;i++){
    const wall=mast.at(0,0,0,i*pi/2).at(0,0,1.77)
    wall.add('crown',gold,0,19,0,3.75,1.68,.28)
    wall.box(gold,0,18.28,0,3.82,.13,.39)
    for(let j=0;j<3;j++)wall.add('ball',gold,-1.85+j*1.24,19.83,0,.195,.255,.195)
    if(i===0)continue
    for(let j=0;j<4;j++)window(wall,0,3.29+j*4.02,1.57,3.19,pearl,true)
    wall.add('post',0x786453,0,17.77,.24,.48,.58,.48,0,0,pi/2)
  }
  // Use one transparent canvas for the vertical inscription.
  const sheet=document.createElement('canvas')
  sheet.width=96;sheet.height=1792
  const ctx=sheet.getContext('2d')!
  ctx.fillStyle='#6a685e';ctx.font='bold 59px serif';ctx.textAlign='center'
  Array.from('IMACULADA CONCEIÇÃO').forEach((c,i)=>ctx.fillText(c,48,105+i*89))
  const texture=new T.CanvasTexture(sheet)
  texture.colorSpace=T.SRGBColorSpace
  const letters=new T.Mesh(new T.PlaneGeometry(.71,13.92),new T.MeshBasicMaterial({map:texture,alphaTest:.39}))
  letters.position.set(7.26,10.94,.465);root.add(letters)
  cross(b,0,9.1,.49,5.3,white)
  for(const k of sides){
    for(let j=0;j<3;j++){
      const h=3.33-j*.38
      window(b,k*(1.44+j*1.62),4.52+h/2,1.04,h,pearl)
    }
    b.box(white,3.11*k,4.4,.133,5.31,.15,.31)
    b.box(white,k*1.04,3.85,.93,2.41,.145,2.12,0,-k*.486)
  }
}

// The open concrete frame on Avenida Deputado Renato Azeredo has a
// sloping summit, a recessed portal and two angled ochre wing walls.
function sagrada(b:Batch,block:Block){
  const stone=0x807c74,sand=0xe2b77e
  for(const s of sides){
    const h=s>0?18.45:12.26
    b.box(stone,s*2.43,h/2,1.24,.58,h,2.87)
    block(s*2.43,1.23,.58,2.87)
    const wing=b.at(s*5.69,0,.66,s*.19)
    wing.box(sand,0,3.91,0,5.81,7.82,1.68)
    wing.box(0xf6d3a0,0,7.88,0,5.95,.18,1.79)
    for(let j=0;j<15;j++)wing.box(0xd3a66d,j*.37-2.59,3.91,.853,.019,7.82,.033)
    block(s*5.69,.66,5.81,1.68,s*.19)
    b.add('brass',gold,s*.82,4.32,.414,.15,1.29,.074,0,-s*.26)
  }
  b.box(stone,0,11.51,1.24,5.41,1.54,2.87)
  b.add('ramp',stone,0,15.36,1.24,5.4,6.22,2.87)
  b.box(0xe2c79c,0,9.25,.77,4.39,3.97,.39)
  b.box(0xe2c79c,0,8.36,.77,4.2,1.94,.39,0,.47)
  b.box(stone,0,8.27,1.25,5.06,.36,2.8,0,.47)
  cross(b,2.36,19.4,1.25,2.52,ivory)
  cross(b,0,5.26,.53,2.13,gold)
}

// The octagonal stair lantern is to the viewer's left of the pointed
// arch, on the projecting shoulder of the Instituto Santo Antônio roof.
function instituto(b:Batch,block:Block){
  const chalk=0xf0ede3,mould=0xe5e6e4
  const wing=b.at(-9.73,0,-14.74)
  wing.add('wall',ivory,0,4.07,0,4.87,8.14,21.08)
  wing.box(chalk,0,8.15,0,5.15,.19,21.42)
  block(-9.73,-14.74,4.83,21.08)
  const turret=b.at(-8.67,0,-2.82)
  for(let i=0;i<8;i++){
    const facet=turret.at(0,0,0,i*pi/4).at(0,0,1.94)
    facet.box(chalk,0,5.63,0,1.62,11.26,.17)
    facet.box(mould,0,11.24,0,1.82,.18,.41)
    window(facet,0,7.93,1.18,5.1,mould)
    facet.box(pearl,-.768,5.57,.12,.14,11.3,.26)
  }
  turret.add('post',mould,0,11.16,0,4.12,.21,4.12)
  block(-8.67,-2.82,3.63,3.99)
  b.add('ogive',chalk,0,8.44,.122,10.87,7.12,.21)
  // Leave a true 3.1 m passage through the roll-back grille.
  for(const s of sides){
    b.box(chalk,s*3.58,2.47,.23,3.93,4.94,.35)
    b.box(0x463831,s*2.85,2.33,.444,2.54,4.62,.091)
    for(let j=0;j<16;j++)b.box(0xd7d3c9,s*(1.61+j*.165),2.31,.512,.054,4.62,.053)
    for(const y of [.36,2.43,4.39])b.box(pearl,s*2.85,y,.55,2.59,.059,.061)
    for(let j=0;j<3;j++){
      const radius=4.4+j*.28
      b.box(mould,s*radius,2.76,.514,.205,5.5,.29)
      for(let k=0;k<18;k++){
        const t=k*pi/36,a=(k+1)*pi/36
        const dx=radius*(Math.cos(a)-Math.cos(t)),dy=(6+j*.29)*(Math.sin(a)-Math.sin(t))
        b.box(mould,s*(radius*Math.cos(t)+dx*.5),5.5+(6+j*.29)*Math.sin(t)+dy*.5,.53,
          Math.hypot(dx,dy)+.025,.214,.288,0,Math.atan2(dy,s*dx))
      }
    }
  }
  b.add('disk',0x27323f,0,7.97,.46,5.02,5.02,1)
  for(const r of [5.31,5.04,4.84,.64])b.add('ring',ivory,0,7.97,.61,r,r,1)
  for(let i=0;i<12;i++){
    const a=i*pi/6,petal=b.at(0,7.97,.663)
    petal.add('ring',pearl,1.83*Math.sin(a),1.83*Math.cos(a),0,.67,.78,.65,0,-a)
    for(const k of sides)petal.box(pearl,1.03*Math.sin(a+k*.132),1.03*Math.cos(a+k*.132),0,.047,1.58,.066,0,-a-k*.148)
  }
  cross(b,0,14.33,.068,1.92,ivory)
}

function rosario(b:Batch,block:Block){
  // The survey shows a 3.3 m lateral return behind the front wall.
  // No reliable photograph for this particular Rua Fênix chapel.
  const blue=0x5b828b
  b.add('wall',ivory,-8.75,3.12,-16.41,3.38,6.24,18.51)
  b.add('roof',0xedc39d,-8.75,6.37,-16.41,3.69,.173,18.93,0,.217)
  block(-8.75,-16.41,3.38,18.51)
  for(const s of sides){
    b.box(blue,6.81*s,3.88,.095,.47,7.76,.42)
    window(b,4.4*s,4.58,1.34,3.46,blue)
    b.add('post',ivory,s*1.71,1.89,.43,.37,3.82,.37)
    b.box(blue,s*1.1,4.22,.4,2.55,.21,.94,0,-s*.367)
  }
  b.box(blue,0,7.66,.21,14.43,.27,.58)
  b.add('disk',0x35525a,0,6.12,.12,1.6,1.6,1)
  b.add('ring',blue,0,6.12,.22,1.92,1.92,.91)
  cross(b,0,11.55,0,2.52,oak)
}

function sanctuary(b:Batch,plan:Parish,block:Block){
  const {kind,width:w,depth:d,eaves:h}=plan
  const trim=kind==='rosario'?0x507d87:kind==='sagrada'?0xba8d52:kind==='isa'?0x75675a:0xa9b7bd
  const back=b.at(0,0,-d+.29)
  for(let i=0;i<5;i++){
    const height=(i+1)*.152
    back.add('marble',ivory,0,height/2,3.48-i*.209,w-.58,height,7.16-i*.418)
  }
  const tall=kind==='sagrada'?4.82:h*.81
  if(kind==='sagrada'){
    for(let i=0;i<18;i++)back.add('marble',0xeac78e,0,1+i*.264,.32,8.14,.256,.29)
  }else{
    back.add('ogive',trim,0,tall*.53+.19,.041,6.8,tall,.26)
    back.add('ogive',ivory,0,tall*.53+.19,.192,6.23,tall-.56,.19)
    for(const k of sides){
      back.add('marblePost',ivory,k*3.63,tall*.43,.49,.53,tall*.86,.53)
      back.box(trim,k*3.63,tall*.86,.49,.89,.35,.9)
    }
  }
  cross(back,0,tall*.61+.48,.527,tall*.63,oak)
  const table=back.at(0,.76,4.35)
  table.add('marble',ivory,0,.46,0,2.42,.92,.89)
  table.add('wood',oak,0,1,0,3.35,.16,1.18)
  cross(table,0,.5,.461,.56,gold)
  block(0,4.64-d,3.39,1.22)
  for(const s of sides){
    for(let j=0;j<3;j++){
      const x=s*(1.98+j*.32)
      table.add('brass',gold,x,.64,-.48,.073,1.28,.079)
      table.add('post',ivory,x,1.46,-.48,.098,.35,.098)
      table.add('flame',0xffcf69,x,1.7,-.48,.134,.186,.134)
    }
    block(s*2.32,4.16-d,.93,.41)
    const bay=(w-6.35)*.5
    const n=Math.floor((d-12.25)/1.41)
    for(let i=0;i<n;i++){
      const z=-3.97-i*1.41,x=s*(bay*.5+1.43)
      pew(b.at(x,0,z),bay)
      block(x,z+.074,bay,.74)
    }
  }
}

export function buildParish(batch:Batch,root:T.Group,walls:Walls,rooms:Room[],plan:Parish){
  const {width:w,depth:d,eaves:h,rise,frame,name,kind}=plan
  const floor=.12,gap=kind==='isa'?3.14:2.86,lintel=kind==='isa'?4.66:3.51
  const b=batch.at(0,floor,0),block=barrier(walls,frame)
  rooms.push({name,frame,width:w,front:0,back:-d,door:0,floor,lightHeight:h*.71,church:true,sanctuary:d-7.44})
  b.add('marble',kind==='sagrada'?0xe3c7ab:ivory,0,-.16,-d/2,w,.32,d)
  b.add('mosaic',kind==='isa'?0xfff1be:0xddd4b9,0,.012,-(d-7.4)/2,2.22,d-7.4,1,0,0,-pi/2)
  b.add('wall',ivory,0,h/2,-d+.127,w,h,.274)
  block(0,-d+.127,w,.274)
  const paint=kind==='sagrada'?0xefe0bc:ivory
  b.box(paint,0,(h+lintel)/2,-.166,gap+.01,h-lintel,.332)
  for(const s of sides){
    b.box(paint,s*(w+gap)/4,h/2,-.166,(w-gap)/2,h,.332)
    block(s*(w+gap)/4,-.166,(w-gap)/2,.34)
    const x=s*(w/2-.121)
    b.add('wall',ivory,x,h/2,-d/2,.265,h,d)
    block(x,-d/2,.265,d)
    b.add('wood',0xa98264,x-s*.163,.48,-d/2,.093,.96,d)
    b.add('wood',oak,x-s*.214,.99,-d/2,.143,.067,d)
    const inner=b.at(x-s*.15,0,-d/2,-s*pi/2)
    const outer=b.at(x+s*.15,0,-d/2,s*pi/2)
    const n=Math.floor(d/4.46)
    for(let i=0;i<n;i++){
      const at=d*((i+.5)/n-.5)
      const glass=inner.at(at,0,0)
      glass.add('lancet',kind==='isa'?0xffcfda:0xfff4d9,0,h*.49,.027,1.71,h*.56,1)
      for(const k of sides)glass.box(pearl,k*.9,h*.442,.078,.093,h*.48,.13)
      glass.box(white,0,h*.203,.074,1.95,.12,.33)
      window(outer,at,h*.51,1.62,h*.544,pearl)
      if(i===0)continue
      const z=-d*i/n
      b.box(white,x-s*.25,h*.46,z,.41,h*.92,.33)
      b.add('wood',oak,s*w*.25,h+rise*.5-.25,z,Math.hypot(w*.5,rise),.21,.172,0,-s*Math.atan2(rise,w/2))
      if(i%2===1){
        const lamp=b.at(s*w*.21,h-.59,z)
        lamp.add('brass',iron,0,.48,0,.034,1.34,.034)
        lamp.add('light',0xfff4c3,0,-.35,0,.24,.51,.24)
        lamp.add('brass',gold,0,-.082,0,.29,.055,.29)
      }
    }
    const angle=-s*Math.atan2(rise,w/2)
    b.add('roof',kind==='isa'?0xdbb095:0xecc1a7,s*w*.25,h+rise*.5,-d/2,
      Math.hypot(w*.5,rise)+.86,.161,d+.92,0,angle)
    b.add('wood',kind==='isa'?0xba8152:0xffebcc,s*w*.25,h+rise*.5-.108,-d/2,
      Math.hypot(w*.5,rise)+.32,.096,d,0,angle)
    b.box(white,s*w*.25,h+rise*.5,.438,Math.hypot(w*.5,rise)+.95,.315,.19,0,angle)
    b.box(oak,s*(gap/2+.026),lintel/2,.074,.163,lintel,.48)
    b.add('wood',oak,s*(gap/2-.05),lintel/2,-.93,.127,lintel,1.41)
    block(s*(gap/2-.05),-.93,.127,1.41)
  }
  b.box(oak,0,lintel,.076,gap+.22,.207,.38)
  b.add('marble',pearl,0,-.058,.243,gap+.34,.099,.52)
  for(const s of sides){
    const x=s*(w+gap)/4
    b.box(pearl,x,.24,.042,(w-gap)/2,.48,.09)
    b.box(white,x,.52,.058,(w-gap)/2,.068,.14)
  }
  for(const z of [-d+.14,-.119])b.add('gable',white,0,h+rise/2,z,w,rise,.29)
  if(kind==='imaculada')imaculada(b,root,block)
  if(kind==='sagrada')sagrada(b,block)
  if(kind==='isa')instituto(b,block)
  if(kind==='rosario')rosario(b,block)
  sanctuary(b,plan,block)
}
