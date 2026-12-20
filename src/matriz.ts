import * as T from 'three'
import {Batch,pi,type Materials} from './kit'

// North elevation, viewed from the axis of Praça Tiradentes. The dimensions
// here are estimates relative to the mapped width. The 2013 photo shows the
// two distinct belfry bays. See SOURCES for the views from the avenue.
const paint=0xfff9ec,stone=0xe7bb78,light=0xffe1ad,shadow=0xbd8b57
const pane=0x263238,frame=0xfff5de,metal=0x493732
const sides=[-1,1]
const shaft=7.09,clock=15.85
export const matrizEntry={gap:2.38,lintel:4.09}

// A flat fanlight and two white-painted casements. The inner pair have a
// low pierced balustrade. The ones on the towers have opaque lower panels.
function choir(b:Batch,inner:boolean){
  b.box(stone,0,7.76,.07,1.63,3.38,.19)
  b.box(shadow,0,7.64,.155,1.24,2.93,.061)
  b.add('glass',pane,0,7.62,.194,1.09,2.7,.043)
  b.add('fanlight',pane,0,8.88,.2,1.09,.57,1)
  b.add('arch',stone,0,9.15,.09,1.77,1.01,1.9)
  b.add('arch',light,0,9.16,.14,1.52,.75,1.4)
  b.box(stone,0,9.14,.133,1.96,.135,.2)
  b.box(light,0,6.12,.169,1.6,.111,.25)
  b.box(frame,0,8.85,.242,1.13,.064,.056)
  for(const k of sides){
    for(const x of [.043,.28,.54])b.box(frame,k*x,7.61,.237,.041,2.53,.05)
    b.box(frame,k*.19,8.994,.234,.029,.35,.044,0,-k*.76)
    b.box(stone,k*.32,5.75,.179,.099,.98,.115,0,-k*.84)
  }
  for(const y of [7.28,8.12])b.box(frame,0,y,.243,1.13,.053,.046)
  b.box(paint,0,6.58,.264,1.13,inner?.66:.95,.06)
  if(inner)for(const x of [-.39,0,.39]){
    b.add('arch',stone,x,6.59,.33,.41,.61,.71)
    b.box(stone,x+.18,6.41,.337,.057,.37,.06)
  }
  b.add('blade',shadow,0,5.34,.22,.27,.35,.21)
  b.add('ball',stone,0,5.43,.27,.24,.13,.17)
}

function louvers(b:Batch){
  b.box(pane,0,14.75,.049,1.44,3.55,.073)
  b.add('ogive',pane,0,16.39,.055,1.44,1.99,.088)
  for(const k of sides){
    b.box(light,k*.81,14.69,.114,.146,3.68,.15)
    b.box(frame,k*.22,16.39,.14,.039,1.06,.048,0,k*.59)
  }
  for(let i=0;i<14;i++)b.box(i%2?frame:paint,0,13.07+i*.217,.175,1.47,.164,.122,0,0,.28)
}

