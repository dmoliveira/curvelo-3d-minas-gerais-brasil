import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const blue=0x214881,navy=0x172f5a,yellow=0xeaca41,lemon=0xffe15b
const white=0xfff6e3,iron=0xa29c90,red=0xb63025,dark=0x343330
const sides=[-1,1]
const corner=streetFrame(8358,1).frame

// Painted driving signs form a low frieze below the barred windows.
// Each one uses the same small set of primitive meshes as the street.
function pictogram(b:Batch,kind:number){
  if(kind===2){
    b.add('octagon',white,0,0,0,.369,.051,.369,0,0,Math.PI/2)
    b.add('octagon',red,0,0,.017,.344,.049,.344,0,0,Math.PI/2)
    b.letters('PARE',white,0,0,.044,.299,.175)
  }else if(kind===4||kind===0){
    b.box(dark,0,0,0,.305,.305,.052,0,Math.PI/4)
    b.box(lemon,0,0,.018,.275,.275,.038,0,Math.PI/4)
    if(kind===0){
      b.box(dark,0,0,.044,.089,.207,.033)
      for(let i=0;i<3;i++)b.add('disk',[red,yellow,0x1a715d][i],0,.069-i*.067,.064,.055,.055,1)
    }else{
      b.add('disk',dark,.021,.081,.044,.054,.054,1)
      b.box(dark,0,.012,.051,.044,.089,.026,0,-.318)
      for(const s of sides)b.box(dark,s*.047,-.054,.051,.027,.106,.023,0,.805*s)
    }
  }else{
    b.add('disk',red,0,0,.027,.404,.404,1)
    b.add('disk',white,0,0,.033,.343,.343,1)
    b.box(dark,0,0,.043,.219,.049,.015)
    if(kind===1)b.add('gable',dark,-.093,0,.053,.129,.079,.023,0,Math.PI/2)
    else{
      b.box(red,0,0,.063,.037,.357,.014,0,.796)
      b.add('gable',dark,.069,0,.046,.166,.129,.016,0,Math.PI/2)
    }
  }
}

function grille(b:Batch,x:number,close:boolean,door=false){
  const base=door?.031:1.467,w=door?1.214:1.091,h=2.979-base
  const f=b.at(x,base,.055)
  f.box(0xac8835,0,h/2,-.007,w+.224,h+.127,.188)
  f.add('glass',0x403b37,0,h/2,.088,w,h,.057)
  for(const s of sides)f.box(iron,0,(h-.032)/2+s*(h-.076)/2,.139,w+.076,.074,.106)
  if(close){
    for(let j=-3;j<=3;j++)f.box(iron,j*w/6,h/2,.167,.032,h,.038)
    f.box(iron,0,h*.556,.162,w,.037,.067)
    for(let j=-2;j<3;j++)f.add('ring',iron,j*.171,.128,.163,.169,.192,.231)
  }
}

function shutters(b:Batch,x:number,close:boolean,open=false){
  const f=b.at(x,5.778,.09)
  f.box(0xbfa13f,0,0,0,1.427,1.787,.224)
  f.box(0x554c45,0,0,.122,1.139,1.704,.036)
  for(const s of sides){
    if(s===1&&open)continue
    f.box(0xd2c7b1,s*.278,0,.143,.538,1.679,.073)
    if(close)for(let j=-4;j<=4;j++)f.box(iron,s*.278,j*.167,.196,.459,.057,.03,0,0,.36)
  }
}

function verticalSign(b:Batch,x:number){
  b.box(blue,x,3.594,.159,.814,6.434,.328)
  const rows=['A','U','T','O','E','S','C','O','L','A','D','O','P','O','V','O'] as const
  rows.forEach((letter,i)=>{
    const gap=(i>=4?.156:0)+(i>=10?.156:0)+(i>=12?.156:0)
    b.letters(letter,white,x,6.497-i*.353-gap,.342,.269,.386)
  })
}

function curvedAwning(b:Batch){
  const canopy=b.at(0,2.399,.038)
  for(let i=0;i<7;i++){
    const t=(i+.5)*.175
    const z=1.052*Math.sin(t),y=.703*Math.cos(t)
    const tilt=Math.atan2(.703*Math.sin(t),1.052*Math.cos(t))
    canopy.add('balcony',0xe8d7b7,0,y,z,2.771,.062,.188,0,0,tilt)
    for(const x of [-1.36,-.871,.871,1.36])canopy.box(white,x,y+.024,z,.044,.084,.201,0,0,tilt)
  }
}

