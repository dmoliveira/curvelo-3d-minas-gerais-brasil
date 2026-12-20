import * as T from 'three'
import {Batch,pi,sign,Walls} from './kit'
import {barrier,opening,type Room} from './rooms'
import {multiuso} from './placement'

const red=0x983f2c,cream=0xffe6bc,blue=0x748a9f,iron=0x293239,timber=0x935437
const sides=[-1,1]

// EAU 24. Keep the former abattoir's stepped front and barred side openings.
// The hall behind the façade is set up for a reading and an exhibition.
export function multiuseHall(b:Batch,root:T.Group,walls:Walls,rooms:Room[]){
  const {name,width:w,depth:d,frame}=multiuso
  const block=barrier(walls,frame)
  rooms.push({name,frame,width:w,front:0,back:-d,door:0,lightHeight:4.28,floor:.095})
  b.add('terracotta',0xffdeb5,0,-.031,-d/2,w,.252,d)
  b.add('wall',cream,0,2.77,-d,.27+w,5.76,.29)
  block(0,-d,w,.29)
  opening(b,0,-.13,w,5.93,2.37,3.83,red)
  b.add('gable',cream,0,5.66,-d/2,w,1.27,d)
  for(const s of sides){
    block(s*(w+2.37)/4,-.13,(w-2.37)/2,.32)
    block(s*w/2,-d/2,.32,d)
    b.add('wall',cream,s*w/2,2.46,-d/2,.29,5.34,d)
    b.add('roof',0xd9ad92,s*w/4,5.69,-d/2,Math.hypot(w/2,1.27)+.34,.18,d+.35,0,-s*.243)
    const bay=b.at(s*3.14,0,0)
    bay.box(cream,0,1.42,.095,3.38,.18,.32)
    bay.box(blue,0,.77,.038,2.59,.54,.12)
    for(const t of sides)bay.add('disk',blue,1.29*t,.77,.1,.54,.54,1)
    bay.add('window',0x414e55,0,2.23,.064,2.94,1.39,.093)
    for(let k=-7;k<=7;k++)bay.box(cream,k*.195,2.23,.15,.03,1.48,.044)
    bay.box(iron,0,2.22,.174,3.12,.05,.064)
    for(const x of [1.44,4.97]){
      b.box(cream,s*x,2.47,.12,.52,5.1,.34)
      for(let j=-1;j<=1;j++)b.box(blue,s*x+.133*j,1.88,.291,.062,3.71,.055)
      for(const y of [.21,1.39,3.69,4.03,4.94])b.box(cream,s*x,y,.19,.65,.127,.42)
      b.add('post',blue,s*x,5.34,.08,.268,.72,.279)
      b.add('ball',cream,s*x,5.75,.08,.37,.37,.37)
    }
    for(const z of [-3,-7,-11]){
      const art=b.at(s*4.82,2.14,z,-s*pi/2)
      art.box(iron,0,0,0,2.61,2.23,.13)
      art.box(cream,0,0,.078,2.42,2.06,.06)
      art.box(z===-7?blue:0xd59252,0,.02,.12,2.14,1.72,.024)
      art.add('disk',0xffe39c,s*.44,.33,.142,.51,.51,1)
      for(let j=0;j<3;j++)art.add('gable',[0x637a64,0x475f58,0x235055][j],(j-1)*.56,-.51,.154+j*.024,1.02,.67+.31*Math.sin(z*j),.041)
      b.box(timber,0,4.93,z,w,.19,.17)
      b.add('post',iron,0,4.51,z,.029,.75,.03)
      b.add('globe',0xffdb8c,0,4.12,z,.327,.331,.327)
    }
    for(let j=0;j<4;j++){
      const seat=b.at(s*2.45,0,-3.12-j*1.67)
      seat.add('wood',timber,0,.6,0,2.48,.101,.51)
      seat.add('wood',timber,0,.95,.27,2.48,.39,.104)
      for(const leg of sides)seat.box(iron,leg*.94,.31,0,.088,.54,.41)
      block(s*2.45,-3.12-j*1.67,2.48,.58)
    }
    b.box(cream,s*1.44,5.95,.176,.46,2.1,.41)
    b.add('post',blue,s*1.44,7.09,.16,.224,.38,.229)
    b.add('ball',cream,s*1.44,7.35,.16,.326,.33,.326)
    b.box(blue,s*.702,6.75,.105,1.68,.18,.38,0,-s*.432)
    for(const x of [2.1,4.11])b.add('disk',cream,s*x,4.59,.11,.29,.29,1)
    for(let j=0;j<12;j++)b.box(iron,s*1.1,1.88,-.09-j*.085,.037,3.77,.048)
  }
  for(const [y,h] of [[3.83,.13],[4.021,.09],[5.025,.153]])b.box(cream,0,y,.081,w+.19,h,.49)
  for(let i=-1;i<=1;i++){
    b.box(blue,i*3.15,4.58,.025,1.48,.46,.125)
    for(const s of sides)b.add('disk',blue,i*3.15+s*.73,4.58,.088,.46,.46,1)
  }
  b.box(red,0,5.66,-.05,3.06,1.31,.36)
  b.add('gable',red,0,6.63,-.06,3.17,.77,.39)
  b.add('disk',cream,0,6.66,.17,.29,.29,1)
  sign(root,'MATADOURO',0,5.86,.15,2.31,.36,0,'#fff0cb',null)
  sign(root,'MUNICIPAL',0,5.47,.15,2.16,.36,0,'#fff0cb',null)
  b.add('wood',timber,0,.223,-12,8,.28,3.61)
  block(0,-12,8,3.61)
  b.add('wood',0x865131,0,1.06,-11.45,.8,1.4,.58)
  b.add('wood',timber,0,1.79,-11.45,1.09,.13,.71,0,0,.19)
  b.add('post',iron,.29,1.96,-11.45,.022,.46,.022)
  b.add('ball',iron,.29,2.21,-11.45,.091,.12,.096)
}
