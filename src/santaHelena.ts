import type {Batch} from './kit'
import {awning} from './raimunda'
import {coffeeCounter} from './superminas'
import {drivingDesk} from './autoescola'

const white=0xfffbef,cream=0xf9e7c5,cloth=0xe4d6be,mint=0xc6d8c8,limewash=0xe3ded1
const red=0xbd322b,wine=0x8f3434,yellow=0xf3b438,ink=0x26282c,grey=0x757471,metal=0xb6b1a8
const pi=Math.PI,sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

function scallops(b:Batch,w:number,tone:number,piping:number){
  const n=Math.ceil(w/.316),step=w/n
  b.box(tone,0,.052,0,w,.149,.061)
  for(let i=0;i<n;i++){
    const x=(i+.5)*step-w/2
    b.add('fanlight',piping,x,-.02,.033,step+.007,.235,1,0,pi)
    b.add('fanlight',tone,x,.004,.04,step+.006,.233,1,0,pi)
  }
}

function cafe(b:Batch,w:number,h:number,close:boolean){
  b.box(mint,0,3.166,.174,w,.824,.371)
  for(const s of sides){
    b.box(mint,s*(w/2-.506),1.323,.139,1.014,3.291,.297)
    b.box(0x759782,s*1.71,1.443,.176,.047,2.723,.057)
    b.box(0x91a39a,s*1.349,2.226,.112,.757,.037,.019)
    if(close){
      b.box(metal,s*1.057,1.043,.144,.034,.563,.052)
      b.add('disk',wine,s*1.416,2.504,.124,.299,.299,1)
      b.add('ring',cream,s*1.416,2.507,.128,.249,.249,.131)
    }
  }
  b.letters('540',0x566f62,-2.288,2.513,.304,.451,.219)
  b.box(0xb9a486,0,3.137,.368,w-.481,.834,.161)
  b.letters('DOCE & CIA',white,0,3.256,.463,3.414,.524)
  b.letters('CAFÉ E SORVETERIA',white,0,2.904,.462,2.575,.201)
  b.add('roof',0xae917e,0,(h+3.664)/2,.338,w-.056,.141,1.519,0,0,.562)
  b.box(limewash,0,3.591,1.184,w+.036,.184,.306)
  scallops(b.at(0,3.474,1.326),w-.032,cloth,0x82644f)
  if(close)for(let j=0;j<24;j++){
    b.add('body',j%3?0x624d43:0x816052,(j-11.5)*(w-.184)/24,3.679,1.037,.154,.105,.291,0,0,.42)
  }
}

