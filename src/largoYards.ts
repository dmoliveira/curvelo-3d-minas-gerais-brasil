import {Matrix4} from 'three'
import type {Ground} from './landmarks'
import type {Batch} from './kit'
import type {Surface} from './city'
import type {Pair} from './places'
import {brickFence} from './indaiaPlan'
import {largo,wallTurn,autoLot,plateLot,oddKerb,oddWalk,frontTree,bin,endTrees} from './largoPlan'
import {centimetres,homeRise} from './miltonWalk'
import {coping,damp,gate,ivory,wall} from './miltonDetails'
import {featherPalm} from './miltonCorner'
import {kerb,span} from './streetEdge'
import {pollard} from './miltonTrees'
import {streetTree} from './streetTree'
import {markings} from './pedroStreet'

const pi=Math.PI
const point=([s,t]:Pair)=>largo.world(s,t)
const at=(b:Batch,g:Ground,[s,t]:Pair)=>{
  const [x,z]=largo.world(s,t)
  return b.at(x,g(x,z),z,largo.yaw)
}

function garden(b:Batch,ground:Ground,detail:boolean){
  // Former shutter meets a high wall with white sliding doors.
  const {east,south,yaw}=largo
  const k=ground(...largo.world(19.214,0)),p=b.at(east,k,south,yaw)
  const left=17.788,right=20.721,top=3.054
  span(b,ground,brickFence[0],largo.world(16.817,0),1.43,(q,w,r)=>{
    q.add('wall',0x948878,0,.785,0,w+.013,1.861,.172,0,r)
    q.box(0x514638,0,.451,.099,w,.021,.016,0,r)
    q.box(0x514638,0,1.014,.099,w,.021,.016,0,r)
    q.box(0xaea598,-w/2,.728,0,.142,2.014,.201)
  })
  wall(p,16.808,left,top,ivory)
  wall(p,left,right,top,ivory,2.553)
  wall(p,right,29.957,top,ivory)
  gate(p,19.254,.228,2.961,2.328,0xf7f4e9,detail)
  coping(p,16.818,29.952,top,detail)
  p.add('wall',0xb6ad94,29.823,.647,-6.117,.236,4.674,12.234)
  // The return rises diagonally towards the rear house.
  p.add('wall',0xcfc9af,28.852,.56,-13.851,6.913,4.651,.198)
  for(const [u,d,h] of [[18.447,-9.522,4.752],[22.146,-4.943,4.155],[27.498,-3.812,7.392],[28.16,-7.122,4.072]])
    featherPalm(at(b,ground,[u,d]),h,u*.284)
  if(!detail)return
  for(let i=0;i<6;i++)damp(p,20.748+i*1.537,22.284+i*1.537,.161-.141*i,1.164,0xf2ab69)
  for(let i=0;i<27;i++)p.add('ring',0x948877,16.999+i*.489,3.274,-.029,.542,.484,.159,1.087)
  p.box(0x655c51,22.316,1.544,.02,.534,.213,.054)
  const t=at(b,ground,bin)
  t.add('post',0x473c32,0,.555,0,.045,1.119,.045)
  for(const y of [.97,1.183])t.box(0x5f4f42,0,y,0,.632,.033,.389)
  for(let i=-4;i<=4;i++)for(const z of [-.183,.183])t.box(0x594b42,i*.076,1.086,z,.012,.213,.018)
}

function autoWall(b:Batch,ground:Ground,detail:boolean){
  const white=0xfff9e3,ink=0x433730,red=0x8c3c2c
  for(let i=1;i<wallTurn.length;i++){
    const [s,t]=wallTurn[i-1],[u,v]=wallTurn[i]
    span(b,ground,largo.world(s,t),largo.world(u,v),i<=2?8:2.111,(p,w,r,j,n)=>{
      if(i<=2){
        const tint=i===1?0x3b3932:0xa95737
        if(i===2)for(const a of [-1,1])
          p.add('wall',a===1?0xbf6044:0xbdaba0,a*w/4,.774,0,w/2,1.601,.09,0,r)
        else p.box(tint,0,1.201,0,w,2.514,.082,0,r)
        for(const y of [.13,1.524,2.409])p.box(tint,0,y,.056,w,.084,.07,0,r)
        const bars=Math.ceil(w/(detail?.131:.295))
        for(let k=0;k<bars;k++){
          const x=w*((k+.5)/bars-.5)
          p.box(tint,x,1.286+x*Math.sin(r),.087,.037,2.318,.041)
        }
        return
      }
      const height=2.797
      p.add('wall',white,0,1.254,0,w+.018,3.075,.223,0,r)
      p.box(0xa49d8c,0,height,0,w+.018,.066,.254,0,r)
      if(detail){
        p.add('rainMarks',0x7c675a,0,.407,.125,w+.015,.765,1,0,r)
        p.add('rainMarks',0x887a6d,0,2.331,.13,w,.94,1,0,pi+r)
        if(i===3){
          const a=s+(u-s)*(j+.5)/n
          if(a<60.4)return
          for(let f=0;f<7;f++){
            const x=Math.cos(j*1.4+f*2.415)*.938
            p.box(0xcdba99,x,.218+.204*f,.127,.178,.036,.009)
          }
        }
      }
    })
  }
  const paint=at(b,ground,[65.474,0])
  const rot=Math.atan2(ground(...largo.world(70.698,0))-ground(...largo.world(60.25,0)),10.448)
  paint.transform.multiply(new Matrix4().makeRotationZ(rot))
  paint.letters('REAL',ink,-3.537,2.226,.146,3.693,1.087)
  paint.letters('AUTOMOTIVO',red,1.892,2.118,.146,6.671,.679)
  paint.letters('LANTERNAGEM E PINTURA EM GERAL',red,0,1.391,.146,10.876,.767)
}

