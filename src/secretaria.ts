import {pi,type Batch,type Walls} from './kit'
import {cream,trim,shadow,iron,wood,sides} from './geraldoDetails'

type Block=(x:number,z:number,w:number,d:number)=>void
const ivory=0xfff5db,ochre=0xeac28a,pane=0x3b4148

function bluePlate(b:Batch,top:'PRAÇA'|'RUA',street:'SÃO GERALDO'|'UBERABA'){
  b.box(ivory,0,0,0,.517,.297,.045)
  b.box(0x283a68,0,0,.026,.498,.277,.014)
  b.letters(top,ivory,0,.078,.037,.308,.077)
  b.letters(street,ivory,0,-.021,.037,.451,.108)
  b.box(ivory,0,-.103,.037,.429,.014,.008)
}

// A ladder of six cream steps follows the rakes. The paired rectangles
// below are blind recesses. Only the central slit above has louvres.
export function stairGable(b:Batch,w:number,h:number,length:number,close:boolean){
  const rise=w*.229
  b.add('gable',cream,0,h+rise*.5,-length/2,w,rise,length)
  b.add('gable',trim,0,h+rise*.5,.124,w,rise,.284)
  for(const s of sides){
    const pitch=-s*Math.atan(.458)
    b.add('roof',0xd48456,s*w*.249,h+rise*.497,-length/2,w*.562,.128,length+.07,0,pitch)
    b.box(trim,s*w*.252,h+rise*.529,.129,w*.56,.141,.513,0,pitch)
    b.box(shadow,s*w*.252,h+rise*.516,.289,w*.559,.049,.221,0,pitch)
    for(let i=0;i<6;i++){
      const step=(6-i)*rise/7
      b.box(cream,s*(i+.5)*w/14,h+step*.5-.048,.281,w/14+.003,step+.093,.063)
    }
  }
  const round=b.at(0,h+rise-.039,.075)
  round.add('post',trim,0,0,0,w*.144,.454,w*.144,0,0,pi/2)
  round.add('disk',trim,0,0,.339,w*.147,w*.147,1)
  round.add('ring',trim,0,0,.368,w*.149,w*.149,1.451)
  round.add('ring',shadow,0,0,.365,w*.121,w*.121,.63)
  if(!close)return
  const scale=w/8.658
  b.box(0x9ca775,0,h+.266*scale,.415,w*.176,.134*scale,.363)
  for(const i of [-1,0,1]){
    const x=i*.468*scale,y=h+.322*scale,l=(i?.503:.619)*scale,d=(i?.242:.374)*scale
    const color=i?ochre:iron
    b.box(color,x,y+l*.5,.333,d,l,.033)
    b.add('fanlight',color,x,y+l,.359,d,d,1)
    b.add('arch',ochre,x,y+l,.378,d+.045,d+.065,.43)
    if(!i)for(let j=0;j<=6;j++)b.box(0x7e6a50,0,y+(.059+j*.098)*scale,.374,d,.039*scale,.07)
  }
}

function awning(b:Batch,close:boolean){
  const w=6.467
  b.add('post',0x957660,0,3.653,.342,.169,w,.169,0,pi/2)
  b.box(0x714732,0,3.544,.323,w-.053,.106,.161)
  b.box(0xfff9eb,0,3.057,1.145,w,.057,1.917,0,0,.57)
  b.box(0xf7ead1,0,2.435,1.938,w,.217,.055)
  if(!close)return
  for(let i=0;i<33;i++){
    const x=w*((i+.5)/33-.5)
    b.add('fanlight',0xf7ead1,x,2.344,1.966,w/33,.111,1,0,pi)
    if(i%6===1)b.box(0xeae1ce,x,3.054,1.147,.015,.071,1.917,0,0,.57)
  }
  for(const s of sides)b.box(iron,s*3.099,3.009,1.112,.043,.051,1.962,0,0,.549)
}

function shop(b:Batch,w:number,h:number,close:boolean){
  stairGable(b,w,h,21.638,close)
  b.box(cream,0,h-1.336,.193,w,2.673,.132)
  for(const s of sides){
    const pier=s*(w/2-.423)
    b.box(trim,pier,h/2,.177,.84,h,.293)
    b.box(shadow,pier,h-.126,.207,.917,.162,.466)
    b.box(trim,pier,h-.014,.209,1.061,.117,.538)
    b.box(trim,s*2.733,1.721,.126,.572,2.329,.217)
    b.box(trim,s*1.509,2.862,.167,2.404,.156,.294)
    b.box(cream,s*2.844,1.543,.206,.401,2.764,.082)
    const span=w/2-2.432,x=s*(w/2-span/2)
    b.add('wall',trim,x,.354,.217,span,1.072,.302)
    b.box(ivory,x,.909,.239,span,.086,.341)
    for(const y of [1.39,2.377])b.box(trim,s*2.648,y,.263,.449,.396,.098)
    for(const t of sides)b.box(shadow,s*1.509+t*.917,1.495,.143,.061,2.621,.306)
  }
  b.add('wall',cream,0,1.391,.001,1.143,2.957,.313)
  b.box(trim,0,.376,.173,1.146,1.058,.229)
  b.box(ivory,0,.906,.191,1.173,.082,.281)
  for(const s of sides){
    b.box(trim,s*.526,1.863,.184,.174,1.948,.202)
    for(const y of [1.39,2.377])b.box(trim,s*.456,y,.263,.223,.396,.079)
    const panel=b.at(s*.511,h-.506,.348)
    panel.box(ochre,0,0,0,.696,.85,.072)
    panel.box(cream,0,-.032,.048,.638,.776,.029)
    panel.box(trim,s*.549,.069,-.047,.212,1.396,.312)
    for(const y of [-.389,.373])panel.box(trim,s*.69,.141+y,.019,.191,.337,.211)
    panel.box(trim,.033*s,.749,-.019,1.179,.176,.296,0,-s*.186)
  }
  b.box(trim,0,h-1.008,.288,2.322,.159,.425)
  awning(b,close)
  if(!close)return
  bluePlate(b.at(.421-w/2,2.868,.337),'PRAÇA','SÃO GERALDO')
  b.box(0x7f7b6d,-4.136,3.55,.472,.068,.052,.321)
  b.add('post',0xcfc9bd,-4.133,3.49,.621,.11,.213,.11,0,.018,1.3)
}