// Four arrises, stepped cap mouldings and pinnacles. Built in the same
// instanced batch as the nave so none of the trim adds per-window draws.
function belfry(b:Batch,s:number){
  b.box(paint,0,14.73,0,3.73,7.15,4.34)
  for(const [y,w,h] of [[10.51,4.18,.15],[10.76,4.36,.35],[11.04,4.61,.2],[11.25,4.83,.16],
    [17.61,3.87,.14],[17.91,4,.45],[18.24,4.16,.18],[18.53,4.46,.36],[18.88,4.65,.23],[19.23,3.88,.51]]){
    b.box(h<.2?light:stone,0,y,0,w,h,w+.41)
  }
  for(const k of sides)for(const t of sides){
    b.box(stone,k*1.61,14.42,t*1.91,.62,6.36,.68)
    b.box(light,k*1.51,17.38,t*1.97,.84,.32,.81)
    b.box(stone,k*1.59,19.71,t*1.77,.55,.63,.5)
    b.add('spire',light,k*1.59,20.15,t*1.77,.49,.91,.49)
    b.add('ball',shadow,k*1.59,20.58,t*1.77,.21,.35,.21)
  }
  for(let j=0;j<4;j++){
    const face=b.at(0,0,0,j*pi/2).at(0,0,j%2?1.87:2.17)
    face.box(stone,0,12.77,.097,1.83,.16,.19)
    for(const k of sides){
      face.box(stone,k*.89,14.43,.092,.135,6.04,.18)
      face.box(stone,k*.44,16.94,.143,.166,1.23,.23,0,k*.83)
    }
    face.add('arch',light,0,19.16,.131,1.86,.98,1.6)
    face.add('disk',stone,0,19.24,.16,.72,.46,1)
    if(j===0&&s===-1){
      face.add('blade',stone,0,14.86,.21,.63,.84,.31)
      face.add('arch',stone,0,16.57,.18,1.36,.91,1.8)
    }else louvers(face)
  }
  b.add('spire',paint,0,21.81,0,4.22,5.15,4.22,pi/8)
  for(let j=0;j<4;j++){
    const side=b.at(0,0,0,j*pi/2)
    side.add('blade',stone,0,21.47,1.17,.76,1.25,.47,0,0,-.35)
    side.add('ball',light,0,21.45,1.37,.28,.49,.24)
  }
  for(const [y,w,h] of [[23.87,.89,.17],[24.21,1.08,.72],[24.65,.62,.75],[25.09,.36,.42]])
    b.add('ball',stone,0,y,0,w,h,w)
  // Dark, open wheel crosses against the sky.
  b.add('brass',metal,0,25.91,0,.082,2.36,.082)
  b.add('ring',metal,0,26.31,0,1.06,1.06,.82)
  for(let j=0;j<4;j++)b.add('brass',metal,0,26.31,0,.047,1.46,.047,0,j*pi/4)
  for(let j=0;j<8;j++)b.add('ball',metal,.73*Math.cos(j*pi/4),26.31+.73*Math.sin(j*pi/4),0,.117,.117,.117)
}

function tower(b:Batch,s:number){
  b.box(paint,0,5.48,0,3.99,10.96,5.28)
  const front=b.at(0,0,2.64)
  for(const k of sides){
    front.box(stone,k*1.689,6.41,.13,.71,8.46,.37)
    for(const y of [2.43,3.75,10.25])front.box(light,k*1.689,y,.15,.8,.108,.44)
    b.box(stone,k*1.83,6.41,-2.37,.42,8.46,.68)
  }
  for(let i=0;i<6;i++){
    b.box(0xebc791,0,.2+i*.385,.07,4.14,.37,5.64)
    for(const k of sides)front.box(shadow,k*(i%2?.61:1.26),.2+i*.385,.253,.014,.37,.016)
  }
  b.box(stone,0,2.39,.07,4.25,.18,5.8)
  choir(front,false)
  belfry(b,s)
}

