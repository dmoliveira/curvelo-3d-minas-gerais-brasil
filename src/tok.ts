import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {frontage,streetFrame} from './placement'
import {rack} from './bras'

const cream=0xf8f4e9,stone=0xc8c1b6,iron=0x717270,dark=0x2c2a2b,bronze=0x705349
const grey=0x545756,blue=0x2755ae,lime=0xb6d742,orange=0xed733a
const pi=Math.PI,sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

export function mannequin(b:Batch,shirt:number,skirt:number,dress:boolean){
  const porcelain=0xf2eadb
  b.add('ball',porcelain,0,1.652,0,.169,.231,.199)
  b.add('post',porcelain,0,1.493,0,.085,.168,.086)
  b.add('body',shirt,0,1.274,0,.358,.472,.214)
  b.add('trunk',shirt,0,1.156,0,.327,.355,.173)
  b.add('body',skirt,0,.977,0,.351,.161,.218)
  for(const s of sides){
    b.add('post',shirt,.211*s,1.359,0,.112,.231,.111,0,.354*s)
    b.add('post',porcelain,.263*s,1.11,.019,.074,.346,.074,0,.181*s,.053)
    b.add('ball',porcelain,.286*s,.891,.051,.069,.141,.087)
    b.add('post',dress?porcelain:skirt,s*.085,.716,0,.133,.492,.131,0,.087*s)
    b.add('post',dress?porcelain:skirt,s*.121,.264,.016,.091,.466,.099,0,.065*s,-.082)
    b.add('body',porcelain,s*.124,.059,.088,.109,.103,.198)
  }
  if(dress)b.add('trunk',skirt,0,.679,0,.563,.737,.393)
}

function entryGate(b:Batch,w:number,height:number){
  b.box(dark,0,height/2-.136,.116,w,height+.317,.171)
  for(const s of sides)b.box(iron,(w/2-.035)*s,height/2,.23,.069,height,.047)
  for(let i=0;i<6;i++){
    const y=(i+.5)*height/6
    for(const s of sides)b.box(iron,0,y,.23,.031,Math.hypot(w,height/6),.041,0,s*Math.atan(w*6/height))
  }
  b.box(iron,0,height-.007,.23,w,.091,.066)
  b.box(stone,0,.135,.273,w,.339,.216)
}

function adjacentWindows(b:Batch,x:number,y:number,width:number,grille=false){
  b.box(stone,x,y,.064,width+.219,1.686,.224)
  b.add('window',0x78827f,x,y,.167,width,1.491,.081)
  for(const s of [-1,0,1])b.box(cream,x+s*width*.254,y,.231,.05,1.466,.058)
  if(grille){
    for(let j=-5;j<=5;j++)b.box(iron,x+j*width*.092,y,.257,.022,1.484,.032)
    for(const s of sides)b.box(iron,x,y+s*.493,.26,width,.026,.032)
  }
  b.box(cream,x,y-.849,.262,width+.241,.104,.387)
}

function juliet(b:Batch,close:boolean){
  b.box(stone,0,1.153,.51,1.251,2.291,.262)
  b.add('glass',0x879591,0,1.122,.681,1.06,2.122,.145)
  for(const s of [-1,0,1])b.box(cream,s*.524,1.166,.771,.056,2.134,.128)
  b.box(cream,0,0,.843,2.159,.185,1.347)
  b.box(bronze,0,-.098,1.512,2.194,.096,.077)
  for(const s of sides){
    b.box(iron,.992*s,.552,1.14,.048,1.007,.047)
    b.box(iron,.992*s,1.054,1.093,.059,.064,.842)
  }
  b.box(iron,0,1.062,1.502,2.06,.062,.059)
  if(!close)return
  for(let j=-7;j<=7;j++){
    const post=b.at(.141*j,0,1.512)
    post.box(0xe2e1d0,0,.351,.016,.023,.568,.027,0,0,.09)
    post.box(0xe2e1d0,0,.822,.019,.023,.469,.027,0,0,-.094)
  }
}

