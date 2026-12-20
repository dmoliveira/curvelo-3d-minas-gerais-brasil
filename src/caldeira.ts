import type {Batch} from './kit'

const cream=0xf3ede1,white=0xfff9e9,grey=0x9c9b96,iron=0x58585a,dark=0x292934
const blue=0x213657,red=0xc9393d,sand=0xe5c096,rose=0xe0ac9e
const sides=[-1,1]

// The openings in the grille are clipped at the edges instead of
// running the mesh through the reveals or the next window.
function diamonds(b:Batch,w:number,h:number){
  b.box(grey,0,h/2,0,w+.037,.047,.057)
  b.box(grey,0,-h/2,0,w+.037,.047,.057)
  const count=Math.ceil(w/.461),pitch=w/count
  for(let i=0;i<=count;i++)b.box(white,-w/2+i*pitch,0,0,.022,h,.033)
  for(let i=1;i<h/pitch;i++)b.box(white,0,i*pitch-h/2,.011,w,.021,.025)
  for(const sign of sides)for(let i=1;i*pitch<w+h;i++){
    const a=i*pitch,start=Math.max(0,a-h),end=Math.min(w,a)
    const mid=(start+end)/2
    b.box(cream,sign*(mid-w/2),a-mid-h/2,.022,(end-start)*Math.SQRT2,.013,.026,0,-sign*Math.PI/4)
  }
}

function unit(b:Batch){
  b.add('body',grey,0,0,0,.779,.576,.593)
  b.box(cream,0,0,.281,.763,.536,.09)
  b.add('disk',iron,-.095,0,.331,.448,.449,1)
  b.add('disk',grey,-.095,0,.337,.092,.092,1)
  for(let i=-3;i<=3;i++)b.box(0x747679,-.095,i*.053,.339,.446,.012,.018)
  for(const x of sides)b.box(iron,x*.243,-.31,0,.054,.049,.674)
}

function windowBay(b:Batch,w:number,small:boolean,close:boolean){
  const h=small?.626:1.909,y=(1.909-h)/2
  b.box(cream,0,y,.072,w+.101,h+.127,.12)
  b.add('window',small?0x303035:0x626873,0,y,.152,w,h,.043)
  for(let i=-1;i<2;i++)b.box(grey,i*w/4,y,.198,.036,h,.062)
  b.box(grey,0,.567,.176,w,.033,.088)
  if(!small){
    b.box(dark,0,-.129,.213,w*.243,1.171,.037)
    b.add('glass',0x708388,w*.253,-.168,.196,w*.223,1.12,.067,0,0,-.206)
  }
  if(close)diamonds(b.at(0,0,.415),w+.096,2.134)
}

function vent(b:Batch,w:number,vertical:boolean){
  b.add('window',dark,0,0,.119,w,.627,.142)
  for(let j=-5;j<=5;j++)b.box(grey,j*w/11,0,.204,.021,.671,.033)
  if(vertical)for(const s of sides)b.box(iron,0,s*.128,.216,w+.021,.029,.032)
}

function paint(b:Batch,w:number){
  b.add('wall',cream,0,1.514,.123,w,3.843,.179)
  b.box(blue,0,.309,.232,w,1.029,.068)
  b.box(red,0,.969,.232,w,.292,.069)
}

function ledge(b:Batch,w:number){
  b.add('wall',cream,0,3.271,.863,w+.019,.129,1.768)
  b.box(grey,0,3.278,1.766,w,.112,.07)
  for(let i=0;i<Math.ceil(w/2.5);i++){
    const x=w*((i+.5)/Math.ceil(w/2.5)-.5)
    b.box(iron,x,3.188,.802,.153,.044,.557)
    b.add('light',white,x,3.157,.802,.121,.026,.519)
  }
}

function sign(b:Batch,w:number){
  b.box(white,0,0,0,w+.029,w*.403,.126)
  b.box(dark,0,0,.067,w,w*.386,.057)
  b.letters('CONTABILIDADE',white,w*.073,w*.104,.106,w*.704,w*.094)
  b.letters('CALDEIRA',white,w*.083,.004,.109,w*.536,w*.124)
  for(const s of sides){
    b.box(grey,s*w*.227,-w*.119,.106,w*.37,.022,.016)
    b.box(grey,s*w*.227,-w*.148,.106,w*.31,.013,.012)
  }
  b.box(cream,-w*.369,w*.024,.098,.035,w*.19,.036)
  for(const s of sides)b.add('ring',cream,(-.37+s*.042)*w,.078*w,.118,.092*w,.074*w,.364)
}

