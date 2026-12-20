import type {Surface} from './city'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'
import {shutter} from './fleuryShops'
import {streetFrame} from './placement'

const white=0xf8f7ed,steel=0x838586,ink=0x2e3434,tile=0x43446a,rose=0xb76561

// The end stack is blue even above the waist of the first balcony.
// Paint its narrow joints on the near mesh, leaving the windows proud.
function mosaic(b:Batch,x:number,y:number,w:number,h:number,close:boolean){
  b.box(tile,x,y,.116,w,h,.159)
  if(!close)return
  for(let u=.158;u<w;u+=.158)b.box(steel,x-w/2+u,y,.198,.009,h,.008)
  for(let v=.158;v<h;v+=.158)b.box(steel,x,y-h/2+v,.198,w,.009,.008)
}

export function greenAwning(b:Batch,w:number,h:number,close:boolean){
  const green=0x1a6944,rail=0xb1b4ae
  const height=h-5.244
  mosaic(b,0,4.33,w,1.84,close)
  mosaic(b,-w/2+1.223,5.25+height/2,2.446,height,close)
  for(const x of [-3.85,-.941,2.343]){
    b.box(ink,x,4.547,.222,2.109,.76,.109)
    for(let i=0;i<4;i++)b.box(white,x,4.289+i*.173,.328,2.074,.109,.169,0,0,.396)
  }
  for(let i=0;i<2;i++){
    const y=5.249+height*i/2
    for(const x of [-.683,2.848]){
      b.add('window',0x353937,x,y+1.193,.126,1.237,2.304,.139)
      b.box(white,x,y+1.193,.203,.051,2.304,.07)
    }
    b.add('window',0x383c40,-w/2+1.23,y+1.747,.257,1.337,1.139,.11)
    b.box(ink,-w/2+1.23,y+1.747,.32,.051,1.164,.068)
    b.box(rail,-w/2+1.23,y+2.343,.54,1.702,.053,.793,0,0,.225)
    b.box(white,1.22,y,.509,w-2.4,.19,1.358)
    for(let j=0;j<=6;j++){
      const x=1.22+(w-2.542)*(j/6-.5)
      b.box(rail,x,y+.552,1.12,.05,1.107,.059)
      if(j)b.add('glass',0x77908b,x-(w-2.542)/12,y+.597,1.094,(w-2.542)/6-.05,.888,.034)
    }
    b.box(rail,1.22,y+1.081,1.12,w-2.5,.068,.068)
  }
  b.box(white,1.221,h,.648,w-2.268,.164,1.532)
  // Roller, repair display and cafe share the same canopy frame.
  shutter(b.at(-4.761,0,.032),1.081,2.855,white,close)
  b.box(white,-2.77,1.467,.166,2.442,3.181,.224)
  b.add('window',0x454b45,-2.77,1.317,.343,2.177,2.481,.107)
  b.box(white,-2.768,.377,.51,2.109,.674,.315)
  b.letters('731',ink,-2.842,2.787,.324,.727,.308)
  if(close)for(let j=0;j<3;j++){
    b.box(steel,-2.881,.792+j*.52,.488,1.698,.039,.241)
    for(let i=0;i<6;i++){
      const x=-3.592+i*.284,y=.993+j*.52
      b.box((i+j)%2?0x624d38:0xbb9c64,x,y,.553,.082,.341,.052)
      b.add('disk',0xf5e6c5,x,y,.597,.146,.146,1)
    }
  }
  const canopy=b.at(2.05,0,0)
  canopy.box(green,0,3.07,1.294,6.91,.103,2.774,0,0,.247)
  canopy.box(green,0,2.609,2.637,6.89,.262,.076)
  for(let i=-11;i<=11;i++)
    canopy.add('fanlight',green,i*.297,2.503,2.678,.294,.195,1,0,Math.PI)
  for(const u of [-3.283,0,3.283]){
    canopy.box(rail,u,2.942,1.314,.049,.054,2.718,0,0,.247)
    canopy.box(rail,u,2.617,1.299,.059,.053,2.657)
  }
  // Stainless counter just inside the open right-hand bay.
  const cabinet=b.at(4.229,.121,-1.118)
  cabinet.box(steel,0,.382,0,1.491,.789,.773)
  cabinet.box(white,0,.787,0,1.555,.067,.831)
  cabinet.add('glass',0x577572,0,1.121,-.241,1.397,.637,.084)
  for(let i=0;i<4;i++)cabinet.add('produce',0xd99c4e,i*.278-.45,.917,.142,.266,.191,.299)
  for(const s of [-1,1])cabinet.box(steel,s*.703,1.065,.327,.039,.636,.05)
  cabinet.box(steel,0,1.409,0,1.495,.064,.792)
}