// The upper floors continue over three businesses and two stairways.
// Align the bands in one frame instead of following the ground slope.
const left=streetFrame(-19102,0),right=streetFrame(-19102,4)
const a=left.frame.world(-left.width/2,0),c=right.frame.world(right.width/2,0)
const row=frontage(a,c,0)
const span=Math.hypot(c[0]-a[0],c[1]-a[1])
function apartment(wall:Batch,h:number,ground:Ground,close:boolean){
  const lift=ground(row.east,row.south)-wall.transform.elements[13]
  const [x,z]=left.frame.local(row.east,row.south)
  const b=wall.at(x,lift,z,row.yaw-left.frame.yaw)
  const top=h-lift
  b.box(cream,0,(top+4.152)/2,.077,span,top-4.152,.233)
  b.box(cream,0,4.339,.557,span,.397,1.414)
  b.box(iron,0,4.149,1.176,span,.059,.183)
  for(const [n,y] of [4.47,7.804].entries()){
    for(const [x,w] of [[-8.05,1.641],[-.076,3.569],[8.127,1.761]])
      adjacentWindows(b,x,y+1.679,w,n===0&&close)
    b.box(bronze,0,y+3.184,.217,span,.135,.844)
    b.box(cream,0,y+3.317,.171,span,.193,.821)
    for(const x of [-4.573,4.629]){
      b.box(cream,x,y+1.604,.304,5.239,3.32,.643)
      b.box(bronze,x,y+3.162,.521,5.377,.134,.994)
      b.box(cream,x,y+3.318,.526,5.337,.187,.969)
      juliet(b.at(x,y,0),close)
      if(n===1&&x>0){
        b.add('body',stone,x+1.817,y+1.581,.804,.891,.488,.465)
        for(let j=-3;j<=3;j++)b.box(iron,x+1.817,y+1.581+j*.051,1.048,.716,.016,.019)
      }
    }
  }
  b.box(cream,0,top-.14,.158,span,.408,.439)
  for(const x of [-4.573,4.629]){
    b.box(cream,x,top-.181,.451,5.311,.581,1.106)
    b.box(cream,x,top-.132,.948,2.621,.553,1.166)
    b.box(bronze,x,top-.414,1.483,2.657,.074,.119)
  }
}

export function tokBlock(b:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  b.box(grey,0,3.652,.159,w+.044,1.331,.362)
  b.add('glass',0x484d4e,0,3.649,.355,w-.286,.812,.073)
  for(let j=-3;j<=3;j++)b.box(0x7b7b79,j*(w-.25)/7,3.66,.401,.042,.811,.042)
  if(edge===0){
    apartment(b,h,ground,close)
    // The shop name is hidden by the awning. Leave it unlabelled.
    b.box(0x214575,0,1.321,.124,w,3.438,.304)
    b.add('glass',0x373437,.075,1.28,.284,w-.32,2.544,.084)
    for(let i=0;i<3;i++){
      const u=-2.256+.819*i
      b.add('wood',0x946743,u,.86,.408,.768,1.832,.115)
      for(let j=0;j<10;j++)b.box(0x643d2a,u,.134+j*.158,.484,.722,.056,.032)
    }
    for(const s of sides)b.box(0x245892,s*.112,1.224,.449,.099,2.934,.27)
    mannequin(b.at(1.872,.126,.522),0xcdb494,0xc69679,true)
    mannequin(b.at(1.239,.114,.571),0xc28197,0x865e77,true)
    b.box(blue,0,3.13,.858,w-.039,2.013,.078,0,0,-.498)
    b.box(0x2950a6,0,2.158,1.348,w,.382,.079)
    for(let j=0;j<28;j++)b.add('fanlight',0x345db3,w*((j+.5)/28-.5),1.983,1.354,w/28,.179,1,0,pi)
  }else if(edge===1||edge===4){
    entryGate(b,w-.156,2.958)
    if(edge===4){
      b.box(grey,-.659,1.39,.249,.395,3.348,.371)
      b.letters('579',cream,-.667,2.543,.446,.358,.205)
    }
  }else if(edge===2){
    b.box(dark,0,3.185,.472,w+.033,.584,.304)
    b.letters('TOK FINAL',0xd9be83,0,3.218,.648,3.947,.432)
    b.box(0x343633,-1.061,1.517,.192,2.888,3.121,.318)
    b.box(cream,-1.065,.143,.404,2.867,.227,.47)
    for(let j=0;j<4;j++){
      const figure=b.at(-2.068+j*.673,.261,.399,.124*j-.137)
      mannequin(figure,[0xf4ebca,0x39424a,0xe0ded0,0x447897][j],[0x6c747c,0x414c55,0x96687b,0x598193][j],j%2===0)
    }
    b.add('balcony',0xb5c4bd,-1.057,1.562,.686,2.865,2.581,.02)
    b.box(stone,2.496,1.412,.252,.226,3.178,.26)
    b.letters('577',dark,2.496,2.478,.404,.212,.143)
  }else if(edge===3){
    for(const s of sides)b.box(grey,s*(w/2-.141),1.346,.164,.282,3.298,.241)
  }
}

