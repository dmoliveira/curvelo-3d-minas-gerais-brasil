import type {Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {milton} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {policenaDrive,brickPanels,brickTrees,courtWalk,highCourt,leftEdge,policenaBikes,policenaRoad,
  rightEdge,villaTrees,villaWalk,yardTrees} from './policenaPlan'
import {cornerPost} from './fieldPlan'
import {span} from './streetEdge'
import {gate,wall,damp,tiles} from './miltonDetails'
import {pollard} from './miltonTrees'
import {streetTree} from './streetTree'
import {motorcycle} from './motor'
import {noParking} from './largoStreet'
import {markings} from './pedroStreet'

const pi=Math.PI,pier=0x9e9080,rail=0x534d47

// The high wall between Policena and the wire of the pitch changes
// material at the return. Use a common datum for each run of brick.
function enclosure(b:Batch,g:Ground,detail:boolean){
  const base=g(...toWorld(brickPanels[2]))
  for(let i=0;i<highCourt.length-1;i++){
    const a=toWorld(highCourt[i]),c=toWorld(highCourt[i+1])
    const dx=c[0]-a[0],dz=c[1]-a[1],w=Math.hypot(dx,dz)
    const y=i<3?base:(g(...a)+g(...c))/2
    const panel=b.at(a[0],y,a[1],Math.atan2(-dz,dx))
    if(i===1||i===5){
      const tall=i===1?2.658:2.368
      gate(panel,w/2,.071,w,tall,i===1?0xa3b0b2:0xf5f1eb,detail,i===5)
      for(const x of [.052,w-.052])panel.add('wall',pier,x,.888,0,.175,3.713,.306)
      panel.box(rail,w/2,1.286,-.037,w,.071,.055)
      if(i===1){
        panel.box(rail,.632,1.516,.015,.137,.242,.073)
        panel.box(0xc6c5af,.633,1.519,.056,.094,.145,.013)
      }else{
        panel.box(0xf4edde,w/2,1.28,.01,w,.174,.076)
        wall(panel,-.126,w+.126,2.846,0xf2d3b7,2.421,.414)
        tiles(panel,w/2,2.809,.458,w+.57,1.445,.312,0xb25f3d,detail)
      }
      continue
    }
    if(i===3||i===6){
      const tint=i===3?0xe0dfd3:0xf2d0b7
      wall(panel,0,w,2.816,tint)
      panel.box(0xb4a290,w/2,2.789,-.073,w,.081,.32)
      if(!detail)continue
      damp(panel,0,w,-.106,1.811,0x575d4f)
      damp(panel,0,w,.714,2.116,0x9a9079)
      if(i===6){
        panel.box(0x503e32,.678,1.741,.013,.328,.097,.063)
        panel.box(0xae9885,1.296,1.609,.018,.29,.418,.041)
        panel.box(rail,1.296,1.636,.042,.188,.189,.011)
      }
      continue
    }
    const h=i<3?2.879:i===4?2.85:2.352
    const n=Math.max(1,Math.round(w/2.636)),width=w/n
    for(let j=0;j<n;j++){
      const x=width*(j+.5),l=width*j
      panel.add('brick',j%3?0xffe9cf:0xe1e9df,x,h/2-.647,-.105,width,h+1.294,.209)
      panel.add('wall',pier,l,1.031,-.093,.152,h+.794,.262)
      if(!detail||i>=7)continue
      panel.add('wall',0xac9d8f,x,h-.169,-.087,width,.153,.219)
      damp(panel,l+.067,l+width-.071,-.21,1.376,0x736656)
      if((j+2*i)%4===1)damp(panel,l+.71,l+1.642,.654,.531,0xf1e4d4)
      for(let k=0;k<9;k++)panel.box(k%4?0xb05f40:0x995139,l+width/9*(k+.5),h+.025,-.08,width/9-.009,.137,.196)
    }
  }
}

function furniture(b:Batch,g:Ground){
  const place=([u,v]:Pair,yaw=0)=>{
    const [x,z]=milton.world(u,v)
    return b.at(x,g(x,z),z,milton.yaw+yaw)
  }
  const p=place(cornerPost,pi/2)
  noParking(p.at(0,0,.161),'INÍCIO')
  p.box(pier,0,7.438,.422,.778,.069,.719)
  p.add('post',0xa29d93,0,7.883,.489,.56,.869,.56)
  for(const h of [7.537,8.253])p.add('post',0x706d62,0,h,.489,.59,.067,.59)
  const cover=place([-61.21,-2.12])
  for(const [diameter,tint,high] of [[.851,0x96897c,.044],[.727,0x524941,.052],[.587,0x615646,.057]])
    cover.add('post',tint,0,high,0,diameter,.012,diameter)
  for(const point of [[-50.692,-5.357],[-65.085,-4.827]] as Pair[]){
    const drain=place(point)
    drain.box(pier,0,.054,0,1.191,.069,.464)
    drain.box(rail,0,.091,.054,1.079,.067,.329)
    for(let i=-5;i<=5;i++)drain.box(0x898071,i*.094,.111,.055,.049,.058,.299)
  }
}

export function policenaStreet(b:Batch,g:Ground,road:Surface,cement:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(policenaRoad.map(toWorld).map(centimetres),g,.027,1.26)
  for(const line of [courtWalk,villaWalk])cement.patch(line.map(toWorld).map(centimetres),foot,.031,.676)
  enclosure(b,g,detail)
  for(const [i,[s,d,h,w]] of yardTrees.entries()){
    const [x,z]=milton.world(s,d)
    streetTree(b.at(x,g(x,z),z),h,w,i*23+57,true,detail)
  }
  for(const [i,[s,d,h,w]] of [...brickTrees,...villaTrees].entries()){
    const [x,z]=milton.world(s,d),root=b.at(x,foot(x,z)+.036,z,milton.yaw)
    pollard(root,h,w,231+i*17,detail)
    root.add('post',0x735d48,0,-.009,0,.913,.041,.878)
  }
  if(!detail)return
  for(const edge of [rightEdge,leftEdge])for(let j=1;j<edge.length;j++){
    span(b,g,toWorld(edge[j-1]),toWorld(edge[j]),1.08,(p,w,r,k,n)=>{
      const v=edge[j-1][1]+(edge[j][1]-edge[j-1][1])*(k+.5)/n
      const low=policenaDrive(edge===leftEdge,v)
      p.box(edge===leftEdge?pier:0xd4cabc,0,.053-.095*low,0,w-.011,.157,.154,0,r)
    })
  }
  const seam=markings(b,foot)
  for(let v=-10.611;v> -91.591;v-=1.366){
    seam(...milton.world(Math.max(-63.334,-62.952+.01*(v+7)),v),...milton.world(-60.903+.017*(v+11),v),.013,0x766b5c,.04)
    if(v> -77.257)seam(...milton.world(-50.902+.013*(v+8),v),...milton.world(-53.762+.014*(v+20),v),.014,0x82786c,.04)
  }
  furniture(b,g)
  for(const [s,d,yaw,tint] of policenaBikes){
    const [x,z]=milton.world(s,d)
    motorcycle(b.at(x,g(x,z)+.039,z,milton.yaw+yaw),tint)
  }
}
