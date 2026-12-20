import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {car} from './motor'
import {hotelFrame,hotelDepth} from './placement'

const pi=Math.PI,white=0xfcfaf1,grey=0xabb4bc,blue=0xa2b5c5,ink=0x192e50
const avenue=-Math.atan2(2,18.26)
type Block=(x:number,z:number,w:number,d:number,yaw?:number)=>void

function window(b:Batch,x:number,y:number,w:number,h:number,side=false){
  b.box(0xe7e5db,x,y,.041,w+.144,h+.162,.15)
  b.add('window',side?0xb9c1bf:0xb0b5bb,x,y,.12,w,h,.074)
  b.box(white,x,y-h/2-.036,.145,w+.294,.102,.376)
  b.box(grey,x,y,.177,.048,h,.048)
  b.box(grey,x,y+h*.261,.179,w,.054,.047)
  for(let i=0;i<3;i++)b.box(grey,x,y+h*.33+i*.094,.191,w,.027,.054)
}

// Split into individual panels to keep the ceramic holes at the same
// scale along both straight runs and around the quarter-circle.
function screen(b:Batch,x:number,y:number,z:number,w:number){
  const n=Math.max(1,Math.round(w/.653))
  b.box(white,x,y+.218,z,w+.008,.436,.184)
  b.box(grey,x,y+1.159,z,w+.008,.085,.198)
  for(let i=0;i<n;i++)
    b.add('cobogo',0xc26842,x+w*((i+.5)/n-.5),y+.776,z,w/n,.693,.104)
}

function upper(b:Batch){
  const front=b.at(0,0,0,avenue)
  for(const x of [4.21,7.658,11.106,14.479])window(front,x,6.969,3.101,2.468)
  window(front,17.15,7.049,1.717,2.012)
  for(const x of [4.249,11.106]){
    const unit=front.at(x,6.044,.532)
    unit.box(0xddd8c9,0,0,0,.834,.615,.496)
    for(let k=-3;k<=3;k++)unit.box(grey,0,k*.064,.254,.679,.028,.039)
  }
  const side=b.at(0,0,0,-pi/2)
  for(let i=0;i<11;i++)window(side,-7.767-3.351*i,6.919,1.562,1.756,true)
  window(side,-3.008,6.972,2.714,2.508,true)
  // Cantilever and matching rounded roof. Return along the side street
  // only as far as the end of the open gallery upstairs.
  for(const y of [5.041,9.224]){
    front.box(white,8.028,y,.957,16.136,.278,2.148)
    b.add('post',white,0,y,0,4.032,.278,4.032)
    side.box(white,-2.674,y,.952,5.348,.278,2.128)
    front.box(grey,8.026,y+.118,1.999,16.169,.074,.13)
    side.box(grey,-2.682,y+.118,2.006,5.384,.071,.11)
  }
  front.box(white,15.966,7.159,.937,.21,3.973,2.066)
  side.box(white,-5.272,7.159,.935,.23,3.981,2.117)
  side.box(white,-25.356,5.008,.666,39.977,.234,1.7)
  side.box(grey,-25.345,5.105,1.483,39.966,.091,.132)
  for(let i=0;i<4;i++){
    const x=i*3.98
    screen(front,x+1.99,5.109,1.772,3.98)
    front.box(grey,x,7.107,1.771,.158,4,.174)
    front.add('light',0xffecc9,x+2.053,9.071,1.259,.237,.044,.249)
  }
  for(let j=0;j<4;j++)screen(b.at(0,0,0,avenue+(j+.5)*(-pi/2-avenue)/4),0,5.109,1.747,.65)
  screen(side,-2.675,5.109,1.772,5.35)
  side.box(grey,0,7.107,1.777,.159,4,.172)
  for(let i=0;i<5;i++){
    const fin=b.at(16.236+.489*i,0,-.769)
    fin.box(grey,0,2.844,.426,.103,3.949,1.05)
    fin.add('glass',0x354451,.209,2.85,.014,.407,3.826,.061)
  }
}

