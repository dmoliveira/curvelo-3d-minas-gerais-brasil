import {random,type Batch} from './kit'

const white=0xfdf8ed,stone=0xd8cdb8,sand=0xe5d8bf,steel=0x878685,silver=0xc1c1bb
const red=0xc32332,wine=0x872831,blue=0x124791,night=0x1d2e47,ink=0x2c2b31
const pi=Math.PI,sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

// Two shops sharing a low roof. The department store has a high
// screen and a continuous blind panel to the right of its open bays.
export function retailFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge>1)return
  const top=edge?h:h+1.727,canopy=edge?3.918:3.891
  const color=edge?0x808386:0xede5d7
  b.add('wall',color,0,(top+canopy)*.5,.201,w+.026,top-canopy,.461)
  b.box(steel,0,top+.029,.093,w+.041,.106,.721)
  // A shallow soffit below the fascia, with individual strip lights.
  const depth=edge?1.296:1.989
  b.box(white,0,canopy+.087,depth/2,w+.087,.188,depth)
  b.add('wall',edge?0x7b796c:0x5b5952,0,canopy+.097,depth,w+.091,.207,.094)
  const n=edge?3:6
  for(let i=0;i<n;i++){
    const x=((i+.5)/n-.5)*w
    b.box(silver,x,canopy-.027,.75,edge?.346:1.281,.071,edge?.35:.166)
    b.add('light',0xfff6cf,x,canopy-.064,.75,edge?.273:1.22,.037,edge?.26:.097)
  }
  if(close){
    const rng=random(484+edge)
    for(let j=0;j<w*7;j++){
      const height=.031+rng()*.161
      b.box(rng()>.79?0x999482:0x474641,(rng()-.5)*w,canopy+.19-height*.5,depth+.048,.017+rng()*.069,height,.014)
    }
  }
  if(edge)return phone(b,w)
  const fascia=b.at(0,5.642,.492)
  fascia.box(white,0,0,0,7.493,1.452,.145)
  for(const s of sides)fascia.box(red,0,s*.563,.088,7.273,.149,.052)
  fascia.letters('LOJAS AMERICANAS',red,0,.008,.098,7.114,.737)
  if(close)for(let j=0;j<4;j++){
    const arm=fascia.at((j-1.5)*1.743,.903,0)
    arm.box(steel,0,.298,.499,.031,.038,1.388,0,0,-.439)
    arm.box(steel,0,.585,1.168,.376,.069,.263,0,0,-.262)
    arm.add('light',white,0,.553,1.149,.283,.045,.229,0,0,-.262)
  }
  b.box(red,0,3.417,.195,w,.872,.47)
  b.box(wine,0,2.991,.421,w,.042,.099)
  b.letters('484',0xcabeb3,1.243,3.148,.444,.453,.22)
  const lo=.727,hi=w/2,mid=(lo+hi)/2
  b.add('wall',sand,mid,1.478,.118,hi-lo,3.013,.247)
  for(const y of [.988,1.978])b.box(0xbeb29e,mid,y,.241,hi-lo,.024,.018)
  b.box(0x9e9381,mid,.04,.233,hi-lo,.132,.052)
  for(const x of [-5.644,-2.731,-2.34,.602]){
    b.box(wine,x,1.473,.188,.091,3.018,.18)
    b.box(red,x,1.459,.287,.032,2.997,.09)
  }
  b.add('disk',white,-2.53,3.237,.44,.233,.233,1)
  b.box(wine,-2.53,3.235,.448,.142,.024,.034,0,-.416)
  b.box(ink,.662,3.049,.593,.16,.112,.472)
  b.box(white,.662,3.313,.798,.081,.348,.765)
  const flag=b.at(.605,3.31,.798,-pi/2)
  flag.letters('LOJAS AMERICANAS',red,0,0,.007,.678,.134)
}