function grille(b:Batch,w:number,h:number,close:boolean){
  b.box(wood,0,0,0,w+.057,h+.056,.092)
  b.add('window',pane,0,0,.049,w,h,.063)
  for(let i=1;i<4;i++)b.box(0x8f8170,w*(i/4-.5),0,.104,.035,h,.055)
  b.box(0x8f8170,0,h*.332,.109,w,.041,.043)
  if(!close)return
  // Clip the diagonal bars against the window rectangle.
  for(let i=1;i<Math.ceil((w+h)/.312);i++){
    const d=i*.312,l=Math.max(0,d-h),r=Math.min(w,d)
    for(const s of sides)b.box(0x786452,s*((l+r-w)/2),d-(l+r+h)/2,.163,
      (r-l)*Math.SQRT2,.017,.018,0,-s*pi/4)
  }
}

export function secretariaWall(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===3)return shop(b,w,h,close)
  if(edge===1)return
  const north=edge===2
  // Local distances from the square increase eastward on both sides.
  const at=(x:number,y:number,z:number)=>b.at((north?-1:1)*(x-w/2),y,z)
  const run=21.638
  for(const [from,to] of north?[[0,w]]:[[0,shopSide.near],[shopSide.far,w]]){
    const plinth=at((from+to)/2,0,0)
    plinth.add('wall',trim,0,.235,.068,to-from,1.563,.106)
    plinth.box(shadow,0,1.054,.083,to-from,.082,.196)
  }
  b.box(trim,0,h-.061,.093,w+.124,.257,.281)
  const cap=at(.399,0,.146)
  cap.box(trim,0,h*.5,0,.829,h,.124)
  for(let j=0;j<5;j++)cap.box(cream,north?-.206:.206,1.427+.89*j,.079,.472,.448,.059)
  if(north){
    bluePlate(at(.774,2.845,.272),'RUA','UBERABA')
    for(const x of [4.161,9.962,10.466,21.58]){
      const tube=at(x,0,.161)
      tube.add('post',palePipe,0,h*.5+.468,0,.068,h-.952,.068)
      if(close)for(const y of [1.761,3.96])tube.box(0x9c856e,0,y,0,.095,.048,.098)
    }
    grille(at(8.832,2.946,.084),1.161,1.393,close)
    const vent=at(8.832,4.501,.081)
    vent.box(iron,0,0,0,1.133,1.049,.059)
    for(let j=0;j<5;j++)vent.box(0x848586,0,(j-2)*.207,.101,1.11,.126,.059,0,0,-.611)
    for(let j=0;j<3;j++)grille(at(12.737+j*3.308,2.96,.091),1.986,1.672,close)
  }else{
    const door=at(2.048,1.308,.133)
    for(let j=0;j<9;j++)door.add('window',0x8c8274,(j-4)*.231,2.443,.061,.211,.193,.07)
    for(let i=0;i<4;i++)grille(at(4.56+i*3.637,2.45,.147),.931,2.721,close)
  }
  const extension=at((w+run)/2,0,.194),bay=(w-run)/4
  extension.box(0x9ea379,0,h-.091,0,bay*4,.225,.302)
  extension.add('roof',0xcc724e,0,h+.21,-.379,bay*4+.321,.128,1.877,0,0,.379)
  for(let j=0;j<4;j++){
    const window=extension.at((j-1.5)*bay,3.137,.024)
    window.box(pane,0,0,0,1.463,2.483,.124)
    for(let i=0;i<4;i++)window.box(0x968b71,(i-1.5)*.464,0,.091,.037,2.47,.07)
    for(let i=0;i<7;i++){
      window.box(0x968b71,0,i*.339-.84,.081,1.47,.045,.052)
      if(i>=2)window.add('balcony',0x959a92,0,i*.339-.982,.161,1.38,.266,.053,0,0,.623)
    }
  }
  for(let i=-2;i<=2;i++)extension.box(0xa1a47c,i*bay,3.243,.059,.164,4.282,.254)
}
const palePipe=0xdbbf96