export function accountingFront(b:Batch,id:number,edge:number,w:number,h:number,close:boolean){
  if(id===13400){
    if(edge!==0)return
    // Between the closed rollers of the shop and the narrow door of 16
    // there are two blind panels. The top row has one high transom.
    const recess=[-2.469,.686]
    let from=-w/2
    for(const x of recess){
      const end=x-1.306
      paint(b.at((from+end)/2,0,0),end-from)
      from=x+1.306
      paint(b.at(x,0,-.095),2.614)
      b.add('wall',cream,x,3.019,.122,2.618,.419,.181)
      for(const s of sides)b.add('wall',0xb2a897,x+s*1.379,1.764,.223,.039,2.812,.045)
      b.box(0xa99f91,x,2.818,.217,2.776,.046,.042)
    }
    paint(b.at((from+w/2)/2,0,0),w/2-from)
    b.add('wall',sand,0,(h+3.201)/2,.062,w,h-3.161,.102)
    ledge(b,w)
    for(let j=-1;j<2;j++)vent(b.at(j*3.564,3.807,.036),2.229,false)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*2.562
      windowBay(b.at(x,6.874,.093),i===2?1.972:2.331,i===2,close)
    }
    unit(b.at(2.638,5.881,.742))
    b.add('wall',sand,0,h-.713,.645,w,1.452,1.323)
    for(const s of sides)b.add('wall',sand,s*(w/2-.138),(h+3.285)/2,.587,.243,h-3.302,1.316)
    for(let i=-2;i<=2;i++)b.add('light',white,i*2.179,h-1.463,.709,.123,.065,.115)
    return
  }
  if(edge===1){
    for(const s of sides){
      const x=s*(w/2-.169)
      b.add('marble',ivory,x,1.492,.159,.37,3.455,.364)
      b.box(dark,s*.542,1.389,.084,.092,2.752,.263)
    }
    b.add('marble',ivory,0,2.884,.169,w,.651,.362)
    b.letters('16',dark,.701,2.021,.362,.216,.211)
    b.box(grey,-.689,1.441,.372,.189,.353,.062)
    for(let i=0;i<4;i++)b.box(iron,-.688,1.417+.033*i,.414,.144,.013,.014)
    sign(b.at(0,2.727,.653),1.51)
    return
  }
  if(edge!==0)return
  paint(b,w)
  for(const x of [-3.051,-.574])b.add('marble',ivory,x,1.518,.206,.334,3.552,.423)
  const gate=b.at(2.491,1.354,.277)
  gate.box(blue,0,-.276,0,1.39,2.348,.112)
  gate.box(red,0,-.378,.035,1.398,.286,.096)
  for(let i=-7;i<=7;i++)gate.box(0x172636,i*.091,-.227,.083,.026,2.302,.033)
  for(let i=0;i<5;i++)gate.box(0xcec8bf,0,1.003+i*.111,.012,1.389,.097,.086,0,0,.23)
  b.add('wall',rose,.458,(h+3.258)/2,.025,w+.917,h-3.234,.123)
  const span=w+1.834,x=.917
  const top=b.at(x,0,0)
  top.add('wall',rose,0,(h+4.514)/2,.666,span,h-4.493,1.352)
  for(let i=-1;i<=1;i++){
    vent(top.at(i*2.554,3.871,.039),1.82,true)
    windowBay(top.at(2.526*i,6.842,1.316),i===0?1.678:2.255,i===0,close)
  }
  unit(top.at(0,3.717,.519))
  unit(top.at(-1.811,5.719,1.908))
  sign(top.at(1.061,5.102,1.402),2.69)
  ledge(top,span)
}

const ivory=0xd5cabb

export function accountingRoom(table:Batch){
  sign(table.at(0,1.942,-.883),1.337)
  table.box(grey,.266,1.12,0,.069,.209,.067)
  table.box(dark,.266,1.331,.019,.585,.34,.064)
  for(let j=0;j<5;j++)table.box(j===3?grey:ivory,-.399,1.058+.045*j,.082,.337,.042,.416,j*.152)
  table.letters('RECEPÇÃO',white,0,.621,.311,1.125,.224)
}
