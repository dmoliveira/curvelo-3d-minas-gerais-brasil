import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import {gardenWall as f} from './placement'
import {frontPath,stumpAt} from './jkPlan'
import {sideGarden,ironPanel} from './jkHomes'

// Along the east pavement, +X points towards João Camilo and +Z
// towards the palm island. The front wall turns back towards JK.
const iron=0x574e3f,brass=0x9f8866,stone=0xc6bdb1,cream=0xfff7e5

function screen(b:Batch,width:number,bottom:number,top:number,solid=false){
  const height=top-bottom,mid=(top+bottom)/2
  for(const y of [bottom,top])b.box(iron,0,y,0,width,.067,.081)
  if(solid)b.box(0x706452,0,bottom+.24,-.012,width,.45,.056)
  if(solid)b.box(brass,0,bottom+.472,0,width,.037,.089)
  const count=Math.ceil(width/.121)
  for(let j=0;j<=count;j++){
    const post=j===0||j===count
    b.box(post?iron:0x85735c,width*(j/count-.5),mid,0,post?.069:.029,height,post?.092:.066)
  }
}

// The root flare, two cuts and a remnant of a branch are all below
// the crown of the first live tree. Keep the public footway behind it.
function stump(b:Batch){
  const bark=0x635342
  b.add('trunk',bark,0,.499,0,.877,1.217,.78)
  for(const s of [-1,1]){
    const h=1.316+.092*s
    b.add('trunk',0x584a3e,s*.211,h-.372,0,.479,.817,.544,.15,-s*.276)
    b.add('post',0xc4986e,s*.317,h+.023,-.015,.271,.018,.314,.15,-s*.276)
  }
  for(let i=0;i<11;i++){
    const root=b.at(0,-.014,0,i*2.399)
    root.add('trunk',i%2?0x594b3f:0x77634f,.358,.191,0,.337,.863,.211,0,.777+.137*(i%3))
  }
}

export function cornerGate(b:Batch,walls:Walls,ground:Ground){
  const at=(x:number,z=0,turn=0)=>{
    const [u,v]=f.world(x,z)
    return b.at(u,ground(u,v),v,f.yaw+turn)
  }
  sideGarden(b,walls,ground)
  // The same concrete beam turns from JK. Its height varies as the
  // paving slopes up toward the other garden.
  const above=(x:number)=>ground(f.east,f.south)-ground(...f.world(x,0))
  const sill=.875
  for(const [a,c] of [[0,2.762],[2.762,4.785],[4.785,7.064]]){
    const x=(a+c)/2,w=c-a
    const part=at(x).at(0,above(x),0)
    part.add('fieldstone',stone,0,.325,0,w,1.098,.346)
    if(a===2.762)ironPanel(part,w-.03,sill,2.796)
    else part.add('wall',0xe3d7be,0,1.983,0,w,2.236,.287)
  }
  at(0).box(cream,8.764,3.199,0,17.703,.312,.457)
  // Smaller inset gate and two wide sliding leaves with bronze kick plates.
  screen(at(7.951,-.391),1.728,.107,2.829,true)
  at(7.95).add('marble',0xdacebb,0,.042,-.123,1.75,.173,.77)
  for(const d of [7.048,8.851])at(d).box(stone,0,1.263,-.37,.157,3.156,.804)
  const end=17.542
  for(const [x,w] of [[9.321,.958],[end,.421],[23.352,.321]]){
    const top=x<20?3.112+above(x):2.441
    at(x).add('fieldstone',0xcfac8e,0,top*.5-.081,0,w,top+.162,.51)
    at(x).box(cream,0,top-.046,0,w+.056,.161,.561)
  }
  const garage=at(13.578)
  for(const s of [-1,1])screen(garage.at(s*1.881,0,-.076),3.759,.064,2.813,true)
  for(const x of [19.116,21.841])screen(at(x),2.757,.16,2.424)
  const step=(frontPath-23.489)/5
  for(let j=0;j<5;j++)screen(at(23.489+step*(j+.5)),step,.08,2.224)
  walls.add(...f.world(frontPath/2,0),frontPath,.358,f.yaw)
  // Close the rear of both gardens against the actual house returns.
  const side=at(frontPath,-2.333,pi/2)
  screen(side,4.666,.095,2.151)
  walls.add(...f.world(frontPath,-2.333),4.666,.183,f.yaw+pi/2)
  at(19.756,-2.894,pi/2).add('wall',0xf5dfb8,0,1.085,0,5.788,2.676,.212)
  walls.add(...f.world(19.756,-2.894),5.788,.212,f.yaw+pi/2)
  stump(at(...stumpAt))
  walls.add(...f.world(...stumpAt),.93,.883,f.yaw)
}
