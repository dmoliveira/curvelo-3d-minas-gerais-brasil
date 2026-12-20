import {random,type Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'

const pi=Math.PI,sides=[-1,1]
const white=0xfcf7ed,grey=0xbdbbb3,steel=0x626972,iron=0x363a43,stone=0xc0b6a6,silver=0xc2c8c8
const orange=0xda5827,gold=0xefaf2c,red=0xc03230,ruby=0x96252c,ink=0x272534
const blue=0x467aa6,marine=0x36428b,aqua=0x61bbb9
type Block=(x:number,z:number,w:number,d:number)=>void

function cross(b:Batch,tone:number){
  for(const angle of [0,pi/2])b.add('body',tone,0,0,0,.649,.194,.038,0,angle)
}

// The two upper storeys sit behind a grid of silver frames. The long
// wall has four groups of six panels and the plaza ends in a narrower pair.
function upper(b:Batch,w:number,plaza:boolean,close:boolean){
  const bays=plaza?[6,2]:[6,6,6,6]
  const unit=(w-.526)/bays.reduce((sum,n)=>sum+n,0)
  const run=w-.526
  b.add('wall',stone,0,-4.227,.076,w+.055,8.417,.341)
  b.box(grey,0,-1.489,.273,w+.056,.197,.662)
  b.box(white,0,-.729,.261,w,1.401,.281)
  if(plaza){
    b.letters('SANTO ANTÔNIO',blue,-.132,-.495,.412,5.923,.451)
    cross(b.at(-2.149,-1.013,.432),marine)
    b.letters('Vantagens',marine,.365,-.988,.412,3.812,.47)
  }else{
    b.letters('CLÍNICA SANTO ANTÔNIO',blue,-3.688,-.71,.413,15.824,.941)
    cross(b.at(4.945,-.761,.432),marine)
    b.letters('Vantagens',marine,8.393,-.684,.413,5.623,.798)
  }
  if(close){
    const count=plaza?4:9
    for(let i=0;i<count;i++){
      const x=w*((i+.5)/count-.5)
      b.box(steel,x,-.022,.538,.028,.031,1.283,0,0,-.326)
      b.box(steel,x,.196,1.16,.281,.067,.19)
      b.add('light',white,x,.161,1.144,.212,.037,.133)
    }
  }
  let x=-run/2
  for(const count of bays){
    const width=unit*count-.375,mid=x+unit*count/2
    for(let i=0;i<2;i++){
      const p=b.at(mid,-3.123-3.335*i,.289)
      p.box(0x444d56,0,0,0,width+.12,2.921,.098)
      p.add('window',i===0?0x788da9:0x697f99,0,0,.058,width,2.801,.114)
      p.box(grey,0,-1.456,.064,width+.264,.126,.319)
      if(!close)continue
      for(let j=0;j<=count;j++)p.box(silver,(j/count-.5)*width,0,.167,.051,2.773,.102)
      for(const y of [-.167,1.072])p.box(silver,0,y,.163,width,.054,.096)
      for(const y of [-1.366,1.36])p.box(silver,0,y,.165,width+.041,.083,.087)
    }
    x+=unit*count
  }
}

// The corner panel changes advertisements. Give it an original Curvelo
// poster with a setting sun, a swallow and the two bell towers.
function poster(b:Batch,w:number,close:boolean){
  const panel=b.at(0,-4.274,.238)
  panel.box(iron,0,-.196,.072,w+.225,7.58,.467)
  panel.box(0x1b304a,0,0,.302,w+.095,7.017,.042)
  panel.add('disk',0xf5ac61,0,.283,.334,w*.83,w*.83,1)
  panel.add('disk',0xffde8b,0,.355,.341,w*.674,w*.674,1)
  panel.box(0x26746b,0,-1.837,.372,w+.058,1.732,.034)
  panel.box(0x187675,0,-.933,.369,w*.919,.237,.038,0,-.164)
  panel.add('wall',white,0,-1.149,.419,1.414,1.56,.073)
  panel.add('gable',gold,0,-.161,.436,1.633,.674,.068)
  panel.add('ogive',ink,0,-1.391,.485,.385,.984,.056)
  for(const s of sides){
    const x=s*.647
    panel.box(white,x,-.53,.47,.39,2.518,.045)
    panel.add('spire',blue,x,1.179,.462,.547,.911,.176)
    panel.add('ogive',ink,x,.376,.503,.186,.382,.043)
    panel.box(gold,x,-.079,.507,.468,.081,.049)
    panel.box(gold,x,-1.836,.507,.461,.096,.071)
    panel.add('blade',white,-.102+s*.23,1.768,.498,.602,.137,.071,0,s*.496)
  }
  panel.letters('CURVELO',white,0,2.688,.413,w*.911,.579)
  panel.letters('Praça Tiradentes',white,0,-2.299,.411,w*.858,.34)
  if(close)for(let i=0;i<9;i++)panel.box(0x4c647a,(i-4)*.312,-2.967,.364,.236,.034,.043)
}

function teeth(b:Batch){
  const chars=['D','E','N','T','I','S','T','A','S'] as const
  chars.forEach((letter,i)=>b.letters(letter,white,0,(4-i)*.214,.024,.197,.214))
}

function sign(b:Batch,w:number,close:boolean){
  b.box(gold,0,0,.211,w,2.955,.461)
  b.box(red,0,1.712,.212,w+.143,.528,.982)
  b.box(red,0,-1.669,.246,w+.184,.463,1.029)
  b.letters('Vamos Sorrir',ruby,0,.223,.483,w*.884,Math.min(.786,w*.237))
  b.letters('Odontologia',ink,w*.225,-.355,.483,w*.382,.322)
  b.add('arch',red,-w*.242,-.186,.486,w*.396,.761,.841,0,pi)
  for(const s of sides)b.add('disk',red,w*(-.242+.18*s),-.179,.498,.126,.126,1)
  if(close)for(let j=0;j<4;j++)b.add('light',white,(j-1.5)*w*.239,1.449,.558,.126,.028,.114)
}

function glass(b:Batch,w:number,high:number,count:number,frosted=false){
  const height=high+.458
  const pane=b.at(0,high-height/2,0)
  pane.add(frosted?'glass':'window',frosted?0x9fa0a2:0x30464f,0,0,.174,w,height,.116)
  for(let j=0;j<=count;j++)pane.box(silver,(j/count-.5)*w,0,.251,.051,height,.071)
  for(const y of [2.873,3.702,4.863])if(y<high)b.box(silver,0,y,.246,w,.051,.074)
  b.add('wall',steel,0,.116,.248,w,.269,.104)
}

function sideFront(b:Batch,w:number,h:number,close:boolean,ground:Ground){
  const split=h-8.386,step=w/4
  for(let i=0;i<4;i++){
    const x=(i-1.5)*step
    const face=atGrade(b,x,ground)
    const top=split+b.transform.elements[13]-face.transform.elements[13]
    glass(face,step,top,6,i>0)
    if(i===1){
      face.add('window',0x364545,0,1.417,.269,step-.245,2.793,.079)
      face.letters('Vamos Sorrir',0xc34c40,0,1.979,.317,step*.762,.669)
      for(let j=-2;j<=2;j++)face.box(silver,j*step/6,1.466,.34,.036,2.784,.053)
    }
    if(i>=2){
      const fascia=face.at(0,3.512,.551)
      fascia.box(steel,0,.025,-.159,step-.672,.711,.406)
      fascia.box(gold,0,0,.153,step-.368,.927,.237)
      fascia.letters('D E N T I S T A S',ink,0,0,.28,step-.819,.439)
      for(const s of sides)fascia.box(iron,s*step*.37,.272,-.056,.063,.087,.568)
    }
  }
  sign(b.at(-w/2+step*.412,split-1.906,.117),step*.855,close)
  const rim=-w/2+step*.855
  b.box(red,rim,split-1.927,.571,.462,3.751,.468)
  teeth(b.at(rim,split-1.831,.813))
}

function clinicLobby(b:Batch,w:number,h:number,close:boolean){
  // The vertical strip of glazing above number 27 belongs to the lobby.
  const width=w-.182
  b.add('window',0x456581,0,(h+4.546)/2,.228,width,h-4.562,.268)
  for(let j=-2;j<=2;j++)b.box(steel,j*width/4,(h+2.692)/2,.381,.076,h-2.682,.079)
  for(let j=0;j<7;j++)b.box(steel,0,4.451+j*(h-4.584)/6,.377,width,.064,.078)
  b.box(0xebe7de,0,3.473,.278,width,1.818,.214)
  b.letters('SANTO ANTÔNIO',blue,0,3.924,.431,width*.911,.567)
  cross(b.at(-2.059,3.08,.435),marine)
  b.letters('Vantagens',marine,.432,3.053,.429,width*.681,.709)
  const art=b.at(.914,1.219,.139)
  art.add('glass',0x8597a6,0,0,0,3.437,2.634,.155)
  for(let j=-1;j<=1;j++)art.box(silver,j*1.019,0,.111,.062,2.593,.075)
  if(close){
    art.add('disk',0x91afbb,.309,-.03,.162,1.902,1.902,1)
    cross(art.at(.309,0,.188),white)
  }
  b.box(blue,-2.667,1.342,.225,.126,.344,.064)
  b.letters('27',white,-2.655,1.37,.263,.108,.099)
}

function redPortal(b:Batch,w:number,h:number,close:boolean){
  const mid=h-10.292
  sign(b.at(0,mid,.156),w+.412,close)
  b.letters('D E N T I S T A S',white,0,mid-1.674,.928,w-.135,.29)
  const sill=mid-1.91
  b.box(red,0,(sill+2.49)/2,.269,w+.222,sill-2.437,.594)
  b.box(gold,0,2.493,.414,w-.854,.083,.253)
  b.box(0x874426,0,2.407,.292,w-.914,.146,.187)
  b.letters('Centro Odontológico',white,0,(sill+2.498)/2,.579,w-.724,.213)
  for(const s of sides){
    const x=s*(w/2-.249)
    b.box(red,x,sill/2-.295,.204,.627,sill+.586,.562)
    teeth(b.at(x,1.274,.487))
  }
}

export function clinicFront(b:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  const roof=b.at(0,h,0)
  if(edge===3)return clinicLobby(b,w,h,close)
  if(edge===1){
    poster(roof,w,close)
    redPortal(b,w,h,close)
  }
  if(edge===2){
    upper(roof,w,false,close)
    sideFront(b,w,h,close,ground)
  }
  if(edge===0){
    upper(roof,w,true,close)
    glass(b,w,h-8.361,9)
    const signWidth=w*.642,edgeLeft=w/2-signWidth
    sign(roof.at((w-signWidth)/2,-10.292,.163),signWidth,close)
    roof.box(red,edgeLeft,-10.239,.523,.469,3.749,.518)
    teeth(roof.at(edgeLeft,-10.264,.789))
  }
}

// Interpret only the public waiting areas and their reception desks.
export function clinicRoom(b:Batch,desk:Batch,block:Block,y:number,edge:number){
  const corner=edge===1,paint=corner?red:marine,width=corner?2.204:1.695
  desk.box(paint,0,.53,.324,width,.849,.085)
  desk.box(corner?gold:aqua,0,.251,.384,width,.101,.051)
  desk.letters('RECEPÇÃO',white,0,.622,.386,width*.714,.293)
  desk.box(white,0,1.785,-.93,width,1.45,.099)
  if(corner){
    desk.letters('Vamos Sorrir',red,0,1.911,-.858,1.976,.332)
    desk.add('arch',red,-.552,1.706,-.845,.835,.53,.667,0,pi)
    desk.letters('Odontologia',ink,.477,1.643,-.85,.977,.187)
    for(const s of sides){
      const x=s*.867
      const chair=b.at(x,y,-1.993,-s*pi/2)
      chair.add('body',0xe9dbbe,0,.477,0,.521,.104,.476)
      chair.add('body',gold,0,.694,-.165,.536,.382,.086,0,0,-.069)
      for(const k of sides)chair.box(steel,k*.211,.243,0,.04,.447,.35)
      block(x,-1.993,.481,.561)
    }
  }else{
    cross(desk.at(0,1.787,-.861),blue)
    for(const s of sides){
      const wall=b.at(s*.842,1.55,-2.143,-pi*s/2)
      wall.add('wood',stone,0,0,.049,1.733,.746,.11)
      wall.box(white,0,0,.119,1.634,.666,.04)
      wall.letters('Clínica Santo Antônio',blue,0,.04,.146,1.531,.179)
    }
  }
  desk.box(steel,.352,1.185,-.14,.113,.268,.058)
  desk.box(iron,.352,1.372,-.14,.529,.351,.051)
  desk.box(white,-.388,1.101,.097,.228,.079,.344,.232)
  desk.box(ink,-.405,1.147,.094,.015,.018,.184,.683)
  const widthLabel=corner?.933:.753
  for(const s of sides){
    const side=b.at(s*widthLabel,1.603,-.946,-s*pi/2)
    side.add('wood',silver,0,0,0,.676,.907,.064)
    side.box(white,0,0,.046,.623,.874,.038)
    side.box(paint,0,.323,.078,.624,.224,.045)
    side.letters('RECEPÇÃO',white,0,.323,.112,.543,.123)
    side.add('disk',corner?gold:aqua,0,-.077,.091,.47,.47,1)
    if(corner)side.add('arch',white,0,-.087,.108,.302,.246,.712,0,pi)
    else for(const a of [0,pi/2])side.box(white,0,-.082,.104,.283,.083,.017,0,a)
  }
}
