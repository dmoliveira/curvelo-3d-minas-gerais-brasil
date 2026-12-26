import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {brickEdges,brickFront,brickWidth} from './indaiaPlan'
import {frontage} from './survey'
import {davi,milton} from './miltonPlan'
import {shutter} from './daviHouses'
import {damp,wall} from './miltonDetails'

const plaster=0xeff0ec,slab=0xa39a89,dark=0x29272a
const band=7.557,head=9.997,top=11.75

// A concrete frame separates the unfinished brick bays. Each opening
// cuts the brickwork all the way through. The roof and the beams behind
// it are visible looking up from the avenue.
function bareStorey(b:Batch,w:number,piers:number[],holes:number[][],detail:boolean){
  const clay=(l:number,r:number,lo:number,hi:number)=>{
    if(r>l)b.add('brick',0xd7ffff,(l+r)/2,(lo+hi)/2,-.099,r-l,hi-lo,.198)
  }
  let end=0
  for(const [left,right,sill=8.572] of holes){
    clay(end,left,band,head)
    clay(left,right,band,sill)
    if(detail){
      b.box(slab,(left+right)/2,sill,-.086,right-left+.131,.073,.261)
      for(const x of [left,right])for(let i=0;i<3;i++)
        b.box(0x784331,x+(x===left?.004:-.004),sill+.144+i*.224,-.083,.021,.088,.047)
    }
    end=right
  }
  clay(end,w,band,head)
  clay(0,w,head+.167,top)
  for(const [y,h] of [[band,.195],[head+.083,.166],[top,.075]])
    b.add('wall',slab,w/2,y,-.108,w+.051,h,.278)
  for(const x of piers){
    b.add('wall',slab,x,(top+band)/2,-.107,.237,top-band,.261)
    if(detail)for(let j=0;j<3;j++){
      b.box(0x796d5f,x-.014,head-.58*j+.123,.031,.117,.073,.016)
      b.add('rainMarks',0xe3c194,x+.092,band-.786,.012,.39,1.614,1,0,Math.PI)
    }
  }
}

function glass(b:Batch,x:number,base:number,w:number,h:number,n:number,detail:boolean){
  const p=b.at(x,base,.027)
  p.box(dark,0,h/2,0,w+.099,h+.089,.058)
  for(let i=0;i<n;i++){
    const dx=w*((i+.5)/n-.5)
    if(h<2&&i===1)continue
    p.add('window',h<2?0x60707e:0x596571,dx,h/2,.04,w/n-.042,h,.026)
    p.box(0x393b3e,dx+w/(2*n),h/2,.056,.027,h,.025)
    if(detail&&h>2)for(let j=0;j<10;j++){
      p.box(0xc5c7be,dx+Math.sin(i*5+j*4.4)*.365,(j+.391)*h/10,.057,.037,.042,.007,0,j)
    }
  }
  p.box(0xb4aaa1,0,-.062,.092,w+.167,.06,.188)
}

export function indaiaCorner(batch:Batch,ground:Ground,detail:boolean){
  const y=ground(...milton.world(15.08,0))+.518
  const f=brickFront,b=batch.at(f.east,y,f.south,f.yaw)
  // Narrow roller, glass, wide roller. Keep the two different heads
  // horizontal above the sloping strip behind the temporary fence.
  const small=[5.673,7.834],large=[13.703,18.373]
  wall(b,0,small[0],band,plaster)
  wall(b,small[0],small[1],band,plaster,3.032)
  wall(b,small[1],large[0],band,plaster)
  wall(b,large[0],large[1],band,plaster,4.631)
  wall(b,large[1],brickWidth,band,plaster)
  shutter(b,6.754,.114,2.172,2.924,0x37383c,detail)
  shutter(b,16.038,.089,4.68,4.553,0x37383c,detail)
  glass(b,10.51,.109,2.906,4.466,3,detail)
  glass(b,6.488,5.771,1.988,1.319,3,detail)
  glass(b,2.778,6.409,.61,.57,1,detail)
  for(const x of [1.973,3.195])glass(b,x,3.469,.576,.622,1,detail)
  b.add('wall',0xb3ab9e,brickWidth/2,-.724,.681,brickWidth,1.463,1.457)
  b.box(0xc1b6a9,brickWidth/2,.012,.681,brickWidth,.198,1.497)
  bareStorey(b,brickWidth,[.142,4.101,8.094,12.618,18.79],
    [[4.539,7.683],[8.322,10.205],[11.146,11.883,9.178],[12.927,14.686],[16.291,18.386]],detail)
  if(detail){
    damp(b,0,5.61,-.282,1.684)
    for(const x of [1.902,4.072,8.1,12.607,17.902]){
      const s=x===12.607?4.928:2.861
      b.add('rainMarks',0xdbc4a5,x,band-s/2,.016,.512,s,1,0,Math.PI)
    }
    for(let i=0;i<4;i++)b.box(0x968979,2.184+i*.022,5.014,1.214,.05,1.001,.056,0,.085*i)
  }
  for(let i=1;i<4;i++){
    const p1=brickEdges[i],p2=brickEdges[(i+1)%4]
    const ff=frontage(p1,p2,0,0),side=batch.at(p1[0],y,p1[1],ff.yaw)
    const [w]=ff.local(...p2)
    wall(side,0,w,band,i===2?0xc7bfad:plaster)
    if(i===3){
      glass(side,w*.651,.147,2.826,4.415,3,detail)
      glass(side,1.44,3.572,1.131,.974,1,detail)
      glass(side,3.369,5.882,1.83,1.427,3,detail)
      bareStorey(side,w,[.126,2.971,5.893,w-.146],[[.741,1.851],[3.342,5.635],[6.126,7.51]],detail)
    }else{
      bareStorey(side,w,[.166,w/4,w/2,3*w/4,w-.158],i===2?[[1.077,3.936],[8.966,10.943]]:[],false)
    }
  }
  // A trapezoidal plan. Run roof sheets right up to the oblique front.
  const count=detail?14:7
  for(let j=0;j<count;j++){
    const a=-12.89+17.5*(j+.5)/count
    const [,v]=davi.local(...f.world(brickWidth*(1-(j+.5)/count),0))
    const [x,z]=davi.world(a,(v+29.25)/2)
    const p=batch.at(x,y,z,davi.yaw),d=29.25-v
    p.box(0xcfc9c0,0,10.477,.194,17.5/count+.006,.108,d-.413)
    p.box(0x4c413a,0,10.309,0,.111,.146,d-.195)
    p.box(0x9c8f7b,0,band,0,17.5/count+.006,.136,d-.304)
  }
}
