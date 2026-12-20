import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import {basilicaFrame as f} from './placement'
import {jkGarage,jkParapet,lotCorner} from './jkPlan'

const khaki=0x918069,ivory=0xfff9e9,plaster=0xf6e6ca,bronze=0x55483c,rock=0xcfae97

export function ironPanel(b:Batch,w:number,low:number,high:number,paint=khaki){
  const n=Math.ceil(w/.121)
  for(let j=0;j<=n;j++){
    const width=j===0||j===n?.056:.026
    b.box(paint,w*(j/n-.5),(high+low)/2,0,width,high-low,.056)
    if(j<n)b.box(bronze,w*((j+.5)/n-.5),high-.133,0,.013,.256,.015)
  }
  for(const y of [low+.026,high-.271,high-.016])b.box(paint,0,y,0,w+.033,.049,.076)
  for(let k=1;k<=3;k++)b.box(bronze,0,high-.064*k,0,w,.012,.018)
}

// Flat four-leaf garage doors. The downhill set has a second row of
// dark hinge plates. Each concrete jamb absorbs the change in grade.
function fourLeaves(b:Batch,w:number,h:number,downhill:boolean){
  const face=downhill?0xb4c6d1:0xe0cba4,shadow=downhill?0x576265:0x877159
  b.box(shadow,0,h/2,-.064,w+.077,h+.17,.123)
  for(let j=0;j<4;j++){
    const x=w*(j-1.5)/4
    b.box(face,x,h/2,.021,w/4-.024,h,.077)
    b.box(shadow,x+w/8-.036,h/2,.064,.012,h,.016)
    if(downhill){
      b.box(0x91a7b6,x,h*.645,.065,w/4,.058,.051)
      for(const s of [-1,1])b.box(shadow,x+s*w*.093,h*.647,.094,.091,.048,.016)
    }
  }
  for(const s of [-1,1]){
    b.box(shadow,s*.07,.995,.105,.028,.23,.044)
    for(const y of [.89,1.095])b.box(shadow,s*.07,y,.08,.046,.031,.071)
  }
}

function evergreens(b:Batch){
  // The trees stand in the gap between the panes and the grille.
  for(const [x,h] of [[33.305,3.547],[39.968,2.946],[45.907,3.025]]){
    const a=b.at(x,.682,37.248)
    a.add('trunk',0x78614a,0,h*.358,0,.132,h*.858,.125)
    for(let i=0;i<31;i++){
      const t=i/31
      const crown=a.at(0,h*t,0,i*2.39)
      crown.add('leaf',i%3?0x48612b:0x657a32,(.289+.121*Math.sin(i))*(1-t),.058,0,1.003-.747*t,h*.323,1,.152*i,-.137)
    }
  }
  for(const [x,z] of [[25.499,37.806],[27.843,37.164],[39.517,37.074],[43.279,37.932]]){
    for(let i=0;i<13;i++){
      const leaf=b.at(x,.823,z,i*2.39)
      leaf.add('blade',i%3?0x6f883e:0xa7a03c,0,.157,.268,.162,.126,.741,0,0,-.532-.318*Math.cos(i*1.97))
    }
  }
}

export function sideGarden(batch:Batch,walls:Walls,ground:Ground){
  const [start,z]=lotCorner,base=ground(...f.world(start,z))
  const b=batch.at(f.east,base,f.south,f.yaw)
  const top=3.354,low=1.104,w=(jkParapet-start)/8
  const sill=(x:number)=>ground(...f.world(x,z))-base
  const plate=(x:number,width:number)=>walls.add(...f.world(x,z),width,.386,f.yaw)
  plate((start+jkGarage)/2,jkGarage-start+.19)
  for(let i=0;i<8;i++){
    const x=start+w*(i+.5),bottom=sill(x)-.278,a=b.at(x,0,z,pi)
    a.add('fieldstone',rock,0,(bottom+low)/2,0,w+.008,low-bottom,.352)
    a.box(0x948172,0,low,0,w+.008,.047,.365)
    if(i%2)ironPanel(a,w-.049,low+.023,top-.405)
    else a.add('wall',plaster,0,(low+top-.274)/2,0,w,top-low-.274,.279)
  }
  b.box(ivory,(start+jkParapet)/2,top-.142,z,jkParapet-start+.281,.284,.395)
  // A narrow sliver of the carport and the lawn are visible through
  // the grille. Support the garden above the two lower garage doors.
  b.box(0x728841,(start+jkParapet)/2,.344,z+1.593,jkParapet-start-.198,.887,2.962)
  evergreens(b)
  const joint=50.395
  for(const [a,c] of [[jkParapet,joint],[joint,jkGarage]]){
    const down=a===joint,width=c-a,x=(a+c)/2,h=sill(x),tint=down?ivory:plaster
    const entry=b.at(x,0,z,pi)
    const beam=down?1.494:1.389,head=h+2.322
    entry.add('wall',tint,0,(head+beam)/2,0,width,beam-head,.313)
    entry.box(ivory,0,top-.129,0,width,.258,.461)
    entry.box(0x625545,0,top+.024,0,width,.058,.434)
    entry.box(0xbab2a2,0,beam,0,width,.068,.351)
    ironPanel(entry,width-.238,beam+.024,top-.33)
    fourLeaves(entry.at(0,h-.123,-.136),width-.211,2.372,down)
    entry.add('wall',0x917f66,0,.702,-1.565,width,.336,2.974)
    entry.add('wall',0xa29071,0,-.847,-1.593,width,3.143,2.893)
  }
  for(const x of [jkParapet,joint,jkGarage]){
    const h=sill(x)-.18
    b.add('wall',x===jkParapet?plaster:ivory,x,(h+top)/2,z,.267,top-h,.423)
  }
  const end=(jkGarage+jkParapet)/2,length=jkGarage-jkParapet
  b.add('wall',plaster,end,1.437,z+2.865,length,3.017,.244)
  b.add('wall',plaster,jkParapet,1.511,z+1.511,.256,3.014,2.873)
  b.add('roof',0x978878,end,top-.188,z+1.512,length+.052,.094,2.976,0,0,-.089)
}
