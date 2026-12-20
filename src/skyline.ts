import {Batch,Walls,pi} from './kit'
import survey from './streets.json'
import type {Ground} from './landmarks'
import type {Pair} from './places'

const line=survey.line as Pair[]
const steel=0x686b61,cement=0x9c9687
const arms=[[-2.51,16.6],[2.51,16.6],[-2.51,13.9]]

// Three hanging insulators on concrete poles along the two western
// avenues. The positions are mapped. Arm sizes, height and sag are visual.
export function skyline(b:Batch,walls:Walls,ground:Ground,x:number,z:number){
  let previous:Pair[]=[]
  for(let i=0;i<line.length;i++){
    const [a,c]=line[i],[u,v]=line[Math.max(0,i-1)],[p,q]=line[Math.min(i+1,line.length-1)]
    const angle=Math.atan2(p-u,q-v),h=ground(a,c)
    const ends=arms.map(([side])=>[a+side*Math.cos(angle),c-side*Math.sin(angle)] as Pair)
    const near=Math.hypot(x-a,z-c)
    if(near<402){
      const pole=b.at(a,h,c,angle)
      pole.add('trunk',cement,0,9,0,.54,18.3,.54)
      pole.box(steel,-1.25,13.9,0,2.78,.18,.19)
      pole.box(steel,0,16.6,0,5.2,.18,.19)
      for(const [side,y] of arms){
        pole.add('post',steel,side,y-.61,0,.063,1.22,.063)
        for(let k=0;k<6;k++)pole.add('post',0x3e4d45,side,y-.18-k*.164,0,.29,.088,.29)
      }
      if(near<143)walls.add(a,c,.48,.48)
    }
    if(i&&Math.hypot(x-(a+u)/2,z-(c+v)/2)<312){
      for(const [k,[endX,endZ]] of ends.entries()){
        const [startX,startZ]=previous[k]
        const dx=endX-startX,dz=endZ-startZ,length=Math.hypot(dx,dz)
        const cable=b.at(startX,arms[k][1]-1.18,startZ,Math.atan2(dx,dz))
        const start=ground(u,v),n=Math.ceil(length/9),step=length/n
        const height=(t:number)=>start+(h-start)*t-4*t*(1-t)*Math.min(4.5,length*.026)
        for(let j=0;j<n;j++){
          const from=height(j/n),to=height((j+1)/n)
          cable.box(0x46494a,0,(from+to)/2,(j+.5)*step,.043,.043,Math.hypot(step,to-from)+.01,0,0,Math.atan2(from-to,step))
        }
      }
    }
    previous=ends
  }

  // The six communication nodes have no tagged height. Use modest
  // silhouettes with a service platform and three antenna sectors.
  for(const [a,c] of survey.masts){
    if(Math.hypot(a-x,c-z)>390)continue
    const mast=b.at(a,ground(a,c),c)
    mast.add('trunk',0x969797,0,16,0,1.04,32.4,1.04)
    mast.add('post',steel,0,29,0,3.1,.18,3.1)
    for(let i=0;i<3;i++){
      const arm=mast.at(0,29,0,i*2*pi/3)
      arm.box(steel,0,1.35,.94,.11,.12,1.53)
      for(const s of [-1,1])arm.box(0xe3ded4,s*.35,1.46,1.43,.36,2.27,.29)
    }
    walls.add(a,c,1,1)
  }

  // Flush painted mini-roundabouts remain traversable at the intersections.
  for(const [a,c] of survey.roundabouts){
    if(Math.hypot(a-x,c-z)>160)continue
    const island=b.at(a,ground(a,c),c)
    island.add('disk',0xffefbb,0,.046,0,2.34,2.34,1,0,0,-pi/2)
    island.add('ring',0xf3bd58,0,.048,0,2.76,2.76,.23,0,0,-pi/2)
  }
}
