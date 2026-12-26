import {Matrix4} from 'three'
import {random,pi,type Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import type {Pair} from './places'
import {milton} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {upperLane,rimWalk,rim,bankEdge,apronTrees,vergeTrees,cones,longBay,lowerCar} from './largoApron'
import {streetTree} from './streetTree'
import {kerb,span} from './streetEdge'
import {markings} from './pedroStreet'
import {flatbed} from './freight'
import {car} from './motor'

const chalk=0xd5cdbb,yellow=0xd4a45a

function bayLines(b:Batch,g:Ground){
  const line=markings(b,g)
  const draw=(p:Pair,q:Pair,tint=chalk,w=.106)=>line(...toWorld(p),...toWorld(q),w,tint,.044)
  const row=(start:number,end:number,v:number,n:number,width:number,slope:number)=>{
    const at=(u:number,k:number):Pair=>[u+.017*k*width,v+k*width-slope*(u-start)]
    for(let j=0;j<=n;j++){
      draw(at(start,j),at(end,j),j===1?0xada692:chalk,j===1?.084:.127)
      for(let p=start-7;p>end;p-=7)draw(at(p,j),[p+.017*j*width,at(p,j)[1]+.266],0xc3bcaa,.086)
    }
    for(const p of [start,end])draw(at(p,0),at(p,n))
  }
  // The first two islands are long and straight. The last one loses
  // half its length where the lane from Davi comes in diagonally.
  row(-108.716,-167.336,18.376,2,4.305,.0135)
  row(-108.133,-166.939,34.309,2,3.976,.0127)
  row(-139.295,-166.581,50.975,2,4.443,.0134)
  draw([-108.417,10.912],[-168.426,12.546])
  draw([-168.426,12.546],[-168.704,8.331])
  for(let i=0;i<8;i++){
    const u=-163.791+7*i,v=12.409-.188*i
    draw([u,v],[u-.017,v+.298])
  }
  draw([-177.72,11.329],[-174.314,60.142],0xbeb49d,.143)
  draw([-173.139,11.517],[-171.299,60.823],yellow,.125)
  const arc:Pair[]=[[-171.299,60.823],[-171.122,62.544],[-170.619,64.244],[-169.794,65.474],
    [-168.718,66.496],[-167.496,67.038],[-165.922,67.252],[-164.31,67.032],[-149.696,61.172]]
  for(let i=1;i<arc.length;i++)draw(arc[i-1],arc[i],yellow,.128)
  for(const p of [[-172.928,78.49],[-161.843,72.277],[-152.68,81.604]] as Pair[]){
    const [u,v]=p
    draw(p,[u+6.87,v+8.119],0xb9b19f,.116)
  }
  draw([-172.928,78.49],[-161.843,72.277])
  draw([-183.211,66.712],[-173.971,61.494])
  // Patches of faded tar in the large, mostly unoccupied paved area.
  const rng=random(709)
  for(let i=0;i<92;i++){
    const s=-108.216-71.427*rng(),t=12+rng()*Math.min(46,-.418*s-19)
    const [x,z]=milton.world(s,t)
    b.add('shade',0x564435,x,g(x,z)+.031,z,.26+rng()*.888,1,.244+rng()*.667,s)
  }
}

function grove(b:Batch,g:Ground,detail:boolean){
  const rng=random(9562)
  for(const [i,[u,v,h,w]] of apronTrees.entries()){
    const [x,z]=milton.world(u,v)
    const tree=b.at(x,g(x,z),z)
    streetTree(tree,h,w,312+i,true,false)
    for(let j=0;j<(detail?9:4);j++){
      const a=j*2.4,r=w*.341*rng(),y=h*(.191+rng()*.436)
      for(const k of [0,1])
        tree.add('leaf',[0x3a5f31,0x66803b,0x798b3f][j%3],r*Math.cos(a),y,r*Math.sin(a),w*.722,h*.626,1,a+k*1.51,.19*rng())
    }
  }
  if(!detail)return
  for(let i=0;i<69;i++){
    const v=30+i*.913,u=-208+(v-32)*.47+Math.max(0,v-60)*.297
    const [x,z]=milton.world(u-1.823*rng(),v)
    const p=b.at(x,g(x,z),z,milton.yaw+pi*rng())
    p.add('tuft',0x7a883f,0,-.033,0,1.412,1.588,1.267)
    for(const j of [0,1,2])p.add('leaf',j===0?0x52672b:0x779135,0,.911+.26*j,0,2.425,2.011+rng(),1,j*1.2,.211)
  }
}

function youngTrees(b:Batch,g:Ground,detail:boolean){
  for(const [i,[u,v,h,w]] of vergeTrees.entries()){
    const [x,z]=milton.world(u,v),p=b.at(x,g(x,z)+.058,z,milton.yaw)
    p.add('post',0x695440,0,.004,0,.581,.074,.581)
    if(u===-163.028){
      // The forked trunk leans away from the bay entrance.
      p.add('trunk',0x6e5240,-.361,.654,0,.184,1.559,.181,0,.5)
      for(const side of [-1,1]){
        p.add('trunk',0x745642,-1.085,1.865,side*.128,.114,1.336,.114,0,.565,-.207*side)
        streetTree(p.at(-1.395,2.395,side*.227),h-2.182,w*.797,2487+side,true,detail)
      }
      continue
    }
    p.add('trunk',0x725539,0,h*.26,0,.078,h*.547,.078)
    for(let k=0;k<10;k++){
      const a=k*2.399
      p.add('leaf',[0x637239,0x829548,0x9e9c52][(i+k)%3],
        .156*w*Math.cos(a),h*(.485+k*.033),.156*w*Math.sin(a),.963*w,.599*h,1,a,.114,.125)
    }
    if(!detail||h<1.4)continue
    for(let k=0;k<6;k++){
      const t=pi*k/3
      p.add('post',0x766754,.264*Math.cos(t),.659,.264*Math.sin(t),.013,1.303,.013)
    }
    for(const t of [.296,.548,.81,1.043,1.272])p.add('ring',0x786b59,0,t,0,.574,.574,.149,0,0,pi/2)
  }
}

export function parkingBays(b:Batch,g:Ground,road:Surface,cement:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(upperLane.map(centimetres),g,.034,2.342)
  cement.patch(rimWalk.map(centimetres),foot,.027,.753)
  kerb(b,g,rim.map(toWorld),0xdcd1b7)
  for(let i=1;i<bankEdge.length;i++){
    const wall=i===1
    span(b,g,toWorld(bankEdge[i-1]),toWorld(bankEdge[i]),wall?2.47:3.259,(p,w,r)=>{
      if(wall){
        p.add('wall',0xd6cbb7,0,.716,0,w+.032,1.521,.15,0,r)
        for(const h of [.474,.943])p.box(0xb0a592,0,h,.004,w,.017,.155,0,r)
      }else{
        p.box(0x897862,-w/2,.564,0,.097,1.377,.094)
        for(const h of [.297,.669,1.03])p.box(0x8a8173,0,h,0,w,.019,.015,0,r)
      }
    })
  }
  grove(b,g,detail)
  youngTrees(b,g,detail)
  const [x,z]=longBay.middle,yaw=longBay.yaw
  const wheel=(s:number)=>g(x+s*Math.sin(yaw),z+s*Math.cos(yaw))
  const high=wheel(8.363),low=wheel(-8.297),pitch=(high-low)/16.66
  const truck=b.at(x,high-8.363*pitch+.042,z,yaw)
  truck.transform.multiply(new Matrix4().makeRotationX(-Math.atan(pitch)))
  flatbed(truck,detail)
  const [a,c]=toWorld(lowerCar)
  car(b.at(a,g(a,c)+.054,c,milton.yaw+pi/2+.163),0xd7dad3,false)
  for(const [j,p] of cones.entries()){
    const [u,v]=toWorld(p),cone=b.at(u,g(u,v)+.038,v,milton.yaw)
    cone.add('spire',0xb54726,0,.365,0,.351,.882,.351)
    cone.box(0x692e1f,0,.023,0,.384,.049,.384)
    if(j)cone.add('post',0xf6f1d8,0,1.029,0,.072,1.137,.072)
  }
  if(detail)bayLines(b,g)
}
