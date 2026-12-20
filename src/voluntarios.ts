import type {Surface} from './city'
import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import {frontage} from './placement'
import {markings} from './pedroStreet'
import type {Pair} from './places'

// Along the east pavement, +X points towards João Camilo and +Z
// towards the palm island. The front wall turns back towards JK.
const f=frontage([141.61,-707.36],[149.376,-683.18],0,0)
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

function coping(b:Batch,w:number){
  b.add('fieldstone',stone,0,.167,0,w,.692,.321)
  b.add('wall',0xc6beae,0,1.367,0,w,1.713,.277)
  b.box(cream,0,2.316,0,w+.076,.211,.341)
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

export function cornerGate(b:Batch,walls:Walls,walk:Surface,ground:Ground){
  const at=(x:number,z=0,turn=0)=>{
    const [u,v]=f.world(x,z)
    return b.at(u,ground(u,v),v,f.yaw+turn)
  }
  const patch:Pair[]=[[-.45,-7.81],[-.38,.08],[18.73,-.11],[18.73,9.84],[3.22,9.84],[1.09,9.384],[-.76,8.13],[-1.62,6.12],[-2,-7.81]]
  walk.patch(patch.map(([u,v]):Pair=>{
    const [x,z]=f.world(u,v)
    return [x*100,z*100]
  }),ground,-.012,1.67)
  const returnWall=at(0,-4,pi/2)
  coping(returnWall,8)
  walls.add(...f.world(0,-4),8,.321,f.yaw+pi/2)
  for(const [a,c] of [[0,2.152],[3.678,5.31]])coping(at((a+c)/2),c-a)
  const grille=at(2.915)
  grille.add('fieldstone',stone,0,.167,0,1.529,.692,.321)
  screen(grille,1.526,.509,2.21)
  grille.box(iron,0,1.964,0,1.545,.051,.096)
  grille.box(cream,0,2.316,0,1.525,.211,.341)
  // Smaller inset gate and two wide sliding leaves with bronze kick plates.
  screen(at(6.051,-.391),1.487,.153,2.216,true)
  at(6.052).add('marble',0xdacebb,0,.042,-.123,1.509,.173,.77)
  for(const d of [5.257,6.851])at(d).box(stone,0,1.037,-.37,.157,2.317,.804)
  const end=14.634
  for(const [x,w] of [[7.098,.712],[end,.44],[20.174,.321]]){
    at(x).add('fieldstone',0xcfac8e,0,1.052,0,w,2.416,.51)
    at(x).box(cream,0,2.324,0,w+.056,.161,.561)
  }
  const garage=at(10.933)
  for(const s of [-1,1])screen(garage.at(s*1.739,0,-.076),3.471,.064,2.114,true)
  garage.add('marble',0xb8a99b,0,-.021,-3.731,7,.135,7.647)
  at(10.021).box(cream,0,2.307,0,9.644,.242,.642)
  for(const x of [16.174,18.815])screen(at(x),2.652,.181,2.183)
  for(let j=0;j<5;j++)screen(at(21.668+2.708*j),2.705,.19,2.137)
  walls.add(...f.world(17,0),34,.358,f.yaw)
  const side=at(34,-1.145,pi/2)
  screen(side,2.29,.168,2.151)
  walls.add(...f.world(34,-1.145),2.29,.183,f.yaw+pi/2)
  stump(at(4.212,8.81))
  walls.add(...f.world(4.212,8.81),.93,.883,f.yaw)
  const stripe=markings(b,ground)
  const line=(x:number,z:number,u:number,v:number,w=.132)=>stripe(...f.world(x,z),...f.world(u,v),w)
  line(.488,11.171,6.85,11.243)
  line(.488,11.171,-1.53,10.48)
  for(let j=0;j<7;j++)line(-.41+j,10.84,1.047+j,9.922,.229)
}