export function serviceWing(b:Batch,w:number,h:number,close:boolean){
  b.add('wall',rose,0,1.42,.063,w,3.166,.124)
  shutter(b.at(.57,0,.124),1.137,2.305,white,close)
  shutter(b.at(-.772,0,.128),1.413,2.305,rose,close)
  b.box(white,0,h-.118,.262,w,.144,.724)
}

function glass(b:Batch,x:number,w:number,height:number,panes:number){
  b.add('window',0x6e7872,x,height*.5,.135,w,height,.119)
  for(let i=0;i<=panes;i++)b.box(0xc5c5bf,x+w*(i/panes-.5),height*.5,.216,.046,height,.071)
  b.box(steel,x,.06,.217,w,.074,.072)
}

// Two low volumes with separate heads, joined by a narrow red blade.
// The letters descend vertically on the white pier next to the door.
export function barAssociation(b:Batch,w:number,h:number,ground:Ground){
  b.add('wall',rose,-4.761,h/2,.125,7.492,h+.571,.213)
  b.box(white,-4.728,h+.303,.131,7.634,.082,.383)
  const wing=atGrade(b,-4.869,ground)
  glass(wing.at(0,0,.183),0,5.522,3.174,4)
  wing.box(white,0,3.337,.616,6.22,.093,1.475)
  b.box(white,3.659,3.244,.642,w*.57,.131,1.42)
  const lobby=atGrade(b,.824,ground)
  for(const s of [-1,1]){
    const x=s*1.332
    glass(lobby,x,.905,2.807,1)
    lobby.box(white,x,1.276,.255,.9,.196,.043)
    lobby.letters('OAB',0x694038,x,1.277,.291,.331,.17)
    lobby.box(steel,.838*s,1.501,.275,.048,2.925,.067)
  }
  lobby.box(steel,0,2.849,.21,3.63,.094,.12)
  for(const [j,letter] of (['O','A','B'] as const).entries())
    b.letters(letter,0x515755,3.3,2.591-.684*j,.172,.551,.717)
  b.letters('729',ink,3.31,.598,.136,.49,.224)
  glass(atGrade(b,5.204,ground),0,2.16,2.592,2)
  b.add('wall',white,6.44,1.505,.487,.246,3.166,1.133)
  b.box(0xe3dfd2,-.505,3.628,.247,.881,.609,.693)
  b.add('disk',steel,-.573,3.621,.608,.471,.471,1)
  b.add('ring',white,-.573,3.62,.614,.45,.45,.38)
}

export function dentalOffice(b:Batch,w:number,h:number,ground:Ground){
  for(const x of [-3.788,3.856]){
    const d=atGrade(b,x,ground)
    d.add('window',0x536e65,0,1.813,.131,2.691,1.514,.111)
    d.box(white,0,1.04,.175,2.796,.133,.271)
    d.box(0x47584d,0,1.813,.222,.051,1.544,.068)
  }
  glass(b,0,2.703,2.762,2)
  b.box(white,0,3.108,.831,w-2.706,.195,1.923)
  for(const u of [-2.421,2.421])b.add('post',white,u,1.45,1.689,.164,3.274,.164)
  b.box(0x3c3b35,4.107,3.755,.466,4.601,1.144,.513)
  b.letters('Odontologia',white,3.631,3.822,.743,3.305,.57)
  // Generic tooth silhouette composed of a crown and two roots.
  const tooth=b.at(5.876,3.772,.748)
  tooth.add('body',white,0,.144,0,.57,.384,.135)
  for(const s of [-1,1])tooth.add('blade',white,s*.137,-.127,0,.244,.532,.097,0,s*.17)
  for(const s of [-1,1])b.box(white,s*(w/2-.328),h/2,.115,.477,h+.122,.347)
}

function shrub(b:Batch,size:number,color:number){
  for(let i=0;i<5;i++){
    const t=b.at(0,size*.42,0,i*Math.PI/5)
    t.add('leaf',color,0,0,0,1.56*size,size,1,0,i*.085-.193)
  }
}

