import {pi,type Batch,type Walls} from './kit'
import {altarFrame as f} from './placement'
import {crossBase,deck,lane,sides,stageBarriers,trussX,trussZ} from './plazaPlan'
import type {Ground} from './landmarks'

const white=0xfff7e6,stone=0xeee6d8,shadow=0xb5a898,iron=0x346146
const steel=0xe3dfcf,edge=0xc9c8bf
const {edge:width,outer,back,join,lip,steps,start,rise}=deck

// A railing follows the slope but the balusters are vertical. The base
// of the inner railing stops two metres short of the wall behind the stage.
function bars(b:Batch,x:number,y:number,u:number,k:number,detail:boolean){
  const angle=Math.atan2(k-y,u-x),length=Math.hypot(u-x,k-y)
  for(const h of [.068,.904,.992])
    b.box(iron,(x+u)/2,(y+k)/2+h,0,length+.049,.043,.061,0,angle)
  const sections=Math.ceil(length/1.62)
  const n=sections*(detail?10:1)
  for(let j=0;j<=n;j++){
    const t=j/n,major=!detail||j%10===0
    b.box(major?iron:0x587b5a,x+t*(u-x),y+t*(k-y)+.475,0,major?.065:.025,major?1.065:.856,major?.064:.036)
  }
}

function approach(b:Batch,detail:boolean){
  const run=start-join,rampWidth=outer-width
  const landing=join-back
  for(const s of sides){
    const flank=b.at(s*lane,0,(start+join)/2,pi/2)
    flank.add('ramp',white,0,rise/2,0,run,rise,rampWidth)
    flank.add('marble',stone,0,rise/2-.014,0,Math.hypot(run,rise),.081,rampWidth+.022,0,Math.atan2(rise,run))
    flank.add('wall',white,0,-.267,0,run,.541,rampWidth)
    b.add('wall',white,s*lane,rise/2-.275,(join+back)/2,rampWidth,rise+.55,landing)
    b.box(stone,s*lane,rise,(join+back)/2,rampWidth,.058,landing)
    const side=b.at(0,0,0,pi/2)
    for(const z of [s*outer,s*width])bars(side.at(0,0,z),-start,0,-join,rise,detail)
    bars(side.at(0,0,s*outer),-join,rise,-back,rise,detail)
  }
  const rear=b.at(0,rise,back)
  bars(rear,-outer,0,-crossBase.w/2,0,detail)
  bars(rear,crossBase.w/2,0,outer,0,detail)
  // Short garage shutter on the Rua Juvenal Gonzaga end.
  const shutter=rear.at(-outer+1.661,-.924,-.016,pi)
  shutter.box(0x86867d,0,0,0,3.145,1.613,.074)
  if(detail)for(let j=-13;j<=13;j++)shutter.box(0xbcbdb7,j*.11,0,.054,.078,1.553,.054)
  shutter.box(stone,0,.835,.091,3.218,.082,.206)
  // Two steps give access to the lower terrace. The higher face stays solid.
  for(let j=0;j<2;j++){
    const front=start-(start-steps)*j/2
    const height=(j+1)*.174
    b.add('wall',white,0,height/2-.091,(lip+front)/2,width*2,height+.183,front-lip+.013)
    b.add('marble',stone,0,height-.018,(lip+front)/2,width*2+.023,.044,front-lip+.067)
  }
}

function member(b:Batch,x:number,y:number,u:number,v:number,z:number,w=.045){
  b.box(steel,(x+u)/2,(y+v)/2,z,Math.hypot(u-x,v-y)+.012,w,w,0,Math.atan2(v-y,u-x))
}

// The roof has an almost flat central span with two steep returns. Four
// parallel trusses are open to daylight from both sides of the square.
function canopy(b:Batch,detail:boolean){
  const spans=[[-9.07,4.112,-6.343,6.17,3],[-6.343,6.17,6.343,6.17,12],[6.343,6.17,9.07,4.112,3]]
  for(const s of sides)for(const k of sides){
    const x=s*trussX,z=k*trussZ
    b.box(white,x,2.168,z,.26,4.336,.26)
    b.box(shadow,x,.141,z,.341,.278,.341)
    b.box(steel,x,4.279,z,.378,.134,.342)
    member(b,x,4.293,s*6.343,5.227,z,.072)
    member(b,x,4.293,s*8.718,4.116,z,.072)
  }
  for(const [x,y,u,v,count] of spans){
    const angle=Math.atan2(v-y,u-x),length=Math.hypot(u-x,v-y)
    const mid=(x+u)/2,h=(y+v)/2
    b.box(0xe9e8df,mid,h+.064,0,length+.043,.103,8.218,0,angle)
    if(detail)for(let j=-25;j<=25;j++)
      b.box(j%2?edge:0xd4d4cc,mid,h+.007,j*.161,length+.024,.052,.067,0,angle)
    for(const z of [-4,-1.443,1.443,4]){
      const fall=(a:number)=>.949*Math.min(1,Math.max(.094,(9.089-Math.abs(a))/2.67))
      const p=(i:number)=>[x+(u-x)*i/count,y+(v-y)*i/count]
      member(b,x,y,u,v,z,.07)
      member(b,x,y-fall(x),u,v-fall(u),z,.064)
      if(detail||Math.abs(z)>3)for(let j=0;j<count;j++){
        const [a,h]=p(j),[c,k]=p(j+1)
        member(b,a,h,c,k-fall(c),z,.036)
        member(b,c,k,c,k-fall(c),z,.034)
        if(j%2===0&&z===-4)b.box(edge,a,h-fall(a),0,.055,.061,8.109)
      }
    }
  }
  for(const x of [-6.343,0,6.343]){
    const tie=b.at(x,0,0,pi/2)
    for(let i=-4;i<4;i++)member(tie,i,5.22,i+1,6.17,0,.043)
  }
}

export function openAltar(b:Batch,walls:Walls,ground:Ground,detail:boolean){
  const base=ground(...f.world(0,start))
  const frame=b.at(f.east,base,f.south,f.yaw)
  for(const [x,z,w,d] of stageBarriers)walls.add(...f.world(x,z),w,d,f.yaw)
  const platform=frame.at(0,rise,0)
  frame.add('wall',white,0,rise/2-.275,(lip+back)/2,width*2,rise+.55,lip-back)
  platform.box(shadow,0,-.089,(lip+back)/2,width*2+.036,.058,lip-back+.054)
  platform.add('marble',0xe2ddd4,0,-.019,(lip+back)/2,width*2+.106,.086,lip-back+.13)
  approach(frame,detail)
  const foot=platform.at(0,0,crossBase.z)
  foot.add('fieldstone',0xdcd8ce,0,.642,0,crossBase.w,1.301,crossBase.d)
  foot.box(stone,0,1.31,0,2.271,.087,1.352)
  foot.add('tapered',white,0,6.865,0,.805,11.232,.656)
  for(const s of sides)foot.add('tapered',white,s*1.507,9.239,0,.542,3.024,.424,0,-s*pi/2)
  canopy(platform,detail)
}
