import {Matrix4,type Group} from 'three'
import {Batch,type Materials} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'
import {rack} from './bras'
import {mannequin} from './tok'

type Block=(x:number,z:number,width:number,depth:number)=>void
const blue=0x2b487a,amber=0xe6a433,gold=0xffca44,ochre=0xd38b36
const dark=0x292d35,steel=0x939da0,white=0xfff9e9,ivory=0xe6ddd1
const red=0xc52b36,rose=0xe3b7c3,berry=0x993f5a,grey=0x585861
const pi=Math.PI,sides=[-1,1]

// The yellow canopy projects past the plain ochre lintel. Only the
// centre of the ribbed sheet carries a sign and the sloping blue strip.
export function pernambucanas(b:Batch,w:number,close:boolean){
  b.box(ochre,0,3.032,.064,w,.582,.163)
  b.box(amber,0,4.253,.992,w,2.246,1.949)
  b.box(ivory,0,3.116,.985,w,.097,1.962)
  b.box(ochre,0,5.391,.986,w,.069,1.989)
  if(close)for(let i=-42;i<=42;i++)b.box(0xde9932,i*w/86,4.247,1.967,.021,2.186,.027)
  const sign=b.at(0,4.167,2.037)
  sign.box(white,0,0,0,3.948,.89,.106)
  sign.box(gold,0,0,.056,3.869,.814,.052)
  sign.add('ramp',blue,0,.583,.016,3.934,.333,.119)
  sign.letters('PERNAMBUCANAS',blue,0,0,.091,3.713,.493)
  for(let i=-1;i<=1;i++){
    sign.box(dark,i*1.159,.846,.173,.027,.027,.682,0,0,-.265)
    sign.box(steel,i*1.159,.944,.504,.193,.06,.113)
    sign.add('light',white,i*1.159,.917,.516,.179,.038,.084)
  }
  for(const x of [-5.184,0,5.184]){
    b.box(ochre,x,1.444,.127,.685,2.822,.293)
    b.add('marble',steel,x,.078,.154,.691,.623,.316)
  }
  // Sale window at the southern end. Both openings to its left stay open.
  b.box(white,2.24,1.436,.092,.282,2.769,.204)
  b.box(white,4.773,1.436,.091,.256,2.769,.203)
  b.box(ivory,3.532,.069,.163,2.498,.416,.215)
  b.add('balcony',0xb2c0c4,3.513,1.547,.127,2.304,2.558,.037)
  b.box(dark,2.413,1.547,.081,.062,2.566,.167)
  b.box(white,.198,2.72,.651,.122,.427,1.063)
  b.box(gold,0,1.73,.287,.301,.394,.047)
  b.letters('436',dark,0,1.755,.317,.252,.197)
}

export function departmentRoom(b:Batch,table:Batch,block:Block,y:number){
  block(0,.071,.688,.431)
  block(3.491,.112,2.801,.248)
  block(3.491,-.529,2.69,1.087)
  const bay=b.at(3.502,y+.143,-.464)
  bay.box(ivory,0,-.096,0,2.687,.187,1.152)
  bay.box(red,-.29,1.357,-.487,1.732,2.162,.042)
  bay.letters('LIQUIDA',white,-.293,1.934,-.454,1.427,.355)
  mannequin(bay.at(.471,.028,-.031,-.139),0x282935,0x91919a,false)
  mannequin(bay.at(-.263,.028,.043,.224),ivory,0xd94a54,true)
  for(let i=0;i<2;i++){
    const plinth=bay.at(-.866+.846*i,0,.308)
    plinth.box(amber,0,.219,0,.423,.438,.336)
    plinth.box(white,0,.516,0,.339,.156,.262)
    plinth.box(blue,0,.654,0,.404,.116,.289)
  }
  for(const x of [-2.584,1.219])b.add('marble',0x474540,x,y+.008,-.321,x<0?4.347:1.684,.047,.718)
  for(const x of [-4.332,-1.028,.138,4.418])for(let j=0;j<3;j++){
    // Clothes hang on rails parallel to the aisle. Two rolling
    // racks near the front face out towards the street.
    const z=-2.156-j*2.135,turn=j===0&&x<0
    rack(b.at(x,y,z,turn?0:pi/2))
    block(x,z,turn?1.243:.662,turn?.689:1.236)
    if(turn)for(const s of sides)b.add('post',dark,x+s*.521,y+.047,z+.274,.093,.044,.093,0,0,pi/2)
  }
  for(const x of [-3.47,-.323,2.691]){
    for(let i=0;i<8;i++)b.add('light',white,x,2.761,-.66-.959*i,.109,.049,.118)
    table.box(dark,x,1.107,0,.186,.211,.061)
    table.box(grey,x,1.297,0,.523,.314,.121)
  }
  table.box(amber,0,.481,.315,10.122,.971,.068)
  table.letters('PERNAMBUCANAS',blue,0,.54,.355,3.47,.429)
  table.box(ivory,0,1.927,-.944,10.134,1.653,.132)
  table.letters('CAIXA',blue,0,2.067,-.863,1.963,.481)
}

