import type {Batch} from './kit'
import {atGrade} from './fleury'
import type {Ground} from './landmarks'

const chalk=0xfff6e1,grey=0x8e8984,steel=0xb1ae9f,ink=0x2a313a
const green=0x256557,blue=0x4d7385,sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

function lights(b:Batch,x:number,y:number,width:number,h:number){
  b.add('window',0x37465b,x,y,.177,width,h,.153)
  for(let i=0;i<=3;i++)b.box(chalk,x+width*(i/3-.5),y,.292,.036,h,.058)
  for(const t of [-.5,-.155,.328,.5])b.box(chalk,x,y+t*h,.297,width,.042,.072)
  b.box(grey,x,y-h*.5-.051,.259,width+.27,.1,.208)
}

function portal(b:Batch,z:number,height:number,sign:boolean){
  for(const s of sides){
    b.add('wall',chalk,1.14*s,height*.5-.106,z,.286,height+.196,.412)
    b.add('ramp',chalk,.497*s,height-.984,z,.998,.667,.409,s>0?Math.PI:0,Math.PI)
  }
  b.add('wall',chalk,0,height-.332,z,2.372,.664,.414)
  if(sign){
    b.letters('NÚCLEO DE MEDICINA',ink,0,height-.324,z+.213,2.318,.31)
    b.letters('21',ink,-1.137,1.795,z+.225,.198,.143)
    b.box(grey,0,height+.246,z+.241,.061,.076,1.322,0,0,-.31)
    b.add('body',ink,0,height+.456,z+.96,.312,.076,.177)
  }
}

// The approach and the waiting room have the same axis. Both portals
// clear it. The transparent forecourt boundary stops either side of it.
function yard(b:Batch,ground:Ground,close:boolean){
  const axis=b.at(-.913,0,0)
  portal(axis,4.556,3.841,true)
  portal(axis,.763,3.353,false)
  for(const [a,c] of [[-10.121,-1.984],[.266,4.718]]){
    const x=(a+c)/2,z=4.557
    b.box(0xc9bc9c,x,-.113,z,c-a,.478,.154)
    b.add('balcony',0xd2dfdf,x,.857,z,c-a,1.569,.026)
    b.box(ink,x,1.663,z,c-a,.032,.045)
    b.add('balcony',0xf0e8d0,x,.808,z+.025,c-a,.123,.027)
    const count=Math.ceil((c-a)/1.66)
    for(let k=0;k<=count;k++)b.box(ink,a+(c-a)*k/count,.874,z,.036,1.616,.068)
  }
  b.add('wall',chalk,-10.119,.845,1.669,.183,2.251,5.874)
  b.add('wall',chalk,4.696,.844,1.653,.189,2.617,5.973)
  for(const x of [-10.124,4.691])b.add('roof',0xbc6946,x,2.076,1.642,.369,.089,5.953)
  b.box(chalk,-10.116,.897,4.557,.299,2.233,.346)
  for(const [x,w,z,d] of [[-5.673,7.188,2.889,2.962],[2.392,4.25,2.223,4.398]]){
    const bed=atGrade(b,x,ground)
    bed.box(0x90a348,0,-.168,z,w,.392,d)
    for(let j=0;j<8;j++){
      const u=(j-3.5)*.416,s=bed.at(u+.529,0,z-d*.5+.513)
      s.add('tuft',j%2?0x506f2d:0x699448,0,0,0,.524,.37+(j%3)*.127,.552)
      if(close&&j%2===0)for(let k=0;k<5;k++)s.add('produce',j%4?0xefa556:0xe65235,
        .097*Math.cos(k*3),.293+.041*k,.113*Math.sin(k),.134,.122,.11)
    }
  }
  for(let j=0;j<6;j++)b.add('marble',0xe1dacc,-.913,-.033,.383+j*.776,1.941,.159,.765)
  // Sign supported by the boundary at the Casa dos Idosos end.
  const sign=b.at(4.51,2.388,4.59,-.933)
  sign.box(green,0,0,0,1.677,1.024,.056)
  for(const s of sides){
    const face=sign.at(0,0,0,s<0?Math.PI:0)
    face.box(chalk,0,.177,.032,1.599,.609,.044)
    face.add('ring',green,-.511,.166,.073,.417,.416,.212)
    face.letters('CLISSOF',ink,.23,.296,.062,.886,.235)
    face.letters('SERVIÇOS',ink,.23,.084,.063,1.019,.231)
    face.box(chalk,0,-.298,.045,1.398,.023,.036)
  }
}

export function clinicWall(b:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  if(edge>2&&edge!==4){
    const west=edge===3
    const head=h+(west?.417:0)
    b.add('wall',grey,0,head-.521,.214,w+.082,1.102,.668)
    b.box(chalk,0,head-1.144,.329,w,.149,.538)
    for(const s of sides)b.box(chalk,s*(w/2-.159),2.777,.193,.259,5.964,.651)
    if(west){
      lights(b,0,1.803,3.369,2.174)
      lights(b,0,4.674,3.369,1.994)
      for(const s of sides)b.box(chalk,s*1.786,2.924,.297,.114,6.326,.497)
    }else{
      lights(b,.527,4.307,4.089,2.164)
      b.add('wall',grey,-2.168,4.307,.16,.768,2.214,.097)
      for(const x of [.966,1.937])b.box(steel,x,1.556,.096,.041,2.814,.091)
      b.box(steel,1.315,2.371,.081,2.722,.064,.077)
      yard(b,ground,close)
    }
  }
}

// Only the public waiting area. The counter closes off the rear.
export function clinicLobby(b:Batch,table:Batch,y:number,block:Block){
  for(const s of sides){
    const strip=b.at(s*2.243,y,-2.275,-s*Math.PI/2)
    block(s*2.243,-2.275,.597,2.913)
    strip.box(steel,0,.352,0,2.74,.117,.098)
    for(const k of sides)strip.box(steel,1.133*k,.188,0,.076,.377,.422)
    for(let j=-2;j<=2;j++){
      const x=.557*j
      strip.add('body',j%2?blue:green,x,.471,0,.524,.121,.509)
      strip.add('body',j%2?blue:green,x,.716,-.229,.517,.405,.083,0,0,-.071)
    }
    strip.add('wood',grey,0,1.721,-.332,1.816,.838,.095)
    strip.box(chalk,0,1.721,-.271,1.748,.762,.051)
    strip.letters('NÚCLEO DE MEDICINA',green,0,1.722,-.23,1.46,.172)
    table.add('pot',grey,1.771*s,1.047,.073,.261,.262,.261)
    table.add('tuft',0x4e7f3c,1.771*s,1.304,.073,.451,.253,.512)
  }
  table.box(green,0,.57,.337,2.953,.736,.078)
  table.letters('RECEPÇÃO',chalk,0,.579,.382,1.962,.409)
  table.box(steel,.389,1.153,.011,.13,.278,.065)
  table.add('body',ink,.389,1.424,.019,.544,.385,.089)
  table.box(blue,-.959,1.128,.028,.357,.129,.406,-.11)
  table.letters('NÚCLEO DE MEDICINA',green,-.361,1.948,-.951,2.838,.341)
}
