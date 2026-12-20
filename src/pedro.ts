import {snackFront,grillFront} from './jkRestaurants'
import {chapelWing} from './chapelWing'
import {secretariaWall} from './secretaria'
import {agroPet} from './agroPet'
import {clinicWall} from './nucleo'
import {casaDosIdosos} from './idosos'
import {safetyFront} from './protege'
import {craftFront} from './artesanato'
import {cornerHouse,shelterHouse} from './squareHomes'
import {idealFront} from './idealFront'
import {felicioFront,smallShutter} from './felicioCorner'
import {hotelFront} from './felicioStores'
import {dinizFront} from './dinizShops'
import {accountingFront} from './caldeira'
import {bankBlock,pernambucanas} from './domPedroStores'
import {dentalFront} from './showroom'
import {formerSchool,imaging} from './sicaTiles'
import {clinicFront} from './sicaPio'
import {retailFront} from './americanas'
import {fazendaFront} from './fazenda'
import {schoolFront} from './santaHelena'
import {santoFront} from './santoAntonio'
import {carvalhoBlock} from './carvalho'
import {musicShop,tiledReturn} from './raimunda'
import {tokBlock,rotaFront} from './tok'
import {restaurantReturn} from './tradicao'
import {arcadeFront,arcadeRear} from './arcade'
import {serviceWingFront} from './posto'
import {drivingSchool} from './autoescola'
import {cornerFront} from './sete'
import {blueCorner} from './department'
import {archedVilla} from './villa'
import {chalet} from './chale'
import {apartment} from './bras'
import {ochreHouse,pinkPorch} from './quintais'
import {alleySide,supermarketReturn} from './hortifruti'
import {agata,rochaFront,workshop} from './rocha'
import {casaLuciano} from './casaLuciano'
import {graoMogol} from './graoMogol'
import {administration,agency} from './tiradentes541'
import {dentalCentre,embala,grisInfantil,number742,roseShops,verandaHouse,westTower} from './embala'
import {supermarket} from './superminas'
import {barAssociation,dentalOffice,greenAwning,serviceWing} from './conselho'
import {grocer,whiteCorner,cornerBar,lowShops} from './fleuryShops'
import {festa,twinWindows,rankWall} from './canabrava'
import {blueShop,vimais,westVeranda} from './fleury'
import type {Batch} from './kit'
import type {Ground} from './landmarks'

// Northern end of Av. Dom Pedro II, facing São Geraldo. These treatments
// follow individual roof edges. Side coordinates run left to right as seen
// from the pavement, with positive Z towards the viewer.
const white=0xfff9e9,gray=0x717d81,iron=0x393d3b,wine=0x793439
export const streetColors:Record<number,number>={
  11256:0xe8a164,4731:0xc5584e,
  13407:0xf3dfb1,16663:0xf3dfb1,
  1214:0xf6ce71,[-9118]:0xebe4d9,
  214:0xf1e7d9,11836:0x90c9e7,740:0xfff7e9,5619:0x23345f,
  13400:0xe5c096,[-3684]:0xe0ac9e,
  [-19436]:0xd9d2bd,
  14683:0xede3ca,10040:0xc5675b,14017:0xe3d9bf,[-5249]:0xe3ddc7,[-10189]:0xf0e6d2,[-12339]:0xebdfc8,
  [-28042]:0xe6b787,[-22658]:0xdc9e3c,[-22504]:0xc7b8a5,[-11100]:0x645e58,17403:0xe6e0d2,[-6634]:0xc7bfb3,[-24407]:0xe1ded1,944:0xcfc6b6,
  10381:0xd6d1be,9388:0xf2efe6,9390:0xf2e6d6,[-28431]:0xf5f3eb,[-28526]:0xdedbd4,
  [-26621]:0xc17766,15262:0xf7f2e9,17789:0x565858,[-15806]:0xf7f1e7,[-4475]:0xf6f0e1,[-19102]:0xf8f4e8,16932:0xebe2cd,3636:0xf7f4e8,10212:0xf3f2e7,[-12769]:0x454951,8358:0xf3c93a,845:0xdb755a,7353:0x4382bd,13406:0xfffcf3,16928:0xf8eddd,11921:0xf5f5ed,2802:0xe4ab60,1209:0xefc0a3,[-7344]:0xffecd1,[-1441]:0xc15d44,[-29379]:0xd79e5c,
  12278:0xfefdf6,12858:0xd5b597,[-9285]:0xfff7ee,10220:0xfff5eb,
  13928:0xfff8e3,13715:0xfffdfa,18081:0xf7f4ee,1308:0xfdfdf9,5274:0xd9d6c6,11830:0xa5a6af,
  3381:0xf8f7ec,9291:0xe6e4df,[-25867]:0xfffcf7,2239:0xf4f2e9,
  6452:0xf1d8b1,850:0xffdc9e,8174:0xefe8d1,4309:0xededeb,1397:0xf7f2e9,9211:0xfff6da,10853:0xfffdfa,14387:0xd3ded8,
  [-14169]:0xf8f7ec,[-6325]:0xffca22,16472:0xebe6ce,16298:0xd5dfae,
  15894:0xd89c89,[-22175]:0xffe6a0,3738:0xf5f6ef,[-17528]:0xa4cabe,[-4215]:0xf8fdff,5889:0xf2ebcf,4212:0xf6f7ef,
  [-8342]:0xf2dfbc,[-27771]:0xe5e4df,949:0xf9f3ea,11169:0xf9f8f1,15470:0xf2e8d2,
  9487:0xfcfcf6,[-19907]:0xfcf4d6,[-13142]:0xfff9eb,13404:0xe3ccb0
}

