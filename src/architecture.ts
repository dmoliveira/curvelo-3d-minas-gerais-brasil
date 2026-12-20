import * as T from 'three'
import {Batch,pi,sign,Walls,type Materials} from './kit'
import {outline} from './footprints'
import {lobby,type Plan} from './publicRooms'
import {barrier,type Room} from './rooms'
import {amalia,atDoor,facades,hallFrame,hallRoof,liceuDoor} from './placement'
import type {Blocks} from './places'

const white=0xfffaea,cream=0xf5e4c2,wood=0x513226,iron=0x283337,red=0x944631
const sides=[-1,1]
type Block=(x:number,z:number,width:number,depth:number,yaw?:number)=>void

function sash(b:Batch,x:number,y:number,z:number,w:number,h:number,color=cream){
  b.box(color,x,y,z,w+.22,h+.25,.21)
  b.add('glass',0x486371,x,y,z+.108,w,h,.075)
  for(const s of sides)b.box(color,x+s*w/6,y,z+.16,.054,h,.065)
  b.box(color,x,y+h*.24,z+.16,w,.068,.065)
  b.box(color,x,y-h/2-.12,z+.12,w+.36,.14,.4)
}
function pitched(b:Batch,x:number,y:number,z:number,w:number,h:number,d:number){
  b.add('gable',white,x,y+h/2,z,w,h,d)
  for(const s of sides){
    const slope=-s*Math.atan2(h,w/2)
    b.add('roof',0xf5d6ba,x+s*w/4,y+h/2,z,Math.hypot(w/2,h)+.88,.19,d+.92,0,slope)
    b.box(wood,x+s*(w/4+.12),y+h/2-.13,z+d/2+.4,Math.hypot(w/2,h)+.49,.19,.12,0,slope)
  }
}
function rails(b:Batch,x:number,z:number,y:number,w:number,h:number,n:number,paint=iron){
  for(let i=0;i<=n;i++)b.box(paint,x+w*(i/n-.5),y+h/2,z,.043,h,.047)
  for(const a of [.1,h-.12,h])b.box(paint,x,y+a,z,w+.05,.047,.058)
}

// EAU 08. Six tall openings below the stepped crest. The roof returns
// along two classroom wings on the IBGE sector 015 aerial.
function school(b:Batch,block:Block){
  const burgundy=0x883934,ochre=0xbb8048,stone=0xf7e3be
  pitched(b.at(-10,0,-23,.064),0,5.75,0,11.2,1.72,34)
  pitched(b.at(11.7,0,-26,.064),0,5.75,0,11.45,1.72,39.4)
  pitched(b.at(0,0,-3.9,pi/2),0,5.75,0,7.7,1.26,19.2)
  b.box(stone,0,3,.03,19.42,6.12,.26)
  b.box(burgundy,0,.43,.09,19.65,1.03,.4)
  for(let i=0;i<6;i++){
    const x=(i-2.5)*3.08
    b.box(ochre,x,3.11,.18,2.24,3.97,.18)
    sash(b,x,3.18,.3,1.79,3.24,cream)
    for(const k of sides){
      b.box(white,x+k*.97,3.02,.53,.123,3.22,.26)
      b.box(burgundy,x+k*.97,4.73,.52,.29,.21,.34)
      b.box(ochre,x+k*.87,1.25,.48,.21,.41,.28)
    }
    for(let n=-4;n<=4;n++)b.box(0x736353,x+n*.196,2.87,.56,.026,2.53,.036)
    b.box(cream,x,4.32,.48,2.3,.13,.33)
    b.box(burgundy,x,5.04,.36,2.68,.15,.56)
    b.box(ochre,x,5.2,.34,2.35,.15,.42)
    b.add('gable',stone,x,5.42,.26,2.31,.31,.45)
    b.box(white,x,5.08,.55,.24,.43,.22)
  }
  for(const x of [-9.32,-4.59,0,4.59,9.32]){
    for(let j=0;j<14;j++)b.box(white,x,1.09+j*.35,.275,.51,.319,.31)
    b.box(burgundy,x,5.86,.32,.76,.16,.47)
  }
  b.box(stone,0,6.47,0,19.54,1.24,.45)
  for(const y of [5.76,6.06,7.02])b.box(burgundy,0,y,.22,19.83,.13,.72)
  b.box(ochre,0,6.82,.255,19.52,.057,.13)
  for(const x of [-9.45,-3.16,3.16,9.45]){
    b.box(cream,x,6.6,.26,.45,1.08,.44)
    b.box(burgundy,x,7.14,.28,.55,.13,.54)
    b.add('ball',ochre,x,7.37,.28,.34,.41,.34)
  }
  b.add('disk',stone,0,7.02,.45,4,2.5,1)
  b.add('arch',burgundy,0,7.02,.52,4.16,2.64,1)
  b.add('disk',burgundy,0,7.33,.6,.87,.85,1)
  b.add('ring',cream,0,7.33,.64,.71,.71,.77)
  b.box(stone,0,8.14,.55,.42,.61,.38)
  // Recessed flank behind the gate.
  for(const x of [11.19,16.27])sash(b,x,3.08,-5.12,1.7,2.75,ochre)
  for(const x of [-13.73,-11.49])sash(b,x,3,-5.66,1.38,2.7,ochre)
  // The gate is beside the front block, clear of the classroom windows.
  for(const x of [9.78,12.52]){
    b.box(ochre,x,1.22,-.21,.41,2.55,.46)
    b.add('spire',burgundy,x,2.72,-.21,.68,.48,.68)
  }
  for(const k of sides){
    const x=11.15+k*1.37
    rails(b.at(x,0,-.18,pi/2),.68,0,0,1.36,2.36,10,cream)
    block(x,-.8,.41,1.69)
  }
}