// Red leaves last seen closed from the street. Swing them into the
// lobby as the player approaches from either side, including a fast
// sprint or a favourite restored in the doorway.
export function bankDoors(group:Group,materials:Materials,ground:Ground){
  const {frame}=streetFrame(-22504,0)
  const base=ground(frame.east,frame.south)+1.357
  const hinges=sides.map(s=>{
    const b=new Batch()
    const leaf=b.at(-s*.617,0,0)
    leaf.add('balcony',0x454745,0,0,0,1.225,2.318,.048)
    for(const p of sides){
      leaf.box(red,p*.557,0,0,.124,2.397,.119)
      leaf.box(red,0,p*1.123,0,1.237,.151,.121)
    }
    leaf.box(red,0,-.021,0,1.227,.243,.116)
    leaf.box(steel,-s*.464,0,.054,.089,.173,.074)
    dots(leaf.at(0,-.428,.057),.975,.421,.119,.035)
    const node=b.build(materials),[x,z]=frame.world(4.211+s*1.236,.138)
    node.name=s<0?'bankLeft':'bankRight'
    node.position.set(x,base,z)
    group.add(node)
    return {s,node}
  })
  return (x:number,z:number)=>{
    const [u,v]=frame.local(x,z)
    const d=(u-4.211)**2+v*v
    const t=Math.min(1,Math.max(0,(13.75-d)/9.87))
    const angle=t*t*(3-2*t)*pi/2
    for(const {s,node} of hinges)node.rotation.y=frame.yaw-angle*s
  }
}

function flowerBoxes(b:Batch){
  for(const [x,w,k] of [[-1.108,.806,0],[.023,.36,1],[.479,.227,2],[1.283,.236,3]]){
    const pot=b.at(x,.053,.427)
    pot.add('body',k===0?0xc8b399:0xb16a51,0,.118,0,w,.215,.271)
    pot.box(0x634e49,0,.209,0,w*.831,.059,.236)
    for(let j=-1;j<2;j++){
      const h=.387+.057*Math.sin(j+k)
      pot.add('post',0x45593c,j*.061,h,0,.013,.351,.016,0,-.269*j)
      pot.add('blade',0x58723c,j*.128,h+.217,0,.083,.211,.184,k,-.7*j)
      pot.add('blade',0x768449,j*.134,h+.073,.057,.163,.093,.093,.538*j,.663*j)
    }
  }
}

// Dotted vinyl wraps the two left windows and the low glass in
// the red leaves. The centre of the grey wall is solid.
function dots(b:Batch,w:number,h:number,step:number,r:number){
  const nx=Math.floor(w/step),ny=Math.floor(h/step)
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)
    b.add('disk',white,(i-nx/2+.5)*step,(j-ny/2+.5)*step,0,r,r,1)
}

function bank(b:Batch,w:number,close:boolean){
  b.add('wall',ivory,0,5.605,.028,w,5.436,.118)
  b.box(grey,0,1.458,.103,2.597,2.984,.172)
  b.box(grey,5.955,1.443,.104,.716,2.942,.167)
  b.box(grey,2.024,1.438,.11,1.658,2.928,.159)
  b.box(grey,-5.945,1.433,.109,.754,2.907,.164)
  b.box(grey,-.759,1.442,.124,1.249,2.93,.159)
  b.box(dark,0,2.79,.325,w,.174,.719)
  b.box(grey,0,3.508,.18,w,1.193,.399)
  const fascia=b.at(0,3.572,.403)
  fascia.box(red,0,0,0,w-.116,1.096,.131)
  fascia.box(white,0,-.556,.021,w-.074,.059,.146)
  fascia.letters('Santander',dark,2.821,-.032,.098,4.793,.831)
  fascia.letters('Santander',white,2.787,0,.126,4.792,.831)
  if(close){
    dots(fascia.at(-3.192,0,.079),5.7,.939,.159,.028)
    dots(fascia.at(5.789,0,.079),.681,.94,.159,.029)
  }
  for(let j=0;j<2;j++){
    const bay=b.at(-4.491+j*2.261,1.362,.137)
    bay.add('balcony',0x313e44,0,0,0,2.164,2.557,.051)
    for(let k=-1;k<=1;k++)bay.box(grey,k*1.129,0,.051,.092,2.583,.088)
    bay.box(grey,0,.016,.048,2.349,.127,.102)
    if(close)dots(bay.at(0,-.296,.083),2.127,.493,.117,.035)
  }
  b.letters('424',dark,2.218,2.201,.222,.411,.186)
  const door=b.at(4.211,1.357,.209)
  door.box(red,0,1.286,0,2.958,.215,.21)
  for(const s of sides){
    door.box(red,s*1.337,0,0,.169,2.553,.189)
  }
  flowerBoxes(b)
  b.box(0xe8ae34,4.211,.044,.519,.742,.018,.61)
  b.box(0xa05f45,4.211,.056,.525,.553,.014,.419)
}