function shop(b:Batch,signs:Batch,block:Block){
  const width=9.781
  b.add('wall',white,13.355,2.345,-7.364,width,5.641,13.244)
  block(13.355,-7.364,width,13.244)
  const shop=b.at(8.465,0,-.727)
  const panels=signs.at(8.465,0,-.727)
  for(const x of [1.028,3.198,5.353]){
    const door=x===3.198
    shop.add('window',0xb9c6c8,x,door?1.434:1.683,.024,1.547,door?2.691:2.199,.158)
    shop.box(0xbdb3a7,x,2.388,.116,1.542,.042,.062)
    if(door)shop.add('brass',0x928677,x+.589,1.173,.176,.051,.776,.073)
    else{
      shop.box(0xfff7ed,x,.951,.117,1.411,.454,.031)
      shop.box(0x96b5cc,x,1.242,.122,1.408,.159,.032)
    }
  }
  panels.letters('615',ink,2.091,2.579,.061,.233,.177)
  shop.box(white,3.216,3.516,.144,6.674,1.242,.569)
  panels.letters('DU SONO',ink,3.214,3.621,.437,1.431,.31)
  panels.letters('COLCHÕES',ink,3.214,3.328,.438,1.423,.217)
  for(const x of [1.047,5.376])panels.letters('Ortobom',ink,x,3.517,.436,1.783,.418)
  // Three display windows on the return followed by two small barred
  // openings, metal doors with glass blocks, and the arched recesses.
  const side=shop.at(0,0,0,-pi/2)
  for(const x of [-1.316,-3.34,-5.364])window(side,x,1.727,1.514,2.05)
  side.box(white,-3.105,3.519,.173,6.684,1.249,.581)
  const run=panels.at(0,0,0,-pi/2)
  run.letters('DU SONO',ink,-3.211,3.631,.47,1.49,.312)
  run.letters('COLCHÕES',ink,-3.211,3.323,.47,1.46,.227)
  for(const x of [-1.041,-5.394])run.letters('Ortobom',ink,x,3.507,.47,1.763,.393)
  for(const x of [-7.41,-8.788]){
    window(side,x,1.871,.768,1.249)
    for(let i=-2;i<=2;i++)side.box(grey,x,1.88+.209*i,.224,.878,.038,.064)
  }
  b.add('wall',white,12.296,2.366,-19.301,7.648,5.59,11.098)
  block(12.296,-19.301,7.648,11.098)
  for(const x of [-10.871,-13.105]){
    side.box(0x414140,x,1.67,.038,1.68,3.36,.061)
    side.add('cobogo',0x76716a,x,1.687,.124,1.622,3.215,.055)
    side.box(0xe6e1d4,x,1.694,.155,1.683,.072,.069)
  }
  for(const x of [-10.871,-13.105,-15.819,-18.567]){
    side.box(grey,x,3.791,.026,1.749,.689,.129)
    for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)side.add('glass',0xc1c4b4,x+.242*i,3.579+.211*j,.098,.225,.198,.072)
  }
  for(const x of [-15.819,-18.567]){
    side.add('glass',0x47524b,x,1.417,.084,1.924,1.538,.098)
    side.add('fanlight',0x49534d,x,2.157,.145,1.929,1.722,1)
    side.add('arch',grey,x,2.157,.16,2.016,1.889,.987)
    side.box(0xa89b87,x,.666,.205,2.116,.132,.321)
    side.box(grey,x,1.561,.173,.065,1.803,.056)
  }
  side.add('glass',0x45403b,-22.339,2.991,.093,1.64,2.611,.074)
  for(let i=0;i<7;i++)side.add('wood',0x674a38,-20.609-i*.221,.257+.236*i,.122,.242,.221,.092)
}

function garden(b:Batch,z:number,length:number,block:Block){
  const x=5.61
  b.box(white,x,.373,z,.475,.613,length)
  b.box(0x635749,x,.663,z,.41,.112,length-.099)
  for(let j=0;j<Math.floor(length/.435);j++)for(let k=0;k<3;k++){
    const stem=b.at(x,.896,z-length/2+.265+j*.435,k*2.066+j*.936)
    stem.add('blade',k%2?0x547646:0x73844c,.159,.016,0,.143,.682-.059*k,.184,0,-.713)
  }
  block(x,z,.475,length)
}