// EAU 39. The three upstairs openings and white lacework are in the
// courtyard. Along Dom Pedro II the same building has six ground bays.
function liceu(b:Batch,block:Block){
  const trim=0xc39252,beam=0x483034,cream=0xfff9ef
  pitched(b,0,7.26,-7.28,11.91,1.42,14.62)
  pitched(b.at(-8.91,0,-11.51,pi/2),0,7.26,0,6.18,1.11,5.94)
  // Oiled timber fascia and the closed leaves visible under the transoms.
  const shutter=(face:Batch,x:number,level:number,tall=false,open=false)=>{
    const h=tall?2.94:2.24,y=level+(tall?1.81:2.16)
    face.box(trim,x,y,.164,1.59,h+.24,.23)
    face.box(beam,x,y,.294,1.32,h,.097)
    face.add('glass',open?0x161a20:0x403e42,x,y,.363,1.16,h-.13,.06)
    face.box(beam,x,y+h/2-.48,.413,1.21,.062,.063)
    face.box(trim,x,y+h/2+.13,.17,1.73,.13,.32)
    face.box(beam,x,y+h/2+.211,.235,1.81,.067,.3)
    for(const s of sides){
      face.box(beam,x+s*.194,y+h/2-.24,.408,.034,.41,.037)
      if(open)continue
      face.add('wood',beam,x+s*.291,y-.211,.421,.566,h-.62,.065)
      for(let k=0;k<2;k++)face.box(0x644037,x+s*.291,y-.211+(k-.5)*(h-.63)/2,.457,.422,(h-.93)/2,.04)
    }
    if(!tall)face.box(trim,x,y-h/2-.095,.228,1.78,.136,.36)
  }
  for(const y of [3.74,7.19])b.box(beam,0,y,.08,11.98,.21,.22)
  for(const x of [-4.05,-.66,3.32])shutter(b,x,3.51,false,x===3.32)
  shutter(b,-4.01,0,true)
  shutter(b,-.57,0)
  for(const s of sides){
    b.box(trim,liceuDoor+s*1.035,1.76,.1,.23,3.18,.25)
    b.add('wood',beam,liceuDoor+s*.89,1.61,-.63,.115,2.61,1.23)
    b.box(beam,s*5.81,3.65,.06,.27,7.32,.25)
  }
  b.box(trim,liceuDoor,3.29,.12,2.3,.22,.28)
  b.box(beam,liceuDoor,3.44,.13,2.43,.095,.32)
  const front=b.at(5.94,0,-7.3,pi/2)
  front.box(beam,0,7.16,.147,14.99,.24,.54)
  front.box(0xb29986,0,.14,.17,14.65,.54,.2)
  for(const s of sides)front.box(beam,s*7.17,3.6,.139,.29,7.32,.24)
  for(let i=0;i<6;i++)shutter(front,(i-2.5)*2.314,0,i===3)
  rails(front,1.157,.61,.22,1.87,.97,15,cream)
  for(const s of sides)rails(front.at(1.157+s*.945,0,.41,pi/2),0,0,.22,.4,.97,3,cream)

  // The covered walkway is open at the right-hand door. Keep posts
  // outside both the 1.87 m opening and its straight path from the yard.
  b.add('terracotta',0xbd9570,0,.105,1.09,11.91,.28,2.24)
  b.add('roof',0xe4ac81,0,3.65,1.16,12.37,.16,2.92,0,0,.17)
  b.box(beam,0,3.38,2.51,12.39,.25,.19)
  for(const x of [-5.81,-3.12,-.36,1.88,4.37,5.8]){
    b.box(beam,x,1.81,2.14,.128,3.19,.139)
    for(const s of sides)b.box(beam,x+s*.21,2.84,2.15,.075,.73,.085,0,-s*.7)
    block(x,2.14,.136,.14)
  }
  for(let i=-19;i<=19;i++){
    const x=i*.31
    for(const s of sides)b.box(cream,x,3.054,2.485,.047,.394,.063,0,s*.764)
    b.add('ball',cream,x,2.886,2.488,.104,.105,.087)
  }
  for(const [x,w] of [[-1.96,7.68],[5.09,1.43]]){
    rails(b,x,2.14,.25,w,.82,Math.ceil(w/.127),cream)
    b.box(beam,x,1.11,2.14,w,.086,.135)
    block(x,2.14,w,.15)
  }
  for(let j=0;j<3;j++)b.box(0xb3a69b,liceuDoor,.036+j*.08,2.66-j*.23,2.27,.081,.29)
  b.box(0xb5a698,0,-.087,6.19,11.92,.27,8.17)
  // Capped wall on the west, white metal fence on a low plinth at east.
  for(let i=0;i<10;i++){
    const z=.52+i*1.026,h=3.78-.051*i+.19*Math.cos(i*1.02)
    b.add('wall',cream,-5.88,h/2-.18,z,.25,h+.36,1.03)
    b.box(trim,-5.88,h,z,.32,.095,1.036,0,0,.051+.19*Math.sin(i*1.02))
  }
  block(-5.88,5.13,.25,10.26)
  const fence=b.at(5.96,0,0,pi/2)
  for(const [v,w] of [[1.34,2.62],[6.93,2.5],[9.24,2.03]]){
    fence.box(cream,-v,.19,0,w,.61,.28)
    fence.box(trim,-v,.51,0,w,.12,.32)
    const bars=Math.ceil(w/.159)
    rails(fence,-v,0,.51,w,1.54,bars,cream)
    for(let i=0;i<=bars;i++)fence.add('spire',cream,-v+w*(i/bars-.5),2.129,0,.089,.193,.089)
    block(5.96,v,.32,w)
  }
  for(const v of [.1,2.62,5.68,8.2,10.25]){
    fence.box(cream,-v,1.14,0,.4,2.37,.415)
    fence.box(trim,-v,2.27,0,.53,.145,.51)
    fence.box(beam,-v,2.39,0,.592,.102,.581)
  }
  fence.box(0x284c8c,-5.68,1.71,.231,.397,.231,.036)
  fence.letters('651',white,-5.68,1.71,.255,.326,.175)
}

