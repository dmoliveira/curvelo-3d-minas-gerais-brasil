import type {Batch} from './kit'
import {streetFrame} from './placement'

const white=0xfffdf3,stucco=0xeeeae4,pale=0xbcbcb0,red=0xcd2f32,blue=0x25548b,ink=0x282b2b
const gold=0xf7bd52,almond=0xccbaa0,steel=0x626665,sides=[-1,1],pi=Math.PI
type Barrier=(x:number,z:number,w:number,d:number)=>void

function casements(b:Batch,x:number,y:number,width:number,height:number,count:number,balcony=false){
  const step=width/count
  b.box(pale,x,y,.112,width+.119,height+.119,.079)
  for(let i=0;i<count;i++){
    const u=x+(i+.5-count/2)*step
    b.add('window',i===0?0x566365:0x333f44,u,y,.146,step-.058,height,.064)
    b.box(white,u,y+height*.343,.196,step,.041,.034)
    if(balcony)b.add('glass',0xb8cdd4,u,y-height*.321,.247,step-.014,height*.36,.035)
  }
  if(balcony)b.box(pale,x,y-height*.133,.25,width+.015,.04,.038)
  b.box(stucco,x,y-height*.5,.166,width+.172,.079,.262)
}

function upper(b:Batch,w:number,h:number,close:boolean){
  // All five openings sit under the same upper storey and canopy.
  const g=b.at(w/2,0,0),top=h-1.295
  g.box(0xeceae4,0,(top+3.902)/2,.076,w-.17,top-3.868,.092)
  g.box(stucco,0,h-.631,.216,w,1.308,.559)
  g.box(white,0,h,.242,w+.091,.117,.628)
  g.box(pale,0,top,.214,w,.084,.584)
  g.box(stucco,0,4.162,.203,w,.884,.299)
  g.box(0xc3c0b7,0,3.949,.592,w,.158,1.275)
  g.box(stucco,0,3.879,.576,w,.119,1.258)
  for(const s of sides)g.box(stucco,s*(w/2-.123),(top+3.861)/2,.217,.239,top-3.849,.584)
  casements(b,.994,6.057,.873,1.121,1)
  casements(b,3.122,5.88,1.717,1.731,2,true)
  casements(b,5.114,5.88,1.717,1.731,2,true)
  casements(b,7.689,5.627,1.211,2.226,4)
  casements(b,11.361,5.946,3.486,1.345,4)
  b.box(pale,13.81,5.633,.403,.908,.666,.635)
  b.box(white,13.81,5.329,.423,1.015,.086,.761)
  if(!close)return
  b.add('disk',steel,13.721,5.639,.721,.476,.476,1)
  for(let i=-5;i<=5;i++)b.box(pale,13.721,5.639+i*.04,.74,.474,.018,.035)
  for(let i=0;i<4;i++)b.box(white,.994,5.626+i*.247,.189,.916,.028,.049)
}

function plaque(b:Batch,w:number,h:number,close:boolean){
  b.box(ink,0,0,.223,w,h,.093)
  if(close){
    for(let i=-8;i<=8;i++)for(const s of sides){
      b.add('ring',0xb8ada0,i*w/18,s*h*.317,.281,w*.05,h*.296,.159,0,.628*s)
    }
  }
  b.add('disk',white,0,0,.322,w*.785,h*.954,1)
  b.add('disk',ink,0,0,.33,w*.766,h*.905,1)
  b.add('disk',white,0,0,.335,w*.747,h*.858,1)
}

// Original outlined curls for the paired gold ornaments beside the signs.
function curl(b:Batch,x:number,s:number){
  const g=b.at(x,0,0)
  for(const [u,v,d,a] of [[-.12,.07,.348,3.6],[.052,-.068,.411,.43],[.24,.13,.234,3.53]]){
    g.add('arch',0x843a22,u*s,v,.008,d+.023,d+.063,.11,s>0?0:pi,a)
    g.add('arch',gold,u*s,v+.018,.027,d,d,.24,s>0?0:pi,a)
  }
  g.box(gold,s*.177,.225,.03,.18,.098,.019,0,s*-.29)
  g.add('disk',ink,.136*s,.232,.047,.043,.043,1)
  for(let i=0;i<3;i++)g.box(gold,s*(.071*i+.182),.314,.026,.034,.166,.039,0,-.611*s)
}