function parking(b:Batch,signs:Batch,block:Block){
  const half=hotelDepth/2
  b.add('terracotta',0xeeb687,7.155,-.137,-half,2.62,.454,hotelDepth+.124)
  b.box(0xd7cebb,2.826,-.204,-half,5.872,.459,hotelDepth)
  const side=b.at(0,0,0,-pi/2)
  const step=hotelDepth/3
  side.box(blue,-half,4.565,0,hotelDepth+.436,.714,.481)
  for(let i=0;i<=3;i++){
    const z=-i*step
    side.add('post',blue,z,2.982,0,.53,3.356,.53)
    side.add('post',0x999388,z,.546,0,.575,1.713,.575)
    for(const s of [-1,1]){
      if(i===0&&s===1||i===3&&s===-1)continue
      side.box(blue,z+s*.839,4.141,0,1.791,.329,.458,0,s*.337)
    }
    block(0,z,.511,.511)
    for(let j=0;j<(i<3?3:1);j++){
      const a=z-j*step/3
      b.box(white,4.271,4.848,a,11.59,.455,.286)
      b.box(grey,-.752,4.661,a,1.445,.134,.307)
      if(j===1)b.add('light',0xffebc1,7.167,4.608,a,1.063,.06,.391)
    }
  }
  screen(b,2.883,.02,.104,5.519)
  for(const x of [5.929,8.191]){
    const pot=b.at(x,0,-.618)
    pot.add('post',0xc0b4a3,0,.236,0,.413,.414,.413)
    pot.add('post',0xb5a690,0,.439,0,.47,.074,.47)
    for(let k=0;k<9;k++)pot.at(0,.511,0,k*2.398).add('blade',k%2?0x79904e:0x3e614e,.132,.269,0,.141,.68,.164,0,-.115-.072*k)
    block(x,-.618,.464,.464)
  }
  b.box(white,5.558,.647,.084,.301,1.177,.269)
  block(2.843,.104,5.826,.229)
  garden(b,-4.112,8.153,block)
  garden(b,-16.75,12.423,block)
  // The recessed entrance under the horizontal sign is directly
  // accessible along the tiled walk, including from the side street.
  b.box(0xf3d498,5.175,3.436,-hotelDepth+.127,9.321,.716,.23)
  signs.letters('HOTEL BANDEIRANTE',0x512f25,5.171,3.457,-hotelDepth+.245,8.95,.524)
  for(const x of [1.614,4.716]){
    b.add('window',0xb1b1a9,x,1.933,-hotelDepth+.063,2.227,1.543,.091)
    b.box(grey,x,1.881,-hotelDepth+.164,.095,1.615,.112)
    b.box(white,x,1.119,-hotelDepth+.117,2.468,.114,.274)
    b.add('disk',0x393736,x,4.433,-hotelDepth+.064,.752,.752,1)
    b.add('ring',grey,x,4.433,-hotelDepth+.102,.924,.924,.769)
  }
  // Vertical blue-on-white blade, attached to the corner column.
  const blade=signs.at(-.534,0,.219)
  blade.box(0x323d4d,0,3.026,0,.661,2.67,.196)
  for(const s of [-1,1]){
    const face=blade.at(0,3.026,s*.107,s>0?0:pi)
    face.box(white,0,0,0,.609,2.614,.053)
    for(const [i,letter] of (['HB','H','O','T','E','L'] as const).entries())
      face.letters(letter,ink,0,1.064-i*.403,.032,i?.367:.483,.395)
  }
  // The last section is enclosed at street level beyond reception.
  b.add('wall',white,8.262,2.361,-41.401,15.794,5.626,9.551)
  block(8.262,-41.401,15.794,9.551)
  for(let i=0;i<6;i++){
    const x=-26.993-i*3.221,d=i>3?-.27:0
    const bay=side.at(x,0,d)
    window(bay,0,2.073,1.795,2.201,true)
    bay.box(grey,0,3.618,.466,2.529,.197,.951)
  }
}

export function bandeirante(b:Batch,signs:Batch,block:Block){
  upper(b)
  shop(b,signs,block)
  parking(b,signs,block)
}

// Keep today's parked cars and their collisions together. They disappear
// on changing era while the sheltered path stays accessible either way.
export function hotelCars(b:Batch,walls:Walls,ground:Ground){
  const {east,south,yaw,world}=hotelFrame
  const court=b.at(east,ground(east,south),south,yaw)
  const paints=[0x424547,0x393c40,0xf7f2e2,0xabaeae,0xf2f4ed,0x767c80,0x393736,0xdddcd8,0xbabcb8]
  for(const [i,color] of paints.entries()){
    const z=-(i+.5)*hotelDepth/9,x=2.912+Math.sin(i*13.027)*.23
    const angle=pi/2+(i===2||i===7?pi:0)
    car(court.at(x,.043,z,angle),color,false)
    court.add('shade',0x23231f,x,.036,z,4.76,1,2.365)
    walls.add(...world(x,z),4.072,1.838,yaw)
  }
}