function pediment(b:Batch){
  // Half ellipses blend the shoulders into a second, taller central arch.
  b.add('fronton',paint,0,0,-.039,1,1,.697)
  b.add('arch',stone,0,10.98,.358,11.36,5.07,2.65)
  b.add('arch',light,0,10.98,.429,11.12,4.73,.94)
  b.add('arch',stone,0,13.33,.49,4.36,4.6,3.34)
  b.add('arch',light,0,13.34,.535,3.99,4.13,1.28)
  for(const k of sides){
    b.box(stone,k*2.13,13.49,.38,1.19,.41,.63)
    b.box(light,k*2.13,13.76,.42,1.28,.17,.72)
    b.add('spire',stone,k*2.13,14.45,.44,.65,1.09,.65)
    b.add('ball',light,k*2.13,14.89,.44,.245,.32,.245)
    b.add('ring',stone,k*1.01,12.53,.521,.52,.75,1.3)
    for(let i=0;i<11;i++){
      const t=i/10
      b.add('blade',i%2?light:stone,k*(.48+t*1.79),11.85-.47*Math.sin(pi*t)+t*.84,.5,.37,.39,.26,0,k*(.62-1.4*t))
    }
  }
  b.add('disk',paint,0,12.89,.6,1.82,2.22,1)
  b.add('ring',stone,0,12.89,.64,1.95,2.36,1.79)
  b.add('blade',stone,0,14.11,.67,.68,.58,.28)
  // The central stone cross is lower than either tower cap.
  b.box(stone,0,15.54,.17,1.26,.43,.85)
  b.box(stone,0,16.39,.2,.26,1.84,.27)
  b.box(stone,0,16.72,.2,1.15,.21,.27)
  b.add('ball',light,0,16.72,.35,.32,.32,.19)
}

function entrance(b:Batch){
  const half=matrizEntry.gap/2
  for(const k of sides){
    // Folded back against the passage, clear of the walkable threshold.
    const leaf=b.at(k*(half-.051),0,.081,k*pi/2)
    leaf.add('wood',0x503229,.584*k,2.06,0,1.21,4.12,.094)
    for(let i=0;i<4;i++)leaf.add('wood',0x80513d,.584*k,.58+i*.95,.061,.93,.78,.061)
    leaf.add('brass',shadow,k*.98,1.24,.136,.054,.44,.085)
    const pier=b.at(k*1.524,0,.26)
    pier.box(stone,0,2.81,0,.635,5.62,.48)
    for(const [y,w,h] of [[.452,.82,.904],[.974,.78,.139],[5.19,.77,.15],[5.43,.92,.25]])
      pier.box(y<1?stone:light,0,y,.075,w,h,.61)
    for(const n of sides)pier.box(light,.207*n,3.06,.232,.059,4.13,.085)
    for(const y of [1.16,3.86,4.96])pier.add('blade',shadow,0,y,.276,.176,.274,.154)
  }
  b.box(stone,0,4.91,.19,2.53,1.67,.36)
  b.box(0x532f20,0,4.243,.371,2.44,.326,.095)
  b.add('fanlight',0x3f2924,0,4.26,.424,2.43,.96,1)
  b.add('arch',light,0,4.28,.435,2.93,1.29,1.83)
  for(const x of [-.82,-.41,0,.41,.82])b.add('glass',pane,x,4.338,.444,.34,.371-.19*x*x,.031)
  b.box(stone,0,4.986,.5,.29,.55,.26)
  b.box(light,0,5.731,.41,4.08,.224,.43)
  b.add('arch',stone,0,5.79,.385,4.12,3.28,2.4)
  b.add('arch',light,0,5.79,.487,3.69,2.79,1.09)
  for(let i=-6;i<=6;i++)b.add('arch',light,i*.226,5.53,.58,.237,.243,.63)
  b.add('disk',pane,0,8.012,.41,1.43,1.881,1)
  b.add('ring',stone,0,8.012,.455,1.98,2.477,2.18)
  b.add('ring',light,0,8.012,.497,1.58,2.061,1.45)
  for(const k of sides){
    for(let i=0;i<6;i++){
      const a=pi*(i+.1)/5.2
      b.add('blade',stone,k*1.061*Math.sin(a),8.012+1.385*Math.cos(a),.378,.499,.56,.378,0,-k*a)
    }
    b.add('ring',stone,k*.551,6.725,.554,.55,.5,1)
    b.box(metal,k*.335,8.012,.463,.043,1.59,.037)
  }
  b.box(metal,0,8.012,.474,1.39,.052,.037)
  b.add('blade',stone,0,9.584,.358,.401,.61,.411)
}

