import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {forecourts} from './forecourts'
import {car} from './motor'

const green=0x176842,gold=0xebae38,white=0xf7f3e9,cement=0xa4a291,blue=0x234684
const black=0x283136,coal=0x40464e,chrome=0xb5b4ac,ink=0x212429
const pi=Math.PI,sides=[-1,1]

function pump(b:Batch,back:boolean){
  b.add('body',green,0,.668,0,1.018,1.098,.672)
  b.box(white,0,1.472,0,1.054,.786,.681)
  b.box(0x72786f,0,1.895,0,1.078,.072,.718)
  for(const s of sides){
    const face=b.at(0,0,0,s<0?pi:0)
    face.box(black,0,1.512,.351,.816,.408,.042)
    for(let j=0;j<3;j++)face.box(0x90b8a0,-.107,1.62-j*.105,.379,.46,.073,.024)
    face.letters(back?'E':'G',s===1?gold:white,.293,1.502,.388,.145,.231)
    for(let i=-2;i<3;i++)face.box(i<1?chrome:gold,i*.135,1.201,.358,.092,.078,.042)
    // U-shaped hose returns to the nozzle on the flank.
    face.box(ink,.574,1.148,.136,.054,1.152,.042)
    face.box(ink,.808,.916,.146,.049,.69,.041)
    face.box(ink,.798,1.355,.153,.052,.363,.075,0,.168)
    face.box(green,.768,1.398,.185,.085,.251,.082,0,.251)
    face.box(black,.647,1.54,.154,.232,.046,.038,0,-.258)
    for(let j=0;j<7;j++){
      const a=(j+.5)*pi/7
      face.box(ink,.69+.119*Math.cos(a),.573-.163*Math.sin(a),.139,.049,.084,.046,0,-a)
    }
  }
}

export function petrolCanopy(batch:Batch,walls:Walls,ground:Ground,site:typeof forecourts[number],close:boolean){
  const {x,z,yaw,length,width,world,islands}=site
  const b=batch.at(x,0,z,yaw)
  const h=Math.max(...site.corners.map(([u,v])=>ground(u,v)))+5.736
  b.box(0xc2c3b6,0,h-.389,0,length,.703,width)
  b.box(0x87867f,0,h-.014,0,length-.14,.082,width-.14)
  function band(side:Batch,w:number){
    side.box(green,-.249*w,0,.018,.505*w,.721,.089)
    side.box(gold,.136*w,0,.018,.272*w,.721,.091)
    side.box(white,.386*w,0,.018,.228*w,.721,.093)
    side.box(white,0,-.382,.018,w,.055,.098)
    side.letters('PETROBRAS',green,.385*w,.003,.078,w*.22,Math.min(.476,.034*w))
    if(!close)return
    for(let j=-5;j<=5;j++){
      const span=.102+j*.014
      side.box(gold,j*.213-.958,0,.078,span,.722,.024)
      side.box(white,j*.162+w*.262-.619,0,.078,span*.787,.722,.026)
    }
  }
  for(const s of sides){
    band(b.at(0,h-.374,s*width/2,s>0?0:pi),length)
    band(b.at(s*length/2,h-.374,0,s*pi/2),width)
  }
  if(close)for(let j=-15;j<=15;j++)b.box(chrome,0,h-.744,j*.279,length-.112,.016,.029)
  for(const [i,u] of islands.entries()){
    const [px,pz]=world(u,0),level=ground(px,pz),post=b.at(u,level,0),top=h-level-.739
    // Long axes of the three islands run parallel with the canopy.
    // Both driving aisles stay open on the sides facing the two streets.
    walls.add(px,pz,3.524,1.183,yaw)
    post.add('body',0x696762,0,-.059,0,3.528,.416,1.187)
    post.box(white,0,top/2,0,.502,top,.667)
    post.box(green,0,.648,0,.528,1.162,.687)
    for(const s of sides){
      const side=post.at(0,0,0,s>0?0:pi)
      side.box(white,0,3.533,.496,1.587,.625,.353)
      side.box(green,0,3.581,.692,1.58,.264,.046)
      side.letters('LUBRAX',white,0,3.578,.729,1.179,.292)
      side.box(gold,0,3.378,.696,1.581,.042,.063)
      side.add('light',white,0,top-.042,2.751,.949,.073,.541)
      side.add('post',green,1.589,.428,0,.116,.619,.116)
      if(close)pump(side.at(1.021,0,0),i===1)
      else side.box(white,1.021,.975,0,.984,1.69,.617)
    }
  }
}

function balcony(b:Batch,w:number,palm:boolean){
  const rail=b.at(0,4.704,.285)
  rail.box(coal,0,0,0,w,.213,.621)
  for(let j=0;j<4;j++)rail.box(0x757473,0,.208+j*.232,.271,w,.039,.058)
  for(const x of [0,-w/2,w/2])rail.box(coal,x,.482,.268,.049,.914,.057)
  rail.box(black,-.542,.318,-.061,1.062,.472,.545)
  const shrub=rail.at(-.542,.584,-.088)
  for(let j=0;j<11;j++){
    const u=shrub.at(0,0,0,j*2.41)
    if(palm)u.add('frond',j%3?0x476740:0x719047,0,.852,0,.32,.27,.419,0,.163*j)
    else u.add('leaf',j%2?0x526535:0x92a667,.213,.156,0,.756,.651,1)
  }
  if(palm)shrub.add('trunk',0x85765b,0,.374,0,.168,.893,.152)
}