function grille(b:Batch,x:number,y:number,w:number,h:number,close:boolean){
  b.box(iron,x,y,.081,w+.14,h+.14,.16)
  b.add('window',0x697773,x,y,.173,w,h,.064)
  b.box(white,x,y-h/2-.09,.16,w+.28,.105,.48)
  if(close){
    b.box(iron,x,y,.24,.057,h,.067)
    for(let j=1;j<7;j++)b.box(iron,x,y+h*(j/7-.5),.238,w,.032,.046)
  }
}

// The slab facing Praça São Geraldo, the narrow wing and the taller
// service window have separate roofs. There is only one public canopy.
function office(b:Batch,id:number,w:number,h:number,edge:number,close:boolean){
  const floor=3.37
  b.box(white,0,h-.24,.11,w+.16,.54,.34)
  b.box(white,0,floor,.22,w+.14,.28,.68)
  if(edge===1){
    if(id===13715){
      for(let i=0;i<3;i++)grille(b,-w*.5+1.59+2.49*i,h*.70,2.25,1.57,close)
      airUnit(b,w*.34,h*.66)
    }else if(id===1308)grille(b,0,h*.67,1.92,1.81,close)
    return
  }
  if(id===1308){
    // The deep, white frame is visible in silhouette looking south.
    for(const s of [-1,1])b.box(white,s*(w/2-.14),(floor+h)/2,.42,.39,h-floor,.95)
    b.box(white,0,h-.18,.46,w+.16,.43,1.05)
    b.box(white,0,floor+.06,.45,w+.17,.38,1.04)
    grille(b,-w*.295,h*.683,1.21,1.26,close)
    for(let j=0;j<2;j++)grille(b,.35+2.24*j,h*.68,2.11,1.78,close)
    for(const s of [-1,1])grille(b,s*w*.245,2.31,w*.43,1.09,close)
    b.box(white,0,floor/2,.28,.21,floor,.69)
    return
  }
  if(id===18081){
    for(let i=0;i<2;i++)grille(b,-w/2+1.53+2.41*i,h*.70,2.19,1.64,close)
    for(let i=-1;i<=1;i++)grille(b,i*w/3,1.91,w*.262,1.46,close)
    return
  }
  // On the long east wall only the first 8 metres are exposed. Divide
  // that gap into three shallow barrel awnings, sharing their uprights.
  const bay=2.53,x=-w/2+bay*1.5+.3
  const doors=b.at(x,0,0)
  for(let i=-1;i<=1;i++){
    const a=doors.at(i*bay,0,0)
    grille(a,0,h*.706,2.14,1.53,close)
    a.add('window',0x384c50,0,1.39,.12,2.32,2.89,.17)
    a.box(iron,0,1.43,.222,.068,2.9,.06)
    for(let j=-4;j<=4;j++){
      const angle=j*.139
      a.box(white,1.99*Math.sin(angle),1.39+1.99*Math.cos(angle),1.42,.29,.092,2.93,0,-angle)
      a.box(0xd8d7cc,1.99*Math.sin(angle),1.34+1.99*Math.cos(angle),2.91,.29,.179,.084,0,-angle)
    }
  }
  for(let i=0;i<=3;i++)doors.add('post',white,(i-1.5)*bay,1.48,2.72,.121,3.05,.121)
  doors.add('civil',0xffffff,0,2.78,.267,3.61,.46,1)
}