function redFascia(b:Batch,w:number,pastry:boolean,close:boolean){
  const width=pastry?w+1.239:w+.327,x=pastry?-.587:-.137
  for(const s of sides){
    const jamb=pastry?.666:.614
    b.box(red,s*(w-jamb)/2,1.467,.167,jamb,3.171,.139)
    b.box(ink,s*(w-jamb)/2,.105,.177,jamb,.218,.163)
  }
  const board=b.at(x,3.401,.622)
  board.box(red,0,0,0,width,.847,1.223)
  for(const s of sides){
    board.box(white,0,s*.421,.614,width,.028,.038)
    if(close)curl(board.at(0,0,.627),s*width*(pastry?.41:.227),-s)
  }
  if(pastry){
    for(const s of sides){
      board.letters(s<0?'Pastelaria':'Oriental',white,s*.926,.081,.631,1.551,.506)
      const side=board.at(s*(width/2+.012),0,0,s*pi/2)
      side.letters('Pastelaria',white,0,.138,0,.891,.272)
      side.letters('Oriental',white,0,-.159,0,.793,.27)
    }
    board.add('ball',gold,0,.04,.67,.215,.215,.094)
    const menu=['Pastel','Yakisoba','Salgados','Pizza'] as const
    if(close)menu.forEach((word,i)=>{
      board.add('body',gold,(i-1.5)*.886-.347,-.277,.638,.118,.094,.046,0,.379)
      board.letters(word,white,(i-1.5)*.886,-.279,.635,.511,.194)
    })
  }else{
    board.letters('Loja Yan',white,0,-.07,.628,1.438,.47)
    board.add('ball',gold,0,.231,.663,.194,.175,.061)
    if(close){
      board.letters('Presentes',white,-1.912,.183,.632,.797,.194)
      board.letters('Infantil e adulto',white,-1.912,-.104,.632,.84,.193)
      board.letters('Celulares',white,1.871,.102,.632,.787,.199)
    }
  }
}

export function graoMogol(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===0){
    const full=[0,1,2,3,4].reduce((length,i)=>length+streetFrame(15262,i).width,0)
    upper(b.at(-w/2,0,0),full,h,close)
    b.add('window',0x52534f,0,1.372,.072,w*.757,2.814,.074)
    for(const s of sides)b.box(pale,s*w*.389,1.462,.153,.094,3.019,.223)
    b.box(steel,0,2.099,.144,w*.81,.107,.095)
    b.add('brass',pale,-.202,1.141,.146,.042,.404,.034)
    plaque(b.at(0,2.636,0),w*.763,.612,close)
  }else if(edge===1||edge===3)redFascia(b,w,edge===1,close)
  else if(edge===2){
    plaque(b.at(0,2.842,.05),w,.637,close)
    b.letters('GALERIA',ink,0,2.948,.399,.48,.085)
    b.letters('GRÃO MOGOL',ink,0,2.788,.399,1.296,.226)
    for(const s of sides){
      b.add('balcony',0x98acad,s*.873,1.291,-.239,.184,2.387,.924)
      b.box(pale,s*.812,1.279,.225,.039,2.442,.067)
      b.add('brass',steel,s*.751,1.139,.262,.032,.406,.042)
    }
    b.box(pale,0,2.506,.139,w,.086,.341)
  }else{
    b.add('window',0x526572,1.049,1.121,.252,.773,1.681,.059)
    b.box(pale,1.049,.475,.287,.774,.351,.037)
    b.box(blue,0,2.71,.116,w,.464,.31)
    for(const s of sides){
      const span=(w-1.371)/2+s*.168
      b.box(blue,s*(w-span)/2,1.316,.172,span,2.812,.098)
    }
    b.box(0xabaeb4,0,3.326,.306,w,1.006,.672)
    b.letters('Creditiva',white,.032,3.42,.659,w*.827,.546)
    b.letters('SOLUÇÕES EM CRÉDITO',white,.174,3.101,.659,w*.664,.169)
    b.letters('535',white,.798,2.119,.281,.253,.183)
    for(let i=0;i<5;i++)b.box(steel,-.168,2.492+i*.069,.225,1.36,.052,.037)
  }
}

function passage(b:Batch,end:number,barrier:Barrier){
  // The public hallway continues past successive doors. Terminate it
  // at a closed divider so the neighbouring rooms remain independent.
  b.box(white,0,1.25,end,1.91,2.537,.214)
  b.add('window',0x7d8c87,0,1.133,end+.132,1.234,2.21,.097)
  b.box(white,0,1.122,end+.19,.051,2.173,.054)
  for(const s of sides){
    b.box(white,.974*s,1.169,end*.483,.079,2.485,-end)
    for(let i=0;i<3;i++){
      const z=-2.194-i*2.739+s*.417,door=b.at(.918*s,0,z,-s*pi/2)
      door.add('window',i%2?0x688083:0x48555a,0,1.099,0,1.31,2.196,.047)
      door.box(white,0,1.122,.031,.047,2.231,.037)
      door.box(white,0,1.826,.031,1.389,.038,.054)
      door.box(pale,0,.116,.051,1.331,.181,.036)
      door.box(ink,.902,1.614,.037,.406,.204,.034)
      door.box(almond,.902,1.614,.059,.339,.139,.019)
      door.add('brass',pale,.102,.992,.083,.032,.299,.062)
    }
    for(const z of s<0?[-1.351,-6.746]:[-4.31,-7.926]){
      const x=s*.713
      b.add('trunk',almond,x,.174,z,.404,.329,.404,0,pi)
      b.add('post',0x5f493b,x,.334,z,.327,.032,.327)
      b.add('tuft',0x477c44,x,.342,z,.482,.659,.52)
      b.add('tuft',0x86a257,x,.33,z,.399,.473,.389,.743)
      barrier(x,z,.37,.374)
    }
  }
  for(let i=0;i<5;i++)b.box(white,0,2.342,-.977-i*1.845,1.985,.142,.16)
}

