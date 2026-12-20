import {roseTrim,roseWindow} from './rose'
import {multiuseHall} from './multiuso'
import {marketHall} from './market'
import {meetingHall} from './chapel'
import {buildParish} from './parish'
import {sanctuary} from './sanctuary'
import {lobby} from './publicRooms'
import {churches,nave,opening,barrier,type Room} from './rooms'
import {mariaAmalia,historicFronts} from './architecture'
import * as T from 'three'
import {loadAsset} from './assets'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Batch,pi,sign,Walls,type Materials} from './kit'
import {chapels,chimneyCentre,amalia,multiuso,market,parishes,archiveFrame,atDoor,stationRooms,archiveCentre,archiveName,basilicaFrame,cinemaFrame,cinemaScale,gymCentre,matrizFrame,stationFrame,stationEnds,neighbours,lotFront,coretoFrame,coretoName,coretoCentre,fountainCentre,stadiums} from './placement'
import {fountain} from './fountain'
import {gymYaw} from './sports'
import {waterTower,tibiraTank} from './placement'
import {historicTower,tibira} from './reservoirs'
import type {Blocks,Streets} from './places'

const cream=0xffefc8,green=0x6f9074,white=0xfff8db,brown=0x78412a,iron=0x272e2c,gold=0xf3b852
const dark=0x202c30
const sides=[-1,1]
export type Ground=(x:number,z:number)=>number

function cross(b:Batch,x:number,y:number,z:number,h=1.6) {
  b.add('brass',0xd3a252,x,y,z,.09,h,.09)
  b.add('brass',0xd3a252,x,y+h*.19,z,h*.61,.09,.09)
}
function portal(b:Batch,x:number,y:number,z:number,w:number,h:number,trim:number,isDoor:boolean|'open'=false) {
  const r=w/2
  b.add('fanlight',dark,x,y+h,z+.02,w,w,1)
  b.add('arch',trim,x,y+h,z+.12,w*1.2,w*1.2,1.3)
  b.add('arch',cream,x,y+h,z+.14,w*.99,w*.99,.6)
  for(const a of [-1,-.5,0,.5,1])b.box(trim,x+Math.sin(a)*r*.44,y+h+Math.cos(a)*r*.44,z+.08,.042,.89*r,.05,0,-a)
  b.box(trim,x,y+h,z+.1,w,.13,.23)
  for(const s of sides) {
    b.box(trim,x+s*r*1.1,y+h/2,z+.12,w*.1,h,.24)
    b.box(white,x+s*r*1.1,y+h-.05,z+.17,w*.16,.12,.32)
    if(isDoor==='open'){
      const leaf=b.at(x+s*(r-.04),y,z+.02,s*pi/2)
      leaf.add('wood',0x89543c,.62*s,h/2,0,1.28,h,.13)
      for(let j=0;j<3;j++)leaf.add('wood',0xa16a44,.62*s,h*(j+.5)/3,.067,.94,h*.247,.09)
      leaf.add('brass',gold,1.03*s,1.16,.17,.041,.41,.075)
    }else if(isDoor) {
      b.box(brown,x+s*w*.25,y+h*.5,z+.036,w*.49,h,.1)
      for(let row=0;row<3;row++) {
        b.box(0x553021,x+s*w*.25,y+h*(row+.5)/3,z+.098,w*.37,h*.27,.05)
        b.box(0x884a2a,x+s*w*.25,y+h*(row+.5)/3,z+.13,w*.32,h*.23,.05)
      }
      b.add('brass',gold,x+s*.13,y+1.07,z+.18,.055,.38,.075)
    } else {
      b.box(cream,x+s*w*.17,y+h/2,z+.08,.048,h,.07)
    }
  }
  if(!isDoor){
    b.add('glass',0x395362,x,y+h/2,z+.025,w,h,.06)
    b.box(trim,x,y,z+.07,w+.31,.15,.24)
  }
}
function gable(b:Batch,x:number,y:number,z:number,w:number,h:number,d:number,trim:number) {
  b.add('gable',cream,x,y+h/2,z,w,h,d)
  for(const s of sides)b.box(trim,x+s*w/4,y+h/2,z,Math.hypot(w/2,h)+.38,.22,d+.25,0,-s*Math.atan2(h,w/2))
}
function tower(b:Batch,x:number,z:number,y:number,r:number,trim:number) {
  b.add('post',trim,x,y,z,r*2.3,.28,r*2.3)
  for(let i=0;i<8;i++){
    const a=i*pi/4
    const c=b.at(x+Math.sin(a)*r,y,z+Math.cos(a)*r,a)
    c.box(cream,-r*.38,1.54,0,r*.2,3,.24)
    c.box(trim,-r*.38,.37,0,r*.28,.58,.33)
    c.add('arch',cream,0,2.5,0,.78*r,.87*r,2.4)
    c.box(cream,0,2.99,0,.87*r,.37,.22)
  }
  b.add('post',iron,x,y+1.65,z,.11,2.6,.11)
  b.add('trunk',0x66522f,x,y+1.1,z,r,.8,r)
  b.add('post',trim,x,y+3.22,z,r*2.46,.29,r*2.46)
  b.add('spire',white,x,y+5.91,z,r*2.43,5.26,r*2.43)
  b.add('ball',gold,x,y+8.54,z,.32,.32,.32)
  cross(b,x,y+9.1,z,1.12)
}
function basilica(b:Batch) {
  gable(b,0,14,0,11.2,3.4,42.3,green)
  for(const s of sides)b.add('roof',0xffbe91,s*2.82,15.86,-.09,6.85,.17,42.21,0,-s*.546)
  cross(b,0,18.04,21)
  b.add('light',0xfff3cf,0,18.06,21.056,.079,1.53,.04)
  b.add('light',0xfff3cf,0,18.34,21.056,.96,.079,.04)
  roseTrim(b)
  b.add('arch',green,0,11.04,21.32,6.24,6.24,1.6)
  for(let j=-8;j<=8;j++){
    const h=17.15-Math.abs(j)*.306
    b.box(green,j*.5,h-.28,21.16,.48,.57,.24)
  }
  for(const s of sides) {
    const x=s*8.48
    b.add('roof',0xfdb787,x,9.22,0,6.87,.25,42.35,0,-s*.346)
    const tx=s*4.55
    b.box(cream,tx,8.07,20.1,2.25,16.15,2.46)
    for(const k of sides)b.box(green,tx+k*1.06,8.05,21.39,.18,16.1,.21)
    for(const k of sides)for(let i=0;i<7;i++){
      b.box(green,tx+k*.94,1.78+i*.86,21.46,.39,.41,.18)
    }
    for(const y of [1.53,7.7,12.5,15.7,16.1])b.box(green,tx,y,20.1,2.58,.23,2.93)
    for(const y of [4,9.15,13.52])portal(b,tx,y,21.35,.49,1.26,green)
    tower(b,tx,20.1,16.18,1.19,green)
    for(let i=0;i<7;i++) {
      const side=b.at(s*11.49,0,18-i*6,s*pi/2)
      const high=b.at(s*5.51,0,18-i*6,s*pi/2)
      for(const [row,h] of [[side,2.48],[high,10.12]] as const) {
        for(const k of sides)portal(row,.76*k,h,0,1,h>4?1.86:2.65,green)
        row.add('arch',green,0,h+2.8,.02,4,2.7,1.4)
        row.box(green,2.6,h+1.3,0,.32,h>4?4.9:8,.58)
        for(let n=0;n<8;n++){
          const top=h>4?13.62:7.56
          row.box(green,n*.75-2.7,top,0,.28,.38,.28)
          row.add('blade',green,n*.75-2.7,top-.21,.06,.28,.45,.24)
        }
      }
      if(i===1||i===4){
        const porch=side.at(0,0,.28)
        portal(porch,0,.22,0,2.3,3.68,green,true)
        gable(porch,0,5.19,0,3.35,1.67,.52,green)
        porch.box(green,0,4.15,.65,3.16,.16,1.61)
        for(const k of sides)porch.box(green,1.42*k,2.61,.15,.2,5.16,.41)
      }
    }
    for(const y of [1.22,7.73,8])b.box(green,s*11.44,y,0,.31,.18,42.29)
    b.box(green,s*11.48,4,21,.34,8,.48)
    b.box(green,s*11.48,7.55,0,.34,.24,42)
    b.box(green,s*5.55,13.81,0,.28,.21,42)
  }
  for(const x of [-8.42,0,8.42]){
    opening(b,x,21.13,5.71,7.48,2.69,4.72,0xe9e9c8,.19)
    gable(b,x,6.66,21.3,5.95,2.44,.62,green)
    portal(b,x,1.1,21.34,2.69,3.62,green,'open')
    for(const s of sides){
      b.box(green,x+s*2.68,3.98,21.46,.32,5.81,.41)
      b.box(green,x+s*2.05,1.34,21.46,1,.54,.49)
      b.add('post',green,x+s*1.63,2.98,21.56,.26,3.83,.26)
      b.add('post',cream,x+s*1.63,4.76,21.56,.39,.22,.39)
      b.box(white,x+s*1.08,7.12,21.64,.58,.91,.13)
      b.add('disk',white,x+s*1.08,7.58,21.72,.58,.58,1)
    }
    b.add('arch',white,x,4.71,21.58,3.54,3.54,1.19)
    // Three round lights in the fanlight and the shallow arched niche
    // in each of the green porch gables.
    b.add('fanlight',cream,x,4.72,21.56,2.67,2.67,1)
    for(const n of [-1,0,1]){
      const d=n?.62:.79
      b.add('disk',0x41302e,x+n*.83,n?5.15:5.41,21.59,d,d,1)
      b.add('ring',0xcd9764,x+n*.83,n?5.15:5.41,21.61,d,d,.54)
    }
    b.box(white,x,7.25,21.67,.91,1.29,.12)
    b.add('fanlight',white,x,7.89,21.74,.91,.91,1)
    if(!x){
      b.add('disk',dark,x,7.79,21.75,.7,.7,1)
      b.box(dark,x,7.31,21.75,.7,.98,.07)
      b.add('trunk',0x92644b,x,7.21,21.83,.41,.82,.24)
      b.add('ball',0xffcb8c,x,7.74,21.83,.21,.24,.23)
    }
  }
  for(let i=0;i<7;i++) {
    b.box(0xa1896e,0,.08*(i+1),23.8-.35*i,23.6,.16*(i+1),.39)
    b.box(0xd8c19c,0,.16*(i+1),23.8-.35*i,23.6,.044,.42)
  }
}