// The service bays are visible through the shutters. The public
// doorway is the one marked Administração at the end of this row.
export function workBay(face:Batch,w:number,h:number,wash:boolean,close:boolean,walls:Walls,angle:number){
  const b=wash?face.at(0,0,2.492):face
  if(wash)walls.add(b.transform.elements[12],b.transform.elements[14],w,.181,angle)
  const width=w-.789,depth=4.983
  for(const s of sides){
    b.box(!wash&&s>0?green:coal,s*(w/2-.209),1.993,.022,.428,4.413,.488)
    b.box(0x414649,s*(w/2-.121),1.755,-depth/2,.232,4.053,depth)
  }
  b.box(coal,0,3.979,-.04,w+.015,1.479,.409)
  b.box(black,0,1.614,-depth,w,3.777,.193)
  b.box(cement,0,-.104,-depth/2,w,.267,depth+.181)
  b.box(coal,0,3.264,-depth/2,w,.165,depth+.116)
  b.add('light',white,0,3.171,-2.621,2.348,.018,.117)
  if(wash){
    b.box(blue,0,3.637,.184,width,.613,.098)
    b.letters('LAVAMANIA',white,0,3.64,.247,width*.711,.486)
    for(let i=-2;i<=2;i++)b.box(0x263231,i*.547,1.323,-4.852,.396,2.585,.104)
  }else{
    b.box(gold,0,4.217,.218,w+.023,.118,.074)
    b.letters('LUBRAX',0x4ca16c,-.373,4.464,.227,2.342,.501)
    const cross=b.at(1.151,4.473,.281)
    for(const a of [0,pi/2])cross.box(gold,0,0,0,.118,.618,.093,0,a-.14)
    b.letters('TROCA DE ÓLEO',white,0,3.583,.214,2.533,.357)
    car(b.at(.141,.039,-2.537,pi),0x8f9292,false)
    for(const s of sides)b.box(0xf2be38,1.227*s,.066,-1.992,.069,.014,4.213)
  }
  for(const u of [-.359,.359]){
    const cone=b.at(width*u,.015,-.214)
    cone.box(0xcc5935,0,.066,0,.311,.058,.326)
    cone.add('spire',0xec612b,0,.341,0,.322,.581,.322)
    cone.add('post',white,0,.331,0,.187,.089,.188)
  }
  if(!wash){
    b.add('wall',coal,0,(h+4.659)/2,-.01,w,h-4.595,.177)
    b.add('window',0x6f7071,0,5.727,.081,w-.46,1.671,.116)
    b.box(0xe0e5db,0,h-.047,.088,w+.092,.127,.371)
  }else{
    face.add('wall',coal,0,(h+4.687)/2,-.031,w,h-4.641,.137)
    face.box(0xe2e4d6,0,h-.072,.105,w,.132,.334)
    face.box(coal,0,4.644,1.304,w,.131,2.668)
    face.add('window',0x66686e,.107,5.686,.096,w-1.097,1.514,.147)
    for(const s of sides){
      const side=face.at(s*w/2,0,1.241,s*pi/2)
      side.box(coal,0,2.139,0,2.563,5.009,.182)
      side.box(blue,0,3.69,.167,2.44,.687,.191)
      side.letters('LAVAMANIA',white,0,3.702,.272,2.218,.508)
      side.add('glass',0x324040,0,1.661,.142,2.114,2.91,.137)
      if(close)for(let i=0;i<9;i++){
        const d=.701+.183*(i%3)
        side.add('ring',chrome,.532*Math.sin(i*2.834),.602+i*.243,.213,d,d,.239)
      }
      const m=side.transform.elements
      walls.add(m[12],m[14],.187,2.572,angle)
    }
  }
  if(close)balcony(b,w,!wash)
}

export function serviceWingFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===3){
    b.box(green,0,3.034,.168,w-.011,.768,.204)
    b.letters('ADMINISTRAÇÃO',white,0,3.031,.279,w-.293,.422)
    b.add('glass',0x594f41,0,5.618,.112,w-.227,1.686,.096)
    b.box(0xe0e5db,0,h-.082,.077,w+.047,.133,.287)
    if(close){
      b.box(0xd4cdb7,-.962,5.967,.374,.993,.634,.486)
      b.add('disk',ink,-.968,5.96,.626,.515,.515,1)
      for(let j=-3;j<=3;j++)b.box(chrome,-.968,5.96+j*.078,.634,.528,.026,.047)
    }
  }else if(edge===4){
    b.box(white,0,1.853,.053,w,3.996,.182)
    b.box(green,0,2.322,.164,w,.556,.087)
    b.letters('Posto São Geraldo',white,0,2.328,.218,4.248,.492)
  }
}

export function stationOffice(b:Batch,desk:Batch){
  desk.box(green,0,.467,.336,2.638,.746,.058)
  desk.letters('Posto São Geraldo',white,0,.48,.379,2.577,.487)
  desk.box(ink,-.583,1.31,.037,.798,.493,.117)
  desk.box(black,-.583,1.148,.009,.105,.172,.087)
  for(let i=0;i<6;i++){
    const paper=desk.at(.563,1.073+i*.043,.063,i*.107)
    paper.box(i%2?white:0x899386,0,0,0,.499,.042,.334)
  }
  for(const s of sides){
    b.add('balcony',0x6d9aab,s*1.01,1.279,.061,.641,2.46,.071)
    b.box(chrome,s*.679,1.28,.086,.065,2.48,.105)
  }
}