function phone(b:Batch,w:number){
  b.box(blue,0,3.291,.317,w,1.212,.646)
  b.letters('TIM',white,.077,3.245,.65,1.221,.532)
  b.box(silver,-w/2+.403,1.277,.129,.759,3.064,.271)
  b.box(0x989895,1.675,1.287,.12,.374,3.11,.263)
  b.box(steel,-1.158,1.339,.298,.102,2.679,.116)
  b.box(0xebe6d4,-1.47,1.258,.271,.386,.6,.082)
  b.box(ink,-1.47,1.389,.324,.199,.107,.057)
  const flag=b.at(1.613,2.54,.518,-pi/2)
  flag.box(blue,0,0,0,.614,.456,.079)
  for(const s of sides)flag.at(0,0,s*.041,s===1?0:pi).letters('TIM',white,0,0,.014,.452,.189)
  b.box(blue,-.829,.719,.183,.764,.149,.048)
  const sign=b.at(-.559,1.789,.206)
  for(let i=-3;i<=3;i++){
    const x=i*.175,y=Math.sqrt(1-(i*.292)**2)*.426
    sign.add('disk',sand,x,y,0,.153,.153,1)
  }
  sign.letters('PROMOÇÃO',white,0,.028,.024,1.096,.182)
}

function shelf(b:Batch,x:number,z:number,w:number,seed:number){
  const unit=b.at(x,0,z,x>0?-pi/2:pi/2),rng=random(seed)
  const stock=[0xa53232,0x236487,0xd7a442,0xe3deca,0x379077,0xd96f45,0x804a82,0x609cb1]
  unit.box(0x404446,0,1.026,0,w,1.962,.145)
  const n=Math.floor(w/.327),span=w/n
  for(let j=0;j<5;j++){
    const y=.178+j*.376
    unit.box(silver,0,y,.184,w,.048,.441)
    unit.box(white,0,y,.394,w,.066,.039)
    if(j===4)break
    for(let i=0;i<n;i++){
      const u=(i+.5)*span-w/2,h=.186+rng()*.139
      const tone=stock[Math.floor(rng()*stock.length)]
      unit.box(tone,u,y+.019+h/2,.221,span*.959,h,.258)
      unit.box(j%2?stone:0xebc471,u,y+.044+h*.515,.351,span*.673,.052,.021)
      if(i%2)unit.box(red,u,y,.421,.109,.047,.013)
    }
  }
  unit.box(red,0,1.843,.178,w,.352,.23)
  unit.letters('PROMOÇÃO',white,0,1.841,.304,w*.608,.183)
}

function carts(b:Batch){
  for(let j=0;j<3;j++){
    const cart=b.at(0,0,-j*.288)
    for(const s of sides){
      cart.box(red,s*.243,.584,.225,.052,.761,.061,0,0,.223)
      cart.box(red,s*.254,.276,0,.043,.058,.685)
      for(const t of sides)cart.add('post',night,s*.253,.181,t*.244,.133,.062,.133,0,pi/2)
    }
    cart.box(red,0,.933,.314,.564,.067,.049)
    cart.box(red,0,.621,-.014,.535,.396,.511)
    for(let i=-3;i<=3;i++)cart.box(wine,i*.069,.627,.247,.031,.276,.021)
  }
}

