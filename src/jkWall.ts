import {Color} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {barrier} from './rooms'
import {basilicaFrame as frame} from './placement'
import {jkWall} from './jkPlan'

const sage=0x92a57b,iron=0x4f4f42,peach=0xffe5bf,slate=0x837c6e
function stucco(b:Batch,w:number,high:boolean){
  const top=high?2.841:1.721
  b.add('wall',peach,0,top/2-.126,0,w+.019,top+.252,.257)
  b.add('wall',sage,0,.124,.017,w,.556,.312)
  b.box(0xa7bb91,0,.387,0,w,.091,.389)
  for(const x of [-1,0,1])b.box(0x4f5949,x*.853,.173,.177,.012,.403,.013)
  b.box(0xa6bb91,0,top-.041,0,w,.164,.347)
  const post=b.at(-w/2,0,0)
  post.add('wall',sage,0,1.361,0,.401,3.153,.398)
  post.box(0x6d795a,0,2.896,0,.45,.108,.441)
  post.add('pyramid',sage,0,3.033,0,.443,.181,.443)
  if(high){
    for(const y of [top+.104,top+.391])b.box(iron,0,y,0,w,.024,.027)
    for(let j=-9;j<=9;j++){
      b.box(iron,.155*j,top+.247,0,.027,.467,.027)
      b.add('pyramid',iron,.155*j,top+.503,0,.073,.135,.073)
    }
  }else{
    for(let j=-12;j<=12;j++)
      b.add('pyramid',0x93a992,.111*j,top+.081,.055*Math.cos(j),.143,.105+Math.sin(j)*.029,.129,j)
    for(let j=0;j<4;j++)b.box(iron,0,2.007+j*.241,0,w,.014,.014)
  }
}

function gate(b:Batch,w:number){
  const red=0x6b4541,claret=0x543831
  for(const s of [-1,1]){
    b.add('wall',sage,s*w/2,1.336,0,.407,3.226,.416)
    b.add('pyramid',sage,s*w/2,3.036,0,.456,.186,.455)
    const width=w/2-.186
    const leaf=b.at(s*(width/2+.012),0,-.053)
    leaf.box(red,0,1.33,0,width,2.866,.099)
    for(let j=0;j<=8;j++)leaf.box(claret,width*(j/8-.5),1.33,.057,.039,2.865,.038)
    for(const h of [.242,1.245,1.489,2.711])leaf.box(claret,0,h,.079,width,.065,.045)
    leaf.box(0x915041,0,1.367,.062,width-.061,.169,.038)
  }
  b.box(iron,0,1.337,.078,.133,.201,.086)
}

// The cap is stepped at the brick piers. On Santo Antônio da Estrada
// the exposed foundation grows taller as the side street descends.
const fired=new Color(1.07,2.164,2.06)
function brick(b:Batch,w:number,stone:number,pier:boolean,ivy:boolean,seed:number){
  const top=stone+1.551
  b.add('fieldstone',0x937359,0,stone/2-.153,0,w+.039,stone+.306,.349)
  b.box(slate,0,stone,0,w+.033,.112,.372)
  b.add('brick',fired,0,stone+.791,0,w+.061,1.501,.261)
  b.box(slate,0,top,0,w+.058,.114,.328)
  b.box(0x5e544a,0,top-.075,.138,w+.044,.041,.031)
  if(pier){
    const post=b.at(w/2,0,0)
    post.add('brick',fired,0,stone+.838,0,.392,1.834,.394)
    post.box(slate,0,top+.197,0,.46,.087,.461)
    post.add('pyramid',slate,0,top+.317,0,.451,.164,.459)
  }
  if(ivy){
    for(let j=0;j<11;j++){
      const x=.09*(j-5)+.587*Math.sin(seed),drop=.243+.187*Math.sin(3*j+seed)
      b.add('blade',j%2?0x638535:0x426133,x,top+.021-drop*.48,.186,.149,.153+drop,.127,0,.137)
    }
  }
}

export function jkBoundary(b:Batch,block:ReturnType<typeof barrier>,ground:Ground){
  const base=ground(frame.east,frame.south)
  for(const {x,z,w,yaw,kind} of jkWall){
    const at=b.at(x,ground(...frame.world(x,z))-base,z,yaw)
    block(x,z,w+.035,.387,yaw)
    if(kind==='high'||kind==='low')stucco(at,w,kind==='high')
    else if(kind==='gate')gate(at,w)
    else{
      const side=kind==='side'
      const stone=side?Math.min(2.213,.818+.057*(18-z)):kind==='curve'?.629:.452
      brick(at,w,stone,kind==='brick',side&&Math.sin(z)>.05||x>60&&Math.sin(x)>.78,x+z)
    }
  }
}