function airUnit(b:Batch,x:number,y:number){
  b.box(0xe0ddd2,x,y,.47,.87,.54,.47)
  b.add('disk',gray,x+.1,y,.717,.406,.406,1)
}

function forte(b:Batch,w:number,h:number,close:boolean){
  b.box(white,0,h-.26,.14,w+.14,.48,.46)
  for(const [y,height] of [[1.65,2.92],[h*.716,1.91]]){
    b.box(iron,0,y,.12,w-.48,height+.16,.24)
    b.add('window',0x23323b,0,y,.249,w-.6,height,.036)
    for(let i=-4;i<=4;i++)b.box(0x263136,i*(w-.54)/8,y,.296,.064,height+.16,.08)
    b.box(white,0,y-height/2-.135,.18,w-.32,.19,.59)
  }
  b.box(white,0,3.32,.65,w,.19,1.51)
  b.box(0xede9df,0,3.835,.19,2.75,.69,.22)
  b.add('forte',0xffffff,0,3.835,.308,2.31,.53,1)
  if(close){
    for(let j=0;j<2;j++)b.box(white,w*.37,1.09+j*.94,.43,w*.225,.069,.07)
    for(let i=0;i<17;i++)b.box(white,w*(.264+i*.0132),1,.42,.035,2.09,.055)
  }
}

// Turn the horizontal friezes round both sides of the grey corner.
// The orange entrance faces Rua João Camilo, not the long avenue wall.
function laundry(b:Batch,w:number,h:number,edge:number,close:boolean){
  const chalk=0xe0dfe2,orange=0xec6419
  b.add('wall',0x6e6d71,0,.43,.088,w+.09,1.14,.154)
  for(const [y,height,d] of [[1.02,.092,.38],[3.14,.08,.32],[h-.95,.23,.54],[h-.61,.12,.39],[h-.107,.226,.32]]){
    b.box(chalk,0,y,d/4,w+d/2,height,d)
  }
  if(edge===3){
    for(const x of [-w*.348,-w*.078,w*.201])grille(b,x,2.144,1.17,1.708,close)
    for(let j=0;j<3;j++)b.box(chalk,w/2-.29-.34*j,h*.601,.22,.162,h*.79,.252)
    return
  }
  const left=-w/2+2.17
  const shop=b.at(left,0,.25)
  shop.box(orange,0,2.16,.018,4.23,4.49,.39)
  shop.box(0xf8f3de,0,1.608,.219,3.67,3.299,.164)
  shop.add('window',0x355366,0,1.53,.313,3.41,3.059,.087)
  for(const x of [-.96,.86])shop.box(white,x,1.57,.369,.057,3.11,.073)
  shop.box(orange,0,3.19,.36,4.19,.12,.87)
  shop.add('laundry',0xffffff,0,3.893,.226,3.74,.615,1)
  shop.add('company',0xffffff,.48,3.49,.228,2.62,.395,1)
  for(const x of [-.038,.25])b.box(chalk,x,h*.59,.193,.128,h*.805,.253)
  grille(b,1.24,2.14,1.26,1.63,close)
  b.box(white,3.23,1.463,.19,2.26,2.99,.255)
  if(close)for(let i=0;i<13;i++)b.box(0xcdc9bf,2.231+i*.166,1.463,.337,.041,2.91,.047)
}

