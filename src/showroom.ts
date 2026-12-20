import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'
import {carton,fridge,freezer,stove,television} from './appliances'

const {frame:f,width}=streetFrame(-11100,2)
const {frame:cut,width:bevel}=streetFrame(-11100,1)
const side=streetFrame(-11100,0)
const right=width/2
const [left,notch]=f.local(...cut.world(-bevel/2,0))
const rear=f.local(...side.frame.world(-side.width/2,0))[1]
const blue=0x355582,navy=0x213657,red=0xc9393d,ochre=0xf3bd4a,cream=0xe8e3d8
const white=0xfff9e6,grey=0x504f50,steel=0x8e918f,black=0x242129
const sides=[-1,1],pi=Math.PI,counter=-13.539,level=.432
export const sideDoors=[-10.448,-6.543]

// One room behind all three openings. From the alley, a single
// sill leads to a short rise. Three deeper treads face the square.
export function showroomPoint(x:number,z:number){
  const [u,v]=f.local(x,z)
  if(v<counter||u>right-.076||cut.local(x,z)[1]>.221)return
  if(v>0){
    if(v>.996||Math.abs(u)>1.912)return
  }else if(u<left&&(left-u>.59||!sideDoors.some(q=>Math.abs(q-v)<1.317)))return
  return [u,v]
}

export function showroomFloor(x:number,z:number,ground:Ground){
  const [u,v]=f.local(x,z)
  // Blend around the inside corners as well as up each slope.
  const gap=Math.min(...sideDoors.map(q=>Math.abs(q-v)))
  const rise=Math.min(Math.max(0,(left+1.115-u)/1.705),Math.max(0,(1.614-gap)/.638))
  const a=Math.max(0,Math.min(1,Math.max(rise,v/.996)))
  return (ground(f.east,f.south)+level)*(1-a)+ground(x,z)*a
}

function billboard(b:Batch,w:number,h:number,front:boolean){
  const sign=b.at(0,0,0)
  sign.box(ochre,0,0,0,w,h,.129)
  const tooth=b.at(-w*.342,h*.078,.084)
  // An original tooth emblem in the same position as the painted motif.
  tooth.add('disk',0xffdb86,0,0,0,h*.572,h*.572,1)
  for(const s of sides){
    tooth.add('body',white,s*.059*h,.023*h,.035,h*.147,h*.219,.069,0,s*.231)
    tooth.add('body',white,s*.069*h,-h*.093,.041,h*.079,h*.162,.065,0,-s*.12)
  }
  tooth.add('arch',0x924131,0,h*.04,.078,h*.137,h*.075,.37,0,pi)
  const textX=front?w*.173:-w*.089,span=front?w*.573:w*.323
  sign.letters('HOSPITAL',red,textX,h*.293,.082,span,h*.287)
  sign.letters('DO DENTE',red,textX,h*.078,.082,span,h*.287)
  if(front){
    sign.letters('DENTISTAS',black,0,-h*.23,.082,w*.932,h*.322)
    sign.box(0xcd7029,0,-h*.418,.069,w*.893,.062,.043)
  }else{
    sign.letters('DENTISTAS',black,w*.268,0,.082,w*.413,h*.751)
    sign.box(0xce672a,textX,-h*.212,.069,span,.09,.043)
  }
  const n=front?4:6
  for(let i=0;i<n;i++){
    const x=((i+.5)/n-.5)*w
    sign.box(steel,x,h*.52,.382,.037,.039,1.027,0,0,-.372)
    sign.box(grey,x,h*.52+.19,.848,.274,.088,.169)
    sign.add('light',white,x,h*.52+.146,.843,.216,.047,.149)
  }
}