function canopy(b:Batch,ground:Ground,s:number,u:number,v:number,d:number,detail:boolean){
  const k=ground(...largo.world((s+u)/2,v)),w=u-s
  const q=b.at(largo.east,k,largo.south,largo.yaw),tint=0x554639,h=3.436
  q.box(0x92978a,(s+u)/2,h,v-d/2,w+.412,.089,d+.484,0,0,.029)
  for(const z of [v-.179,v-d+.288]){
    for(let i=0;i<=3;i++)q.box(tint,s+i*w/3,1.141,z,.119,4.628,.126)
    q.box(tint,(s+u)/2,h-.176,z,w+.24,.161,.143)
  }
  if(detail)for(let i=0;i<Math.ceil(w/.179);i++){
    const x=s+i*.179
    q.box(0x656558,x,h+.042,v-d/2,.067,.062,d+.481,0,0,.029)
  }
}
export function firstCanopy(b:Batch,ground:Ground,detail:boolean){
  canopy(b,ground,48.816,55.674,-2.167,10.226,detail)
}
export function secondCanopy(b:Batch,ground:Ground,detail:boolean){
  canopy(b,ground,56.574,66.997,-.383,6.146,detail)
}

export function oddStreet(b:Batch,ground:Ground,cement:Surface,lawn:Surface,detail:boolean){
  const foot:Ground=(x,z)=>ground(x,z)+homeRise(x,z)
  garden(b,ground,detail)
  autoWall(b,ground,detail)
  cement.patch(oddWalk.map(centimetres),foot,.015,.592)
  for(const ring of [plateLot,autoLot])cement.patch(ring.map(point).map(centimetres),ground,.019,1.438)
  const grass:Pair[]=[[21.087,.024],[29.843,.023],[29.673,2.32],[21.088,2.27]]
  lawn.patch(grass.map(point).map(centimetres),foot,.031,.712)
  const tree=at(b,foot,frontTree)
  pollard(tree,4.787,4.082,592,detail)
  for(const [i,xy] of endTrees.entries())streetTree(at(b,foot,xy),i?4.511:6.413,3.987,14+i,true,detail)
  const door=at(b,ground,[29.971,0])
  door.box(0xf4986d,.063,1.359,0,.146,3.091,.189)
  door.box(0xf4986d,1.987,2.847,0,3.972,.201,.192)
  const panel=door.at(.163,.074,0,.672)
  panel.box(0x8d9091,1.016,.933,0,2.017,1.948,.078)
  panel.box(0x98999a,1.016,2.612,0,2.017,.069,.071)
  for(let j=0;j<14;j++)panel.box(0x747676,.073+j*.147,1.317,.046,.037,2.621,.048)
  const other=door.at(3.716,0,-1.293,pi/2)
  other.box(0x767b7e,0,1.024,0,2.131,2.836,.128)
  kerb(b,ground,oddKerb.slice(0,5).map(point))
  kerb(b,ground,oddKerb.slice(9).map(point))
  const stripes=markings(b,foot)
  for(const [s,u,t] of [[33.919,41.71,0xf3ead7],[41.71,45.651,0x4374b4]]){
    span(b,foot,largo.world(s,2.31),largo.world(u,2.31),.61,(p,w,r)=>{
      p.box(t,0,-.157,0,w+.014,.338,.156,0,r)
    })
  }
  if(!detail)return
  for(let s=34.044;s<45.61;s+=.481)
    stripes(...largo.world(s,0),...largo.world(s,2.311),.013,0x806956,.027)
  for(let j=1;j<5;j++)stripes(...largo.world(33.941,j*.469),...largo.world(45.594,j*.469),.012,0x756550,.028)
  const step=at(b,ground,[43.458,0])
  for(let j=0;j<2;j++)for(const s of [-1,1]){
    step.box(0x4374b4,s*.576,.175+j*.062,.428-j*.163,1.126,.338+j*.138,.834-j*.298)
    step.box(0xdaba8a,s*.576,.341+j*.135,.429-j*.166,1.123,.036,.827-j*.31)
  }
}