// Corner across Rua João Camilo. The red return conceals the ends of the
// slab. Vertical fins divide the pale recessed bays above the shop glazing.
function corner(b:Batch,w:number,h:number,edge:number,close:boolean,ground:Ground){
  if(edge===11){
    b.box(white,0,1.44,.17,w,3.14,.37)
    b.box(0xb7b6ac,0,1.4,.387,w-.64,2.94,.119)
    if(close)for(let i=0;i<25;i++)b.box(0xeae6da,0,.09+i*.114,.454,w-.71,.071,.051)
    b.box(wine,0,h*.68,.16,w+.06,h*.64,.46)
    b.box(0xddd9cc,0,h*.393,.32,w+.1,.17,.84)
    // Curved tiled return from João Camilo to Dom Pedro II.
    const radius=.4
    for(let j=0;j<7;j++){
      const a=(j+.5)*Math.PI/14
      b.box(j%2?wine:0x833d43,w/2+radius*Math.sin(a),h*.68,radius*Math.cos(a),.103,h*.64,.064,a)
    }
    for(const s of [-1,1])b.box(iron,s*.49,h*.74,.413,.41,.54,.063)
    return
  }
  const n=Math.max(2,Math.round(w/3.9)),s=w/n
  const sign=edge===12?-1:1
  b.box(wine,0,h-.51,.18,w+.12,1.02,.51)
  b.box(wine,sign*(w*.5-.64),h*.68,.16,1.28,h*.63,.43)
  b.box(gray,0,h*.39,.31,w+.1,.18,.79)
  for(let j=0;j<n;j++){
    const x=(j+.5)*s-w/2
    const m=b.transform.elements,foot=ground(m[12]+m[0]*x,m[14]+m[2]*x)-m[13]-.17
    const height=h*.39-foot
    b.box(iron,x,foot+height*.5,.09,s-.14,height,.24)
    b.add('window',0x4f6566,x,foot+height*.5,.224,s-.3,height-.25,.044)
    b.box(gray,x,foot+height*.5,.26,.068,height,.065)
    b.box(white,x+s*sign*.48,h*.685,.35,.24,h*.65,.86)
    const shift=sign*x<0?0:-sign*.43
    grille(b,x+shift,h*.613,s*.51,1.48,close)
    b.box(white,x,h*.431,.18,s-.23,.38,.44)
    if(edge===12){
      const store=b.at(x,0,0)
      const trim=j===0?0x187154:0xedd24d
      const top=h*.392
      store.box(0xb4afa3,0,top,.74,s-.047,.21,1.62)
      store.box(j===0?trim:0x282624,0,top-.39,.39,s-.17,.61,.36)
      store.box(trim,0,top-.71,.578,s-.18,.082,.079)
      for(const a of [-1,1])store.box(trim,a*(s/2-.153),(top+foot)/2,.287,.105,top-foot,.162)
      if(!j){
        store.add('pharmacy',0xffffff,.216,top-.386,.58,s-.811,.505,1)
        for(const t of [0,1])store.box(white,-s*.39,top-.39,.589,t?.121:.431,t?.431:.121,.063)
      }
    }
    if(j===1&&close)airUnit(b,x+shift+.29,h*.736)
  }
}

// The avenue side of the office is mostly blind. The black grille
// band is just above eye level at the gallery end of the wall.
function officeReturn(b:Batch,w:number,h:number,close:boolean){
  b.box(white,0,3.24,.26,w+.06,.38,.88)
  b.box(white,0,h-.09,.07,w+.13,.21,.37)
  for(const s of [-1,1])b.box(white,s*(w/2-.14),1.61,.23,.29,3.34,.55)
  for(let j=0;j<3;j++){
    const x=-w/2+1.39+j*2.174
    b.box(0xb8b8af,x,2.15,.064,1.98,1.04,.063)
    for(let i=-1;i<=1;i++)b.box(iron,x+i*.962,2.15,.117,.059,1.086,.046)
    for(let i=-2;i<=2;i++)b.box(iron,x,2.15+i*.256,.128,1.96,.044,.046)
  }
  if(close)for(let j=0;j<5;j++)b.box(0xe7e4da,0,3.61+j*.767,.04,w,.018,.018)
}

function galleryShop(b:Batch,w:number,h:number,electronics:boolean,close:boolean){
  const display=electronics?2.35:3.17
  b.box(iron,0,display*.5,.081,w-.21,display,.176)
  b.add('window',electronics?0x426073:0x435049,0,display*.5,.187,w-.38,display-.24,.056)
  b.box(white,0,display+.165,.24,w+.14,.31,.619)
  for(const s of [-1,1])b.box(white,s*(w/2-.087),h/2,.134,.179,h,.336)
  if(electronics){
    b.box(white,0,1.18,.235,.19,2.38,.172)
    b.box(0x253b77,0,2.98,.259,w-.34,1.17,.24)
    b.letters('Eficaz',white,.16,3.08,.389,w*.66,.574)
    for(let j=-3;j<=3;j++)b.add('disk',white,j*.272,2.664,.393,.116,.116,1)
    for(let j=0;j<10;j++)b.box(0xa3a095,0,3.682+j*.081,.231,w-.27,.054,.273)
    for(let j=-2;j<=2;j++)
      b.add('blade',0x6f913f,j*.48,.239,.434,.143,.61,.124,0,j*.17,.22)
  }else{
    b.letters('GRIS',0xfff2d8,0,2.19,.258,w*.44,.605)
    if(close){
      for(const s of [-1,1])b.box(iron,s*w*.255,display/2,.236,.041,display,.051)
      for(let j=0;j<3;j++)b.box(0x817568,0,.44+j*.403,.233,w*.78,.052,.082)
    }
  }
}

