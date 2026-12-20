import {pi,type Batch} from './kit'
import {base,halfNave,incline,reach,stair,stairDoor} from './basilicaPlan'

type Block=(x:number,z:number,w:number,d:number)=>void
const rail=0x643f37,green=0x89986c,stone=0xc9bda9,edge=0xe5dcca

// The bars remain plumb on the sloping section. Work left to right in
// the side elevation, with +X toward the square and +Z toward Rua Uberaba.
function handrail(b:Batch,x:number,y:number,u:number,h:number,count:number,open=false){
  const slope=Math.atan2(h-y,u-x),span=Math.hypot(u-x,h-y)
  for(const k of open?[.714,.868]:[.146,.733,.865])
    b.box(rail,(u+x)/2,(y+h)/2+k,0,span+.042,.046,.049,0,slope)
  for(let j=0;j<=count;j++){
    const t=j/count
    const post=j===0||j===count
    b.box(rail,x+(u-x)*t,y+(h-y)*t+(post?.394:.431),0,post?.06:.026,post?.949:.627,post?.059:.024)
  }
}

function ramp(west:Batch,block:Block){
  const {from,to,stop,width}=incline
  const d=from-to,level=to-stop
  const run=west.at((from+to)/2,0,width/2,pi)
  run.add('ramp',green,0,base/2,0,d,base,width)
  run.add('marble',stone,0,base/2-.026,0,Math.hypot(d,base)+.04,.069,width+.044,0,Math.atan2(base,d))
  const apron=west.at((stop+to)/2,0,width/2)
  apron.add('wall',green,0,base/2-.068,0,level+.018,base+.096,width)
  apron.add('marble',edge,0,base-.029,0,level+.06,.058,width+.048)
  const outer=west.at(0,0,width-.057)
  handrail(outer,stop,base,to,base,18)
  for(let i=0;i<3;i++)
    handrail(outer,to+i*d/3,base*(3-i)/3,to+(i+1)*d/3,base*(2-i)/3,14)
  handrail(west.at(stop,0,0,-pi/2),0,base,width-.057,base,11)
  block(-halfNave-width+.057,(from+stop)/2,.077,from-stop)
  block(-halfNave-width/2,stop,width,.075)
}

function flight(west:Batch,block:Block){
  const {half,tread,steps,sill}=stair
  const origin=west.at(stairDoor,0,0)
  const rise=base/(steps+1)
  for(let i=0;i<=steps;i++){
    const w=(half+tread*i)*2,d=sill+tread*i,h=base-i*rise
    origin.add('marble',i%2?0xaba397:0xaea494,0,h-rise/2-.034,d/2-.015,w,rise+.046,d+.063)
    origin.add('marble',edge,0,h-.019,d/2-.014,w+.022,.038,d+.083)
  }
  for(const x of [0,-half-steps*tread+.15]){
    const first=x?reach-.952:sill,end=reach-.146
    const y=x?rise:base
    handrail(origin.at(x,0,0,-pi/2),first,y,end,rise,x?5:13,true)
    block(-halfNave-(first+end)/2,stairDoor+x,end-first+.05,.079)
  }
  for(const s of [-1,1]){
    const side=origin.at(s*half,0,.415,s<0?pi:0)
    for(const y of [.737,.889]){
      const down=rise*(steps-.48),len=tread*steps
      side.box(rail,len/2,base+y-down/2,0,Math.hypot(len,down),.055,.055,0,-Math.atan2(down,len))
    }
    for(const n of [0,2.009]){
      const y=base+.81-n*(rise/tread)
      origin.box(rail,s*(half+n),y,.231,.058,.065,.379)
    }
  }
}

export function uberabaSteps(b:Batch,block:Block){
  const west=b.at(-halfNave,0,0,-pi/2)
  ramp(west,block)
  flight(west,block)
  for(const [v,d] of [[16.193,2.348],[8.734,2.576],[stairDoor+3.766,2.492],[-8.717,2.559]]){
    const grate=west.at(v,0,d)
    grate.box(stone,0,.048,0,.741,.034,.722)
    grate.box(0x342e2b,0,.063,0,.672,.018,.662)
    for(let j=-4;j<=4;j++)grate.box(0x706863,j*.071,.079,0,.017,.022,.661)
  }
}