function station(b:Batch,root:T.Group,walls:Walls,rooms:Room[]) {
  const block=barrier(walls,stationFrame)
  const red=0xd88053
  for(const end of stationEnds){
    const k=Math.sign(end),length=Math.abs(end)-3
    const wing=b.at(k*(3+length/2),0,0)
    const bays=Math.round(length/3.4),gap=length/bays
    const {name,x:door}=stationRooms[k<0?1:0]
    const width=gap*3
    const frame=atDoor(stationFrame,door,7.4)
    const plaques=new T.Group()
    plaques.position.set(door,0,7.4);root.add(plaques)
    lobby(b.at(door,0,7.4),plaques,walls,rooms,{
      kind:k<0?'museum':'library',name,frame,width,depth:11.9,height:4.57,gap:2.13,paint:0xe38158
    })
    // Keep the original wing around a three-bay public room.
    const [lo,hi]=[k*3,end].sort((a,b)=>a-b)
    for(const [left,right,back,front] of [
      [lo,door-width/2,-7.4,7.4],[door+width/2,hi,-7.4,7.4],[door-width/2,door+width/2,-7.4,-4.5]
    ]){
      if(right-left<.01)continue
      const x=(left+right)/2,z=(back+front)/2
      b.add('wall',0xe38158,x,2.58,z,right-left,5.16,front-back)
      b.add('brick',0xc56c58,x,.45,z,right-left,.9,front-back+.07)
      block(x,z,right-left,front-back)
    }
    block(k*2.2,0,1.6,14.8)
    b.add('wall',0xe38158,door,4.92,1.45,width,.51,11.9)
    for(const s of sides)b.add('brick',0xc56c58,door+s*(width+2.13)/4,.45,7.4,(width-2.13)/2,.9,.11)
    wing.box(cream,0,4.81,0,length+.3,.24,15)
    for(const s of sides){
      wing.add('roof',0xffffff,0,6.02,s*4.82,length+1.05,.2,10.1,0,0,s*.245)
      const facade=wing.at(0,0,s*7.43,s<0?pi:0)
      facade.box(cream,0,4.72,2.19,length+1,.19,.13)
      for(let i=0;i<bays;i++) {
        const x=(i+.5)*gap-length/2
        if(s>0&&Math.abs(k*(3+length/2)+x-door)<.05){
          portal(facade,x,.12,0,2.13,2.93,cream,'open')
          for(const side of sides)block(door+side*1.055,6.68,.14,1.29)
        }else{
          portal(facade,x,1.14,0,1.41,2.12,cream)
          for(const j of sides)facade.box(brown,x+j*.795,2.15,.13,.18,2.3,.25)
          for(const y of [1.84,2.57])facade.box(cream,x,y,.12,1.42,.05,.054)
        }
        const pillar=x-gap/2
        facade.box(red,pillar,2.56,0,.29,5.16,.43)
        facade.box(cream,pillar,4.65,0,.52,.28,.6)
        facade.box(brown,pillar,4.19,.99,.13,.14,2.37,0,0,-.55)
        facade.box(brown,pillar,4.97,1.09,.14,.15,2.45,0,0,.245)
        for(let j=0;j<9;j++)facade.add('blade',cream,pillar+j*gap/9,4.56,2.2,gap/9,.33,.12)
      }
    }
    const g=b.at(end,0,0,k*pi/2)
    // The end wall in the Circuito aerial has two barred arched
    // windows. Access is from the long elevation and centre passage.
    const ochre=0xf4b763,salmon=0xd56b50
    g.add('wall',salmon,0,2.58,.05,14.78,5.18,.18)
    g.add('gable',salmon,0,6.09,.085,17.47,2.24,.29)
    g.box(0xac4731,0,.43,.214,14.85,.83,.18)
    for(const s of sides){
      g.box(ochre,s*6.94,2.57,.18,.95,5.18,.34)
      g.box(cream,s*4.73,3.71,.18,1.58,.53,.15)
      for(let j=-3;j<=3;j++)g.box(brown,s*4.73+j*.202,3.71,.27,.083,.27,.04)
      const x=s*1.96
      portal(g,x,1.18,.214,2.58,1.98,ochre)
      g.box(white,x,2.17,.31,2.53,1.91,.077)
      for(let j=-2;j<=2;j++)g.box(brown,x+j*.45,2.17,.37,.038,1.96,.05)
      for(let j=-1;j<=1;j++)g.box(brown,x,2.17+j*.48,.38,2.58,.033,.047)
      g.box(ochre,x,1.11,.27,3.19,.21,.63)
      g.box(white,s*4.84,6.04,.59,10.07,.158,.18,0,-s*.245)
      for(let j=0;j<24;j++)g.add('blade',white,s*(j+.5)*.408,7.05-j*.102,.59,.47,.49,.136)
      g.box(cream,s*8.52,4.37,.314,.16,2.91,.184,0,-s*.92)
    }
    g.add('spire',white,0,7.53,.48,.186,.77,.186)
    b.add('wall',0xffcc87,k*2.26,2.6,0,1.68,5.2,14.8)
    b.box(red,k*1.56,2.08,7.43,.28,4.15,.32)
    b.box(red,k*2.79,2.54,8.34,.38,5.07,.38)
    b.box(cream,k*2.79,4.69,8.34,.64,.24,.64)
    b.box(cream,k*2.79,.26,8.34,.58,.52,.58)
    b.add('roof',0xffffff,k*1.8,6.36,.3,4,.21,19.6,0,-k*.46)
    for(let i=0;i<13;i++)b.add('blade',cream,k*.27*i,6.91-.135*i,10.14,.28,.44,.15)
  }
  // The centre bay is a public room, with a clear passage to the platform.
  b.box(0xf1c880,0,4.5,7.34,3,1.42,.24)
  b.add('arch',cream,0,3.57,7.53,3.04,2.6,1.45)
  b.box(brown,0,4.91,0,6.35,.18,14.8)
  for(const x of [-2.95,2.95])b.box(brown,x,2.45,0,.12,4.9,13.55)
  gable(b,0,5.2,.25,6.3,1.97,19.53,red)
  for(const z of [-4,0,4])b.add('light',0xffeab2,0,4.78,z,.72,.11,.72)
}

