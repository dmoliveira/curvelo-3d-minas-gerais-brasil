import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'

// Red frames and fretted parapet on Joaquim Felício, green and orange
// pharmacy on Dom Pedro II. Both sit under the same cream upper floors.
const pi=Math.PI,sides=[-1,1]
const ivory=0xe7decb,white=0xfff8e8,grey=0xada99c,dark=0x373334,blue=0x20316d,red=0xc63432
const orange=0xe46e44,green=0x2e5545,pearl=0xcac3ac,bronze=0x9f3923

function shutters(wall:Batch,y:number,width:number,open:boolean,close:boolean){
  wall.box(dark,0,y,.096,width,1.476,.112)
  wall.add('window',open?0x292c33:0x443f3b,0,y,.164,width-.094,1.378,.063)
  wall.box(pearl,0,y-.791,.14,width+.186,.142,.369)
  for(const s of sides){
    const w=width*(open?.237:.486)
    const center=s*(width/2-w/2-.014)
    wall.box(0x726c60,center,y,.221,w,1.408,.052)
    if(!close)continue
    for(const a of sides)wall.box(0xb3ae9a,center+a*(w/2-.029),y,.247,.043,1.411,.049)
    for(let i=-7;i<=7;i++)wall.box(0x9e9988,center,y+i*.088,.271,w-.072,.062,.034,0,0,-.308)
  }
  if(open&&close)for(let i=-3;i<=3;i++)
    wall.box(dark,i*.157,y,.235,.024,1.421,.024)
}

function sidePane(b:Batch,w:number,close:boolean){
  for(const y of [6.38,9.877]){
    b.box(0x54463e,0,y,0,w+.073,2.502,.124)
    for(let i=0;i<4;i++){
      const level=y-.933+i*.621
      b.add('glass',i===3?0x485359:bronze,0,level,.078,w,.588,.041)
      if(!close)continue
      b.box(grey,0,level-.301,.089,w,.034,.053)
      if(i===3){
        b.add('window',0x766d60,0,level,.227,w,.612,.054,0,0,-.532)
        b.box(grey,0,level-.269,.393,w+.043,.048,.054)
      }
    }
  }
}

function tower(b:Batch,w:number,h:number,close:boolean){
  const height=h-4.687
  b.add('wall',0xd4cab4,0,4.674+height/2,.596,w,height,1.197)
  b.box(0xa29681,0,4.674,.601,w+.146,.12,1.311)
  b.box(0xf7eed3,0,h-.079,.61,w+.188,.153,1.381)
  for(const s of sides)sidePane(b.at(s*w/2,0,.711,s*pi/2),.836,close)
}

// The two runs of window frames are level, even though the three
// different shop thresholds follow the crossfall of the street.
function upper(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge>4)return
  for(const y of [4.937,8.178,11.309])b.add('wall',pearl,0,y,.077,w+.03,.449,.117)
  b.box(0xe4d8c2,0,h-.024,.152,w+.043,.142,.589)
  if(edge===1){
    b.add('wall',ivory,0,8.224,.36,w,7.164,.69)
    sidePane(b.at(0,0,.753),1.169,close)
    return
  }
  if(edge===4)return
  const bays=edge===0?[-3.101,-.795]:edge===2?[2.555]:[-7.745,-4.527,1.346,4.416,8.967]
  const width=edge===0?1.663:edge===3?2.519:2.287
  for(const [i,x] of bays.entries()){
    const wall=b.at(x,0,0)
    for(const y of [6.591,9.947])shutters(wall,y,width,(edge===3&&i===0)||y>8&&i%3!==1,close)
    if(edge!==3||i>1||!close)continue
    const unit=wall.at(.318,i?6.407:5.639,.516)
    unit.add('body',0xceccbe,0,0,0,.889,.596,.522)
    unit.add('disk',0x58595a,-.129,0,.272,.476,.476,1)
    for(let k=-2;k<=2;k++)unit.box(pearl,-.129+k*.085,0,.279,.017,.461,.028)
    for(const s of sides)unit.box(0x716153,s*.337,-.326,0,.063,.057,.761)
    if(i)unit.add('ring',dark,.836,-.035,-.123,.826,.691,.843)
  }
  if(edge===2)tower(b.at(-1.442,0,0),2.652,h,close)
  if(edge===0)tower(b.at(2.144,0,0),3.218,h,close)
  if(edge===3){
    tower(b.at(-1.775,0,0),2.887,h,close)
    tower(b.at(6.607,0,0),1.953,h,close)
    for(const x of [-6.114,2.879])b.box(pearl,x,8.164,.094,.179,6.373,.138)
    if(close){
      for(let i=0;i<63;i++)b.box(0x796553,(i-31)*.277,4.977,.789,.03,.599,.039)
      b.box(0x916e59,0,5.226,.574,17.913,.038,.811,0,0,.127)
    }
  }
}

