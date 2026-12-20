import {BufferGeometry,Float32BufferAttribute} from 'three'
import type {Batch} from './kit'

// The little display tent has a rectangular ground sheet. Model
// the fabric in four panels between the crossing poles. Gather the
// front panel up along the right-hand seam to leave a triangular door.
const steps=16
const at=(u:number,v:number,s:number)=>{
  const angle=Math.PI/2*s
  const radius=Math.cos(angle)
  return [u*.743*radius,1.256*Math.sin(angle),v*.783*radius]
}

export function fabric(){
  const xyz:number[]=[],indices:number[]=[]
  for(let face=0;face<4;face++){
    for(let j=0;j<=steps;j++){
      const s=j/steps
      for(let k=0;k<=6;k++){
        const t=k/6
        const u=face===0?1-(1-t)*(.341+1.659*Math.min(s/.721,1)):2*t-1
        const v=1+.132*(1-u*u)*Math.sin(s*Math.PI)
        const [x,y,z]=at(u,v,s)
        const i=xyz.length/3
        if(face===0)xyz.push(x,y,z)
        if(face===1)xyz.push(x,y,-z)
        if(face===2)xyz.push(.95*z,y,x/.95)
        if(face===3)xyz.push(-.95*z,y,x/.95)
        if(!k||!j)continue
        const pair=[i-8,i-7,i,i,i-1,i-8]
        indices.push(...(face===1||face===2?pair.reverse():pair))
      }
    }
  }
  const shell=new BufferGeometry()
  shell.setAttribute('position',new Float32BufferAttribute(xyz,3))
  shell.setIndex(indices)
  shell.computeVertexNormals()
  return shell
}

export function tent(b:Batch){
  const navy=0x223456,orange=0xe97834
  b.add('tent',navy,0,.03,0,1,1,1)
  b.box(0x24212a,0,.057,0,1.482,.08,1.552)
  b.add('shade',navy,0,.027,0,1.947,1,2.053)
  for(const u of [-1,1])for(const v of [-1,1]){
    for(let j=0;j<steps;j++){
      const [x,y,z]=at(u,v,j/steps),[a,c,d]=at(u,v,(j+1)/steps)
      const span=Math.hypot(a-x,d-z)
      b.box(orange,(x+a)/2,.047+(y+c)/2,(z+d)/2,.037,.037,
        Math.hypot(span,c-y)+.005,Math.atan2(a-x,d-z),0,Math.atan2(y-c,span))
    }
  }
  b.add('body',orange,0,1.305,0,.165,.061,.176)
  b.box(0x8e9095,-.239,.161,.89,.679,.327,.028,0,0,-.229)
  b.box(0xfff6e4,-.239,.172,.906,.633,.267,.02,0,0,-.229)
  b.letters('OFERTA',navy,-.241,.209,.918,.439,.122)
  b.box(orange,-.239,.117,.944,.366,.025,.018)
}