// The façade opens north. The high barred cross at the opposite end
// distinguishes the view from the two small gardens south of the nave.
function matrizRear(end:Batch,trim:number){
  const tiles=0x97442b,glass=0x253944
  end.box(trim,0,.72,.08,18.12,1.44,.18)
  for(const [z,w,h,c] of [[.13,1.03,5.41,trim],[.23,.68,5.06,glass]]){
    end.box(c,0,7.61,z,w,h,.12)
    end.box(c,0,8.36,z+.02,h*.7,w,.12)
  }
  for(const k of [-1,0,1]){
    end.box(iron,k*.19,7.61,.33,.038,5.07,.05)
    end.box(iron,0,8.36+k*.19,.33,3.54,.038,.05)
  }
  for(let i=0;i<14;i++)end.box(iron,0,5.12+i*.38,.32,.74,.036,.05)
  for(const s of sides){
    const x=s*5.75
    end.box(0xfff8eb,x,2.61,.25,6.61,5.2,.58)
    end.box(trim,x,.59,.55,6.64,1.18,.12)
    end.add('roof',0xffd2ab,x,5.52,.48,6.92,.21,1.48,0,0,.45)
    end.box(tiles,x,5.19,1.14,6.98,.14,.18)
    end.box(white,x,4.96,.59,6.83,.23,.31)
    for(const d of [-1.83,0,1.83])portal(end,x+d,1.51,.57,1.03,2.05,trim)
    for(const d of [-3.13,3.13])end.add('post',white,x+d,2.56,.74,.14,5.13,.14)
    end.box(trim,s*8.77,7.55,.12,.44,4.93,.24)
  }
}

function matrizSide(side:Batch,s:number,trim:number){
  for(const [y,h] of [[.63,1.26],[1.34,.12],[5.56,.22],[9.85,.33]])
    side.box(trim,0,y,.065,37.74,h,.17)
  for(const y of [5.73,9.61])side.box(white,0,y,.12,37.74,.08,.24)
  for(let j=0;j<=6;j++){
    const x=s*(j*6.23-18.67)
    side.box(trim,x,4.94,.1,.44,9.88,.33)
    for(const y of [1.33,5.59,9.71])side.box(cream,x,y,.17,.68,.28,.38)
    if(j===6)continue
    const u=x+s*3.115
    portal(side,u,6.21,.04,1.33,2.01,trim)
    if(j===2)portal(side,u,.14,.03,2.24,2.88,trim,true)
    else{
      side.add('disk',dark,u,3.76,.065,1.47,1.47,1)
      side.add('ring',trim,u,3.76,.14,1.62,1.62,1.35)
      side.add('ring',white,u,3.76,.16,1.37,1.37,.61)
      for(let a=0;a<4;a++)side.box(trim,u,3.76,.15,.044,1.29,.06,0,a*pi/4)
    }
  }
}

