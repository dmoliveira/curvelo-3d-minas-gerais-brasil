import {squareShops,streetFrame} from './placement'
import type {Ground} from './landmarks'
import type {Batch,Walls} from './kit'

// The two entrances belong to the same building. The views show the
// southern stair and an open corridor at the other door. The bend out
// of sight and the return flight are an interpretation for the game.
const diniz=-28042,stone=0xe2d6b6,black=0x272931,trim=0x907650,grey=0x888e91
const sides=[-1,1],half=1.498
function leg(edge:number,landing:number,tread:number,steps:number){
  const {width,frame}=streetFrame(diniz,edge)
  const {floor,clearance}=squareShops.find(s=>s.roof===diniz&&s.edge===edge)!
  return {edge,width,frame,floor,clearance,landing,tread,steps}
}
const south=leg(3,2.801,.327,7),north=leg(11,6.123,.384,7)
const hall=(edge:number)=>edge===3?south:north
export const inDiniz=(id:number,edge:number)=>id===diniz&&(edge===3||edge===11)

// Intersect the corresponding side walls in the other entrance's local
// frame. Floor height and the room indicator change at this same seam.
function extent(edge:number,x:number){
  const here=hall(edge).frame,there=hall(edge===3?11:3).frame
  const u=there.local(...here.world(x,0))[0]
  const slope=there.local(...here.world(x,-1))[0]-u
  return (-x-u)/slope
}
const sizes=[south,north].map(({edge})=>({mid:extent(edge,0),slope:extent(edge,1)-extent(edge,0)}))
const length=(edge:number,u:number)=>{
  const {mid,slope}=sizes[edge===3?0:1]
  return mid+u*slope
}
export const passageBend=south.frame.world(0,-length(3,0))
export function onPassage(edge:number,u:number,v:number){
  return Math.abs(u)<half+.004&&v<.414&&-v<=length(edge,u)+.002
}

const threshold=(side:typeof south,ground:Ground)=>ground(side.frame.east,side.frame.south)+side.floor
const landingY=(ground:Ground)=>Math.max(threshold(south,ground),threshold(north,ground))+1.027
export function passageHeight(edge:number,x:number,z:number,ground:Ground){
  const side=hall(edge),{frame,landing,tread,steps}=side
  const v=frame.local(x,z)[1],base=threshold(side,ground)
  if(v>0)return base+(ground(x,z)-base)*Math.min(1,v/.414)
  const t=Math.max(0,Math.min(1,(-v-landing)/(tread*steps)))
  return base+t*(landingY(ground)-base)
}

function directory(b:Batch){
  for(let j=0;j<2;j++)for(let k=0;k<4;k++){
    const x=(k-1.5)*.385,y=1.029+j*.607
    b.box(black,x,y,0,.367,.512,.035)
    b.box(trim,x,y+.126,.022,.221,.054,.011)
    b.box(grey,x,y+.023,.022,.154,.011,.012)
    b.box(grey,x,y-.033,.022,.182,.009,.012)
  }
}

function planters(b:Batch){
  for(const side of sides){
    const pot=b.at(1.228*side,0,0)
    pot.add('trunk',0x997247,0,.247,0,.483,.522,.483,0,Math.PI)
    pot.add('ring',0xc39065,0,.507,0,.491,.491,.951,0,0,Math.PI/2)
    pot.add('tuft',0x729446,0,.497,0,.891,1.156,.891)
    pot.add('tuft',0x475e31,0,.358,0,.77,1.443,.809,1.36)
  }
}