// The low house has two grilles in independent shallow arches and
// a stepped tile eave above a much more recent shop sign.
export function rotaFront(b:Batch,w:number,h:number,close:boolean){
  b.box(cream,0,(h+4.127)/2,.12,w,h-4.127,.312)
  for(const s of sides){
    const x=1.746*s
    b.add('glass',0x515856,x,5.412,.314,1.83,1.294,.118)
    b.add('fanlight',0x515856,x,6.046,.359,1.83,.886,1)
    b.add('arch',stone,x,6.04,.395,2.013,1.143,1.339)
    b.box(cream,x,4.764,.339,2.049,.118,.494)
    const y=s>0?6.923:7.475
    b.add('roof',0xffcfa8,x,y,.342,w*.519,.159,1.398,0,0,.281)
    if(close){
      for(let j=0;j<17;j++)b.add('post',0xa6694d,x+(j-8)*.221,y-.195,1.031,.159,.22,.158,0,0,pi/2+.281)
      for(let j=-4;j<=4;j++)b.box(cream,x+j*.201,5.531,.443,.027,1.584,.041)
      for(const j of [-1,0,1])b.add('ring',0xd3d5cb,x+j*.534,5.577,.476,.512,.619,.36)
    }
  }
  b.box(lime,0,3.764,.412,w,1.664,.993)
  b.box(0x718c2f,0,2.946,.493,w,.113,1.094)
  b.letters('Rota do Corpo',dark,.436,3.976,.972,w-.973,.887)
  b.letters('Atacado & Varejo',dark,1.262,3.348,.972,3.318,.359)
  b.add('ring',dark,-2.883,3.831,.943,1.064,1.07,.974)
  b.box(lime,-2.827,1.361,.108,1.818,3.307,.326)
  b.box(lime,3.442,1.397,.115,.461,3.329,.307)
  entryGate(b.at(-2.762,0,.209),1.047,2.74)
}

export function fashion(b:Batch,table:Batch,block:Block,rota:boolean){
  if(rota){
    for(const s of sides){
      const x=s*1.627
      b.box(cream,x,.169,.083,1.387,.156,.991)
      block(x,.133,1.388,1.055)
      mannequin(b.at(x-.329,.216,.039),s<0?0x667e4f:0xf5ead4,0x485867,s>0)
      mannequin(b.at(x+.329,.21,.057),s<0?0x374b49:0x354231,s<0?0x314568:0x9a4b44,false)
      for(let i=0;i<2;i++){
        const z=-1.694-1.452*i
        rack(b.at(1.908*s,.093,z,pi/2))
        block(1.908*s,z,.661,1.264)
      }
    }
    table.box(lime,0,.574,.325,4.563,.769,.114)
    table.letters('Rota do Corpo',dark,0,.602,.394,2.792,.467)
  }else{
    block(-2.492,.375,2.868,.611)
    table.box(dark,0,.544,.324,1.647,.844,.094)
    table.letters('TOK FINAL',cream,0,.576,.389,1.317,.32)
    for(let i=0;i<2;i++){
      rack(b.at(-.703,.142,-1.269-1.497*i,pi/2))
      block(-.76,-1.269-1.497*i,.304,1.219)
    }
  }
}

export function empadas(b:Batch,table:Batch,block:Block){
  const counter=b.at(1.445,.105,-1.366)
  counter.add('body',orange,0,.474,0,.669,.951,2.546)
  counter.box(cream,0,.982,0,.686,.061,2.609)
  block(1.445,-1.366,.687,2.61)
  for(const y of [1.083,1.317]){
    counter.box(0xaba493,0,y,0,.64,.041,2.372)
    for(let j=0;j<9;j++)for(const s of sides){
      const pie=counter.at(.154*s,y+.044,j*.236-.934)
      pie.add('trunk',0xbb742e,0,.014,0,.184,.103,.184)
      pie.add('ball',j%2?0xf4bd55:0xe99f4d,0,.072,0,.201,.071,.201)
    }
  }
  counter.add('balcony',0xbdd0cf,-.325,1.321,0,.039,.614,2.442)
  counter.box(iron,0,1.61,0,.674,.047,2.446)
  const flag=b.at(1.537,0,.615,-.377)
  flag.box(dark,0,.064,0,.617,.11,.406)
  flag.box(0xffcc59,0,1.048,0,.612,1.921,.029)
  flag.add('ball',0xc23924,0,1.172,0,.579,1.468,.047)
  flag.at(0,1.167,.042,0).letters('Empadas',cream,0,0,.009,.556,.238)
  block(1.537,.615,.654,.412)
  table.box(orange,0,.565,.318,3.49,.806,.093)
  table.letters('Delícias da Empada',cream,-.556,.608,.384,1.909,.297)
  for(const x of [-.913,.057,.981]){
    const pie=b.at(x,1.933,-4.119)
    pie.box(bronze,0,0,0,.868,1.142,.083)
    pie.box(0xebaf65,0,0,.068,.758,1.027,.064)
    pie.add('disk',cream,0,.074,.102,.633,.634,1)
    pie.add('trunk',0xd48332,0,.066,.138,.52,.117,.519,0,0,pi/2)
    pie.add('ball',0xf0ad4c,0,.09,.194,.439,.422,.159)
    for(let j=-1;j<2;j++)pie.box(cream,0,-.31+.031*j,.109,.423,.014,.012)
  }
  for(const z of [-.651,-1.838]){
    const stool=b.at(-1.307,.101,z)
    stool.add('post',bronze,0,.346,0,.063,.649,.063)
    stool.add('post',0x945734,0,.659,0,.429,.065,.429)
    stool.add('post',iron,0,.019,0,.385,.05,.385)
    block(-1.307,z,.441,.441)
  }
}