// Both bays belong to the driving school. Earlier Street View dates
// show the same desk with the cloth raised and the sign visible.
function display(b:Batch,w:number,h:number,close:boolean){
  b.box(limewash,0,(h+3.512)/2,.113,w,h-3.486,.313)
  b.box(white,0,3.631,.347,w+.019,.172,.719)
  b.box(0xc5bda9,0,3.561,.359,w,.047,.725)
  b.box(yellow,-1.568,3.023,.193,w-3.141,1.036,.39)
  b.box(white,(w-3.146)/2,3.023,.193,3.161,1.036,.389)
  b.letters('AUTO ESCOLA',ink,1.623,3.283,.405,2.354,.411)
  b.letters('SANTA HELENA',red,1.615,2.793,.406,2.873,.453)
  b.box(red,-1.571,3.295,.393,3.018,.254,.032)
  b.letters('CENTRO DE FORMAÇÃO DE CONDUTORES',white,-1.571,3.303,.416,2.912,.202)
  b.letters('CATEGORIAS A E B',red,-1.567,2.839,.401,2.293,.344)
  const door=b.at(-1.06,0,.104)
  door.add('window',0x333d44,0,2.359,0,2.983,.313,.085)
  for(const s of sides){
    door.box(0xa9a8a6,.734*s,1.094,.011,1.461,2.224,.127)
    door.box(grey,s*1.493,1.224,.027,.05,2.53,.114)
  }
  door.box(metal,0,2.164,.126,2.994,.074,.079)
  b.box(white,1.774,1.186,.195,2.061,2.683,.272)
  b.letters('AUTO ESCOLA',ink,1.774,2.261,.346,1.523,.267)
  b.letters('SANTA HELENA',red,1.774,1.98,.346,1.912,.328)
  b.box(red,1.773,1.641,.339,1.832,.131,.018)
  b.letters('MATRÍCULAS',ink,1.767,.423,.353,1.704,.307)
  if(!close)return
  b.add('body',0x4d5559,1.716,1.004,.36,1.443,.367,.064)
  b.add('body',0x2b3a43,1.798,1.232,.36,.853,.271,.066)
  for(const s of sides){
    b.add('disk',ink,1.693+s*.483,.845,.411,.308,.308,1)
    b.add('ring',metal,1.693+s*.483,.845,.42,.195,.195,.157)
  }
  const banner=b.at(.458,0,.359,.124)
  banner.add('post',ink,.221,1.122,0,.038,2.379,.038)
  banner.box(0xad6989,0,1.197,.016,.538,1.896,.041)
  banner.add('fanlight',0xad6989,0,2.139,.016,.538,.577,1)
  banner.box(red,0,1.627,.052,.093,.908,.028)
  banner.letters('534',white,0,.741,.052,.376,.287)
}

function reception(b:Batch,w:number,h:number,close:boolean){
  b.box(limewash,0,(h+3.512)/2,.147,w,h-3.486,.323)
  b.box(white,0,3.637,.329,w,.177,.819)
  b.box(yellow,0,3.154,.244,w,.827,.203)
  b.letters('AUTO ESCOLA',ink,.189,3.284,.367,2.324,.397)
  b.box(cloth,.015,3.082,.61,w-.116,.08,1.413,0,0,1.155)
  b.box(cloth,.015,2.407,1.224,w-.113,.077,.793,0,0,.146)
  scallops(b.at(.015,2.209,1.615),w-.114,cloth,0xc26353)
  for(const s of sides){
    b.box(metal,s*(w/2-.177),2.88,.817,.037,.039,1.832,0,0,.692)
    b.box(grey,-1.541+s*.151,1.836,.13,.254,.361,.131)
    if(close)b.box(ink,-1.541+s*.151,1.856,.208,.161,.155,.03)
  }
  b.box(ink,.42,.121,.072,1.647,.065,.231)
}

export function schoolFront(b:Batch,id:number,edge:number,w:number,h:number,close:boolean){
  if(id===9388){
    if(edge===0)cafe(b,w,h,close)
    if(edge===1)display(b,w,h,close)
    return
  }
  if(edge===0)reception(b,w,h,close)
  if(edge===1)bakery(b,w,close)
  if(edge===2)phoneShop(b,w,close)
}

function bakery(b:Batch,w:number,close:boolean){
  b.box(yellow,0,3.476,.073,w,1.845,.269)
  for(const s of sides){
    const x=s*(w/2-.196)
    b.box(yellow,x,1.326,.167,.405,2.93,.183)
    b.add('wood',0x9a6852,x,.552,.267,.406,1.508,.111)
  }
  b.box(0xd7b887,0,3.04,.221,w-.71,.94,.16)
  b.letters('Bela Gula',wine,0,3.138,.328,1.945,.484)
  b.letters('Salgados',0x59362b,0,2.818,.332,1.158,.213)
  b.letters('524',ink,w/2-.226,1.705,.278,.279,.179)
  const sign=b.at(-w/2+.135,3.013,.891,pi/2)
  sign.box(wine,0,0,0,1.428,.928,.115)
  for(const s of sides){
    const face=sign.at(0,0,0,s<0?pi:0)
    face.box(0xf8c355,0,0,.073,1.32,.833,.036)
    face.letters('Bela Gula',wine,0,.128,.095,1.144,.371)
    face.letters('Salgados',ink,0,-.195,.095,.798,.214)
  }
  awning(b.at(0,3.752,.166),w-.101,0x928d80,close)
}