function monfarma(b:Batch,w:number,close:boolean){
  b.add('wall',grey,0,.148,.095,w,.599,.03)
  b.box(0xefc390,0,2.296,.163,w-.081,3.674,.085)
  b.box(orange,-.844,3.748,.221,1.835,.688,.044)
  b.box(green,1.008,3.748,.221,1.882,.688,.044)
  b.letters('Monfarma',white,1.009,3.748,.256,1.694,.437)
  b.add('disk',white,-.843,3.744,.263,.556,.556,1)
  b.letters('M',green,-.843,3.767,.271,.384,.441)
  b.box(orange,0,.946,.219,3.422,.739,.041)
  b.letters('FARMÁCIA',dark,0,2.834,.269,2.694,.563)
  b.letters('DE MANIPULAÇÃO',dark,0,2.311,.267,3.094,.458)
  b.letters('PRODUTOS NATURAIS',white,0,.963,.258,2.902,.319)
  if(close)for(const s of sides){
    const art=b.at(s*w*.381,2.408,.236)
    art.add('body',dark,0,0,0,1.209,2.384,.082)
    art.add('body',ivory,0,0,.044,1.091,2.207,.053)
    art.box(0xc08559,0,.211,.083,.993,1.417,.023)
    art.add('disk',white,0,-.786,.083,.206,.206,1)
    art.box(white,0,.18,.101,.74,.224,.034)
    art.box(white,0,.18,.101,.224,.729,.038)
  }
}

function pharmacy(b:Batch,w:number,close:boolean){
  b.box(green,0,3.297,.309,w,.827,.664)
  b.box(orange,2.177,3.297,.652,w-4.379,.794,.034)
  b.box(white,0,3.776,.319,w+.093,.147,.698)
  b.letters('Monfarma',white,-1.768,3.332,.651,2.377,.636)
  b.letters('FARMÁCIA',white,1.011,3.444,.676,1.638,.274)
  b.letters('DE MANIPULAÇÃO',white,1.011,3.138,.676,1.933,.205)
  b.add('disk',green,3.377,3.301,.681,.681,.681,1)
  b.letters('M',white,3.377,3.29,.692,.421,.528)
  b.add('wall',white,-3.837,1.521,.195,1.438,3.221,.272)
  b.letters('405',dark,-3.849,2.579,.345,.761,.324)
  b.box(0xad2d29,-3.813,1.741,.351,.728,.817,.054)
  b.box(0xf2c056,-3.813,2.018,.391,.518,.093,.016)
  for(let j=0;j<4;j++)b.box(ivory,-3.813,1.432+j*.063,.393,.548-.034*j,.021,.016)
  b.add('disk',white,-3.813,1.814,.39,.19,.19,1)
  b.add('wall',white,3.884,1.443,.199,1.428,3.159,.215)
  b.add('wall',white,.083,1.377,.193,.738,3.223,.206)
  b.box(0xd7d0bc,1.841,1.267,.259,2.762,2.033,.099)
  if(close){
    b.add('disk',0xa5a27b,1.084,1.614,.321,1.063,1.063,1)
    b.letters('Monfarma',white,1.098,1.614,.331,1.103,.254)
    for(let i=0;i<4;i++)for(const j of [-1,1]){
      b.box((i+j)%3?orange:green,2.418+j*.371,.616+i*.427,.323,.721,.409,.024)
      for(const t of [-1,0,1])b.box(ivory,2.418+j*.371,.616+i*.427+t*.065,.339,.49-t*.121,.021,.008)
    }
    b.add('balcony',0x779497,-.882,1.515,-.14,.819,2.786,.086)
    for(const y of [.855,1.365])b.box(white,-.891,y,-.083,.831,.249,.028)
  }
}