function pastryShop(b:Batch,end:number,barrier:Barrier){
  for(const s of sides)b.box(0xb2afa0,s*1.651,.64,-2.953,.087,1.329,5.859)
  for(const z of [-1.277,-3.228]){
    b.add('post',ink,-1.12,.36,z,.061,.717,.061)
    b.add('post',0x5a4030,-1.12,.746,z,.821,.071,.821)
    for(const s of sides){
      const x=-1.11,v=z+.586*s
      b.add('body',red,x,.465,v,.438,.091,.431)
      b.add('body',red,x,.713,v+s*.222,.47,.502,.087,0,0,s*.078)
      for(const u of sides)for(const dz of sides)b.add('post',steel,x+u*.17,.211,v+dz*.154,.031,.437,.031)
    }
    barrier(-1.092,z,.894,1.662)
  }
  const caseZ=b.at(1.321,0,-3.591,-pi/2)
  caseZ.box(0xe9843a,0,.457,0,2.567,.914,.649)
  caseZ.add('balcony',0x9cbdc1,0,1.19,0,2.552,.591,.638)
  for(let i=0;i<3;i++)caseZ.box(white,0,.921+i*.292,0,2.589,.043,.672)
  for(const s of sides)caseZ.box(steel,s*1.276,1.214,.285,.05,.591,.063)
  for(let i=0;i<8;i++)for(let j=0;j<2;j++)
    caseZ.add('body',j?0xf0b648:0xd2822e,(i-3.5)*.303,.994+j*.297,0,.254,.098,.269,0,0,.149)
  barrier(1.321,-3.591,.689,2.621)
  b.box(red,0,.514,end+.307,3.376,.816,.089)
  b.letters('Pastelaria',white,-.557,.531,end+.362,.971,.339)
  b.letters('Oriental',white,.576,.531,end+.362,.945,.339)
  const fan=b.at(-1.07,2.224,end-.894)
  fan.add('ring',ink,0,0,0,.659,.659,.49)
  for(let i=0;i<3;i++){
    const a=i*pi*2/3
    fan.add('blade',steel,Math.cos(a)*.161,Math.sin(a)*.161,0,.277,.141,.062,0,a)
  }
  fan.add('disk',ink,0,0,.046,.173,.173,1)
}

const goods=[0xd1557a,0xe89444,0x5d7693,0x984764,0x348ca3,0x324771,0xcc4e43,0x897699]
function gifts(b:Batch,end:number,barrier:Barrier){
  b.box(steel,0,2.817,-.547,3.209,.063,.044)
  goods.forEach((tone,j)=>{
    const pack=b.at((j-3.5)*.317,2.445+.025*(j%3),-.556)
    pack.add('body',tone,0,0,0,.265,.34,.158)
    pack.add('arch',ink,0,.131,0,.143,.18,.179)
    pack.add('body',goods[(j+2)%goods.length],0,-.053,.081,.213,.157,.062)
    pack.add('disk',j%2?gold:white,0,-.009,.115,.073,.073,1)
    pack.box(ink,0,.286,0,.012,.174,.019)
  })
  for(const s of sides){
    const shelf=b.at(s*1.369,0,-3.418,-s*pi/2)
    shelf.box(ink,0,1.071,-.176,4.035,2.206,.088)
    for(let j=0;j<5;j++){
      const y=.176+j*.401
      shelf.box(white,0,y,0,4.026,.038,.426)
      for(let i=0;i<14;i++){
        const h=.294-.028*((i+j)%4)
        shelf.box(goods[(i+j*5)%8],(i-6.5)*.279,y+h/2+.017,.031,.236,h,.299)
      }
    }
    barrier(s*1.373,-3.418,.422,4.081)
  }
  b.box(red,0,.519,end+.323,3.192,.901,.068)
  b.letters('Loja Yan',white,0,.526,end+.365,1.137,.416)
}

export function galleryRoom(room:Batch,edge:number,w:number,end:number,y:number,barrier:Barrier){
  const b=room.at(0,y,0)
  if(edge===1)return pastryShop(b,end,barrier)
  if(edge===2)return passage(b,end,barrier)
  if(edge===3)return gifts(b,end,barrier)
  b.box(blue,0,.49,end+.312,w-.389,.921,.064)
  b.add('brass',steel,-.311,1.129,end,.055,.229,.047)
  b.box(ink,-.311,1.356,end,.513,.293,.083)
  b.box(0x8ea2b7,0,1.873,end-.934,w-.367,.91,.066)
  b.letters('Creditiva',white,0,1.85,end-.882,1.176,.368)
}