function phoneShop(b:Batch,w:number,close:boolean){
  b.box(yellow,0,3.731,.118,w,.998,.266)
  b.box(ink,.035,3.368,.333,w+.029,1.377,.516)
  b.box(red,-w/2+.037,3.406,.387,.181,1.503,.583)
  b.box(red,.026,4.099,.427,w+.18,.146,.537)
  b.letters('L',white,-.139,3.578,.608,.54,.861)
  b.letters('R',red,.339,3.578,.608,.643,.861)
  b.letters('Celular & Acessórios',white,.04,3.016,.607,2.426,.268)
  b.box(0x141518,-1.291,1.345,.067,.569,2.817,.292)
  b.letters('522',white,-1.293,2.311,.22,.423,.313)
  b.box(yellow,1.447,1.158,.172,.311,3.183,.155)
  b.box(cloth,.059,2.788,.701,w,.091,1.12,0,0,.223)
  scallops(b.at(.057,2.593,1.197),w,cloth,grey)
  if(close)for(let j=-2;j<=2;j++)b.add('light',white,j*.517,3.992,.616,.124,.041,.052)
}

// From the street this looks like a small white grille. From the
// Fazenda garden the tiles continue all the way to the rear wall.
export function serviceGate(b:Batch,w:number,h:number,d:number,distance:number){
  const pitch=.173,run=Math.tan(pitch),eave=2.579
  const ridge=eave+w*run
  b.add('wall',0x9d8b74,0,h*.5-.34,-d,w+.27,h+.679,.213)
  b.add('wall',0x9d8b74,-w/2,h*.5-.34,-d/2,.139,h+.679,d+.178)
  b.add('brick',0xdac8b5,w/2-.073,eave/2-.39,-d/2,.183,eave+.824,d+.11)
  b.add('roof',0xe9d8c1,.216,(eave+ridge)/2+.046,-d/2+.177,w+.589,.134,d+.498,0,-pitch)
  b.box(0x433931,0,eave/2-.39,.016,w,eave+.78,.114)
  b.add('ramp',0x584c40,0,(eave+ridge)/2,.017,w,ridge-eave,.117,pi)
  if(distance>=125)return
  const metalwork=b.at(0,0,.103)
  for(const s of sides){
    const y=s===1?eave:ridge,x=s*(w/2-.143)
    metalwork.box(yellow,s*(w/2-.069),y/2-.363,.048,.139,y+.824,.164)
    metalwork.box(white,x,y/2-.367,.127,.067,y+.784,.068)
  }
  const count=distance<80?30:14,step=eave/count
  for(let j=0;j<count+7;j++){
    const y=.094+j*step,trim=Math.max(0,(y-eave)/run)
    if(trim>w-.34)break
    metalwork.box(0xf0efde,-trim/2,y,.126,w-.26-trim,step*.408,.066)
  }
  metalwork.box(white,0,1.345,.126,.063,2.732,.083)
  metalwork.box(cream,.192,(eave+ridge)/2,.351,w+.514,.118,.148,0,-pitch)
  const long=b.at(w/2,0,-d/2,pi/2)
  long.box(cream,.05,eave-.055,.429,d+.52,.146,.127)
  long.box(0x503933,-1.663,1.096,.046,1.941,2.704,.059)
  long.box(0x804139,1.953,1.165,.049,1.556,2.571,.061)
  for(const x of [-2.813,-.605,1.061,2.811])long.box(0xd3be95,x,1.041,.048,.123,2.983,.082)
  if(distance>=80)return
  for(let i=0;i<13;i++){
    long.box(0x79574e,-2.557+i*.15,1.162,.101,.048,2.568,.071)
    long.box(0x9b6051,1.251+i*.119,1.17,.101,.044,2.556,.07)
  }
  for(let i=0;i<15;i++)
    long.box(0x7d6044,-2.747+i*.39,2.497,.204,.099,.137,.429,0,0,pitch)
}