function butcher(b:Batch,w:number,close:boolean,ground:Ground){
  const fascia=b.at(0,3.337,0)
  fascia.add('wall',ivory,0,.089,.865,w+.467,.229,1.771)
  fascia.box(red,0,1.536,.867,w+.499,.179,1.788)
  fascia.add('azulejo',white,0,.808,1.513,8.427,1.446,.327)
  fascia.letters('MEGA BEEF',blue,0,1.096,1.689,8.023,1.092)
  fascia.letters('FRIGORÍFICO',red,0,.479,1.688,4.791,.446)
  fascia.add('fanlight',red,0,.083,1.713,3.744,.497,1)
  for(const s of sides){
    const x=s*(w/4+2.168),span=w/2-3.946
    fascia.box(white,x,.291,1.585,span,.646,.144)
    fascia.box(blue,x,.31,1.67,span,.093,.023)
    fascia.box(red,x,.146,1.668,span,.058,.028)
    fascia.box(white,s*(w/2+.164),.858,1.59,.148,1.317,.188)
    if(close){
      const dx=span/12
      for(let j=0;j<12;j++)for(const y of [.817,1.237]){
        const u=x+dx*(j-5.5)
        fascia.add('ring',ivory,u,y,1.586,dx+.004,.438,.742)
        // Interlaced rings form the four oval openings in each repeat.
        if(j<11&&y<1)fascia.add('ring',ivory,u+dx/2,1.027,1.588,dx+.006,.435,.742)
      }
    }
  }
  for(let j=-2;j<=2;j++){
    const x=j*4.634,post=atGrade(b,x,ground)
    post.add('wall',0xeee6d3,0,1.609,.097,.988,3.601,.344)
    for(const s of sides)post.box(red,s*.575,1.648,.185,.178,3.568,.293)
    if(!j)post.letters('13',red,0,2.853,.29,.281,.253)
    if(!close)continue
    post.box(0xf3be3b,0,2.09,.277,.312,.432,.022)
    post.letters('7',dark,0,2.087,.293,.222,.328)
    if(j===2)continue
    const pot=post.at(.072,0,.589)
    pot.add('trunk',0xa8977d,0,.311,0,.689,.633,.684,0,pi)
    pot.add('tuft',0x558345,0,.587,0,.72,1.174,.787)
    for(let k=0;k<5;k++)pot.add('produce',k%2?0x50824d:0x486840,
      Math.sin(2*k)*.222,1.137+(k%3)*.162,.164*Math.cos(2*k),.462,.481,.43)
  }
  for(let j=0;j<4;j++)b.box(red,(j-1.5)*4.634,3.188,.121,3.766,.293,.39)
  b.box(red,6.951,.119,.134,3.498,.429,.283)
}

export function felicioFront(b:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  upper(b,edge,w,h,close)
  if(edge===0)pharmacy(b,w,close)
  if(edge===1){
    b.add('wall',0xd7a967,0,2.096,.061,w,4.482,.088)
    b.box(green,0,3.656,.128,w-.067,.813,.068)
    b.letters('Monfarma',white,0,3.657,.171,w-.403,.738)
    b.box(orange,0,2.797,.139,w-.104,.881,.053)
    b.letters('FARMÁCIA',white,0,2.789,.184,w-.409,.473)
    b.add('wall',0x8e8b82,0,.193,.084,w,.73,.135)
    b.box(orange,0,.934,.157,w-.093,.423,.057)
    b.add('disk',green,0,1.801,.18,1.189,1.189,1)
    b.letters('M',white,0,1.776,.218,.888,1.041)
  }
  if(edge===2)monfarma(b,w,close)
  if(edge===3)butcher(b,w,close,ground)
  if(edge===4){
    const gate=b.at(.149,0,0)
    gate.add('wood',dark,0,1.331,.094,1.133,2.709,.179)
    gate.add('window',0x56554e,0,1.774,.176,.948,1.548,.099)
    if(close)for(let i=-3;i<=3;i++)gate.box(dark,i*.133,1.732,.242,.044,1.561,.044)
    gate.add('brass',0xa68e68,-.338,1.168,.239,.054,.369,.036)
    gate.letters('25',0x913831,0,3.055,.141,.267,.197)
  }
}

export function smallShutter(b:Batch,w:number,close:boolean){
  b.add('wall',0xd5ad53,0,1.285,.091,w,2.953,.174)
  b.box(0xdeb54d,0,1.342,.218,2.401,2.638,.092)
  b.box(dark,0,3.236,.055,2.418,.627,.072)
  if(close){
    for(let i=-7;i<=7;i++)b.box(pearl,.146*i,3.236,.124,.031,.702,.038,0,i%2?.311:-.312)
    for(let i=0;i<31;i++)b.box(0xe7bd55,0,.156+.077*i,.278,2.372,.061,.031)
  }
  const sheet=b.at(0,2.848,1.034)
  sheet.transform.multiply(new Matrix4().makeRotationX(.172))
  sheet.box(0x867d71,0,0,0,w+.332,.073,1.973)
  if(close)for(let j=-18;j<=18;j++)sheet.box(0xbdb9ae,j*.116,.049,0,.052,.046,1.961)
  sheet.box(0x244d8d,0,-.111,.985,w+.309,.219,.049)
  for(let i=-9;i<=9;i++){
    sheet.add('disk',white,i*.229,-.173,.992,.241,.165,1)
    sheet.add('disk',blue,i*.229,-.165,1.008,.23,.151,1)
  }
}