function trim(b:Batch,width:number,arc=false){
  b.box(blue,0,3.842,0,width,1.248,.115)
  b.box(red,0,4.542,.005,width,.421,.12)
  b.box(navy,0,3.214,.006,width,.091,.127)
  if(arc)return
  b.letters('CASAS',white,-width*.244,4.525,.077,width*.228,.351)
  b.letters('BAHIA',white,-width*.097,3.91,.077,width*.688,1.044)
  b.letters('446',white,width*.416,3.477,.077,.695,.365)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*width*.246
    b.box(steel,x,4.919,.361,.031,.04,1.123,0,0,-.451)
    b.box(black,x,5.145,.873,.243,.096,.263,0,0,-.348)
    b.add('light',white,x,5.091,.864,.21,.051,.184,0,0,-.348)
  }
}

// The building has a clipped corner. Only the projecting fascia
// describes a continuous quarter circle around that corner.
function canopy(b:Batch){
  const reach=1.945,rad=reach-notch,corner=b.at(-right,0,notch)
  const n=11,angle=pi/(2*n)
  for(let j=0;j<n;j++){
    const ray=corner.at(0,0,0,-(j+.5)*angle)
    const span=2*rad*Math.tan(angle/2)+.017
    trim(ray.at(0,0,rad),span,true)
    ray.box(cream,0,3.283,rad/2,span,.127,rad+.022)
  }
  trim(b.at(0,0,reach),width)
  b.box(cream,0,3.283,.87,width,.134,2.128)
  const len=6.228
  const side=b.at(left,0,notch-len/2,-pi/2)
  side.box(cream,0,3.283,.87,len,.134,2.128)
  trim(side.at(0,0,reach),len)
  for(const entry of [b,side])for(let i=0;i<4;i++){
    const x=(i-1.5)*1.36
    entry.add('light',white,x,3.199,1.017,.274,.046,.26)
    for(let j=0;j<7;j++)entry.box(0xc8c8c4,x+(j-3)*.196,3.212,.89,.014,.021,1.821)
  }
}

function cladding(b:Batch,w:number){
  b.add('wall',cream,0,1.557,0,w,3.874,.238)
  b.box(navy,0,.309,.136,w,1.029,.073)
  b.box(red,0,.969,.133,w,.292,.074)
}

function sideEntrance(b:Batch,walls:Walls,ground:Ground){
  // On Sica Pio the sequence from the corner is two open bays, then
  // two roller doors. The red stripe stays level across both shutters.
  const wall=b.at(left,0,0,-pi/2)
  const block=(q:number,d:number,u:number,w:number)=>walls.add(...f.world(left-u,q),w,d,f.yaw)
  const edge=(a:number,c:number)=>{
    const x=(a+c)/2
    cladding(wall.at(x,0,0),c-a)
    block(x,c-a,0,.238)
  }
  edge(rear,sideDoors[0]-1.275)
  edge(sideDoors[0]+1.275,sideDoors[1]-1.269)
  edge(sideDoors[1]+1.269,notch)
  for(const q of [-17.47,-14.201]){
    const shutter=wall.at(q,0,0)
    shutter.box(grey,0,1.477,.136,2.427,3.129,.079)
    for(let j=0;j<37;j++){
      const y=j*.081+.046
      shutter.box(y<.82?navy:y<1.1?red:cream,0,y,.201,2.339,.075,.066,0,0,.05)
    }
  }
  for(const q of sideDoors){
    const at=wall.at(q,0,0)
    at.box(cream,0,2.986,0,2.657,.579,.332)
    at.box(blue,0,2.896,.194,3.121,.644,.076)
    at.box(red,0,2.618,.237,3.121,.054,.032)
    at.letters('OFERTAS',white,0,2.937,.25,1.31,.347)
    const base=ground(...f.world(left-.59,q))-ground(f.east,f.south)
    const sill=(level-base)*.346+base
    at.box(navy,0,sill-.124,.295,2.567,.246,.59)
    at.add('marble',0xc3b8a2,0,level-.229,-(1.115-right-left)/2,2.567,.458,-right-left-1.115)
    const slope=Math.atan2(level-sill,1.115)
    at.add('marble',cream,0,(level+sill)/2-.051,-.558,2.558,.094,Math.hypot(level-sill,1.115),0,0,slope)
  }
  for(const [j,q] of [-11.992,-8.864,-8.058,-4.267,-3.52,-2.779].entries()){
    fridge(wall.at(q,.067,.591),j%2===1)
    block(q,.735,.591,.789)
  }
  freezer(wall.at(-13.327,.076,.614))
  block(-13.327,1.303,.612,.716)
}