// EAU 09. A ribbon of glazing curves round the right-hand end. The deep
// terrace occupies the notch in the combined club and commercial roof.
function club(b:Batch,block:Block){
  const ivory=0xf5efdc,rail=0xc7c8be
  b.box(0xe0b573,-2.28,4.21,-2.48,8.94,.91,.32)
  b.box(ivory,-2.42,4.81,-.69,10.28,.39,4.83)
  b.box(0xcac6b2,-2.42,.37,-.38,10.1,.81,5.14)
  for(let j=0;j<5;j++)b.box(0xded5bd,-2.13,.08+j*.154,2.69-j*.33,4.04,.17,.46)
  for(const x of [-6.35,-.21,2.16]){
    b.add('post',red,x,2.65,1.03,.41,4.25,.41)
    b.add('post',cream,x,.91,1.03,.56,.42,.56)
  }
  for(const x of [-5.65,-4.08,-.3,1.26])b.add('glass',0x435665,x,2.54,-2.21,1.46,3.44,.13)
  for(const x of [-6.35,-.21])block(x,1.03,.48,.48)
  block(4.26,-.86,6.58,6.58)
  for(const y of [5.12,5.48,5.84])b.box(rail,-2.53,y,1.59,10,.058,.07)
  for(let i=0;i<=10;i++)b.box(rail,-7.38+i*.97,5.39,1.59,.058,1,.068)
  const radius=3.35
  b.add('post',ivory,4.26,2.39,-.86,6.62,4.94,6.62)
  b.add('post',ivory,4.26,4.8,-.86,7.14,.48,7.14)
  for(let j=-8;j<=8;j++){
    const angle=j*pi/16
    const edge=b.at(4.26+radius*Math.sin(angle),0,-.86+radius*Math.cos(angle),angle)
    edge.add('glass',0x3c535c,0,3.55,.035,.67,1.55,.095)
    edge.box(iron,0,3.55,.1,.058,1.6,.083)
    edge.box(white,0,2.7,.13,.74,.14,.35)
    for(const y of [5.12,5.48,5.84])edge.box(rail,0,y,.116,.71,.06,.067)
    if(j%2===0)edge.box(rail,0,5.4,.115,.063,1,.078)
  }
  // Tropical planting behind the perimeter rail in the inventory photo.
  for(let j=0;j<7;j++){
    const shrub=b.at(-7.03+j*.44,.94,2.33)
    for(let n=0;n<5;n++)shrub.add('blade',n%2?0x536a35:0x748242,0,.26,0,.31,.91,.24,n*1.26,.55)
  }
  for(const [x,w] of [[-5.92,3.44],[3.56,7.87]]){
    b.box(0x43454a,x,.34,3.18,w,.8,.29)
    rails(b,x,3.18,.69,w,1.74,Math.ceil(w/.21))
    block(x,3.18,w,.3)
  }
  for(const k of sides)rails(b.at(-2.26+k*1.91,0,3.18,pi/2),.94,0,0,1.88,2.1,10)
  // Adjoining bays on the same machine-detected outline.
  for(let j=0;j<4;j++){
    const x=-10.38-j*5.92,z=j<2?.99:-1.01
    b.add('glass',0x536366,x,1.76,z,5.52,3.55,.22)
    for(const k of [-1,0,1])b.box(cream,x+k*2.7,1.7,z+.16,.093,3.56,.15)
    b.box(j%2?0x406d70:0x844337,x,3.83,z+.21,5.96,.74,.84)
    b.box(cream,x,4.26,z+.23,5.99,.17,1.04)
  }
}

