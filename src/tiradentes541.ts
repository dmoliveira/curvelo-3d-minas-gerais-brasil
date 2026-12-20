import type {Batch} from './kit'
import {streetFrame} from './placement'

// The square number is shared by two entrances. The public office door
// is against the blue neighbour at the south end of the grey building.
const tile=0x555956,slate=0x3a3d3c,frame=0x2d3233,glass=0x354045
const steel=0xb2afac,pale=0xfffaee,blue=0x293e78,orange=0xff6f23
const sides=[-1,1]

function gallery(b:Batch,w:number,h:number,close:boolean){
  const bottom=3.708,top=h-1.183,mid=(bottom+top)/2
  const span=w-.804,step=span/17
  b.box(tile,0,h-.597,.232,w,1.208,.533)
  b.box(0x848789,0,h+.011,.238,w+.082,.067,.571)
  b.box(slate,0,bottom-.166,.239,w,.331,.522)
  b.box(0x737873,0,bottom,.248,w,.082,.559)
  b.box(slate,0,top+.014,.278,span,.136,.631)
  for(const s of sides)b.box(tile,s*(w/2-.201),mid,.222,.402,top-bottom,.556)
  for(let i=0;i<17;i++){
    const x=(i-8)*step
    b.add('window',i%5?0x475457:0x414549,x,mid+.374,.093,step-.029,top-bottom-.75,.122)
    b.box(0x777976,x,bottom+.405,.127,step-.017,.774,.135)
    b.box(frame,x,bottom+.827,.175,step,.069,.137)
    if(i)b.box(0x595e5b,x-step/2,mid,.283,.092,top-bottom,.532)
    if(!close)continue
    b.box(frame,x,top-.441,.179,step,.032,.039)
    for(let j=-2;j<=2;j++)b.box(0x81817a,x+j*.161,mid+.356,.191,.013,top-bottom-.939,.021)
    for(let j=1;j<5;j++)b.box(0x5a5f5e,x,bottom+.84+j*.337,.192,step,.021,.019)
  }
  if(!close)return
  for(let i=1;i<9;i++)b.box(0x464942,0,top+i*.127,.503,w,.011,.014)
  const vents=b.at(-3.516,bottom+.429,.55)
  vents.box(frame,0,0,0,.93,.757,.194)
  for(let i=-6;i<=6;i++)vents.box(0x999d98,0,i*.057,.093,.903,.034,.099,0,0,.251)
}

export function administration(b:Batch,w:number,h:number,close:boolean){
  const right=streetFrame(17789,1).width
  gallery(b.at(right/2,0,0),w+right,h,close)
  const door=-2.587
  b.box(slate,0,3.067,.113,w,.832,.281)
  b.box(tile,0,2.661,.225,w,.171,.477)
  b.box(0x7d8791,door+.176,3.156,.363,2.754,.871,.132)
  b.letters('SECRETARIA MUNICIPAL',pale,door+.176,3.335,.438,1.874,.194)
  b.letters('GERÊNCIA DE RECURSOS HUMANOS',pale,door+.176,2.996,.438,2.574,.209)
  for(const s of sides){
    b.box(frame,door+s*.745,1.27,.236,.092,2.698,.092)
    const leaf=b.at(door+s*.713,0,.146,s*Math.PI/2)
    leaf.add('glass',0x859799,s*.357,1.312,0,.71,2.431,.054)
    for(let j=0;j<7;j++)leaf.box(frame,s*.359,.087+j*.406,.051,.734,.038,.049)
    for(let i=0;i<3;i++)leaf.box(frame,s*i*.361,1.303,.051,.044,2.451,.049)
  }
  b.box(0x787973,-.021,1.217,.096,3.235,2.829,.189)
  b.add('window',glass,2.612,1.342,.117,2.341,2.533,.162)
  b.box(frame,2.39,1.318,.212,.055,2.517,.044)
  for(const y of [.19,1.736,2.511])b.box(frame,2.62,y,.214,2.346,.054,.049)
  b.box(steel,3.192,1.076,.256,.912,1.853,.152)
  for(const s of sides)for(let j=0;j<3;j++)
    b.box(s>0&&j===2?orange:0x858c90,3.192+s*.218,.491+j*.589,.344,.409,.553,.054)
}

function screen(b:Batch,w:number,close:boolean){
  // A punched fascia, including the dark holes and the return under it.
  b.box(0x642d1d,0,0,0,w,1.148,.604)
  b.box(0xbc4d1d,0,-.552,.093,w,.083,.699)
  if(close){
    const step=w/73
    for(let i=0;i<=73;i++)b.box(orange,(i-36.5)*step,0,.322,.072,1.139,.065)
    for(let i=0;i<=9;i++)b.box(orange,0,(i-4.5)*.119,.326,w,.074,.062)
  }else b.box(orange,0,0,.32,w,1.14,.059)
  const panel=b.at(-w*.231,.01,.431)
  panel.add('body',blue,0,0,0,.952,.867,.228)
  panel.letters('Itaú',pale,0,-.02,.125,.754,.411)
}

export function agency(b:Batch,w:number,close:boolean){
  screen(b.at(0,3.062,.412),w-.026,close)
  const entrance=b.at(-2.867,0,.217)
  for(const s of sides){
    entrance.box(orange,s*1.133,1.284,0,.08,2.58,.093)
    entrance.add('glass',glass,s*1.098,1.272,-.881,.047,2.418,1.715)
    entrance.add('brass',steel,s*1.064,1.096,-.267,.041,.659,.054)
  }
  entrance.box(orange,0,2.514,0,2.329,.122,.123)
  entrance.box(frame,0,.095,0,2.279,.047,.336)
  const start=-1.567,pitch=(w/2-start)/3
  for(let i=0;i<3;i++){
    const x=start+(i+.5)*pitch
    b.add('window',glass,x,1.262,.113,pitch-.073,2.463,.126)
    b.box(slate,x-pitch/2,1.199,.192,.134,2.654,.32)
    b.box(0x848481,x,.14,.208,pitch,.066,.216)
    b.box(frame,x,2.182,.197,pitch,.055,.084)
  }
  b.box(slate,w/2-.086,1.233,.19,.163,2.603,.28)
  if(close)b.letters('541',pale,-1.567,1.602,.37,.119,.144)
}

// Small imagined reception spaces. Each ends at its own counter.
export function reception(b:Batch,desk:Batch,bank:boolean){
  const width=bank?2.096:1.409
  desk.box(bank?blue:0x44665e,0,.489,.31,width,.89,.064)
  if(bank)desk.box(orange,0,.901,.353,width,.086,.044)
  desk.letters(bank?'Itaú':'ATENDIMENTO',pale,0,.55,.355,bank?.56:1.16,bank?.324:.246)
  desk.box(frame,.21,1.237,0,.04,.346,.047)
  desk.box(frame,.21,1.382,.037,.473,.28,.067)
  desk.box(steel,.21,1.061,0,.264,.043,.163)
  b.box(bank?0xd8652c:0x596f7b,0,1.937,bank?-5.788:-4.052,width,.918,.124)
  if(bank)b.letters('ATENDIMENTO',pale,0,1.897,-5.708,1.586,.319)
  else b.letters('PREFEITURA DE CURVELO',pale,0,1.919,-3.952,1.208,.19)
  const papers=b.at(width/2-.017,1.418,bank?-3.407:-1.814,-Math.PI/2)
  papers.box(0x977052,0,0,0,1.024,.676,.06)
  for(let j=-1;j<=1;j++)papers.box(pale,j*.294,0,.042,.247,.365,.016,0,-j*.075)
}