function flags(b:Batch){
  for(const s of sides){
    const pole=b.at(s*2.185,0,1.755,s*.24)
    pole.add('post',dark,0,.126,0,.529,.146,.529)
    pole.add('post',steel,s*.122,1.283,0,.026,2.292,.027,0,-s*.114)
    for(const k of sides){
      const cloth=pole.at(s*.054,1.495,0,k<0?pi:0)
      cloth.box(rose,0,0,0,.331,1.889,.022,0,-k*s*.084)
      cloth.add('fanlight',rose,k*s*.079,.933,0,.333,.372,1,0,-k*s*.084)
      const print=cloth.at(0,0,.023)
      print.transform.multiply(new Matrix4().makeRotationZ(pi/2-k*s*.084))
      print.letters('PRECIOSA',berry,0,0,.021,1.435,.236)
    }
  }
}

function upper(b:Batch,w:number,door:boolean){
  b.add('wall',0xd6cbb7,0,5.393,.218,w+.012,5.314,.414)
  b.box(0xa89783,0,6.613,.471,w+.014,.489,.11)
  b.add('window',0x32373c,0,5.032,.456,w-.255,2.159,.09)
  b.box(ivory,0,3.891,.578,w,.214,.361)
  const n=door?1:3
  for(let i=0;i<=n;i++)b.box(steel,(i/n-.5)*(w-.234),5.047,.513,.091,2.219,.113)
  if(door){
    b.box(dark,0,1.411,.087,w,2.82,.115)
    b.box(white,0,3.288,.311,w,1.003,.61)
    b.add('window',0x292931,.378,1.415,.152,w-.939,2.488,.093)
    for(const x of [-1.099,-.481,1.151])b.box(steel,x,1.364,.209,.082,2.713,.1)
    for(let i=0;i<5;i++)b.box(steel,-.969+i*.115,1.346,.18,.034,2.543,.032)
    // Broken diagonals meet at the middle of the metal gate.
    for(const s of sides)for(let j=0;j<11;j++){
      const a=j*.307,lo=Math.max(0,a-2.418),hi=Math.min(.764,a)
      if(hi>lo)b.box(steel,.333+(lo+hi)*.5*s,.164+a-(lo+hi)*.5,.223,(hi-lo)*Math.SQRT2,.031,.039,0,-s*pi/4)
    }
    b.box(white,.391,1.734,.292,.941,.599,.074,0,.19)
    b.letters('ALUGA-SE',dark,.389,1.786,.347,.821,.183)
    b.letters('416',grey,.384,1.569,.347,.323,.158)
    return
  }
  b.box(rose,0,3.096,.297,w,.866,.59)
  b.box(white,0,3.437,.567,w,.739,.226)
  b.box(rose,0,2.928,.593,w,.271,.269)
  b.box(rose,0,2.636,.098,w,.151,.324)
  for(const s of sides)b.box(rose,s*(w/2-.261),1.321,.081,.548,2.727,.344)
  b.letters('420',berry,2.954,2.335,.265,.339,.136)
  flags(b)
}

export function bankBlock(b:Batch,edge:number,w:number,close:boolean){
  if(edge===0)bank(b,w,close)
  if(edge===1||edge===2)upper(b,w,edge===2)
}

function cosmetics(b:Batch,count:number){
  const tones=[0xb6324c,0xd78975,0x74566a,0xbf667c,0xf0cdb5,0xfc9063]
  for(let i=0;i<count;i++){
    const x=(i-count/2+.5)*.101,shade=tones[i%6]
    if(i%3){
      b.add('post',shade,x,.093,0,.084,.186,.082)
      b.add('post',i%2?steel:dark,x,.202,0,.061,.046,.061)
    }else{
      b.box(shade,x,.069,0,.091,.138,.096)
      b.box(white,x,.079,.048,.061,.081,.006)
    }
  }
}