// Two-storey corner hotel on Dom Pedro II. The upper floor spans the
// forecourt. The recessed shop and the supports are solid at street level.
function hotel(b:Batch,block:Block,root:T.Group,modern:T.Group){
  const blue=0x7798ae,yellow=0xf8d78b
  b.box(yellow,-1.19,6.16,-.07,15.92,3.42,.23)
  for(const x of [-5.11,-1.75,1.34,4.12,7.83])sash(b,x,6.06,.079,2.15,1.91,white)
  for(const y of [4.54,7.86]){
    b.box(white,-1.23,y,.86,15.94,.28,2.04)
    b.add('post',white,-8.96,y,1.03,1.72,.28,1.72)
  }
  for(const x of [-8.95,-4.88,-.82,3.25,6.46])b.box(blue,x,6.24,1.68,.15,3.38,.2)
  b.box(yellow,-1.3,4.94,1.68,15.58,.38,.21)
  b.box(blue,-1.32,5.82,1.68,15.62,.085,.14)
  for(let j=0;j<61;j++)for(const s of sides)
    b.box(red,-8.83+j*.25,5.45,1.7,.081,.73,.088,0,s*.48)
  b.box(blue,0,4.22,.67,18.41,.34,1.75)
  // Only the right-hand part of the frontage reaches the pavement.
  // The adjoining hotel forecourt has a low perforated screen.
  b.box(white,3.61,1.93,-4.13,10.67,4.35,6.38)
  block(3.61,-4.13,10.67,6.38)
  b.box(0x253960,3.61,3.42,-.74,10.9,1,.76)
  for(const x of [-.37,2.28,4.93,7.58]){
    b.add('glass',0x638090,x,1.52,-.87,2.36,2.71,.12)
    b.box(white,x,2.48,-.79,2.4,.098,.1)
    b.box(white,x,1.49,-.74,.073,2.91,.067)
    b.add('light',0xfff1bb,x,2.92,-.54,.44,.047,.21)
  }
  sign(modern,'Colchões Ortobom',3.61,3.42,-.34,3.83,.68,0,'#ffffff','#253960')
  for(const y of [.14,1.09])b.box(blue,-6.42,y,.11,5.94,.23,.32)
  for(let j=0;j<22;j++)for(const s of sides)
    b.box(red,-9.16+j*.26,.61,.11,.087,.84,.12,0,s*.48)
  b.box(blue,-3.52,.63,.11,.26,1.21,.31)
  block(-6.42,.11,5.94,.32)
  // Turn the shop windows into the shaded portico.
  const returns=b.at(-1.73,0,-4.42,-pi/2)
  for(let j=0;j<3;j++){
    returns.add('glass',0x476472,(j-1)*2.19,1.44,.07,2.03,2.71,.09)
    returns.box(white,(j-1)*2.19,1.44,.14,.071,2.82,.13)
  }
  returns.box(0x253960,.59,3.42,.19,5.85,1,.68)
  const wing=b.at(-9.17,0,-.11,-pi/2+.109)
  for(let j=0;j<12;j++)sash(wing,-j*3.91-1.74,6.28,.07,1.4,1.53,white)
  wing.box(blue,-23.4,4.12,.22,46.85,.39,.68)
  for(let j=0;j<5;j++){
    const at=j*5.26
    wing.box(blue,-at,2,.28,.42,4.16,.48)
    for(const s of sides)wing.box(blue,-at+s*.46,3.77,.28,1.12,.43,.53,0,s*.45)
    block(-9.4-at*.109,-at,.58,.53)
  }
  b.box(white,-.72,1.96,-20.53,14.1,4.4,4.21)
  block(-.72,-20.53,14.1,4.21)
  b.box(cream,-3.56,1.98,-34.16,14.22,4.56,23.61, .109)
  block(-3.56,-34.16,14.22,23.61,.109)
  for(let j=0;j<4;j++){
    const x=-5.44-j*4.5
    wing.add('light',0xfff1bb,x,4.08,-1.64,1.01,.079,.4)
    if(!j)continue
    const entrance=wing.at(x,0,-2.84)
    entrance.add('glass',0x31444a,0,1.11,0,2.21,2.25,.13)
    entrance.add('disk',0x31444a,0,2.22,.13,2.21,2.18,1)
    entrance.add('arch',cream,0,2.22,.19,2.4,2.4,1.4)
    entrance.box(cream,0,1.16,.14,.085,2.38,.12)
  }
  b.box(0xdacbb4,-5.56,.026,-3.73,7.6,.089,8.28)
  b.box(white,-8.89,1.99,-7.36,2.1,4.51,.28)
  block(-8.89,-7.36,2.1,.28)
  sash(b,-7.42,1.56,-7.14,2.48,2.72,blue)
  sash(b,-4.98,1.56,-7.14,2.12,2.72,blue)
  sign(modern,'HOTEL BANDEIRANTE',-6,3.67,-7.18,5.35,.58,0,'#5b3526','#ffefcf')
  b.box(blue,-9.25,3.07,.32,.62,2.32,.55)
  root.add(modern)
  for(const [j,letter] of [...'HOTEL'].entries())
    sign(modern,letter,-9.25,3.97-j*.45,.62,.6,.46,0,'#2d2320','#ffb74d')
}