// White single-storey house. Keep the timber openings visible instead
// of making a temporary metal construction fence part of the property.
function timberHouse(b:Batch,w:number,h:number,close:boolean){
  const wood=0x75462e
  b.add('roof',0xcc754b,0,h+.04,.299,w+.19,.125,.831,0,0,.28)
  for(let i=0;i<20;i++)b.add('wood',0x603b26,(i-9.5)*w/20,h-.094,.308,.076,.128,.65,0,0,.28)
  for(let i=-2;i<=2;i++){
    const x=i*w*.18,door=Math.abs(i)===1,height=door?2.69:1.76,y=2.56-height/2
    b.add('wood',wood,x,y,.082,1.08,height+.208,.179)
    if(door){
      for(let j=-2;j<=2;j++)b.add('wood',0x995735,x+j*.181,y,.193,.172,height,.061)
      b.add('brass',0xcab480,x+.301,1.02,.255,.068,.183,.081)
    }else{
      b.add('window',0x282b28,x,y,.18,.909,height,.055)
      b.add('wood',wood,x,y-height/2,.157,1.19,.126,.413)
      if(close){
        for(const s of [-1,1])b.add('wood',0x66432d,x+s*.41,y,.274,.101,height,.283)
        b.box(0x503326,x,y+.311,.232,.9,.049,.064)
      }
    }
  }
}

// Stepped white upper storey with projecting window hoods. The wide
// vehicle gate and the smaller office occupy separate lower bays.
function duarte(b:Batch,w:number,h:number,close:boolean){
  const steel=0x343538,trim=0xd2d2ca,red=0x93312b
  b.box(white,0,h-.129,.094,w+.19,.295,.45)
  b.box(white,0,h+.25,.111,w*.286,.681,.387)
  b.box(white,0,h+.611,.161,w*.308,.125,.526)
  for(const s of [-1,1]){
    const x=s*w*.281
    b.add('window',0x3d4b51,x,h*.705,.137,2.13,1.843,.211)
    b.box(white,x,h*.705,.27,.051,1.89,.092)
    b.box(white,x,h*.705+1.051,.521,2.94,.186,1.108)
    b.box(white,x,h*.705-1.075,.388,2.94,.154,.923)
    for(const y of [-.451,-.217])b.box(steel,x,h*.705+y,.776,2.68,.051,.063)
    for(const j of [-1,0,1])b.box(steel,x+j*1.305,h*.705-.611,.776,.047,.806,.049)
  }
  b.add('window',0x3b494d,0,h*.733,.127,1.548,1.529,.134)
  b.box(white,0,h*.733-.817,.183,1.728,.107,.533)
  const gate=-w*.28,office=w*.229
  b.box(white,0,3.688,.461,w,.209,1.134)
  b.box(0x61514b,gate,1.711,.127,w*.43,3.571,.296)
  b.box(steel,gate,1.407,.323,w*.304,2.931,.116)
  if(close)for(let i=-10;i<=10;i++)
    b.box(0x766e61,gate+i*.194,1.394,.412,.049,2.836,.036)
  b.box(white,gate,3.132,.312,w*.419,.42,.218)
  b.add('brick',0x91555a,office,1.744,.166,w*.539,3.638,.257)
  b.add('window',0x484e46,office+.37,1.334,.32,w*.361,2.711,.098)
  b.box(0xf8f6e6,office+.37,2.781,.428,w*.378,.711,.346)
  b.letters('DUARTE',red,office+.37,2.921,.61,3.27,.42)
  b.letters('DESPACHANTE',steel,office+.37,2.601,.61,3.05,.25)
  b.box(0x494337,office,3.226,.389,w*.504,.125,.89)
  b.box(steel,office+.367,1.22,.396,.087,2.391,.047)
}

function greyHouse(b:Batch,w:number,h:number,close:boolean){
  b.box(0x646d71,-w*.174,1.946,.103,w*.633,2.775,.19)
  b.add('brick',0xc4a580,0,.321,.147,w,.913,.216)
  if(close)for(let j=0;j<14;j++)
    b.box(0x7d8587,-w*.174,.89+j*.174,.218,w*.627,.032,.063)
  grille(b,-w*.208,2.25,w*.319,1.487,close)
  b.add('window',0x313836,w*.293,2.087,.158,w*.305,1.821,.161)
  b.box(white,w*.298,1.073,.211,w*.307,.435,.342)
  b.box(0xe3dace,0,h-.176,.12,w+.12,.26,.468)
  b.box(0xece4da,0,3.417,.223,w+.1,.16,.361)
}

