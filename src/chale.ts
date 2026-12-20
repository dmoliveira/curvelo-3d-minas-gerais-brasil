import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const white=0xfaf4e7,oak=0xae7b4e,chestnut=0x573e32,gold=0xcf8451,brick=0xa55234
const sides=[-1,1]

// Alongside the garment shop, the high front gable is visible above
// a shallow tiled veranda. The lower floor is screened by the fence.
export function chalet(b:Batch,w:number,h:number,close:boolean){
  const centre=1.53,rise=3.904,run=4.599,angle=Math.atan2(rise,run)
  const roof=b.at(centre,h-.031,.38)
  roof.add('gable',white,0,rise*.5,-9.51,run*2,rise,19.87)
  for(const s of sides){
    const p=-s*angle
    roof.add('roof',0xab5c3a,s*run*.522,rise*.492,-9.401,6.521,.177,20.581,0,p)
    roof.add('wood',chestnut,s*run*.522,rise*.492,.939,6.621,.212,.205,0,p)
    roof.box(oak,s*run*.49,rise*.45,.481,5.897,.165,.193,0,p)
  }
  roof.add('post',chestnut,0,rise+.17,-9.355,.197,20.817,.203,0,0,Math.PI/2)
  for(let i=-2;i<=2;i++){
    const tall=rise*(1-Math.abs(i)*.337)
    roof.box(oak,i*1.55,tall/2,.464,.168,tall,.194)
  }
  roof.box(oak,0,.053,.465,9.364,.156,.187)
  for(const u of [-4.996,-1.469,1.557,4.241]){
    for(const y of [1.821,h-1.38]){
      b.add('wood',chestnut,u,y,.123,2.087,1.834,.173)
      b.add('window',0x434243,u,y,.218,1.889,1.677,.053)
      b.box(oak,u,y,.265,.073,1.73,.073)
      if(close)for(let i=-3;i<=3;i++)b.box(oak,u,y+i*.216,.264,1.894,.036,.041)
    }
  }
  const eave=b.at(centre-.673,3.206,0)
  eave.add('roof',brick,0,.027,1.874,w-.612,.155,4.117,0,0,.263)
  eave.add('wood',chestnut,0,-.514,3.871,w-.563,.208,.183)
  for(const x of [-5.722,-2.417,.292,3.163,5.574]){
    b.add('brick',gold,x,1.143,3.414,.286,3.203,.311)
    b.add('brick',gold,x,h-.973,.856,.334,2.393,.426)
    b.box(white,x,2.614,3.423,.387,.147,.443)
  }
  if(close)for(let i=-22;i<=22;i++)
    eave.add('post',i%5?0x9e4e32:0xc57352,i*.303,-.398,3.811,.137,.459,.132,0,0,1.311)
}

function masonry(b:Batch,w:number,close:boolean){
  const rock=[0x58524a,0x635e54,0x494840,0x514d42,0x484339]
  b.add('wall',0x342e25,0,.437,0,w,1.397,.247)
  b.box(rock[1],0,1.104,0,w,.104,.311)
  if(close)for(let j=0;j<4;j++){
    const count=Math.max(2,Math.round(w/.394)+(j%2)),step=w/count
    for(let i=0;i<count;i++)b.box(rock[(j*7+i*3)%5],step*(i+.5)-w/2,.103+j*.268,.128,
      step-.013,.249,.063,0,Math.cos(j*2.238+i*.75)*.067)
  }
}
function bars(b:Batch,w:number,gate:boolean,close:boolean){
  const base=gate?.061:1.128,top=2.857
  for(const y of [base+.069,2.643,2.799])b.box(white,0,y,0,w,.049,.069)
  if(close||gate){
    const n=Math.round(w/.146)
    for(let i=0;i<n;i++){
      const x=((i+.5)/n-.5)*w
      b.box(white,x,(top+base)*.5,0,.026,top-base,.031)
      if(close)b.add('blade',white,x,top+.067,0,.075,.145,.048)
    }
  }
  if(gate){
    b.box(white,-.116,1.453,.041,.051,2.837,.058)
    b.box(white,.559,1.682,.021,1.279,.042,.043)
    b.box(0x535049,-.003,1.162,.079,.155,.205,.066)
  }
}

export function chaletGrounds(b:Batch,walls:Walls,walk:Surface,lawn:Surface,ground:Ground,close:boolean){
  const {frame}=streetFrame(16928,0),depth=9.446
  const at=(u:number,v:number)=>{
    const [x,z]=frame.world(u,v)
    return b.at(x,ground(x,z),z,frame.yaw)
  }
  lawn.grid(...frame.world(-.483,4.721),18.69,9.621,frame.yaw,.013,ground,.972)
  walk.grid(...frame.world(-6.545,4.761),2.127,9.702,frame.yaw,.04,ground,.964)
  const ends=[-10.263,-7.643,-5.447,-.902,3.461,7.731,9.923]
  for(let i=0;i<ends.length;i++){
    const u=ends[i],pier=at(u,depth)
    masonry(pier,.341,close)
    pier.box(brick,0,1.256,0,.427,.147,.461)
    pier.box(white,0,1.981,0,.082,1.739,.092)
    if(!i)continue
    const w=u-ends[i-1],bay=at(u-w/2,depth)
    if(i!==2)masonry(bay,w,close)
    bars(bay,w,i===2,close)
    if(i===2){
      bay.box(white,0,2.878,0,w,.106,.156)
      continue
    }
    const plant=at(u-w/2+.235,depth-1.779)
    plant.add('post',0x886448,0,.436,0,.128,.936,.136)
    for(let j=0;j<5;j++)plant.add('leaf',j%2?0x91a145:0x839c48,0,.937,0,1.912,1.308,1,j*.628)
  }
  walls.add(...frame.world(-.17,depth),20.31,.317,frame.yaw)
  for(const u of [ends[0],ends[ends.length-1]]){
    const length=u<0?3.107:depth
    at(u,depth-length/2).add('wall',0xe2dfcf,0,1.324,0,.161,3.372,length+.16)
    walls.add(...frame.world(u,depth-length/2),.181,length,frame.yaw)
  }
}