function matriz(b:Batch) {
  const w=18,trim=0xe8bc75
  const face=b.at(0,0,21)
  gable(b,0,10,0,w+.32,2.36,42.6,0x99492f)
  b.box(cream,0,10.06,21.26,12,2.56,.51)
  b.add('disk',cream,0,11.1,21.57,6.1,5.37,1)
  b.add('arch',trim,0,11.1,21.64,6.1,5.37,.9)
  cross(b,0,14.34,21.47)
  for(const s of sides) {
    b.box(0xfffaef,s*7,7.8,19,3.9,15.6,5.24)
    // Horizontal cornices and the smaller returns around the belfry.
    for(const [y,w,d] of [[9.52,4.12,5.42],[10.29,4.46,5.75],[15.29,4.21,5.51],[15.91,4.41,5.75]])
      b.box(white,s*7,y,19,w,.124,d)
    for(const k of sides){
      b.box(trim,s*7+k*1.44,13.29,21.67,.17,4.22,.16)
      b.box(cream,s*7+k*1.46,15.17,21.73,.42,.28,.29)
    }
    for(let j=0;j<6;j++)b.box(0xe6c594,s*7,j*.3+.15,21.71,4.21-j*.05,.276,.48-j*.046)
    for(const y of [1,9.9,11,15.6])b.box(trim,s*7,y,19,4.32,.4,5.63)
    portal(b,s*7,11.71,21.63,1.44,2.28,trim)
    gable(b,s*7,14.52,21.81,2.18,.47,.35,trim)
    if(s===1)for(let j=0;j<12;j++)b.box(0xf8ead4,s*7,11.77+.178*j,21.82,1.4,.16,.14,0,0,.21)
    for(const k of sides) {
      b.box(trim,s*7+k*1.75,7.9,21.65,.32,15.6,.31)
      b.add('spire',cream,s*7+k*1.75,16.41,21.65,.58,1.45,.58)
      b.add('ball',gold,s*7+k*1.75,16.99,21.65,.29,.42,.29)
    }
    for(const [x,z] of [[s*7,21.65],[s*3.59,21.1]]){
      portal(b,x,5.26,z,1.14,1.78,trim)
      gable(b,x,7.63,z+.2,1.85,.39,.32,trim)
      b.box(trim,x,5.18,z+.22,1.68,.16,.44)
      b.box(0xfff7df,x,5.49,z+.15,1.12,.61,.14)
      b.add('blade',trim,x,4.85,z+.19,.41,.54,.25)
    }
    b.add('spire',white,s*7,17.82,19,5.24,4.6,5.24,pi/8)
    for(const k of sides){
      b.box(trim,s*7+k*.96,17.45,20.34,.11,4.06,.12,0,k*.42,-.38)
      b.add('ball',trim,s*7+k*.94,17.63,20.31,.22,.37,.24)
    }
    b.add('ball',gold,s*7,20,19,.74,.83,.74)
    b.add('ring',gold,s*7,20.95,19,1.03,1.03,.68)
    cross(b,s*7,20.72,19)
    b.add('roof',0xffdfbd,s*4.5,11.27,0,9.47,.22,42,0,-s*.26)
    face.add('ring',trim,s*1.56,11.46,.74,1.11,1.27,1.2)
    face.add('ring',trim,s*2.21,10.67,.72,.79,.92,1.1)
    for(let j=0;j<6;j++)face.add('ball',trim,s*(1.06+j*.25),10.38-.37*Math.sin(j*pi/5),.74,.29,.29,.25)
    face.add('arch',trim,s*3.72,8.85,.57,4.75,3.31,1)
    face.box(trim,s*3.06,8.76,.4,5.05,.15,.48)
    face.add('blade',trim,s*1.25,10.88,.69,1.57,1,.2,0,-s*.44)
    face.add('post',cream,s*1.71,2.28,.39,.41,4.45,.41)
    for(const y of [.29,3.98,4.35])face.add('post',trim,s*1.71,y,.39,.63,.29,.63)
    matrizSide(b.at(9*s,0,-2.1,s*pi/2),s,trim)
    portal(b.at(8.97*s,0,19,s*pi/2),0,11.71,0,1.44,2.28,trim)
    for(const y of [1.38,5.8,9.74])b.box(cream,9*s,y,17.08,.5,.23,.69)
  }
  matrizRear(b.at(0,0,-21,pi),trim)
  face.add('disk',white,0,11.48,.82,2.15,2.15,1)
  face.add('ring',trim,0,11.48,.85,2.22,2.22,1.45)
  face.add('arch',trim,0,4.24,.67,4.41,2.58,1.53)
  face.add('arch',cream,0,4.25,.69,4.09,2.19,.81)
  face.add('arch',trim,0,6.66,.88,2.19,2.51,1)
  for(const s of sides){
    face.add('ring',trim,s*1.63,5.27,.77,.71,.73,1)
    face.add('ball',gold,s*1.63,5.27,.78,.18,.18,.18)
  }
  face.add('disk',0x36424a,0,6.49,.84,1.52,1.52,1)
  face.add('ring',trim,0,6.49,.89,1.77,1.77,1.3)
  face.add('ring',white,0,6.49,.95,1.5,1.5,.71)
  for(const k of sides){
    for(let j=0;j<7;j++){
      const t=j/6
      face.add('blade',trim,k*(.83+.64*t),6.49+.87*Math.cos(t*pi),.856,.36,.41,.21,0,-k*(t-.5)*pi)
    }
    face.add('spire',cream,k*2.48,12.25,.74,.64,1.63,.64)
    face.add('ball',gold,k*2.48,13.12,.74,.28,.33,.28)
  }
  portal(face,0,0,.11,2.73,3.06,trim,'open')
}

// 2025 inventory CP 05: a cantilever of folded concrete rising from a
// narrow western foot, and a separate, upright folded pier beside the apron.
function leque(root:T.Group,atlas:Streets,m:Materials,walls:Walls){
  const ring=atlas.sites.find(([id])=>id==='w550181652')![2]
  const outline=ring.slice(0,-1).map(([x,z])=>new T.Vector2(x/100-53,-z/100-21))
  const concrete=m.types.wall[1].clone()
  concrete.color.set(0xe3dbcb)
  const deck=new T.ExtrudeGeometry(new T.Shape(outline),{depth:.66,bevelEnabled:false})
  const platform=new T.Mesh(deck.rotateX(-pi/2),concrete)
  platform.castShadow=platform.receiveShadow=true
  root.add(platform)
  for(let j=1;j<ring.length;j++){
    const [x,z]=ring[j-1],[u,v]=ring[j]
    walls.add((x+u)/200,(z+v)/200,Math.hypot(x-u,z-v)/100,.12,Math.atan2(z-v,u-x))
  }
  const vertices:number[]=[]
  const folds=18
  for(let j=0;j<=folds;j++){
    const t=j/folds
    const ridge=j%2?.45:0
    const depth=2.99-Math.abs(t-.5)*1.94
    const high=5.94+Math.sin(t*pi)*.69+ridge+(t>.5?.82:0)
    vertices.push(-7.41,.65,-1.25+1.65*t,depth,high,-4.38+9.46*t,
                  -7.44,.68,-1.25+1.65*t,depth-.06,high+.16,-4.38+9.46*t)
  }
  const indices:number[]=[]
  for(let j=0;j<folds;j++){
    const p=4*j
    indices.push(p,p+1,p+4,p+4,p+1,p+5,p+2,p+6,p+3,p+6,p+7,p+3,
                 p+1,p+3,p+5,p+5,p+3,p+7)
  }
  for(const p of [0,4*folds])indices.push(p,p+1,p+2,p+1,p+3,p+2)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setIndex(indices)
  const facets=geometry.toNonIndexed()
  const colors=[]
  for(let j=0;j<facets.getAttribute('position').count;j++){
    const shade=Math.floor(j/18)%2?.9:.64
    colors.push(shade,shade,shade)
  }
  facets.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const canopy=new T.Mesh(facets,new T.MeshStandardMaterial({color:0xdcd7ce,roughness:.9,side:T.DoubleSide,flatShading:true,vertexColors:true}))
  canopy.castShadow=canopy.receiveShadow=true
  root.add(canopy)
  const b=new Batch()
  for(let j=1;j<ring.length;j++){
    const [x,z]=ring[j-1],[u,v]=ring[j]
    b.box(0xd8c9b5,(x+u)/200-53,.63,(z+v)/200+21,Math.hypot(x-u,z-v)/100+.07,.13,.27,Math.atan2(z-v,u-x))
  }
  b.box(0x998d7e,-7.41,.72,-.38,1.12,.45,2.39)
  b.box(0x988b7d,4.75,.78,-3.3,1.1,.25,1.7)
  for(let i=0;i<4;i++)b.add('wall',i%2?0xc8bfae:0xfff5e9,4.75,3.89,-3.8+i*.33,.19,6.72,.48,i%2?-.69:.69)
  for(let i=0;i<3;i++)b.box(0xd7c8b4,6.6-i*.35,.1*(i+1),.27,.4,.2*(i+1),2.69,.08)
  root.add(b.build(m))
}

