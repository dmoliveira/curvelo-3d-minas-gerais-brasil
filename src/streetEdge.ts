import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'

// A narrow ribbon follows both the direction of its edge and the local
// gradient. Short spans let neighbouring faces share their end heights.
export function span(b:Batch,ground:Ground,[x,z]:Pair,[u,v]:Pair,step:number,
  segment:(p:Batch,width:number,roll:number,index:number,total:number)=>void){
  const length=Math.hypot(u-x,v-z),count=Math.ceil(length/step),yaw=Math.atan2(z-v,u-x)
  const point=(j:number):Pair=>[x+(u-x)*j/count,z+(v-z)*j/count]
  for(let i=0;i<count;i++){
    const [a,c]=point(i+.5),low=ground(...point(i)),high=ground(...point(i+1))
    const roll=Math.atan2(high-low,length/count)
    segment(b.at(a,(low+high)/2,c,yaw),Math.hypot(length/count,high-low),roll,i,count)
  }
}

export function kerb(b:Batch,ground:Ground,line:Pair[],colour=0xd4cabc){
  for(let i=1;i<line.length;i++)span(b,ground,line[i-1],line[i],1.22,(p,w,r,j)=>{
    p.box(j%4?colour:0xdad6c9,0,.05,0,w-.009,.163,.153,0,r)
  })
}

export function wire(b:Batch,w:number,from:number,height:number,roll=0,colour=0xa49f92){
  const nx=Math.ceil(w/1.532),ny=Math.ceil(height/1.532)
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
    const dx=w*((i+.5)/nx-.5),dy=height*((j+.5)/ny-.5)
    b.add('diamondMesh',colour,dx*Math.cos(roll)-dy*Math.sin(roll),
      from+height/2+dy*Math.cos(roll)+dx*Math.sin(roll),0,w/nx+.004,height/ny+.002,1,0,roll)
  }
}