function sideLedge(b:Batch,h:number){
  const len=notch-rear
  const wall=b.at(left,0,(notch+rear)/2,-pi/2)
  wall.add('wall',grey,0,(h+3.129)/2,0,len,h-3.089,.292)
  wall.box(white,0,3.293,.818,len,.168,1.769)
  wall.add('wall',0x595555,0,(h+4.893)/2,.469,len,h-4.832,.896)
  wall.box(steel,0,h,.462,len,.135,.948)
  for(let i=0;i<5;i++){
    const x=(i-2)*3.966
    wall.box(0x787979,x,h-1.261,.912,.073,2.47,.135)
    wall.add('window',0x454545,x,4.137,.134,2.113,1.183,.083)
    wall.add('light',white,x,3.204,.756,.142,.046,.538)
  }
  for(const x of [-6.118,-3.94,-2.634,1.374]){
    const fan=wall.at(x,3.967,1.083)
    fan.add('body',steel,0,0,0,.832,1.144,.718)
    fan.add('post',0x6b5545,0,.038,0,.735,1.098,.741)
    for(let k=-4;k<=4;k++)fan.add('post',alloy,0,k*.119,0,.743,.023,.749)
  }
  const pale=wall.at(-len/2+1.938,6.847,.942)
  pale.box(white,0,0,0,3.627,2.337,.094)
  pale.add('window',0x5b7180,.327,.079,.063,1.469,1.54,.068)
  for(let k=-2;k<=2;k++){
    const p=pale.at(k*.702,0,.119)
    p.box(steel,0,0,0,.032,2.345,.027)
    for(let j=-1;j<=1;j++)for(const s of sides)p.box(steel,0,j*.771,.021,1.036,.023,.024,0,s*.824)
  }
  billboard(wall.at(1.461,7.036,1.227),len-2.855,2.414,false)
}
const alloy=0xb1ada7

function streetEntrance(b:Batch,walls:Walls){
  const block=(x:number,z:number,w:number,d:number)=>walls.add(...f.world(x,z),w,d,f.yaw)
  const gap=1.889
  for(const s of sides){
    const x=s*(right+gap)/2
    cladding(b.at(x,0,0),right-gap)
    block(x,0,right-gap,.248)
  }
  b.add('wall',cream,0,3.162,0,gap*2,.461,.232)
  for(let i=0;i<3;i++){
    const y=level*(3-i)/3
    b.add('azulejo',cream,0,y-.101,(i+.5)*.332,2*gap,.202,.343)
    b.box(steel,0,y-.014,(i+1)*.332,2*gap,.029,.048)
  }
  fridge(b.at(-2.536,.061,.673))
  block(-2.536,.673,.732,.748)
  stove(b.at(-1.82,.094,1.024))
  block(-1.82,1.024,.588,.672)
  const stack=b.at(2.094,.046,.974,-.089)
  carton(stack)
  television(stack.at(0,.789,0),false)
  block(2.094,.974,1.433,.714)
}