export function pedroFront(b:Batch,id:number,edge:number,w:number,h:number,close:boolean,ground:Ground){
  if(id===11256||id===4731){
    if(edge===0)(id===11256?snackFront:grillFront)(b,w,h,close)
    return true
  }
  if(id===13407){
    chapelWing(b,edge,w,h,close)
  }else if(id===16663){
    secretariaWall(b,edge,w,h,close)
  }else if(id===1214){
    agroPet(b,edge,w,h,close)
  }else if(id===214){
    clinicWall(b,edge,w,h,close,ground)
  }else if(id===11836){
    if(edge===0)casaDosIdosos(b,w,h,close)
  }else if(id===5619){
    safetyFront(b,edge,w,h,close)
  }else if(id===740){
    if(edge===4)craftFront(b,w,h,close,ground)
  }else if(id===-19436){
    idealFront(b,edge,w,h,close)
  }else if(id===14683){
    felicioFront(b,edge,w,h,close,ground)
  }else if(id===-5249){
    if(edge===0)smallShutter(b,w,close)
  }else if(id===10040||id===14017||id===-10189||id===-12339){
    return hotelFront(b,id,edge,w,close)
  }else if(id===-28042){
    dinizFront(b,edge,w,close)
  }else if(id===13400||id===-3684){
    accountingFront(b,id,edge,w,h,close)
  }else if(id===-22658){
    if(edge===0)pernambucanas(b,w,close)
  }else if(id===-22504){
    bankBlock(b,edge,w,close)
  }else if(id===-11100){
    if(edge===3)dentalFront(b,w)
  }else if(id===-24407){
    if(edge===0)formerSchool(b,w,h,close)
  }else if(id===944){
    if(edge===0)imaging(b,w,h,close)
  }else if(id===-6634){
    clinicFront(b,edge,w,h,close,ground)
  }else if(id===17403){
    retailFront(b,edge,w,h,close)
  }else if(id===10381){
    fazendaFront(b,edge,w,h,close)
  }else if(id===9388||id===9390){
    schoolFront(b,id,edge,w,h,close)
  }else if(id===-28526){
    if(edge<4)santoFront(b,edge,w,h,close)
  }else if(id===-28431){
    if(edge<3)carvalhoBlock(b,edge,w,h,close)
  }else if(id===-26621){
    if(edge===0)casaLuciano(b,w,h,close,ground)
  }else if(id===15262){
    if(edge<5)graoMogol(b,edge,w,h,close)
  }else if(id===17789){
    if(edge===0)administration(b,w,h,close)
    if(edge===1)agency(b,w,close)
  }else if(id===-15806){
    if(edge===0)tiledReturn(b,w,h,close)
    else return false
  }else if(id===-19102){
    if(edge<5)tokBlock(b,edge,w,h,close,ground)
  }else if(id===-4475){
    if(edge===0)rotaFront(b,w,h,close)
  }else if(id===16932){
    if(edge===2){
      restaurantReturn(b,h,ground,close)
      musicShop(b,w,close)
    }
  }else if(id===3636){
    if(edge===0)arcadeFront(b,w,h,close)
  }else if(id===10212){
    if(edge===0)arcadeRear(b,w)
  }else if(id===-12769){
    serviceWingFront(b,edge,w,h,close)
  }else if(id===8358){
    drivingSchool(b,edge,w,h,close,ground)
  }else if(id===845){
    cornerFront(b,edge,w,h,close)
  }else if(id===7353){
    blueCorner(b,edge,w,h,close,ground)
  }else if(id===13406){
    if(edge===0)archedVilla(b,w,h,close)
  }else if(id===16928){
    if(edge===0)chalet(b,w,h,close)
  }else if(id===11921){
    if(edge===0)apartment(b,w,h,close)
  }else if(id===2802||id===1209){
    if(edge===0)(id===2802?ochreHouse:pinkPorch)(b,w,h,close)
  }else if(id===12278){
    if(edge===0||edge===7)agata(b,edge,w,h,close)
    else return false
  }else if(id===12858&&edge===0){
    workshop(b,w,h,close)
  }else if(id===-9285||id===10220){
    if(edge===0||id===-9285&&edge===1)rochaFront(b,id,edge,w,h,ground,close)
  }else if(id===13928){
    // The tiled gatehouse closes the south end of the schoolyard.
    const ochre=0xbf934d
    b.box(ochre,0,.175,.08,w,.49,.22)
    for(const s of [-1,1])b.box(ochre,s*(w/2-.118),h/2,.075,.215,h,.196)
    if(edge===1)grille(b,0,1.654,1.51,1.16,close)
    if(edge===2){
      for(const x of [-1.99,.07])grille(b,x,1.694,1.34,1.22,close)
      b.box(ochre,2.48,1.34,.12,1.69,2.68,.194)
      for(const s of [-1,1])b.add('wood',0x583632,2.48+s*.354,1.27,.236,.69,2.53,.084)
    }
  }else if((id===13715||id===18081)&&(edge===0||edge===1)||id===1308&&(edge===1||edge===2)){
    office(b,id,w,h,edge,close)
  }else if(id===13715&&edge===4){
    officeReturn(b,w,h,close)
  }else if(id===3381&&edge===0||id===9291&&edge===1){
    galleryShop(b,w,h,id===3381,close)
  }else if(id===9291&&edge===2){
    // A glass return faces into the gallery, ending at the rear wall.
    const x=-w/2+3.02
    b.box(iron,x,1.46,.102,6.04,3.13,.169)
    b.add('window',0x3c4b43,x,1.47,.214,5.89,2.91,.061)
    for(let i=-1;i<=1;i++)b.box(iron,x+i*1.484,1.47,.263,.061,2.97,.061)
    b.letters('GRIS',white,x,1.99,.263,1.77,.364)
  }else if(id===-25867&&edge===0){
    timberHouse(b,w,h,close)
  }else if(id===13715&&edge===5){
    forte(b,w,h,close)
  }else if(id===5274&&edge===1){
    // The low orange wall and steps sit in front of this blind return.
    b.box(white,0,h-.141,.136,w+.17,.329,.411)
  }else if(id===2239&&edge===3){
    b.add('window',0x374544,0,1.874,.112,w-.31,2.751,.191)
    b.box(white,0,h-.348,.411,w+.14,.761,1.073)
    for(let i=-3;i<=3;i++)b.box(iron,i*(w-.29)/6,1.847,.244,.052,2.898,.096)
  }else if(id===5274&&edge>=10){
    corner(b,w,h,edge,close,ground)
  }else if(id===11830&&(edge===0||edge===3)){
    laundry(b,w,h,edge,close)
  }else if(id===850&&edge===5){
    b.add('brick',0xbc805f,0,.38,.055,w,.84,.13)
    for(let i=-2;i<=2;i++)grille(b,i*w/5,2.01,1.64,1.79,close)
  }else if(id===850&&edge===6){
    b.box(0xf9e7bd,0,h-.3,.18,w+.13,.34,.54)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*w/4
      b.add('wood',0x795239,x,2.13,.11,1.37,1.97,.22)
      b.add('glass',0x302c27,x,2.13,.24,1.12,1.75,.036)
      b.add('wood',0x714329,x,1.19,.42,1.52,.31,.47)
      for(let k=-1;k<=1;k++)b.add('leaf',0x62944d,x+.4*k,1.46,.41,.68,.47,1,k*.39)
    }
  }else if(id===6452){
    cornerHouse(b,w,h,edge,close)
  }else if(id===8174&&edge===8){
    shelterHouse(b,w,h,close)
    for(let i=-2;i<=2;i++)grille(b,i*w/5,1.83,1.68,1.76,close)
  }else if(id===9211&&edge===5){
    westVeranda(b,w,h,close,ground)
  }else if(id===10853&&edge===2){
    vimais(b,w,h,close)
  }else if(id===14387&&edge===2){
    blueShop(b,w,h,close)
  }else if(id===-14169&&edge===0){
    twinWindows(b,w,h,close)
  }else if(id===-6325&&edge===0){
    festa(b,w,h,close)
  }else if(id===16472&&edge===14){
    // This wall is inside the extension to the shop.
    return true
  }else if(id===16298&&edge===3){
    b.add('wall',0x525a56,0,.539,.102,w,1.601,.14)
    b.box(0xe3dcc2,0,h+.549,-1.663,w+.442,.132,4.505,0,0,.275)
    for(let j=0;j<4;j++)grille(b,w/2-1.513-1.864*j,2.309,1.179,.951,close)
  }else if(id===16298&&edge===4){
    rankWall(b,w,h,close)
  }else if(id===9487&&edge>=4){
    whiteCorner(b,w,h,edge,close,ground)
  }else if(id===-19907&&edge===0){
    grocer(b,w,h,close)
  }else if(id===-13142&&(edge===0||edge===3)){
    cornerBar(b,w,h,edge,close,ground)
  }else if(id===13404&&edge===0){
    lowShops(b,w,h,close)
  }else if(id===-27771){
    if(edge===3)greenAwning(b,w,h,close)
  }else if(id===949&&edge===1){
    serviceWing(b,w,h,close)
  }else if(id===11169&&edge===3){
    barAssociation(b,w,h,ground)
  }else if(id===15470&&edge===1){
    dentalOffice(b,w,h,ground)
  }else if(id===-8342){
    if(edge===0)supermarket(b,w,h,close)
    if(edge===5)supermarketReturn(b,w,h)
  }else if(id===-1441||id===-7344||id===-29379){
    if(edge===3&&id!==-7344)alleySide(b,w,h,id===-1441)
  }else if(id===15894&&edge===0){
    roseShops(b,w,h,close,ground)
  }else if(id===-22175&&edge===0){
    embala(b,w,h,close)
  }else if(id===3738&&edge===0){
    number742(b,w)
  }else if(id===-17528&&edge===0){
    grisInfantil(b,w,h,close)
  }else if(id===-4215&&edge===0){
    dentalCentre(b,w,h,ground)
  }else if(id===5889&&edge===0){
    verandaHouse(b,w,h)
  }else if(id===4212&&edge>=2&&edge<=6){
    westTower(b,w,h,edge,close)
  }else if(id===4309&&edge===0){
    duarte(b,w,h,close)
  }else if(id===1397&&edge===1){
    greyHouse(b,w,h,close)
  }else return false
  return true
}