function mobileRoom(b:Batch,desk:Batch,block:Block,y:number){
  const cabinet=b.at(-.665,y,-1.104)
  cabinet.box(steel,0,.459,0,1.119,.932,1.163)
  cabinet.box(blue,0,.549,.581,1.115,.768,.034)
  cabinet.letters('TIM',white,0,.549,.602,.693,.312)
  cabinet.add('balcony',0x85978a,0,1.311,0,1.113,.788,1.112)
  for(let i=0;i<3;i++){
    cabinet.box(white,0,.956+i*.372,0,1.12,.029,1.14)
    for(let j=-1;j<=1;j++){
      const x=j*.345
      cabinet.add('body',ink,x,1.084+i*.372,.22,.146,.258,.043,0,0,-.299)
      cabinet.add('glass',j===1?0x6e8e96:0x334881,x,1.087+i*.372,.244,.119,.224,.021,0,0,-.299)
    }
  }
  block(-.665,-1.104,1.124,1.167)
  // Angled phones and SIM cards are visible beyond the rail, even
  // when looking across the shop from the glass display case.
  const panel=b.at(1.397,1.586,-2.524,-pi/2)
  panel.box(white,0,0,0,3.375,1.881,.079)
  panel.box(blue,0,.686,.069,3.235,.377,.059)
  panel.letters('Celulares',white,-.693,.695,.11,1.318,.248)
  panel.letters('CHIP',white,1.034,.695,.11,.657,.248)
  for(const k of [-1,0,1]){
    const x=-.745+.539*k
    panel.box(silver,x,-.368,.114,.518,.051,.204)
    panel.add('body',night,x,-.074,.11,.281,.576,.079,0,0,-.162)
    panel.box(k===0?0x2c6fa5:0x454779,x,-.069,.154,.228,.49,.018,0,0,-.162)
    panel.add('disk',k===0?0xefda75:0x74b9b8,x,.014,.181,.179,.179,1)
    panel.box(steel,x,-.546,.064,.342,.079,.051)
    for(let row=0;row<2;row++){
      const pack=panel.at(.947+k*.272,.177-.396*row,.059)
      pack.box(row?blue:red,0,0,0,.251,.349,.054)
      pack.letters('TIM',white,0,.064,.038,.194,.087)
      pack.box(0xe4b263,0,-.067,.046,.099,.097,.023)
    }
  }
  const rail=b.at(1.219,y,-2.355)
  rail.add('post',silver,0,.957,0,.067,3.997,.067,0,0,pi/2)
  for(let j=-1;j<=1;j++)rail.add('post',silver,0,.513,j*1.956,.049,1.017,.049)
  desk.box(blue,0,.489,.338,2.647,.954,.086)
  desk.letters('TIM',white,0,.511,.394,.885,.349)
  b.box(blue,0,1.742,-5.789,2.765,1.841,.17)
  b.letters('Telefonia',white,0,1.955,-5.698,1.761,.351)
}

export function retailRoom(b:Batch,desk:Batch,block:Block,y:number,edge:number){
  if(edge===1)return mobileRoom(b,desk,block,y)
  b.add('wall',stone,0,1.457,.074,.281,3.023,.448)
  block(0,.074,.312,.465)
  const shop=b.at(0,y,0)
  // Carts by the left door and the two slender pedestals on
  // the right. Leave a clear connection across the two aisles.
  carts(shop.at(-2.72,0,-.664))
  block(-2.72,-.96,.657,1.425)
  for(const s of sides){
    const x=1.61+s*.583
    shop.add('body',red,x,.216,-2.507,.168,.459,.474)
    shop.add('balcony',0x708483,x,.96,-2.507,.094,1.376,.336)
    shop.box(steel,x,1.663,-2.507,.098,.052,.376)
    block(x,-2.507,.168,.489)
    shelf(shop,s*3.043,-4.768,4.925,s+522)
    block(s*2.872,-4.768,.607,4.921)
    shop.box(ink,1.61+s*.474,2.66,-2.285,.025,.509,.024)
    for(let i=0;i<6;i++)shop.add('light',white,1.473*s,2.772,-.773-1.385*i,1.286,.044,.103)
  }
  shop.box(ink,1.61,2.338,-2.285,1.544,.657,.113)
  shop.add('glass',night,1.61,2.35,-2.221,1.413,.546,.039)
  shop.letters('PROMOÇÃO',white,1.61,2.348,-2.196,1.064,.235)
  for(let j=0;j<3;j++){
    const rack=shop.at(0,0,-3.378-j*1.36)
    rack.box(white,0,.147,0,1.069,.244,1.275)
    for(let k=0;k<4-j;k++)for(const s of sides){
      rack.box(k%2?0xe1aa51:red,s*.25,.415+k*.329,.073,.487,.322,1.048)
      rack.box(white,s*.25,.406+k*.329,.601,.294,.099,.019)
    }
  }
  block(0,-4.739,1.062,4.038)
  for(let j=-6;j<=6;j++){
    const x=j*.39
    shop.add('gable',j%3?red:0xf3ce81,x,2.43+.012*j*j,-3.618,.316,.313,.031,0,pi)
  }
  desk.box(red,0,.517,.322,6.401,.882,.081)
  desk.letters('CAIXA',white,0,.49,.372,1.416,.395)
  b.box(red,0,1.924,-8.682,6.385,.891,.094)
  b.letters('LOJAS AMERICANAS',white,0,1.925,-8.627,4.143,.419)
}