function appliances(b:Batch,walls:Walls){
  const local=b.at(0,level,0)
  const block=(x:number,z:number,w:number,d:number)=>walls.add(...f.world(x,z),w,d,f.yaw)
  for(let j=0;j<7;j++){
    const q=-3.237-1.363*j-(j>=3?.335:0)
    const display=local.at(2.402,0,q,-pi/2)
    if(j<3){
      carton(display)
      television(display.at(0,.787,0),j!==1)
    }else{
      fridge(display,j===4||j===6)
      stove(display.at(.685,0,.033))
    }
  }
  block(2.422,-7.469,.809,9.549)
  for(let i=0;i<4;i++){
    const x=-1.748,q=-4.059-1.919*i
    const row=local.at(x,0,q)
    row.box(steel,0,.069,0,1.209,.146,1.609)
    television(row.at(0,.143,-.608,pi),false)
    if(i%2)television(row.at(0,.143,.608),true)
    row.box(blue,0,1.217,0,1.213,2.287,.083)
    row.letters('EM OFERTA',white,0,2.136,.053,.996,.303)
    for(const s of sides)row.add('light',white,0,2.276,s*.259,1.214,.079,.425)
    if(i%2===0){
      row.add('body',alloy,0,.662,.349,.719,1.044,.581)
      row.add('disk',black,0,.601,.645,.492,.492,1)
      row.add('disk',0x4e5d63,0,.601,.654,.414,.414,1)
      row.box(black,0,1.017,.644,.524,.126,.025)
    }
    block(x,q,1.22,1.633)
  }
  const desk=local.at(0,0,counter)
  desk.box(blue,0,.511,0,4.156,.998,.752)
  desk.box(white,0,1.031,0,4.268,.079,.833)
  desk.box(red,0,.815,.394,4.081,.117,.074)
  desk.letters('CAIXA',white,0,.474,.403,1.464,.412)
  for(const x of [-1.226,1.226]){
    desk.box(black,x,1.112,0,.312,.09,.317)
    desk.box(black,x,1.318,0,.07,.428,.06)
    desk.box(grey,x,1.474,0,.513,.296,.048)
  }
  block(.5*left+.5*right,counter-.248,right-left,1.244)
  desk.add('wall',cream,.5*left+.5*right,1.527,-1.01,right-left,3.38,.185)
  desk.box(blue,0,1.943,-.925,3.947,1.721,.098)
  desk.letters('CASAS',white,-.845,2.415,-.854,1.284,.37)
  desk.letters('BAHIA',white,0,1.769,-.854,3.097,.904)
}

export function showroom(batch:Batch,walls:Walls,ground:Ground,roof:number){
  const y=ground(f.east,f.south),height=roof-y
  const b=batch.at(f.east,y,f.south,f.yaw)
  const roomDepth=14.616
  const lintel=3.263
  // The shop has one level floor between the glazed corner, the
  // long lane wall and the full-height wall of the dental staircase.
  for(const [alt,d,color] of [[level-.229,.458,0xc3b8a2],[lintel,.149,cream]]){
    b.add('marble',color,0,alt,-roomDepth/2,width,d,roomDepth)
    // Leave a recess for both ramps. The ceiling continues uninterrupted.
    let start=-roomDepth
    for(const end of alt===lintel?[notch]:[...sideDoors.map(q=>q-1.275),notch]){
      b.add('marble',color,(left-right)/2,alt,(start+end)/2,-right-left,d,end-start)
      start=end+2.55
    }
    b.add('ramp',color,(left-right)/2,alt,notch/2,-right-left,-notch,d,0,0,pi/2)
  }
  b.add('wall',cream,right-.072,1.737,-roomDepth/2,.156,3.753,roomDepth)
  walls.add(...f.world(right-.072,-roomDepth/2),.156,roomDepth,f.yaw)
  const angle=batch.at(cut.east,y,cut.south,cut.yaw)
  angle.add('wall',grey,0,(height+3.267)/2,.008,bevel+.203,height-3.144,.338)
  angle.box(black,0,1.554,-.459,bevel+.065,3.162,.091)
  angle.box(navy,0,.163,0,bevel,.378,.465)
  for(const s of sides){
    const x=s*(bevel/2-.09)
    cladding(angle.at(x,0,0),.183)
  }
  for(let j=-5;j<=5;j++)angle.box(ochre,j*.147,.361,.139,.066,.035,.261,-.42)
  for(const h of [.416,1.397]){
    television(angle.at(0,h,-.104),h<1)
    angle.box(black,0,h-.017,-.081,1.772,.051,.376)
  }
  walls.add(cut.east,cut.south,bevel,.771,cut.yaw)
  const centre=streetFrame(-11100,3).width/2
  b.add('wall',grey,0,(height+3.122)/2,0,width+.069,height-3.057,.218)
  b.add('wall',grey,centre,(height+3.183)/2,.492,width+2*centre+.128,height-3.111,1.048)
  b.add('wall',grey,-right-.657,(height+3.191)/2,-.689,1.462,height-3.133,1.617)
  billboard(b.at(centre,7.416,1.204),width+2*centre-.313,4.348,true)
  sideEntrance(b,walls,ground)
  sideLedge(b,height)
  streetEntrance(b,walls)
  canopy(b)
  for(const s of sides)for(let i=0;i<10;i++){
    b.add('light',white,s*1.572,3.151,-.782-i*1.396,.882,.079,.152)
    if(i%2===0)b.add('light',white,s*.587,3.151,-.782-i*1.396,.736,.079,.146)
  }
  appliances(b,walls)
}

