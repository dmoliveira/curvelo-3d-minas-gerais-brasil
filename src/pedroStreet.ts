import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {motorcycle} from './motor'

const chalk=0xfff7e0,ochre=0xf2a323
// Short paint strips sit just above the sampled road, including on the
// grade change south of the island. Coordinates are local metres.
export function markings(b:Batch,ground:Ground){
  return (x:number,z:number,u:number,v:number,w=.13,color=chalk,offset=.036)=>{
    const dx=u-x,dz=v-z,length=Math.hypot(dx,dz)
    const count=Math.ceil(length/1.25),step=length/count
    for(let j=0;j<count;j++){
      const a=j/count,c=(j+1)/count,t=(a+c)/2
      const h=ground(x+dx*a,z+dz*a),k=ground(x+dx*c,z+dz*c)
      b.box(color,x+dx*t,(h+k)/2+offset,z+dz*t,w,.012,Math.hypot(step,h-k)+.009,
        Math.atan2(dx,dz),0,Math.atan2(h-k,step))
    }
  }
}

// Use the same concrete poles for the feeder, the lower bundle and
// the shorter street crossing. A parabolic drop keeps the wires taut
// at each attachment, even when adjacent bases differ in elevation.
export function powerLine(b:Batch,walls:Walls,ground:Ground,points:Pair[],spans:[number,number,boolean?][]){
  for(const [x,z] of points){
    const pole=b.at(x,ground(x,z),z)
    pole.add('post',0x99988f,0,4.58,0,.259,9.46,.259)
    pole.add('post',0xfff9e6,0,.837,0,.313,1.78,.313)
    pole.box(0x6f6354,0,8.92,0,2.246,.139,.134)
    for(const u of [-.93,0,.93]){
      pole.add('post',0x37373a,u,9.09,0,.117,.263,.117)
      pole.add('post',0x28272a,u,9.164,0,.17,.045,.17)
    }
    for(const y of [6.76,7.08])pole.box(0x444340,0,y,0,.69,.091,.152)
    walls.add(x,z,.274,.274)
  }
  for(const [from,to,cross] of spans){
    const [x,z]=points[from],[u,v]=points[to]
    const dx=u-x,dz=v-z,span=Math.hypot(dx,dz)
    const n=Math.ceil(span/3),step=span/n,angle=Math.atan2(dx,dz)
    const a=ground(x,z),c=ground(u,v)
    for(const [delta,h,dia] of [[-.93,9.179,.029],[0,9.179,.029],[.93,9.179,.029],[-.22,6.76,.057],[.22,7.08,.038]]){
      if(cross&&h>8)continue
      const sag=Math.min(span/39,1.1)*(h>8?.57:1)
      const y=(t:number)=>a+(c-a)*t+h-4*t*(1-t)*sag
      for(let j=0;j<n;j++){
        const p=y(j/n),q=y((j+1)/n),t=(j+.5)/n
        b.box(0x312d2b,x+dx*t+delta,(p+q)/2,z+dz*t,dia,dia,Math.hypot(step,p-q)+.007,angle,0,Math.atan2(p-q,step))
      }
    }
  }
}

export function northStreets(b:Batch,walls:Walls,ground:Ground){
  const stripe=markings(b,ground)
  // Outlined give-way marking on the east branch and paint around the
  // west branch where the two one-way approaches come back together.
  stripe(131.78,-690.91,133.67,-691.54,.164)
  stripe(131.78,-690.91,133.84,-687.93,.164)
  stripe(133.67,-691.54,133.84,-687.93,.164)
  stripe(133.06,-696.21,138.85,-678.85,.108)
  stripe(129.68,-695.36,130.52,-683.27)
  stripe(130.52,-683.27,132.22,-678.37)
  stripe(130.52,-683.27,126.4,-687.42)
  for(let i=0;i<4;i++){
    const t=i/4
    stripe(128.19+2.2*t,-680.09+2.35*t,130.35+1.89*t,-681.91+2.47*t,.29,ochre)
  }
  stripe(130.85,-662.24,136.47,-663.27)
  stripe(136.47,-663.27,133.48,-666.92)
  for(let i=0;i<4;i++){
    const x=133.67-i*.059,z=-662.98-i*1.095,w=2.41-i*.55
    stripe(x-w,z+.36,x,z-.48,.26)
    stripe(x+w,z-.32,x,z-.48,.26)
  }
  // White hatched gore on the João Camilo corner.
  stripe(145.32,-665.32,157.94,-659.72)
  stripe(145.32,-665.32,148.28,-658.41)
  stripe(148.28,-658.41,157.94,-659.72)
  for(let i=1;i<=6;i++){
    const t=i/7
    stripe(145.32+12.62*t,-665.32+5.6*t,145.32+2.96*t,-665.32+6.91*t,.284)
  }

  // Raised red guidance paving across the parking apron, well clear of
  // the line of parked cars. Grooves continue around the turn.
  for(const [x,z,u,v] of [[139.87,-661.62,140.33,-636.85],[133.04,-660.26,139.89,-660.38]]){
    const dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
    stripe(x,z,u,v,.437,0xac3f30,.014)
    for(const shift of [-.144,-.05,.05,.144]){
      const a=shift*dz/len,c=-shift*dx/len
      stripe(x+a,z+c,u+a,v+c,.048,0xcf5c46,.023)
    }
  }
  for(const [x,z] of [[134,-661.05],[134,-658.2],[134,-655.33],[136,-651.77],[136,-648.86],[136,-645.98],[136,-643.1]]){
    const dz=x===134?.46:.16
    stripe(x-2.28,z-dz,x+2.28,z+dz,.092,ochre,.017)
    stripe(x+2.28,z+dz-.34,x+2.28,z+dz+.34,.088,ochre,.017)
  }
  // Six angled motorcycle bays between the carriageway and the
  // pharmacy. Keep a continuous footway behind the bikes.
  const colors=[0x383c3c,0xb82721,0x515963,0x141d21,0xede7d9,0x344568]
  for(let j=0;j<=colors.length;j++){
    const z=-646.41+j*1.333,x=151.42+j*.08
    stripe(x-1.11,z+.392,x+1.16,z-.397,.092)
    if(j===colors.length)continue
    const y=ground(x,z+.666),yaw=1.917+(j%3-1)*.077
    motorcycle(b.at(x,y,z+.666,yaw),colors[j])
    walls.add(x,z+.666,.682,1.826,yaw)
  }
  stripe(152.64,-646.7,153.15,-637.93,.135)
  // Square raised bed beside the rolled shutter.
  const bed=b.at(153.91,ground(153.91,-647.62),-647.62)
  bed.box(0xbcb3a5,0,.243,0,1.34,.597,1.34)
  bed.box(0x6b573f,0,.551,0,1.128,.039,1.128)
  for(let j=0;j<12;j++){
    const plant=bed.at(0,.61,0,j*2.399)
    plant.add('blade',j%2?0x609646:0x87994b,0,.069,.372,.28,.17,.52,0,0,-.439)
  }
  walls.add(153.91,-647.62,1.34,1.34)
  powerLine(b,walls,ground,[
    [136.71,-692.19],[145.91,-669.58],[151.27,-650.55],[141.02,-653.32],
    [151.96,-628.76],[141.83,-627.69]
  ],[[0,1],[1,2],[2,3,true],[2,4],[3,5],[4,5,true]])
}