function beauty(b:Batch,desk:Batch,block:Block,y:number){
  const store=b.at(0,y,0)
  desk.box(rose,0,.472,.334,5.456,.934,.079)
  desk.box(rose,0,1.919,-.877,5.488,1.588,.243)
  desk.letters('PRECIOSA',berry,0,1.982,-.737,3.521,.608)
  // The product island leaves a route down both sides.
  const stand=store.at(0,0,-2.465)
  stand.add('body',white,0,.461,0,1.104,.899,1.623)
  stand.box(rose,0,1.303,0,.949,.921,.946)
  for(let j=0;j<3;j++){
    const h=.957+j*.352
    stand.box(white,0,h,0,1.136,.054,1.492)
    cosmetics(stand.at(0,h+.027,.638),9)
  }
  for(const s of sides){
    block(2.185*s,1.755,.516,.516)
    const shelf=store.at(2.509*s,0,-3.746,-s*pi/2)
    shelf.box(0xecc2ab,0,1.059,-.106,6.908,2.119,.167)
    shelf.add('light',white,0,2.168,-.07,6.916,.092,.286)
    for(let k=0;k<5;k++){
      const h=.433+.333*k
      shelf.box(white,0,h,.09,6.891,.043,.347)
      for(let i=-3;i<4;i++){
        if(k%2!==0&&i===2*s)cosmetics(shelf.at(i*.946,h+.023,.14),8)
        else{
          const tone=[0xdb8066,0xb98588,0xc887a3,0xeeb7a1,0xe1bb94][(i+k+5)%5]
          shelf.box(tone,i*.946,h+.136,.113,.789,.218,.204)
          shelf.box(white,i*.946,h+.163,.226,.791,.047,.023)
        }
      }
    }
    block(2.424*s,-3.767,.582,6.918)
    for(let i=0;i<7;i++)store.add('light',white,s*1.259,2.47,-.743-i*.938,.106,.078,.114)
  }
  // Only the gold strip at the threshold crosses the line of sight.
  store.box(0xbaa476,0,.019,-.018,5.41,.034,.146)
  block(0,-2.458,1.105,1.627)
}

function branch(b:Batch,desk:Batch,block:Block,y:number){
  const lobby=b.at(0,y,0)
  for(const s of sides)block(4.211+s*1.197,-.424,.275,1.226)
  block(-.019,.423,3.018,.277)
  desk.box(red,0,.517,.335,11.931,.974,.096)
  desk.box(grey,0,1.774,-.915,11.868,1.484,.186)
  desk.letters('Santander',white,0,1.889,-.799,3.013,.587)
  for(let i=0;i<4;i++){
    const x=1.911*i-1.511
    desk.box(dark,x,1.122,0,.178,.217,.103)
    desk.box(grey,x,1.326,0,.531,.317,.083)
  }
  for(const x of [-5.087,-3.484,-1.882]){
    const unit=lobby.at(x,0,-3.887)
    unit.add('body',grey,0,.934,0,1.291,1.862,1.001)
    unit.box(dark,0,1.29,.465,.803,.578,.094)
    unit.add('light',0xa3d4d9,0,1.286,.525,.67,.443,.029)
    unit.box(steel,0,.874,.539,.891,.162,.307)
    unit.box(red,0,1.747,.513,1.234,.247,.087)
    unit.letters('CAIXA',white,0,1.735,.562,.569,.146)
    block(x,-3.868,1.29,1.228)
  }
  for(let j=0;j<2;j++){
    const row=lobby.at(.452,0,-2.181-j*1.964,pi)
    row.box(steel,0,.193,0,2.335,.078,.438)
    for(let i=0;i<3;i++){
      const x=(i-1)*.736
      row.add('body',red,x,.425,0,.716,.089,.534)
      row.add('body',red,x,.741,-.247,.715,.537,.104,0,0,-.117)
      row.box(steel,x,.189,0,.082,.377,.442)
    }
    block(.452,-2.181-j*1.964,2.334,.583)
  }
  for(let i=0;i<4;i++)b.add('light',white,(i-1.5)*2.597,2.659,-1.41,1.359,.053,.346)
}

export function branchRoom(b:Batch,desk:Batch,block:Block,y:number,edge:number){
  if(edge===0)branch(b,desk,block,y)
  else beauty(b,desk,block,y)
}