// Coordinates of the third entrance from the shop, +z towards the square.
// The threshold continues through the south display wall to the courtyard.
export const shopSide={near:1.054,far:3.042,face:4.329,apron:.518}
export function sideEntrance(b:Batch,barriers:Walls,w:number,h:number,base:number,yaw:number){
  const {near,far}=shopSide
  function length(a:number,c:number){
    const x=(a+c-w)/2,width=c-a
    b.add('wall',cream,x,(h+base)/2,-.079,width+.02,h-base,.22)
    const e=b.at(x,0,0).transform.elements
    barriers.add(e[12],e[14],width,.217,yaw)
  }
  length(0,near);length(far,w)
  const door=b.at((near+far-w)/2,0,0)
  door.add('wall',cream,0,(h+2.753)/2,-.079,far-near+.028,h-2.753,.22)
  door.add('wood',wood,0,2.731,.011,2.183,.167,.191)
  for(const s of sides)door.add('wood',wood,s*.976,1.457,-.052,.103,2.56,.348)
}


// Both doors lead to the same shop. Continue the display cases visible
// from the street with an imagined selection of candles and small crosses.
export function secretariaRoom(b:Batch,table:Batch,y:number,block:Block){
  const {near,far,face,apron}=shopSide
  for(const [a,c] of [[-.118,near],[far,6.069]]){
    const z=-(a+c)/2
    b.add('wall',cream,2.917,1.227,z,.198,2.983,c-a)
    block(2.917,z,.198,c-a)
  }
  const z=-(near+far)/2,len=face-2.911
  b.box(ivory,2.913+len/2,2.728,z,len+.087,.162,far-near)
  b.add('terracotta',0xa97865,2.913+len/2,y-.143,z,len+.071,.312,far-near)
  for(const edge of [near,far]){
    b.add('wall',cream,2.913+len/2,1.329,-edge,len+.083,2.829,.137)
    block(2.913+len/2,-edge,len+.086,.148)
  }
  const side=b.at(face,y,z)
  side.add('marble',0xc4aa8b,apron/2,-y/2-.093,0,Math.hypot(apron,y),.198,1.83,0,-Math.atan(y/apron))
  block(0,.047,1.143,.407)
  for(const s of sides)block(s*2.718,.079,.581,.339)
  b.add('terracotta',0xb28165,0,y+.007,-2.951,5.773,.026,5.986)
  for(const s of sides)b.add('marble',0xb39783,s*1.509,y-.056,.171,1.831,.146,.384)
  const shelf=table.at(0,0,-.789)
  for(let j=0;j<3;j++){
    const casework=shelf.at((j-1)*1.741,0,0)
    casework.add('wood',0xe2d8bc,0,1.352,0,1.739,2.628,.096)
    for(const s of sides)casework.box(0x95826c,s*.834,1.317,.223,.069,2.621,.402)
    for(let k=0;k<4;k++){
      const tray=casework.at(0,.922+k*.419,.23)
      tray.box(0xe1dccc,0,0,0,1.671,.045,.352)
      for(let i=0;i<7;i++){
        const x=(i-3)*.213
        if(j===1&&k!==1){
          tray.box(wood,x,.189,0,.031,.264,.036)
          tray.box(wood,x,.228,0,.157,.034,.036)
          tray.box(0xe7b66c,x,.043,0,.12,.055,.09)
        }else{
          const h=.151+.026*((i+j+4*k)%6)
          tray.add('post',[0xfce4bc,0xa53f2c,0x4d7789,0xefbb6a][(i+j+k)%4],x,h/2+.033,0,.129,h,.129)
          tray.add('post',0xa0885b,x,h+.041,0,.012,.038,.012)
        }
      }
      tray.box(ivory,0,-.019,.197,.327,.076,.03)
    }
    casework.add('balcony',0x9ab3bc,0,1.755,.417,1.61,1.746,.021)
  }
  {
    const cabinet=b.at(-2.419,y,-2.681,pi/2)
    block(-2.419,-2.681,.671,2.292)
    cabinet.add('wood',0xceae7e,0,.41,0,2.273,.836,.64)
    cabinet.box(0x6e4e38,0,.809,0,2.24,.068,.67)
    for(const t of sides)cabinet.box(0x8d806e,1.108*t,1.107,.314,.045,.538,.041)
    cabinet.add('balcony',0x94b7ba,0,1.099,.328,2.21,.532,.019)
    cabinet.add('balcony',0xa6bcc3,0,1.363,0,2.281,.022,.694)
    for(let k=0;k<7;k++){
      const book=cabinet.at(.287*(k-3),.875,.056,.11*(k%3-1))
      book.box(0xf7edcf,0,0,0,.203,.062,.322)
      book.box([0xcb7448,0x654f42,0x627556,0x9e3336][k%4],0,.034,0,.217,.017,.327)
      book.box(0xf7cf71,0,.046,0,.019,.007,.166)
      book.box(0xf7cf71,0,.047,-.034,.094,.007,.021)
    }
  }
}
