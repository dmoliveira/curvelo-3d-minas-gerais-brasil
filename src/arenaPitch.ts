import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {arena,arenaLength,arenaWidth,frontGap} from './arenaPlan'
import {wire} from './streetEdge'

const pi=Math.PI,metal=0x494b49,wall=0x407242,cream=0xe8e0ae,chalk=0xf7f4df

// A shallow barrel roof in transverse strips. The eave, steel chords
// and web members use the same rise, and daylight enters on all sides.
function cover(b:Batch,detail:boolean){
  const half=arenaWidth/2,top=(x:number)=>10.241-2.02*(x/half)**2
  const n=detail?22:10,panel=arenaLength/7
  for(let i=0;i<n;i++){
    const span=(arenaWidth+.782)/n,x=span*(i-n/2),z=x+span
    const tilt=Math.atan2(top(z)-top(x),span),width=span/Math.cos(tilt)
    const level=(top(x)+top(z))/2
    b.box(i%2?0xb5b4ab:0xc0bfb8,x+span/2,level,0,width+.021,.126,arenaLength+.866,0,tilt)
    b.box(metal,x,top(x)-.107,0,.078,.161,arenaLength+.862)
    for(let j=0;j<=7;j++){
      const depth=panel*(j-3.5)
      b.box(metal,x+span/2,level-.848,depth,width+.032,.091,.107,0,tilt)
      if(detail){
        const d=top(z)-top(x)+(i%2?.629:-.629)
        b.box(0x696c66,x+span/2,level-.48,depth,Math.hypot(d,span),.048,.07,0,Math.atan2(d,span))
      }
    }
  }
  for(const s of [-1,1]){
    const side=b.at(s*(half-.079),0,0,s*pi/2)
    side.add('wall',wall,0,.417,0,arenaLength,.979,.181)
    side.add('wall',cream,0,1.08,0,arenaLength,.359,.183)
    side.box(metal,0,8.106,.136,arenaLength+.816,.194,.151)
    for(let j=0;j<=7;j++){
      const x=(j-3.5)*panel
      side.box(metal,x,4.047,0,.186,8.324,.19)
      if(!j)continue
      if(j===1||j===7)for(const t of [-1,1])
        side.box(metal,x-panel/2,4.069,.077,.074,Math.hypot(panel,6.478),.068,0,t*Math.atan2(panel,6.478))
      if(detail){
        wire(side.at(x-panel/2,0,-.084),panel,1.23,6.306,0,0x344337)
        side.box(metal,x-panel/2,7.404,-.147,.462,.249,.329,0,0,-.601)
        side.add('light',0xfff4ce,x-panel/2,7.308,-.264,.387,.113,.277,0,0,-.601)
      }
    }
  }
  for(const end of [-1,1]){
    const face=b.at(0,0,end*arenaLength/2)
    const parts=end===1?[[-half,frontGap[0]],[frontGap[1],half]]:[[-half,half]]
    for(const [a,c] of parts){
      face.add('wall',wall,(a+c)/2,.603,0,c-a,1.397,.166)
      face.add('wall',cream,(a+c)/2,1.522,0,c-a,.471,.17)
      if(detail)wire(face.at((a+c)/2,0,0),c-a,1.76,5.862,0,0x253e2d)
      for(const x of [a,c])face.box(metal,x,3.998,0,.107,8.174,.11)
    }
    face.box(metal,0,7.623,0,arenaWidth,.091,.113)
    if(end===1&&detail)wire(face.at((frontGap[0]+frontGap[1])/2,0,0),frontGap[1]-frontGap[0],2.558,5.061,0,0x253e2d)
  }
}

export function footballGoal(p:Batch,span:number,h:number,d:number,detail:boolean){
  const support=Math.hypot(h,d)
  p.add('post',chalk,0,h,0,.097,span+.076,.097,0,pi/2)
  for(const s of [-1,1]){
    const side=p.at(s*span/2,0,0,pi/2)
    side.add('post',chalk,0,h/2,0,.099,h,.099)
    side.box(0xe4e3cb,-d/2,h/2,0,.05,support,.052,0,-Math.atan2(d,h))
    side.box(chalk,-d/2,.137,0,d,.083,.051)
  }
  p.box(chalk,0,.132,d,span,.077,.058)
  if(detail){
    for(let i=0;i<=12;i++)p.box(0xe8e9df,0,.132+(h-.132)*i/12,d*(1-i/12),span,.014,.017)
    const n=Math.ceil(span/.167)
    for(let i=0;i<=n;i++)p.box(0xf7f4e7,span*(i/n-.5),h/2,d/2,.016,support,.017,0,0,-Math.atan2(d,h))
  }
}

export function arenaPitch(batch:Batch,ground:Ground,detail:boolean){
  const b=batch.at(arena.east,ground(arena.east,arena.south),arena.south,arena.yaw)
  for(let j=0;j<12;j++){
    const dz=arenaLength/12
    b.box(j%2?0x43814f:0x457c52,0,-.154,(j-5.5)*dz,arenaWidth,.446,dz+.002)
  }
  const line=(x:number,z:number,w:number,d:number)=>b.box(chalk,x,.081,z,w,.013,d)
  line(0,0,18.833,.085)
  b.add('ring',chalk,0,.094,0,5.65,5.65,.114,0,0,-pi/2)
  b.add('disk',chalk,0,.096,0,.234,.234,1,0,0,-pi/2)
  for(const s of [-1,1]){
    line(s*9.39,0,.084,35.979)
    line(0,s*17.982,18.845,.088)
    line(0,s*13.61,8.324,.085)
    for(const t of [-1,1])line(t*4.123,s*15.793,.083,4.36)
    footballGoal(b.at(0,.061,s*17.982,s>0?0:pi),3.17,2.043,.992,detail)
  }
  cover(b,detail)
}