export function passage(b:Batch,walls:Walls,ground:Ground,edge:number,h:number){
  const side=hall(edge)
  const {frame,width:w,floor:y,clearance:top,landing,tread,steps}=side
  const barrier=(u:number,v:number,width:number,depth:number)=>walls.add(...frame.world(u,v),width,depth,frame.yaw)
  const level=landingY(ground)-ground(frame.east,frame.south)
  const climb=level-y,run=tread*steps,finish=landing+run
  const ceiling=level+3.013
  b.add('wall',0xe3bb87,0,(top+h)/2,-.1,w+.071,h-top,.218)
  b.box(black,0,top+.06,.058,w-.5,.142,.167)
  b.add('marble',stone,0,y-.174,-landing/2+.053,half*2+.091,.348,landing+.106)
  b.box(black,0,y+.001,-.124,half*2,.019,.234)
  b.box(0x554f43,0,y+.012,-.491,1.396,.022,.516)
  for(let i=0;i<steps;i++){
    const rise=climb*(i+1)/steps
    const v=-landing-tread*(i+.5)
    b.add('marble',0xbab19a,0,y+rise/2-.125,v,half*2,.25+rise,tread+.008)
    b.box(0x55483a,0,y+rise-.013,v+tread/2,half*2,.031,.052)
  }
  const far=Math.max(length(edge,-half),length(edge,half))+.023
  const offset=edge===3?.006:0
  b.add('marble',stone,0,level-.158-offset,-(far+finish)/2,half*2+.032,.316,far-finish+.008)
  b.box(0xf2e6cc,0,ceiling+.1+offset,-far/2,half*2+.13,.2,far)
  for(let t=1.49;t<far-.816;t+=2.766){
    b.box(0x99896b,0,ceiling-.013,-t,.652,.044,.491)
    b.add('light',0xfffbdd,0,ceiling-.042,-t,.585,.031,.396)
  }
  for(const s of sides){
    const jamb=w/2-half,end=length(edge,s*half)
    b.add('marble',stone,s*(half+jamb/2),top/2-.13,.044,jamb,top+.36,.329)
    barrier(s*(half+jamb/2),0,jamb,.239)
    b.add('wall',0xede4cf,s*(half+.097),ceiling/2-.191,-end/2,.198,ceiling+.521,end+.094)
    barrier(s*(half+.097),-end/2,.191,end+.091)
    b.box(0x364241,s*(half-.002),y+.098,-landing/2,.04,.22,landing)
    b.box(0x364241,s*(half-.002),level+.098,-(finish+end)/2,.041,.22,end-finish)
    // Folded accordion grilles just inside the opening.
    for(let k=0;k<8;k++)b.box(0x4e5658,s*(half-.055),top/2,-.048*k-.172,.111,top,.029,s*(k%2?-.922:.922))
    barrier(s*(half-.055),-.349,.105,.365)
    for(let k=0;k<(edge===3?2:1);k++){
      const t=finish+1.706+2.57*k
      const office=b.at(s*(half-.021),level,-t,-s*Math.PI/2)
      office.add('wood',0x7e472f,0,1.129,0,1.3,2.238,.065)
      office.add('window',0x547176,0,1.432,.026,.943,1.272,.043)
      office.add('brass',0xb5955f,.531,.926,.067,.056,.352,.046)
      office.box(black,0,2.374,.017,.381,.166,.037)
    }
    // Central rail at the south stair. A wall-mounted handrail at
    // the other end leaves the view through the north foyer open.
    if(edge===3&&s>0)continue
    const u=edge===3?0:s*1.277,angle=Math.atan2(climb,run)
    for(const t of [0,.5,1])b.add('post',black,u,y+.449+t*climb,-landing-run*t,.047,.961,.047)
    b.box(black,u,y+.912+.5*climb,-landing-run/2,.062,.072,Math.hypot(run,climb)+.253,0,0,angle)
    barrier(u,-landing-run/2,.067,run+.122)
  }
  if(edge===3){
    directory(b.at(half-.031,y,-1.529,-Math.PI/2))
    planters(b.at(0,level,-finish-.845))
    for(const s of sides)barrier(s*1.228,-finish-.845,.467,.467)
    b.letters('18',black,half+.119,2.789,.227,.159,.171)
  }else{
    directory(b.at(-half+.036,y,-2.187,Math.PI/2))
    for(const s of sides)for(let j=0;j<2;j++){
      const chair=b.at(s*1.182,y,-1.545-j*.83,-s*Math.PI/2)
      chair.add('body',0x596170,0,.502,0,.572,.097,.499)
      chair.add('body',0x4a5561,0,.817,-.241,.568,.493,.098)
      for(const a of sides)for(const c of sides)chair.add('post',grey,.212*a,.236,.195*c,.036,.478,.036)
      barrier(s*1.182,-1.545-j*.83,.598,.589)
    }
  }
}
