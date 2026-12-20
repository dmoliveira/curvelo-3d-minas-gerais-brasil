import {Batch,pi,random,Walls} from './kit'
import {palmsFrame as frame,palmsGate as gate} from './placement'
import type {Ground} from './landmarks'

// The footprint defines the perimeter. The layout inside is illustrative.
// Keep two long paths and three cross paths clear, with anonymous memorials.
export function palmeiras(b:Batch,walls:Walls,ground:Ground,x:number,z:number){
  const blue=0x6381a6,stone=0xf1e8d6,iron=0x394a46
  const place=(u:number,v:number,angle=0)=>{
    const [a,c]=frame.world(u,v)
    return b.at(a,ground(a,c),c,frame.yaw+angle)
  }
  const edge=(u:number,v:number,w:number,yaw:number)=>{
    const count=Math.ceil(w/3.7),d=w/count
    for(let i=0;i<count;i++){
      const a=(i+.5)*d-w/2
      const panel=place(u+a*Math.cos(yaw),v-a*Math.sin(yaw),yaw)
      panel.box(stone,0,.87,0,d+.04,2.32,.32)
      panel.box(blue,0,.15,0,d+.07,.44,.37)
      panel.box(blue,0,1.99,0,d+.07,.14,.46)
      panel.add('roof',0xffdec2,0,2.14,0,d+.055,.16,.69,0,0,-.26)
      if(i%3===0)panel.box(blue,0,.99,0,.23,2.16,.44)
    }
    walls.add(...frame.world(u,v),w,.46,frame.yaw+yaw)
  }
  edge((-54.54+gate-2)/2,0,54.54+gate-2,0)
  edge((54.54+gate+2)/2,0,54.54-gate-2,0)
  edge(0,-162.6,109.08,0)
  for(const s of [-1,1]){
    edge(s*54.54,-81.3,162.6,pi/2)
    for(let j=0;j<3;j++){
      const u=gate+s*(6.3+j*15)
      if(Math.abs(u)>53)continue
      const lamp=place(u,4.8)
      lamp.add('post',iron,0,1.57,0,.08,3.12,.08)
      lamp.add('globe',0xffedc2,0,3.24,0,.54,.58,.54)
      walls.add(...frame.world(u,4.8),.12,.12)
    }
    const pillar=place(gate+s*2.32,0)
    pillar.box(stone,0,1.41,0,1.13,3.16,1.07)
    for(const y of [.39,2.72,2.99])pillar.box(blue,0,y,0,1.28,.17,1.28)
    pillar.add('ball',0xe6d7ad,0,3.51,0,.87,.87,.87)
    walls.add(...frame.world(gate+s*2.32,0),1.16,1.19,frame.yaw)
    const leaf=place(gate+s*1.77,-1)
    for(const h of [.24,2.3])leaf.box(iron,0,h,0,.09,.096,2.04)
    for(let i=-5;i<=5;i++)leaf.box(iron,0,1.24,i*.19,.057,2.34,.047)
    walls.add(...frame.world(gate+s*1.77,-1),.11,2,frame.yaw)
  }
  const [px,pz]=frame.local(x,z)
  for(let row=0;row<42;row++){
    const v=-5-row*3.69
    if([-43,-79,-117].some(cross=>Math.abs(v-cross)<3))continue
    for(const [left,right] of [[-51,-24],[-17,25],[32,51]]){
      const mid=(left+right)/2
      if(Math.hypot(px-mid,pz-v)>149)continue
      const count=Math.floor((right-left)/2.25)
      const rng=random(row*561+left*121)
      for(let i=0;i<count;i++){
        const u=left+(i+.5)*(right-left)/count
        const r=rng(),h=.26+rng()*.59
        const tomb=place(u,v)
        tomb.box([0xb1a18c,stone,0xd0c7b5,0x778080][Math.floor(r*4)],0,h/2-.09,0,1.85,h+.18,2.74)
        if(Math.hypot(px-u,pz-v)>82)continue
        tomb.box(0xf0e3cd,0,h,0,1.98,.092,2.83)
        tomb.box(r>.6?iron:stone,0,h+.36,-1.02,1.33,.71,.205)
        if(r>.8&&Math.hypot(px-u,pz-v)<47){
          tomb.add('post',0xb16f4f,-.58,h+.17,-.61,.29,.34,.29)
          for(let j=0;j<5;j++){
            const a=j*2.4
            tomb.add('blade',0x689654,-.58+.1*Math.sin(a),h+.44,-.61+.1*Math.cos(a),.13,.39,.15,a,0,-.53)
            tomb.add('ball',j%2?0xffdc81:0xff9499,-.58+.16*Math.sin(a),h+.6,-.61+.16*Math.cos(a),.14,.11,.14)
          }
        }
        if(r<.095){
          tomb.box(stone,0,h+1.11,-.25,1.75,2.27,2.07)
          tomb.box(iron,0,h+.89,.807,.91,1.78,.07)
          tomb.box(0xc4b696,0,h+2.27,-.25,2.01,.22,2.36)
          tomb.add('gable',stone,0,h+2.71,-.25,1.96,.68,2.21)
          for(const s of [-1,1])tomb.box(0x968475,s*.51,h+2.72,-.25,1.31,.1,2.44,0,-s*.61)
        }else if(r>.6){
          tomb.box(stone,0,h+1.12,-1.02,.099,.93,.11)
          tomb.box(stone,0,h+1.23,-1.02,.59,.106,.11)
        }
      }
      walls.add(...frame.world(mid,v),right-left,2.74,frame.yaw)
    }
  }
}