function sapling(b:Batch){
  b.add('trunk',0x825c44,0,.85,0,.117,1.73,.121,0,.04)
  for(let j=0;j<4;j++){
    const p=b.at(0,0,0,j*2.29)
    p.add('trunk',0x765039,.164,1.353,0,.077,.854,.071,0,-.508)
    shrub(p.at(.33,1.253+.197*j,0),1.114,j%2?0x7c9543:0x98a952)
  }
}

// Sample paths and plantings on the street grade. The entry stays
// between the two lawns even when the terrain resolution changes.
export function officeGardens(b:Batch,walls:Walls,walk:Surface,lawn:Surface,ground:Ground){
  const court=(id:number,edge:number)=>{
    const {width,frame}=streetFrame(id,edge)
    const at=(u:number,v:number,angle=0)=>{
      const [x,z]=frame.world(u,v)
      return b.at(x,ground(x,z),z,frame.yaw+angle)
    }
    const solid=(u:number,v:number,w:number,d:number)=>{
      walls.add(...frame.world(u,v),w,d,frame.yaw)
    }
    return {width,frame,at,solid}
  }
  const a=court(11169,3)
  walk.grid(...a.frame.world(.68,2.861),22.231,6.511,a.frame.yaw,-.013,ground,1.092)
  for(const [x,width] of [[-3.55,4.969],[4.968,4.656]]){
    lawn.grid(...a.frame.world(x,2.98),width,4.51,a.frame.yaw,.061,ground,.953)
    for(const s of [-1,1]){
      const z=2.98+s*2.273
      a.at(x,z).box(rose,0,.026,0,width+.067,.193,.106)
      a.at(x+s*width/2,2.98).box(rose,0,.026,0,.098,.19,4.558)
    }
    sapling(a.at(x+.492,2.197))
    a.solid(x+.492,2.197,.151,.151)
    for(let j=0;j<4;j++)shrub(a.at(x-.751+j*.455,3.687),.594,0x497332)
  }
  for(let j=0;j<3;j++){
    const x=-2.817-j*.692
    a.at(x,3.174).add('post',white,0,2.994,0,.048,6.188,.048)
    a.solid(x,3.174,.049,.049)
  }
  for(const x of [-1.521,-6.751]){
    const pot=a.at(x,.851)
    for(let i=0;i<12;i++){
      const sprig=pot.at(0,.107*i,0,i*2.29)
      sprig.add('blade',i%3?0x7e3030:0x9c4244,.159,.285,0,.214,.868,.107,0,-.619)
    }
  }
  const d=court(15470,1)
  walk.grid(...d.frame.world(0,3.91),d.width,8.04,d.frame.yaw,-.015,ground,1.33)
  // The two short runs of metal fence leave the centre of the drive open.
  const reach=7.421
  for(const s of [-1,1]){
    const span=d.width/2-2.831,x=s*(d.width/2-span/2)
    const bay=d.at(x,reach)
    d.solid(x,reach,span,.173)
    bay.add('wall',0xd7c6ae,0,.31,0,span,.962,.167)
    for(const y of [.803,1.865])bay.box(0xd6d3cc,0,y,0,span,.062,.066)
    for(let i=0;i<24;i++){
      const u=(i/23-.5)*span
      bay.box(0xe8e5d9,u,1.393,0,.038,1.346,.054)
      bay.add('spire',white,u,2.137,0,.081,.162,.078)
    }
    const side=s*(d.width/2-.08)
    d.at(side,reach/2).add('wall',0xe5dac0,0,1.31,0,.161,3.093,reach)
    d.solid(side,reach/2,.16,reach)
    for(const k of [-1,1]){
      const pot=d.at(x+k*.825,reach-1.467)
      pot.add('post',rose,0,.176,0,.452,.397,.452)
      shrub(pot.at(0,.271,0),1.13,0x648332)
      for(let j=0;j<6;j++)pot.add('blade',0xd86163,.354*Math.sin(2.6*j),.932+.197*Math.sin(j),.382*Math.cos(2.6*j),.152,.175,.171)
      d.solid(x+k*.825,reach-1.467,.381,.381)
    }
  }
  // Recessed passage just south of the grocer.
  const passage=court(-27771,3)
  const u=passage.width/2+1.476
  walk.grid(...passage.frame.world(u,-3.41),2.963,7.411,passage.frame.yaw,-.019,ground,1.113)
  passage.at(u,-3.438).box(0x718557,0,3.361,0,2.945,.217,7.575)
  shutter(passage.at(u,-6.93),2.691,3.189,0x606963,true)
  passage.solid(u,-6.93,2.825,.2)
}