export function drivingSchool(face:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  if(edge>2)return
  const rise=ground(corner.east,corner.south)-face.transform.elements[13]
  const b=face.at(0,rise,0)
  h-=rise
  b.box(blue,0,h-.061,.116,w+.356,.174,.387)
  b.box(yellow,0,(h+7.049)/2,.123,w+.294,h-7.049,.376)
  b.box(blue,0,6.892,.151,w+.371,.342,.423)
  if(edge===1){
    for(const d of sides)verticalSign(b,d*1.661)
    curvedAwning(b)
    b.box(navy,0,2.482,.171,2.412,.722,.115)
    b.letters('AUTO ESCOLA',white,0,2.643,.243,1.647,.304)
    b.letters('DO POVO',yellow,0,2.343,.243,1.891,.459)
    for(const s of sides){
      shutters(b,s*.638,close)
      b.box(yellow,s*1.13,4.528,.522,.091,.911,.826)
      b.box(blue,s*1.13,4.926,.537,.143,.226,.851)
    }
    b.box(0xc7a245,0,4.068,.531,2.38,.184,.96)
    b.box(lemon,0,4.433,.908,2.342,.739,.251)
    b.box(blue,0,4.869,.952,2.386,.24,.253)
    return
  }
  const end=edge===0?-1:1
  b.box(yellow,0,.298,.149,w+.139,.823,.293)
  b.box(0xe6bd31,0,1.179,.108,w,.079,.243)
  b.box(lemon,0,4.854,.089,w,.099,.215)
  for(const [x,width] of [[-w/2+.202,.443],[w/2-.196,.463],[end*2.598,.527]]){
    b.box(blue,x,3.693,.136,width,6.152,.366)
    if(close)for(let j=1;j<11;j++)b.box(navy,x,.602+j*.553,.322,width,.013,.031)
  }
  const xs=edge===0?[-4.856,-3.337,-1.174,.529,2.234,3.947]:[-4.82,-3.007,-1.117,.788,3.323,4.923]
  for(const [i,x] of xs.entries()){
    const door=edge===2&&i===4
    if(edge!==0||i!==5)grille(b,x,close,door)
    shutters(b,x,close,i===1||i===4)
    if(close&&!door)pictogram(b.at(x,.932,.304),i%5)
  }
  if(edge===2){
    b.box(white,-2.924,3.888,.191,5.801,1.608,.152)
    b.box(blue,-2.924,3.888,.287,5.699,1.528,.067)
    b.letters('AUTO ESCOLA',white,-2.934,4.246,.331,3.733,.529)
    b.letters('DO POVO',lemon,-2.924,3.624,.331,3.021,.917)
    if(close)for(const s of sides){
      const signal=b.at(-2.931+2.36*s,3.89,.354)
      signal.box(dark,0,0,0,.459,.999,.05)
      for(let i=0;i<3;i++)signal.add('disk',[red,yellow,0x357454][i],0,.301-i*.301,.038,.237,.237,1)
    }
  }else{
    b.box(white,4.215,2.208,.324,1.83,.799,.112)
    b.letters('AUTO ESCOLA',navy,4.215,2.353,.395,1.599,.302)
    b.letters('DO POVO',red,4.215,2.033,.395,1.179,.369)
  }
}

export function drivingDesk(b:Batch,table:Batch,offset=.962,tone=blue){
  table.box(tone,0,.533,.343,1.944,.64,.063)
  table.letters('MATRÍCULAS',white,0,.534,.383,1.812,.418)
  table.box(iron,.493,1.169,.066,.376,.074,.23)
  table.box(dark,.497,1.296,.056,.527,.351,.062)
  for(const d of sides){
    const chart=b.at(d*offset,1.697,-2.016,-d*Math.PI/2)
    chart.box(tone,0,0,0,2.204,1.286,.073)
    chart.box(white,0,0,.047,2.102,1.164,.038)
    for(let i=0;i<8;i++)pictogram(chart.at((i%4-1.5)*.494,i<4?.266:-.266,.081),(i+5+d)%5)
  }
}