// Avenida Dom Pedro II, 487. The municipal photo shows three levels, a
// broad blank pier on the left and two continuous bands of office windows.
function cityHall(b:Batch,block:Block,root:T.Group,services:Batch){
  const render=0xe8edee,frame=0xf9f6ee,aluminium=0xb5b5af
  b.box(render,0,8.25,.01,21.61,9.96,.21)
  b.box(frame,0,13.21,.038,21.72,.18,.32)
  b.box(0x947e70,5.36,.97,.15,10.74,2.14,.16)
  b.box(0x776358,-8.1,.37,.15,5.42,.98,.14)
  const ribbon=(x:number,y:number,width:number,height:number,count:number)=>{
    const span=width/count
    b.box(0x526467,x,y,.14,width,height,.14)
    for(let i=0;i<count;i++){
      const dx=x-width/2+(i+.5)*span
      b.add('glass',0x758c93,dx,y,.23,span-.036,height-.024,.096)
      if((i*3+count)%7<3){
        // Venetian blinds at varying depths behind the exterior grille.
        const h=height*(i%3===0?.41:.83)
        b.box(i%2?0xd6cec1:0xcac4b4,dx,y+(height-h)/2,.29,span-.074,h,.046)
        for(let j=1;j<10;j++)b.box(aluminium,dx,y+height/2-h*j/10,.32,span-.076,.018,.025)
      }
      b.box(frame,dx-span/2,y,.33,.058,height,.1)
    }
    b.box(frame,x,y+height*.29,.33,width,.076,.109)
    for(const k of sides){
      b.box(frame,x+k*width/2,y,.33,.17,height+.42,.5)
      b.box(frame,x,y+k*height/2,.33,width+.14,.18,.56)
    }
  }
  ribbon(5.41,2.13,10.28,1.26,10)
  ribbon(2.59,5.33,15.97,3.13,18)
  ribbon(2.59,9.91,15.97,2.71,18)
  for(let j=0;j<112;j++)b.box(aluminium,-5.29+j*.142,5.33,.5,.026,3.09,.055)
  for(const y of [4.18,6.47])b.box(aluminium,2.59,y,.508,15.95,.042,.072)
  // The four air conditioners are only present in Hoje.
  for(const [x,y] of [[-3,8.76],[2.37,8.76],[7.72,8.76],[1.49,6.54]]){
    services.box(0xd8d4c7,x,y,.76,.83,.56,.72)
    services.add('post',0x626462,x,y,1.13,.44,.043,.44,0,0,pi/2)
    for(let k=-3;k<=3;k++)services.box(aluminium,x+k*.06,y,1.17,.018,.44,.043)
    services.box(0x7e7a74,x,y-.34,.72,1.02,.089,.96)
  }
  // Recessed entrance below the flags.
  b.box(0x233337,-2.55,3.2,.196,5.44,.22,.13)
  for(const k of sides){
    b.box(frame,-2.55+k*2.72,1.57,.45,.21,3.39,.71)
    b.box(aluminium,-2.55+k*1.31,1.54,.32,.042,3.04,.058)
    b.box(0xdacfaf,-2.55+k*1.41,1.19,.39,.038,.6,.081)
  }
  for(const j of [0,3]){
    const x=-2.55+(j-1.5)*1.29
    b.add('glass',0x405c64,x,1.52,.279,1.25,2.99,.038)
    b.box(0x428164,x,1.39,.318,1.26,.15,.022)
  }
  b.box(frame,-2.55,3.42,.4,5.72,.45,.94)
  b.box(0xa7a49b,-2.55,.021,.76,5.54,.15,1.54)
  sign(root,'P R E F E I T U R A',-8.07,4.93,.139,3.85,.81,0,'#465356',null)
  sign(root,'M U N I C I P A L',-8.07,4.12,.139,3.85,.81,0,'#465356',null)
  sign(root,'4 8 7',-2.55,3.44,.89,1.15,.63,0,'#464a49',null)
  for(const k of [-1,0,1]){
    const pole=b.at(-2.55+k*.79,3.69,.76)
    pole.add('post',aluminium,0,1.59,.31,.052,3.31,.052,0,0,.19)
    pole.add('ball',0xd4af56,0,3.26,.63,.113,.113,.113)
    const base=k===-1?white:0x24784e
    for(let i=0;i<6;i++){
      const flap=pole.at(-.09-i*.071,2.12,.68+.062*Math.sin(1.7*i),Math.cos(i*1.7)*.59)
      flap.box(k===1&&i===3?white:base,0,0,0,.131,1.99-i*.084,.061,0,-.13)
    }
    if(k===0){
      pole.box(0xf1bd30,-.29,2.14,.81,.34,.36,.043,0,pi/4)
      pole.add('disk',0x304b84,-.29,2.14,.844,.25,.25,1)
    }else pole.add('gable',0xbd4331,-.28,2.11,.81,.29,.35,.042)
  }
  // The planted beds flank a clear approach from the avenue.
  for(const [x,w] of [[-8.11,5.21],[5.45,10.53]]){
    b.box(0x998778,x,.16,.84,w,.44,1.61)
    b.box(0x526434,x,.39,.84,w-.13,.11,1.46)
    block(x,.84,w,1.61)
    for(let j=0;j<Math.floor(w/1.16);j++){
      const shrub=b.at(x-w/2+.66+j*1.16,.35,1)
      const high=x<0?1.1:.75+.26*Math.sin(j*1.21)
      for(let n=0;n<3;n++)shrub.add('leaf',0x99b07c,0,.11+high/2,0,1.83,high*1.56,1,n*pi/3+j)
      if(x<0&&j%2===1){
        for(let n=0;n<10;n++){
          const branch=shrub.at(0,.68,0,n*2.39)
          branch.add('blade',n%2?0x455d34:0x668057,.36,.58,0,.22,1.57,.19,0,-.51-n*.064)
        }
      }else if(j===1||j===4){
        shrub.add('trunk',wood,0,1,0,.16,2.03,.16)
        for(let n=0;n<4;n++)shrub.add('leaf',j===1?0x90a678:0xc2c99d,0,1.77,0,2.01,2.34,1,n*pi/4)
      }
    }
  }
}