function iceCream(b:Batch,desk:Batch,block:Block,y:number){
  coffeeCounter(desk)
  for(const s of sides){
    b.box(mint,s*2.435,1.115,-3.398,.12,2.33,6.472)
    const side=b.at(s*2.323,1.854,-3.471,-s*pi/2)
    side.box(0x749887,0,0,0,1.823,1.023,.072)
    side.letters(s>0?'Sorvetes':'Café',white,0,.274,.048,1.192,.332)
    for(let j=-1;j<=1;j++){
      const x=j*.426
      side.add('spire',0xd39b68,x,-.24,.064,.226,.342,.075,0,pi)
      side.add('disk',[0x814531,0xf1a78d,0xfbea96][1+j],x,-.054,.093,.246,.242,1)
    }
  }
  const casework=b.at(1.718,y,-2.692)
  casework.add('body',0xc2dbcc,0,.428,0,1.06,.867,3.435)
  casework.box(metal,0,.857,0,1.123,.077,3.504)
  casework.add('balcony',0x9bb6b7,-.521,1.067,0,.083,.626,3.454,0,.365)
  casework.add('balcony',0x9bb6b7,0,1.332,0,.968,.048,3.406)
  const colors=[0xd49183,0x734737,0xc5d387,0xffdfac,0x8a708d,0xc69267,0xffb767]
  for(let j=0;j<7;j++)for(const s of sides){
    const z=(j-3)*.461,x=s*.239
    casework.add('body',0xe8e6da,x,.94,z,.453,.155,.437)
    casework.add('body',colors[(j+1+s)%7],x,1.012,z,.407,.145,.406)
  }
  block(1.718,-2.692,1.145,3.536)
}