function coreto(b:Batch,walls:Walls,rooms:Room[]){
  const ochre=0xe0aa5d,block=barrier(walls,coretoFrame)
  rooms.push({name:coretoName,frame:atDoor(coretoFrame,0,3),door:0,front:0,back:-6,width:6,
    floor:2.04,lightHeight:2.3,octagonal:true,stairs:{width:2.2,run:3.52,landing:0}})
  for(let j=0;j<12;j++){
    const h=(j+1)*.17,z=6.29-j*.29
    b.add('marble',cream,0,h/2,z/.84,2.57,h,.36)
    for(const s of sides)b.box(ochre,s*1.25,h/2+.12,z/.84,.18,h+.24,.36)
  }
  for(const s of sides){
    block(s*1.05,4.83,.16,3.5)
    b.box(iron,s*1.25,1.99,5.62,.081,.083,4.39,0,0,.45)
    for(let i=0;i<4;i++)b.add('post',iron,s*1.25,2.39-i*.549,3.95+i*1.13,.071,.94,.071)
  }
  b.add('octagon',ochre,0,.92,0,7.4,1.84,7.4)
  b.add('octagon',cream,0,1.93,0,7.74,.22,7.74)
  for(let i=0;i<8;i++){
    const a=i*pi/4,side=b.at(0,0,0,a)
    side.box(ochre,0,.98,3.4,2.9,1.96,.28)
    if(i!==0){
      side.box(0xfff7dd,0,1.19,3.55,2.39,1.36,.13)
      if(i===2){
        side.box(ochre,0,.94,3.64,1.34,1.88,.12)
        side.add('wood',brown,0,.89,3.72,1.14,1.78,.08)
        for(const y of [.51,1.32])side.box(0x67361f,0,y,3.76,.83,.63,.04)
        side.add('brass',gold,.41,1,3.81,.06,.16,.06)
      }else{
        side.box(iron,0,1.11,3.64,.64,.53,.05)
        for(let k=-2;k<=2;k++)side.box(ochre,k*.117,1.11,3.68,.032,.54,.035)
      }
      side.box(white,0,2.47,3.55,2.85,.97,.26)
      side.box(cream,0,3.01,3.57,2.98,.16,.4)
      block(2.98*Math.sin(a),2.98*Math.cos(a),2.45,.27,a)
    }
    const post=b.at(0,0,0,a+pi/8)
    post.box(ochre,0,3.54,3.77,.57,3.14,.52)
    post.box(cream,0,4.99,3.77,.68,.27,.68)
    post.box(ochre,0,5.95,3.77,.33,1.22,.33)
    post.box(cream,0,6.58,3.77,.38,.08,.38)
    side.box(white,0,5.81,3.48,2.92,.85,.16)
    side.box(0xf9dc9e,0,6.24,3.48,2.94,.09,.24)
    side.box(ochre,0,5.9,3.58,.17,.73,.11)
  }
  // Shallow octagonal cornice and concealed roof in the heritage photo.
  b.add('octagon',cream,0,5.19,0,9.48,.19,9.48)
  b.add('octagon',0xeac283,0,5.32,0,9.61,.1,9.61)
  b.add('octagon',0x787776,0,5.39,0,9.48,.05,9.48)
  b.add('globe',0xffe4a6,0,4.91,0,.46,.39,.46)
}

// EAU 17 and the Circuito Guimarães Rosa photograph show a small railway
// house with a tiled veranda and a separate, much plainer archive wing.
function archive(root:T.Group,m:Materials,walls:Walls,rooms:Room[]){
  const b=new Batch(),ochre=0xd39a49,red=0x9b4832
  const plaques=new T.Group()
  plaques.position.z=3.7;root.add(plaques)
  lobby(b.at(0,0,3.7),plaques,walls,rooms,{
    kind:'archive',name:archiveName,frame:archiveFrame,width:9.2,depth:7.4,height:4.1,floor:.82,stairs:{width:2.2,run:1.78,landing:1.16},gap:1.79,paint:0xfffbee
  })
  b.add('brick',red,0,.26,.55,9.38,.64,8.73)
  b.box(ochre,0,.68,0,9.36,.24,7.6)
  gable(b.at(0,0,0,pi/2),0,4.9,0,7.5,1.84,9.22,red)
  for(const k of sides){
    b.add('roof',0xf1dbca,0,5.76,k*2.04,9.97,.19,4.68,0,0,k*.45)
    b.box(ochre,k*4.5,2.74,0,.32,4.2,7.57)
    const end=b.at(k*4.63,0,0,k*pi/2)
    gable(end,0,4.83,0,7.43,1.81,.17,ochre)
    end.box(red,0,4.76,0,7.68,.19,.43)
    for(const x of [-2.04,0,2.04]){
      end.box(white,x,2.64,.06,1.95,3.8,.12)
      end.box(x?dark:brown,x,2.69,.14,1.15,2.44,.11)
      end.box(ochre,x,3.99,.18,1.3,.18,.24)
      end.box(red,x,1.43,.17,1.34,.14,.26)
      for(let n=-1;n<=1;n++)end.box(0xeaba78,x+.22*n,4.23,.17,.13,.52,.14,0,n*.22)
    }
    b.box(brown,k*2.12,2.1,3.79,1.36,3.1,.2)
    b.box(0x653824,k*2.12,2,3.91,1.15,2.81,.08)
    for(let j=0;j<3;j++)b.add('post',ochre,k*(.94+1.79*j),2.12,5.05,.098,3.27,.098)
    for(let n=0;n<20;n++)b.box(iron,k*(1.02+.18*n),1.04,5.04,.028,.97,.034)
    b.box(ochre,k*2.78,1.54,5.04,3.64,.079,.1)
  }
  b.add('roof',0xffe5cd,0,3.97,4.64,10,.16,2.21,0,0,.33)
  b.box(cream,0,.58,4.46,9.61,.14,1.53)
  for(let n=0;n<4;n++)b.box(red,0,.076*(n+1),6.31-n*.33,1.91,.152*(n+1),.34)
  root.add(b.build(m))
  sign(root,'E.F.C.B.',-4.84,5.52,0,1.83,.54,-pi/2,'#39332c','#f9eacb')
  for(const k of sides)barrier(walls,archiveFrame)(k*2.85,.69,3.86,1.64)
  const wing=new Batch()
  for(const [x,z,w,d,h,c] of [[14.85,470.33,7.8,17.68,4.8,0xf5f4ee],[15.73,484.6,8.41,9.17,4,0xfffaf4],[8,474,6.3,8,3.45,0xe3ddd1]]){
    const block=wing.at(x-archiveCentre[0],0,z-archiveCentre[1])
    block.add('wall',c,0,h/2-.12,0,w,h+.24,d)
    block.box(white,0,h,0,w+.27,.16,d+.24)
    block.box(0x8d4536,0,.22,0,w+.15,.47,d+.15)
    walls.add(x,z,w,d)
  }
  wing.box(0xc56854,10.76,2.59,2.55,1.73,5.19,4.57)
  for(const x of [5.53,8.36])wing.add('glass',0x8c9ea2,x,1.65,4.25,1.27,1.69,.14)
  for(const h of [1,2,3])wing.box(0xafa99a,11.1,h,10.78,.045,.036,9.21)
  root.add(wing.build(m))
  return sign(root,archiveName,11.08,2.63,10.78,7.78,.69,-pi/2,'#695640','#edeae0')
}