// Pair both sides of the door. Keep the two casements, central oval
// and fanlight on the same axes as the north elevation.
export function matrizDoorsInside(b:Batch){
  for(const s of sides){
    const bay=b.at(3.56*s,0,0)
    bay.box(light,0,7.644,.035,1.483,2.907,.128)
    bay.add('light',0xffe8bd,0,7.64,.115,1.09,2.56,.051)
    for(const x of [-.266,0,.266])bay.box(frame,x,7.64,.171,.044,2.561,.073)
    for(const y of [7.28,8.12,8.85])bay.box(frame,0,y,.181,1.13,.069,.071)
    bay.box(paint,0,6.217,.13,1.71,.168,.342)
    b.box(0x623a24,s*1.296,2.04,.041,.202,4.161,.124)
    b.box(light,s*1.457,2.24,.072,.17,4.481,.213)
  }
  b.add('disk',light,0,8.012,.093,1.546,1.971,1)
  b.add('ring',stone,0,8.012,.12,1.635,2.071,1.31)
  for(const x of [-.334,0,.334])b.box(frame,x,8.012,.155,.055,1.66,.045)
  b.box(frame,0,8.012,.155,1.364,.055,.044)
  b.box(0x623a24,0,4.166,.059,2.791,.23,.142)
  b.add('fanlight',0xffdc9a,0,4.262,.088,2.434,.966,1)
  b.add('arch',stone,0,4.263,.107,2.839,1.273,1.214)
  for(const x of [-.81,-.4,0,.4,.81])b.box(0x694333,x,4.419,.133,.052,.353,.071)
}

function pottedPalm(b:Batch){
  b.add('trunk',0x806453,0,.338,0,.742,.652,.742,0,0,pi)
  b.add('post',0xb3977a,0,.665,0,.819,.096,.819)
  b.add('post',0x493528,0,.703,0,.693,.062,.693)
  for(let j=0;j<3;j++){
    const stalk=b.at((j-1)*.104,0,0,2.4*j)
    const h=1.23+j*.137
    stalk.add('trunk',0x826137,0,(h+.687)/2,0,.078,h-.687,.076)
    for(let i=0;i<9;i++)stalk.add('frond',i%2?0x517628:0x7d922e,0,h,0,.235,.315,.211,2.41*i+j,.08+i*.115)
  }
}

export function matrizFront(b:Batch){
  const face=b.at(0,0,21.12)
  for(const s of sides){
    tower(b.at(s*shaft,0,19),s)
    choir(face.at(s*3.56,0,0),true)
    pottedPalm(face.at(s*3.34,0,1.05))
  }
  // Two shallow granite courses lead up from the church pavement.
  face.box(0x867368,0,-.012,.707,3.663,.117,.875)
  face.box(0x9d8673,0,.052,.502,3.494,.103,.526)
  for(const [w,y,z] of [[3.679,.039,1.151],[3.531,.099,.772]])
    face.box(0xb6a28d,0,y,z,w,.027,.051)
  entrance(face)
  pediment(face)
}

export function towerClock(parent:T.Group,m:Materials){
  const dial=new T.Group()
  dial.position.set(-shaft,clock,21.46)
  parent.add(dial)
  const face=new Batch()
  face.add('disk',frame,0,0,0,1.14,1.14,1)
  face.add('ring',shadow,0,0,.02,1.22,1.22,1.1)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    face.box(metal,.443*Math.sin(a),.443*Math.cos(a),.045,.041,j%3?.095:.147,.017,0,-a)
  }
  dial.add(face.build(m))
  const hands=[.285,.417].map(len=>{
    const hand=new T.Mesh(new T.BoxGeometry(.054,len,.04).translate(0,len*.34,.085),new T.MeshStandardMaterial({color:metal}))
    dial.add(hand)
    return hand
  })
  return (time:string)=>{
    const [hour,minutes]=time.split(':').map(Number)
    hands[0].rotation.z=-(hour+minutes/60)*pi/6
    hands[1].rotation.z=-minutes*pi/30
  }
}