export function historicFronts(site:(x:number,z:number,angle:number)=>T.Group,m:Materials,walls:Walls,blocks:Blocks,rooms:Room[]){
  const modern=new T.Group()
  const records=Object.values(blocks.cells).flat()
  const offices=new T.Group()
  const parapets:Record<number,number>={14884:13.26,8272:5.75,2329:7.26,2408:8.57,13816:4.92}
  // Each index identifies the roof edge replaced by a working front wall.
  // The hotel has its own open colonnade at ground level.
  const plans:Record<number,Omit<Plan,'frame'|'name'> & {x:number,z:number,edge:number}>={
    14884:{kind:'hall',x:-2.55,z:0,edge:4,width:14,depth:10,height:3.16,gap:2.57,paint:0xe8edee},
    13816:{kind:'club',x:-2.21,z:-2.43,edge:6,width:9.44,depth:11.33,height:3.77,gap:2.14,
      paint:0xe0b573,floor:.79,stairs:{width:3.79,run:1.67,landing:3.73}},
    8272:{kind:'classroom',x:13.46,z:-5.12,edge:13,width:8.29,depth:12,height:3.84,gap:2.12,paint:0xffebd0},
    2329:{kind:'liceu',x:0,z:0,edge:5,width:11.87,depth:14.55,height:3.51,gap:1.87,door:liceuDoor,
      paint:0xfff5e8,floor:.25,stairs:{width:2.25,run:.6,landing:2.11}},
    2408:{kind:'hotel',x:-.72,z:-7.36,edge:-1,width:14.1,depth:11.14,height:4.1,gap:1.82,door:-1.95,paint:0xffebc6}
  }
  for(const {frame,id,name} of [...facades,{frame:hallFrame,id:14884,name:'Prefeitura Municipal'}]){
    const root=site(frame.east,frame.south,frame.yaw),b=new Batch()
    const block:Block=(x,z,w,d,yaw=0)=>walls.add(...frame.world(x,z),w,d,frame.yaw+yaw)
    const points=id===14884?hallRoof.map(([x,z])=>new T.Vector2(x/100,z/100))
      :outline(records.find(row=>row[2]===id)!)
    const ring=points.map(p=>{
      const [x,z]=frame.local(p.x,p.y)
      return new T.Vector2(x,-z)
    })
    const plan=plans[id]
    const base=plan.height+(plan.floor??.12)
    const top=parapets[id]
    const shell=new T.ExtrudeGeometry(new T.Shape(ring),{depth:top-base,bevelEnabled:false})
    const plaster=m.types.wall[1].clone()
    // Scale the shell UVs once so colour, normal and roughness stay aligned.
    const uv=shell.getAttribute('uv')
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.54,uv.getY(i)*.54)
    plaster.color.set(id===2408?0xffedc7:id===14884?0xe8edee:0xfff7e4)
    const body=new T.Mesh(shell.rotateX(-pi/2).translate(0,base,0),plaster)
    body.castShadow=body.receiveShadow=true
    root.add(body)
    if(id!==2408)for(let i=0;i<ring.length;i++){
      if(i===plan.edge)continue
      const a=ring[i],p=ring[(i+1)%ring.length]
      const x=(a.x+p.x)/2,z=-(a.y+p.y)/2,yaw=Math.atan2(p.y-a.y,p.x-a.x)
      b.add('wall',plan.paint,x,base/2-.24,z,a.distanceTo(p)+.09,base+.49,.25,yaw)
      block(x,z,a.distanceTo(p),.25,yaw)
    }
    const plaques=new T.Group()
    plaques.position.set(plan.x,0,plan.z);root.add(plaques)
    lobby(b.at(plan.x,0,plan.z),plaques,walls,rooms,{...plan,name,frame:atDoor(frame,plan.x,plan.z)})
    if(id===14884){
      const services=new Batch()
      for(const [x,w] of [[-10.18,1.27],[7.63,6.37]]){
        b.box(0xe8edee,x,1.54,0,w,3.54,.23)
        block(x,0,w,.23)
      }
      cityHall(b,block,root,services)
      offices.add(services.build(m))
      root.add(offices)
    }
    if(id===13816)club(b,block)
    if(id===2329)liceu(b,block)
    if(id===8272){
      b.add('wall',plan.paint,18.24,1.92,-5.59,1.48,4.13,.65)
      block(18.24,-5.59,1.48,.65)
      school(b,block)
    }
    if(id===2408)hotel(b,block,root,modern)
    root.add(b.build(m))
  }
  return [modern,offices]
}