// Use the named polygon instead of randomly decorating a machine-detected
// rectangle on the same parcel. Heights and window rhythms are estimates.
function neighbour(root:T.Group,atlas:Streets,m:Materials,walls:Walls,rooms:Room[],lot:typeof neighbours[number]){
  const [cx,cz]=lot.bounds
  const {name,ring:outline,frame}=lotFront(atlas,lot)
  const points=outline.slice(0,-1).map(([x,z])=>new T.Vector2(x/100-cx,cz-z/100))
  const h=5.5+3.06*(lot.floors-1)
  const geo=new T.ExtrudeGeometry(new T.Shape(points),{depth:h-3.48,bevelEnabled:false})
  const shell=new T.Mesh(geo.rotateX(-pi/2).translate(0,3.48,0),m.types.wall[1].clone())
  shell.material.color.set(0xddcfb7)
  shell.castShadow=shell.receiveShadow=true
  root.add(shell)
  const b=new Batch(),modern=new T.Group()
  root.add(modern)
  for(let i=0;i<points.length;i++){
    const a=points[i],d=points[(i+1)%points.length]
    const x=(a.x+d.x)/2,z=-(a.y+d.y)/2
    const angle=Math.atan2(a.y-d.y,a.x-d.x)
    const width=a.distanceTo(d),side=b.at(x,0,z,angle)
    if(i!==lot.front){
      walls.add(x+cx,z+cz,width,.21,angle)
      side.add('wall',0xddcfb7,0,1.55,0,width+.034,3.92,.21)
      side.add('brick',0xd7c6b8,0,.35,0,width,.78,.23)
    }
    side.box(lot.trim,0,h-.36,0,width+.24,.72,.55)
    side.box(white,0,h,.02,width+.4,.18,.82)
    const bays=Math.max(1,Math.floor(width/3.6))
    const interval=width/bays
    if(width<3)continue
    for(let k=0;k<bays;k++){
      const u=(k+.5)*interval-width/2
      if(i!==lot.front||Math.abs(u)>1.68+interval/2){
        side.add('window',0x73979b,u,1.88,.13,interval-.32,3.36,.14)
        side.box(0xd9d8c7,u,1.9,.23,.069,3.43,.08)
        side.box(0xd9d8c7,u,2.53,.23,interval-.28,.083,.08)
      }
      for(let j=1;j<lot.floors;j++){
        const y=3.1+j*3.06
        side.box(white,u,y,.05,2.44,1.93,.31)
        side.add('window',0x8da1ac,u,y,.23,2.14,1.68,.12)
        side.box(lot.trim,u,y,.31,.12,1.74,.11)
        side.box(cream,u,y-1,.26,2.64,.18,.73)
      }
    }
    if(i===lot.front){
      const hotel=lot.id==='w1535960597',terminal=lot.id==='w491352729'
      side.box(lot.trim,0,4.03,.74,width,1.04,1.74)
      side.box(white,0,3.54,.77,width+.18,.12,1.92)
      // Recessed double doors with a transom under the awning.
      const plaques=new T.Group()
      plaques.position.set(x,0,z);plaques.rotation.y=angle;root.add(plaques)
      lobby(side,plaques,walls,rooms,{
        kind:hotel?'hotel':terminal?'station':'market',name,frame,width,depth:hotel?10:14,
        height:3.36,gap:3.1,paint:0xddcfb7
      })
      side.box(0x354542,0,3.19,.34,4.32,.31,.24)
      for(const k of sides){
        side.add('glass',0x86a4a6,k*1.825,1.55,.5,.55,2.81,.09)
        side.add('brass',0xc8b293,k*1.61,1.23,.64,.052,.71,.073)
        side.box(0xefdcb4,k*2.19,1.73,.47,.34,3.47,.71)
        side.add('light',0xffefc9,k*2.21,2.97,.88,.22,.37,.16)
      }
      side.box(cream,0,.045,.71,4.85,.14,1.42)
      if(hotel){
        for(const k of sides){
          side.box(lot.trim,k*3.32,9.1,.45,.4,9.33,.8)
          for(let j=0;j<3;j++){
            const y=5.16+j*3.06
            side.box(cream,k*1.68,y,.94,3.32,.18,1.66)
            side.box(lot.trim,k*1.68,y+.99,1.69,3.32,.065,.084)
            for(let q=0;q<12;q++)side.box(lot.trim,k*(.1+q*.28),y+.53,1.69,.034,.96,.039)
          }
        }
        side.box(0xe0d8ce,0,3.33,2.17,7.23,.19,4.35)
      }else if(terminal){
        for(const k of sides)for(let j=0;j<5;j++){
          side.box(lot.trim,k*(4.1+j*1.17),1.71,.26,.17,3.38,.51)
        }
        side.box(0xffefdb,0,5.54,.77,width,.2,2.18)
      }else{
        side.box(0xe5a847,0,4.66,.82,width,.17,1.85)
        for(let j=-5;j<=5;j++){
          const wing=side.at(j*2.28,0,0)
          wing.box(j%2?lot.trim:0x327398,0,3.23,2.01,2.28,.12,2.26,0,0,.22)
          wing.box(j%2?lot.trim:0x327398,0,2.87,3.1,2.28,.34,.13)
          if(Math.abs(j)<2)continue
          wing.box(0xd1ad6f,0,.54,.32,2.23,.35,.14)
          wing.box(0xf0dca9,0,2.21,.33,2.23,.13,.12)
        }
      }
      sign(modern,name.replace(' Ltda','').toLocaleUpperCase('pt-BR'),x+Math.sin(angle)*1.63,4.06,z+Math.cos(angle)*1.63,
           Math.min(width*.94,hotel?9:15),.92,angle,'#fff4df',hotel||terminal?'#1a4140':'#16497a')
    }
  }
  root.add(b.build(m))
  return modern
}

function towerClock(parent:T.Group,m:Materials) {
  const dial=new T.Group()
  dial.position.set(-7,13.54,21.92)
  parent.add(dial)
  const face=new Batch()
  face.add('disk',white,0,0,0,1.46,1.46,1)
  face.add('ring',gold,0,0,.02,1.53,1.53,1)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    face.box(iron,.57*Math.sin(a),.57*Math.cos(a),.045,.045,j%3?.116:.192,.017,0,-a)
  }
  dial.add(face.build(m))
  const hands=[.39,.57].map(len=>{
    const hand=new T.Mesh(new T.BoxGeometry(.063,len,.04).translate(0,len*.34,.085),new T.MeshStandardMaterial({color:iron}))
    dial.add(hand)
    return hand
  })
  return (time:string)=>{
    const [hour,minutes]=time.split(':').map(Number)
    hands[0].rotation.z=-(hour+minutes/60)*pi/6
    hands[1].rotation.z=-minutes*pi/30
  }
}

// Nine ground-floor bays and six rows of recessed glazing, from the front
// elevation in the 2025 heritage council minutes (pp. 17 and 31).
function cinemaFront(root:T.Group,m:Materials){
  const facade=new Batch(),clay=0xad7156,stone=0xbdb299
  facade.add('brick',0xc1b59d,0,10.62,1.44,26.41,1.11,.31)
  facade.add('brick',0xb0a492,0,4.18,.91,26.29,.87,.47)
  facade.add('brick',0xb28b73,0,3.59,3.34,26.85,.61,.14)
  facade.add('brick',0xb69480,-12.81,7.4,1.33,.89,7.63,1.18)
  for(let j=0;j<=6;j++){
    const y=4.43+.953*j
    facade.box(j%3===0?0xb28970:stone,.38,y,1.16,25.86,.127,1.5)
    facade.box(0xa58d72,.38,y-.048,1.92,25.91,.12,.05)
  }
  for(let i=-4;i<=4;i++){
    const x=.39+2.815*i
    facade.box(0xbaa78a,x-1.4,7.24,.79,.187,5.67,.51)
    for(let j=0;j<6;j++){
      const y=4.91+.953*j
      facade.add('glass',(i+j)%4===0?0x809191:0x5f787d,x,y,.69,2.63,.824,.14)
      for(const k of [-1,0,1])facade.box(0x847a68,x+k*.668,y,.78,.035,.83,.042)
    }
    const u=i*2.866
    facade.add('brick',0xae8775,u-1.4,1.68,.21,.28,3.42,.38)
    if(i<-2){
      facade.box(0x463833,u,1.69,.18,2.61,3.37,.12)
      for(let j=1;j<=18;j++)facade.box(0x958872,u,.177*j,.27,2.58,.032,.037)
      for(let j=-2;j<=2;j++)facade.box(0x84705a,u+j*.51,1.73,.27,.038,3.34,.05)
      continue
    }
    if(i===0)continue
    facade.add('glass',i>1?0x849da6:0x5f706d,u,1.66,.15,2.58,3.25,.13)
    for(const k of [-1,0,1])facade.box(0xc2b89f,u+k*.638,1.65,.26,.048,3.24,.052)
    for(const y of [.48,1.12,2.68])facade.box(0xb5af9f,u,y,.27,2.62,.056,.06)
    if(i===-2)facade.box(clay,u,.48,.27,2.64,.97,.22)
  }
  for(const s of sides){
    facade.box(0xb5af9f,s*1.02,1.6,.34,.072,3.24,.076)
    facade.box(0x867969,s*.99,1.57,-.47,.056,3.14,1.54)
    facade.add('light',0xffe6ae,s*3.37,3.36,1.78,1,.058,.43)
  }
  facade.box(0xb5af9f,0,2.68,.34,2.63,.057,.06)
  root.add(facade.build(m))
  for(const [i,letter] of [...'VIRGÍNIA'].entries())sign(root,letter,-12.81,9.96-i*.695,1.94,.59,.696,0,'#553e32','#cbc0a2')
  sign(root,'CINE TEATRO VIRGÍNIA',0,3.59,3.45,7.1,.57,0,'#f4dcb6','#684432')
}