function savory(b:Batch,desk:Batch,block:Block,y:number){
  for(const s of sides){
    b.box(0x425660,s*1.218,.596,-2.988,.109,1.413,4.946)
    b.box(0xe6b94e,s*1.218,1.866,-2.988,.109,1.209,4.946)
  }
  // Keep a little steering room beside the cabinet for a diagonal
  // entry from the footway. The pastries sit behind its glass.
  const warmer=b.at(-.853,y,-.855)
  warmer.add('body',metal,0,.386,0,.614,.789,1.418)
  for(let j=0;j<4;j++){
    const h=.797+j*.219
    warmer.box(metal,0,h,0,.618,.031,1.416)
    if(j===3)break
    for(let k=-3;k<=3;k++)for(const s of sides){
      const tone=j===1?0xe0b062:0xd4913f
      warmer.add('produce',tone,.146*s,h+.081,k*.183,.213,.114,.161)
      if(j===1)warmer.add('spire',tone,.146*s,h+.154,k*.183,.188,.146,.134)
    }
  }
  warmer.add('balcony',0x99b8c2,.296,1.125,0,.03,.64,1.369)
  warmer.add('balcony',0x99b8c2,0,1.12,.69,.591,.67,.034)
  block(-.853,-.855,.618,1.417)
  for(const s of sides){
    const rail=b.at(s*1.148,y,-2.863,-pi/2*s)
    rail.box(cream,0,1.082,0,4.693,.075,.066)
    const menu=rail.at(s===1?1.045:-.273,1.682,.036)
    menu.add('wood',0x805d3e,0,0,.016,1.782,.886,.069)
    menu.box(0x2b4846,0,0,.064,1.708,.798,.035)
    menu.letters(s===1?'Café e sucos':'Salgados',cream,0,.137,.092,1.214,.28)
    for(let i=-2;i<=2;i++){
      const mark=menu.at(.296*i,-.176,.095)
      if(s===1){
        mark.box(cream,0,0,0,.159,.213,.019)
        mark.box([0xb95440,0xd98031,0xebe499,0xc06166,0xe99b42][i+2],0,-.011,.013,.131,.157,.017)
        mark.box(white,.032,.05,.025,.014,.149,.01,0,-.16)
        mark.add('blade',0x8bb97e,.021,.099,.025,.056,.134,.017,0,.963)
      }else{
        mark.add('produce',0xe69f51,0,-.042,.012,.207,.133,.071)
        mark.add('spire',yellow,0,.026,.013,.177,.174,.062)
        mark.box(cream,0,-.113,.033,.24,.012,.021)
      }
    }
  }
  // A compact chilled case with a line of cans beneath each light.
  const cooler=b.at(1.161,y,-3.534,-pi*.5)
  cooler.box(0xb7363e,0,.957,.15,1.073,1.928,.309)
  cooler.box(0x2b4949,0,.996,.311,.984,1.428,.051)
  cooler.letters('Suco natural',white,0,1.801,.327,.813,.142)
  const juices=[0xedbc56,0xc43232,0x568147,0xefa741,0xa7cbd1]
  for(let row=0;row<4;row++){
    const h=.325+row*.349
    cooler.box(grey,0,h,.441,.955,.038,.307)
    for(let i=-3;i<=3;i++){
      const shade=juices[Math.floor((row*2+i+4)/2)%juices.length]
      const x=i*.126
      cooler.add('post',shade,x,h+.148,.46,.109,.257,.109)
      cooler.add('post',metal,x,h+.275,.46,.11,.015,.11)
      cooler.box(white,x,h+.144,.515,.062,.055,.012)
    }
  }
  cooler.add('balcony',0x73a5b1,0,.996,.609,.946,1.423,.026)
  cooler.add('light',white,0,1.657,.44,.948,.039,.197)
  block(.849,-3.534,.627,1.079)
  desk.box(yellow,0,.546,.319,2.324,.849,.095)
  desk.letters('Bela Gula',wine,0,.543,.378,1.652,.414)
  desk.box(0x364247,0,1.883,-.868,2.329,.768,.128)
  desk.letters('Salgados',white,0,1.884,-.795,1.582,.398)
}

function accessories(b:Batch,desk:Batch,block:Block,y:number){
  const colors=[0xb75353,0x437580,0x37496a,0xcca778,0xae8885,0x815183]
  for(const s of sides){
    const rack=b.at(s*.919,y,-2.602,-s*pi/2)
    rack.box(ink,0,1.217,0,2.121,2.557,.187)
    for(let i=-4;i<=4;i++)for(let j=0;j<5;j++){
      const x=i*.218,h=.536+j*.383
      rack.add('body',colors[(i+6+2*j+s)%6],x,h,.134,.173,.311,.066)
      rack.box(ink,x-.046,h+.093,.174,.063,.072,.018)
    }
    block(s*.919,-2.602,.342,2.121)
  }
  desk.box(ink,0,.521,.331,2.123,.836,.098)
  desk.letters('LR',white,0,.592,.387,.657,.448)
  desk.box(red,0,.253,.396,1.907,.045,.028)
}

export function helenaRoom(b:Batch,desk:Batch,id:number,edge:number,block:Block,y:number){
  if(id===9388)return iceCream(b,desk,block,y)
  if(edge===1)return savory(b,desk,block,y)
  if(edge===2)return accessories(b,desk,block,y)
  drivingDesk(b,desk,1.207,red)
  desk.box(yellow,0,1.912,-.924,2.548,.794,.092)
  desk.letters('SANTA HELENA',ink,0,1.936,-.863,2.114,.381)
  for(const s of sides){
    const chair=b.at(s*.858,y,-2.507)
    chair.add('body',ink,0,.514,0,.461,.117,.402)
    chair.add('body',ink,0,.845,.168,.457,.467,.093)
    for(const t of sides)chair.box(grey,.164*t,.241,0,.03,.489,.186)
    block(s*.858,-2.507,.459,.432)
  }
}