// EAU 12. The protected front is just the first part of the former school.
// The long west wing and the offset classrooms follow the rear roof edges.
export function mariaAmalia(b:Batch,root:T.Group,walls:Walls,rooms:Room[]){
  const {frame,name}=amalia
  const paint=0xfff1d9,blue=0x35516a
  const block=barrier(walls,frame)
  lobby(b,root,walls,rooms,{name,frame,kind:'classroom',width:10.25,depth:16.2,height:5.19,
    paint,gap:2.49,stairs:{width:3.26,run:1.81,landing:.88},floor:.63})
  pitched(b,0,5.83,-8.1,10.33,1.21,16.2)
  for(const [x,z,w,d] of [[-12.55,-5.34,14.92,10.68],[12.55,-4.73,14.92,9.46],[-15.05,-22.87,9.93,24.38]]){
    const wing=b.at(x,0,z)
    wing.add('wall',paint,0,2.44,0,w,5.89,d)
    block(x,z,w,d)
    if(z< -10)pitched(wing,0,5.39,0,w,1.58,d)
    else pitched(wing.at(0,0,0,pi/2),0,5.37,0,d,1.55,w)
  }
  b.add('wall',paint,0,5.62,.03,10.54,.81,.47)
  for(const s of sides){
    b.box(blue,s*10.54,.423,.147,18.45,.86,.21)
    b.box(white,s*10.54,.94,.19,18.45,.16,.31)
    for(const y of [4.86,5.25])b.box(cream,s*11.29,y,.14,17.46,.14,.59)
    for(let j=0;j<5;j++){
      const x=s*(4.22+j*3.39)
      sash(b,x,2.95,.123,2.52,2.16,white)
      for(let k=-4;k<=4;k++)b.box(blue,x+k*.28,2.95,.32,.046,2.13,.055)
      for(const dy of [-.42,.04])b.box(blue,x,2.95+dy,.32,2.51,.058,.067)
    }
    b.box(white,s*1.88,3.05,.43,.64,6.1,.95)
    b.box(blue,s*1.88,2.17,.938,.29,2.91,.056)
    b.box(cream,s*1.88,4.15,.44,.92,.26,1.1)
    b.box(white,s*1.88,.82,.4,.92,1.66,1.18)
    b.add('light',0xffda8c,s*1.88,3.24,.991,.154,.331,.122)
    b.box(blue,s*2.45,3.51,.34,.49,.63,.12)
    b.box(white,s*10.79,.31,3.23,18,.62,.29)
    rails(b.at(s*10.79,0,0),0,3.23,.62,18,.71,91,blue)
    for(let k=0;k<=5;k++){
      const x=s*(1.79+k*3.6)
      b.box(paint,x,.733,3.23,.43,1.46,.44)
      b.box(white,x,1.48,3.23,.52,.13,.53)
    }
    block(s*10.79,3.23,18,.4)
    block(s*1.84,1.35,.51,2.81)
    b.box(paint,s*1.84,.513,1.38,.51,1.06,2.8)
  }
  b.add('arch',paint,0,3.21,.43,3.42,1.58,.91)
  b.add('fanlight',blue,0,3.51,.136,2.55,1.08,1)
  b.box(paint,0,4.89,.46,5.61,1.45,.92)
  b.box(cream,0,5.71,.46,5.89,.22,1.17)
  b.box(blue,0,5.96,.38,5.68,.12,1.11)
  sign(root,'ESCOLA MUNICIPAL',0,5.14,.946,3.86,.27,0,'#3a4d5c',null)
  sign(root,'MARIA AMÁLIA',0,4.73,.946,4.44,.51,0,'#34465d',null)
  b.add('marble',white,0,.313,.44,3.24,.626,.91)
  for(let j=0;j<5;j++){
    const h=(j+1)*.126
    b.add('marble',cream,0,h/2,2.55-j*.366,3.22,h,.38)
  }
}