export async function landmarks(scene:T.Scene,m:Materials,ground:Ground,walls:Walls,atlas:Streets,blocks:Blocks) {
  const models:T.Group[]=[]
  const site=(x:number,z:number,angle:number)=>{
    const group=new T.Group()
    group.position.set(x,ground(x,z),z)
    group.rotation.y=angle
    scene.add(group)
    models.push(group)
    return group
  }
  const build=(x:number,z:number,angle:number,builder:(b:Batch,root:T.Group)=>void)=>{
    const b=new Batch(),root=site(x,z,angle)
    builder(b,root);root.add(b.build(m))
    return root
  }
  const rooms=[...churches]
  const tower=site(...waterTower,0),structure=new Batch()
  const illuminate=historicTower(tower,structure,walls,ground)
  tower.add(structure.build(m))
  build(...tibiraTank,0,(b,root)=>tibira(root,b,walls,ground))
  build(...chimneyCentre,0,(b,root)=>{
    // EAU 14. Keep horizontal brick courses all the way up the taper.
    const profile=[[1.66,-.22],[1.66,1.18],[1.58,1.26],[1.58,1.53],[1.52,1.59],
      [.82,31.73],[.87,31.8],[.87,32.08],[.93,32.16],[.93,32.4],[.99,32.48],
      [.99,32.94],[.94,33.02],[.94,33.13],[.68,33.13],[.68,32.51]]
    const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),48)
    const {uv,position}=geo.attributes
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*8,position.getY(i))
    const brick=m.types.brick[1].clone()
    brick.color.setRGB(1.72,2.68,2.1)
    const shaft=new T.Mesh(geo,brick)
    shaft.castShadow=shaft.receiveShadow=true
    root.add(shaft)
    b.add('post',0x231914,0,32.53,0,1.38,.07,1.38)
    for(const y of [2.13,10.4,19.3,26.96,31.55,32.83]){
      const d=y>32?2.02:3.08-(y-1.59)*1.4/30.14
      b.add('post',0x553a30,0,y,0,d,.072,d)
    }
    b.add('post',0x776554,.67,33.48,0,.042,1.74,.042)
    sign(root,'FÁBRICA DE ÓLEO',.87,1.14,-1.45,1.16,.25,pi-.54,'#f7dfa4','#514232')
    walls.add(...chimneyCentre,3.3,3.3)
  })
  build(amalia.frame.east,amalia.frame.south,amalia.frame.yaw,(b,root)=>mariaAmalia(b,root,walls,rooms))
  build(multiuso.frame.east,multiuso.frame.south,multiuso.frame.yaw,(b,root)=>multiuseHall(b,root,walls,rooms))
  build(market.frame.east,market.frame.south,market.frame.yaw,(b,root)=>marketHall(b,root,walls,rooms))
  const basil=build(basilicaFrame.east,basilicaFrame.south,basilicaFrame.yaw,b=>{
    basilica(b);nave(b,walls,churches[0]);sanctuary(b,walls)
  })
  // Warm nave and pale front lighting in the local tourism night photographs.
  const lights=[[-9,11,9,0xffae30],[-9,11,-7,0xffae30],[0,8,26,0xffedc0],[15.88,19,-7.93,0xffbe5d]].map(([x,y,z,c])=>{
    const light=new T.PointLight(c,0,24)
    light.position.set(x,y,z)
    basil.add(light)
    return light
  })
  const depot=build(stationFrame.east,stationFrame.south,stationFrame.yaw,(b,root)=>station(b,root,walls,rooms))
  sign(depot,'CURVELO',0,5.96,10.17,2.78,.61,0,'#fff8db','#342921')
  for(const end of stationEnds)sign(depot,'CURVELLO',end+Math.sign(end)*.35,5.73,0,4.59,.79,Math.sign(end)*pi/2,'#fff8db','#342921')
  const today=new T.Group(),old=new T.Group()
  depot.add(today,old)
  sign(old,'1905',0,4.42,7.75,1.2,.47)
  sign(today,'CENTRO CULTURAL',0,4.45,7.78,3.97,.57,0,'#f7eacc','#345747')
  sign(today,'MUSEU DA CIDADE',-8.25,4.34,7.72,3.09,.48)
  sign(today,'BIBLIOTECA INFANTIL',28.57,4.34,7.72,3.27,.48)
  const exhibition=new Batch()
  for(const k of sides){
    exhibition.box(0xffead2,k*1.4,1.98,0,.1,4,12)
    for(let j=0;j<3;j++) {
      const z=(j-1)*3.62
      exhibition.box(0x563b31,k*1.29,1.7,z,.18,1.51,2.58)
      const map=new T.TextureLoader().load(`./art/${['saogeraldo','virginia','estacao'][j]}.webp`)
      map.colorSpace=T.SRGBColorSpace
      const photo=new T.Mesh(new T.PlaneGeometry(2.43,1.37),new T.MeshBasicMaterial({map}))
      photo.position.set(k*1.18,1.7,z);photo.rotation.y=-k*pi/2;today.add(photo)
    }
  }
  today.add(exhibition.build(m))
  const rails=new Batch()
  for(const k of sides)rails.add('brass',0x645448,0,.057,-11+k*.76,120,.14,.08)
  for(let i=0;i<158;i++)rails.box(brown,i*.75-59,.013,-11,.2,.07,2.54)
  for(const k of sides){
    const train=rails.at(k*15,0,-11)
    train.box(0x335644,0,1.83,0,18,2.56,3.04)
    train.box(cream,0,2.59,0,18.04,1.42,3.06)
    train.box(iron,0,3.42,0,18.51,.36,3.29)
    for(const s of sides) {
      for(let j=-5;j<=5;j++)train.add('glass',0x375168,j*1.45,2.59,s*1.54,1.07,1,.07)
      for(const x of [-7,-5.8,5.8,7])train.add('post',iron,x,.49,s*.89,.86,.28,.86,0,0,pi/2)
    }
  }
  old.add(rails.build(m))
  const parish=build(matrizFrame.east,matrizFrame.south,matrizFrame.yaw,b=>{
    matriz(b);nave(b,walls,churches[1])
    for(const s of sides)barrier(walls,matrizFrame)(s*5.75,-21.33,6.61,.72)
  })
  for(const plan of parishes){
    const {east,south,yaw}=plan.frame
    build(east,south,yaw,(b,root)=>buildParish(b,root,walls,rooms,plan))
  }
  const updateClock=towerClock(parish,m)
  sign(parish,'IHS',0,11.48,21.92,1.32,.86,0,'#aa7432',null)
  const streetSigns:T.Object3D[]=neighbours.map(lot=>neighbour(site(lot.bounds[0],lot.bounds[1],0),atlas,m,walls,rooms,lot))
  for(const plan of chapels){
    const {east,south,yaw}=plan.frame
    build(east,south,yaw,(b,root)=>streetSigns.push(meetingHall(b,root,walls,rooms,plan)))
  }
  streetSigns.push(...historicFronts(site,m,walls,blocks,rooms))
  streetSigns.push(archive(site(...archiveCentre,0),m,walls,rooms))
  streetSigns.push(sign(site(...gymCentre,gymYaw),'GINÁSIO · PRAÇA DE ESPORTES',0,4.43,23.81,10.8,1,0,'#f5edd2','#245366'))
  for(const {stand,frame,side,name,trim} of stadiums(atlas)){
    const terrace=site(...stand,frame.yaw-side*pi/2)
    streetSigns.push(sign(terrace,name.toUpperCase(),0,6.35,4.76,27,1.42,0,'#fff6de',`#${trim.toString(16)}`))
  }
  for(const [x,z,angle,label] of [
    [96.3,-720.1,-.26,'PRAÇA SÃO GERALDO'],
    [152.6,-721.2,-.16,'AV. JUSCELINO KUBITSCHEK'],
    [-5,393,1.03,'PRAÇA CENTRAL DO BRASIL'],
    [10,333,.1,'R. VISCONDE DE OURO PRETO'],
    [105.4,-23.7,-1.02,'PRAÇA BENEDITO VALADARES'],
    [161.4,-320.1,-.42,'PRAÇA TIRADENTES'],
    [75,409,-1.2,'AV. ANTÔNIO OLINTO'],
    [269,676,.25,'PRAÇA TANCREDO NEVES'],
    [63,648,-1.32,'PRAÇA DE ESPORTES'],
    [145,-553,1.57,'AV. DOM PEDRO II']
  ] as const) {
    const g=site(x,z,angle),pole=new Batch(),child=new T.Group()
    pole.add('post',0x949da1,0,1.45,0,.082,3,.082)
    pole.box(0x2c5356,0,2.68,0,2.3,.39,.13)
    child.add(pole.build(m))
    for(const k of sides)sign(child,label,0,2.68,k*.076,2.26,.36,k>0?0:pi,'#f5f3e8','#135178')
    g.add(child)
    streetSigns.push(child)
  }
  leque(site(53,-21,0),atlas,m,walls)
  build(...coretoCentre,coretoFrame.yaw,b=>coreto(b,walls,rooms)).scale.set(.84,1,.84)
  const spray=fountain(site(...fountainCentre,0),atlas,m,walls)
  const cinema=site(cinemaFrame.east,cinemaFrame.south,cinemaFrame.yaw)
  cinema.scale.x=cinemaScale
  const loader=new GLTFLoader()
  const cinemaModel=async(file:string)=>{
    const obj=(await loadAsset(`./city/${file}.glb`,url=>loader.loadAsync(url))).scene
    obj.traverse(n=>{
      if(!(n instanceof T.Mesh))return
      n.material.flatShading=true;n.material.metalness=0;n.material.roughness=.73
      n.castShadow=n.receiveShadow=true
      const colors=n.geometry.getAttribute('color')
      const c=new T.Color()
      for(let i=0;i<colors.count;i++){
        c.fromBufferAttribute(colors,i).convertSRGBToLinear()
        colors.setXYZ(i,c.r,c.g,c.b)
      }
    })
    cinema.add(obj)
    return obj
  }
  const [outside,inside]=await Promise.all([cinemaModel('Virginia-front'),cinemaModel('Virginia-1963'),roseWindow(basil,loader)])
  inside.position.set(0,.12,-8)
  outside.getObjectByName('Shopfront')!.visible=false
  const b=new Batch()
  const cinemaWall=(x:number,z:number,w:number,d:number)=>walls.add(...cinemaFrame.world(x*cinemaScale,z),w*cinemaScale,d,cinemaFrame.yaw)
  for(let i=-7;i<=7;i++)if(i) {
    b.add('glass',0x56625e,i*1.69,1.7,0,1.59,3.4,.13)
    b.box(iron,i*1.69,3.25,0,1.69,.19,.23)
  }
  b.box(cream,0,9.1,-24,26,2.45,48)
  b.box(cream,0,4,-48,26,8,.3)
  b.box(0x581e1a,0,4.15,-45,23.5,7.4,1)
  b.add('light',0xffebc2,0,4.41,-44.41,14.2,5,.2)
  b.box(0x371c16,0,1,-42,19,2,3)
  for(const k of sides) {
    for(let i=0;i<10;i++)b.add('light',gold,k*12.57,4,-3-i*4,.42,.58,.47)
    cinemaWall(k*6.92,0,12,.3)
    cinemaWall(k*13,-24,.45,48)
    cinemaWall(k*7,-2,2.15,1.4)
  }
  cinemaWall(0,-47,26,5)
  for(const [x,w] of [[0,6.8],[7.85,6.6],[-7.85,6.6]])cinemaWall(x,-21,w,25.5)
  cinemaWall(0,-36,14,7.4)
  cinema.add(b.build(m))
  const historic=sign(cinema,'CINE TEATRO VIRGÍNIA',0,3.65,3.32,10.21,.89,0,'#ffd889','#6a352a')
  const modern=new T.Group()
  cinema.add(modern)
  cinemaFront(modern,m)
  const coaches=new Walls()
  for(const k of sides)coaches.add(...stationFrame.world(k*15,-11),18.5,3.3,stationFrame.yaw)
  let afterDark=0
  function uplights(){
    illuminate(today.visible,afterDark)
    for(const [i,lamp] of lights.entries())lamp.intensity=(i===2?225:104)*afterDark*Number(today.visible)
  }
  function setTime(time:string,night:number){
    updateClock(time);afterDark=night;uplights()
  }
  function era(present:boolean) {
    for(const sign of streetSigns)sign.visible=present
    modern.visible=today.visible=present
    uplights()
    historic.visible=old.visible=!present
    for(const name of ['Glazing','Fins','Mullions'])outside.getObjectByName(name)!.visible=!present
    for(const name of ['Parapet','Upper']){
      const part=outside.getObjectByName(name) as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
      part.material.color.set(present?0xb09072:0xffffff)
    }
    for(const name of ['StallsSeats','StallsBacks','GallerySeats','GalleryBacks']){
      const part=inside.getObjectByName(name) as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
      const colors=part.geometry.getAttribute('color')
      const c=new T.Color(present?0xc1c679:0x82261d)
      for(let i=0;i<colors.count;i++)colors.setXYZ(i,c.r,c.g,c.b)
      colors.needsUpdate=true
    }
  }
  return {models,rooms,era,coaches,setTime,spray}
}