// Thin green steel ribs support the curved cover. The central aisle
// remains open between the paired uprights and the bench.
export function shelter(b:Batch){
  const steel=0x166452
  for(const s of [-1,1]){
    const x=1.7*s
    b.add('post',steel,x,1.17,-.66,.118,2.46,.118)
    b.add('post',steel,x,.09,-.66,.24,.18,.24)
    b.box(steel,x,2.13,-.13,.08,1.34,.09,0,0,.92)
    b.box(steel,x,2.36,-.85,.08,.71,.09,0,0,-.57)
    b.add('post',steel,x*.65,.27,-.28,.135,.57,.135)
    b.box(steel,x*.65,.72,-.59,.08,.86,.075,0,0,-.22)
  }
  for(let j=0;j<5;j++){
    b.box(steel,0,.54,-.495+j*.113,2.98,.07,.09)
    b.box(steel,0,.71+j*.102,-.59-j*.019,2.98,.072,.057)
  }
  for(let i=-5;i<=5;i++){
    const a=i*.129,y=1.03+1.77*Math.cos(a),z=1.77*Math.sin(a)
    b.add('glass',0x88baa2,0,y,z,4.21,.055,.235,0,0,a)
    for(const x of [-2.07,-1.7,0,1.7,2.07])b.box(steel,x,y-.056,z,.078,.105,.24,0,0,a)
  }
  for(const s of [-1,1])b.box(steel,0,2.34,1.15*s,4.28,.13,.087)
  b.add('post',steel,2.41,1.31,.47,.074,2.75,.074)
  b.box(steel,2.41,2.29,.47,.53,.66,.09)
  // Bus pictogram
  b.box(white,2.41,2.3,.53,.405,.48,.045)
  b.box(steel,2.41,2.35,.56,.314,.19,.04)
  for(const s of [-1,1])b.add('disk',steel,2.41+s*.122,2.163,.568,.061,.061,1)
}

export function giveWay(b:Batch){
  b.add('post',gray,0,1.53,0,.086,3.02,.086)
  b.add('gable',0xc42c23,0,2.89,.047,1,.87,.069,0,Math.PI)
  b.add('gable',white,0,2.956,.086,.69,.598,.031,0,Math.PI)
  b.add('disk',0x235782,0,1.96,.071,.72,.72,1)
  const arrow=b.at(0,1.96,.082)
  arrow.box(white,0,0,0,.083,.479,.019,0,-.77)
  arrow.box(white,.06,.166,0,.254,.077,.019)
  arrow.box(white,.173,.079,0,.077,.247,.019)
}