const tread=.287,number=18,rise=.172,landing=.467
export const stairsRise=number*rise
export const dentalSteps=(v:number)=>Math.max(0,Math.min(number,(landing*-1-v)/tread))*rise

export function dentalFront(b:Batch,w:number){
  b.add('wall',grey,0,3.953,.052,w+.094,2.879,.31)
  for(const s of sides){
    const post=b.at(s*(w/2-.146),1.326,.207)
    post.box(ochre,0,0,0,.351,2.544,.116)
    const letters=['D','E','N','T','I','S','T','A','S'] as const
    letters.forEach((letter,j)=>post.letters(letter,black,0,.85-j*.206,.068,.237,.228))
    post.box(grey,0,-1.237,0,.36,.296,.133)
  }
  const sign=b.at(.366,2.954,1.144,-pi/2)
  sign.box(black,0,0,0,1.794,1.147,.179)
  for(const s of sides){
    const face=sign.at(0,0,0,s<0?pi:0)
    face.box(ochre,0,0,.094,1.677,1.036,.044)
    face.letters('HOSPITAL',red,0,.311,.126,1.271,.226)
    face.letters('DO DENTE',red,0,.052,.126,1.585,.292)
    face.letters('DENTISTAS',black,0,-.241,.128,1.576,.248)
  }
  b.box(ochre,0,2.872,.441,w,.589,.864)
  b.letters('DENTISTAS',black,0,2.883,.89,w-.124,.279)
}

export function dentalStairs(b:Batch,desk:Batch,y:number){
  for(let i=0;i<number;i++){
    const h=(i+1)*rise,z=-landing-(i+.5)*tread
    b.add('marble',0xbca487,0,y+h/2-.042,z,1.363,h+.084,tread+.014)
    b.box(steel,0,y+h-.022,z+tread/2,.991,.046,.034)
  }
  const span=number*tread,top=-landing-span
  b.add('marble',cream,0,y+stairsRise-.146,top-1.402,1.363,.289,2.821)
  const rail=b.at(.544,y+.879,0)
  rail.add('post',0xada9a1,0,stairsRise/2,-landing-span/2,.045,
    Math.hypot(span,stairsRise)+.285,.045,0,0,-Math.atan2(span,stairsRise))
  for(let i=0;i<=number;i+=3)rail.add('post',steel,0,i*rise-.446,-landing-i*tread,.034,.922,.034)
  desk.box(red,0,.523,.334,1.229,.858,.079)
  desk.letters('RECEPÇÃO',white,0,.551,.393,.997,.233)
  desk.box(ochre,0,1.81,-.898,1.369,1.415,.107)
  desk.letters('HOSPITAL',red,0,1.913,-.831,1.22,.318)
  desk.letters('DO DENTE',red,0,1.606,-.831,1.229,.331)
  desk.box(black,.399,1.161,-.148,.078,.285,.075)
  desk.box(grey,.399,1.316,-.148,.373,.244,.093)
}
