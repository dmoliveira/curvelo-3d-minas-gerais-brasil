import {ExtrudeGeometry,Shape,Vector2} from 'three'
import type {Batch} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import {frontage,streetFrame} from './placement'

// Three continuous balcony faces. The end sections over the shops line
// up with the two full-height groups of fins beyond them.
const ochre=0xe8ba8c,light=0xdcd2ac,steel=0x616469,grey=0xa7a495,dark=0x38363a
const sides=[-1,1],depth=1.192
const left=(i:number)=>{
  const {frame,width}=streetFrame(-28042,i)
  return frame.world(-width/2,0)
}
const a=frontage(left(0),left(7),0),corner=streetFrame(-28042,7).frame,c=frontage(left(8),left(13),0)
const join=(x:Pair,f:typeof a,g:typeof a,d:number):Pair=>{
  const yaw=(f.yaw+g.yaw)*.5,span=d/Math.cos((g.yaw-f.yaw)/2)
  return [x[0]+span*Math.sin(yaw),x[1]+span*Math.cos(yaw)]
}
const eastStart=a.local(...left(7))[0]-11.385,northEnd=c.local(...left(8))[0]+11.927
const back=[a.world(eastStart,0),left(7),left(8),c.world(northEnd,0)]
const nose=[a.world(eastStart,depth),join(back[1],a,corner,depth),join(back[2],corner,c,depth),c.world(northEnd,depth)]
const mid=corner.world(0,0)
const span=(p:Pair,q:Pair)=>Math.hypot(p[0]-q[0],p[1]-q[1])
export function balconySlab(){
  // One extrusion per storey avoids a hairline gap or intersecting
  // boxes at the two unequal mitres of the clipped corner.
  const path=[...back,...[...nose].reverse()].map(([x,z])=>new Vector2(x-mid[0],mid[1]-z))
  return new ExtrudeGeometry(new Shape(path),{depth:1,bevelEnabled:false}).rotateX(-Math.PI/2)
}

function trios(wall:Batch,base:number,height:number,width:number,close:boolean,ac:number){
  const step=height/4
  wall.add('window',0x59616a,0,base+height/2,.153,width,height,.133)
  for(let j=0;j<=3;j++)wall.box(steel,(j/3-.5)*width,base+height/2,.332,.094,height,.423)
  for(let i=0;i<4;i++){
    const y=base+step*(i+.5)
    wall.add('azulejo',ochre,0,y-step/2+.172,.221,width+.018,.342,.125)
    if(!close)continue
    wall.box(dark,0,y+.345,.246,width,.063,.095)
    if(i===ac||ac===-1&&i%2===0){
      const unit=wall.at(width/3,y+.681,.521)
      unit.box(0xcfc6ac,0,0,0,.676,.484,.641)
      unit.add('disk',steel,0,0,.326,.391,.391,1)
      for(let j=-2;j<=2;j++)unit.box(grey,j*.106,0,.348,.012,.43,.018)
      for(const s of sides)unit.box(steel,s*.287,-.282,-.013,.055,.071,.691)
    }
  }
}

function rail(b:Batch,x:number,w:number){
  for(const y of [.891,1.111])b.box(steel,x,y,0,w+.016,.04,.048)
  for(let i=0,n=Math.ceil(w/1.64);i<=n;i++)b.box(steel,x+w*(i/n-.5),1.009,0,.035,.268,.035)
}

// The street floor is continuous across the two passages. The penthouse
// is recessed behind the peach tile parapet.
export function dinizTower(b:Batch,ground:Ground,roof:number,close:boolean){
  const base=ground(...mid)+4.217
  const floors=roof-base-1.364,step=floors/4
  const faces=(points:Pair[])=>points.slice(1).map((end,i)=>{
    const f=frontage(points[i],end,0)
    return {wall:b.at(f.east,base,f.south,f.yaw),w:span(points[i],end)}
  })
  const parapets=faces(nose),rooms=faces(back)
  for(let j=0;j<4;j++){
    const z=j*step
    b.add('dinizSlab',light,mid[0],base+z,mid[1],1,.223,1)
    for(const {wall,w} of parapets){
      const band=wall.at(0,z,0)
      band.box(light,0,.525,0,w+.064,.759,.126)
      band.box(0xbeb59b,0,.878,0,w,.073,.193)
      rail(band,0,w)
      if(close){
        for(let k=1;k<Math.ceil(w/1.298);k++)
          band.box(0xb6ae94,w*(k/Math.ceil(w/1.298)-.5),.552,.069,.014,.674,.012)
      }
    }
    for(const [i,{wall,w}] of rooms.entries()){
      const n=i===1?1:2
      for(let k=0;k<n;k++){
        const window=wall.at(w*((k+.5)/n-.5),z,0)
        const width=i===1?3.453:k?3.797:3.121
        window.box(steel,0,step*.54,.213,width+.23,step-.531,.218)
        window.add('window',0x535961,0,step*.54,.314,width,step-.726,.089)
        if(!close)continue
        for(let l=-1;l<=1;l++)
          window.box(grey,l*width/4,step*.54,.368,.048,step-.633,.072)
        window.box(steel,0,step-.759,.36,width,.055,.061)
        if((i+j+k)%3===0){
          window.box(0xe1d3b4,-width*.33,step-1.136,.522,.664,.47,.39)
          window.add('disk',0x615e55,-width*.33,step-1.136,.72,.327,.327,1)
        }
        window.add('post',0xede4c4,0,step-.008,.703,.28,.041,.28)
      }
    }
  }
  for(const [i,f] of [a,corner,c].entries()){
    const width=i===0?span(left(0),left(7)):i===1?span(left(7),left(8)):span(left(8),left(13))
    const wall=b.at(f.east,base,f.south,f.yaw)
    wall.add('azulejo',ochre,0,(floors+1.364)/2,.072,width+.066,floors+1.364,.088)
    wall.add('azulejo',ochre,0,floors+.695,.16,width+.223,1.342,.283)
    wall.box(0xa2876b,0,floors+1.38,.145,width+.294,.05,.307)
    if(i===1)continue
    const origin=i===0?-width/2:width/2,sign=i===0?1:-1
    const from=(u:number)=>wall.at(origin+u*sign,0,0)
    const bays=i===0?[1.835,7.095,10.361,15.064]:[1.599,6.694,9.53]
    for(const [j,t] of bays.entries())trios(from(t),.056,floors-.079,j===0?2.401:2.617,close,(j+i)%5-1)
    if(i===0){
      const parapet=from(10.074)
      parapet.add('wall',0xd1c7ae,0,.413,.689,20.134,1.14,1.322)
      if(close)for(let j=0;j<19;j++)
        parapet.box(0x948e81,-9.411+j*1.041,.417,1.359,.014,1.172,.025,0,j%2?.253:-.301)
    }
  }
  // Only the rear of the lot has the strip of rooftop windows.
  const roofEdge=b.at(a.east,roof,a.south,a.yaw).at(-4.858,0,-6.439)
  roofEdge.add('wall',0xcdad8a,0,1.059,0,18.834,2.121,10.821)
  roofEdge.add('window',0x698080,0,1.072,5.431,17.92,1.416,.201)
  roofEdge.add('window',0x637575,9.426,1.072,0,.208,1.416,10.118)
  roofEdge.box(0xd2cab6,0,2.121,0,19.572,.353,11.824)
  if(close){
    for(let j=-8;j<=8;j++)roofEdge.box(grey,j*1.066,1.04,5.549,.058,1.611,.073)
    for(let j=-4;j<=4;j++)roofEdge.box(grey,9.581,1.04,j*1.104,.079,1.611,.044)
  }
}
