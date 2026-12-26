import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {largo} from './largoPlan'
import {along} from './contriaPlan'
import {centimetres,homeRise} from './miltonWalk'
import {shadeRow} from './somPlan'
import {compound,curbCar,daviDrive,daviEnd,daviPavement,daviWalk,edgePosts,endShade,outerWall,
  shed,shedLength,shedWidth} from './daviEndPlan'
import {pollard} from './miltonTrees'
import {streetTree} from './streetTree'
import {car} from './motor'
import {markings} from './pedroStreet'
import {kerb,span,wire} from './streetEdge'

const steel=0x686662,silver=0xb1b2a9,blue=0x476b8f,pi=Math.PI

// Light passes through the two open bays. Sheet metal only covers
// the upper part of the front and sides, leaving the posts exposed.
export function openShed(batch:Batch,g:Ground,detail:boolean){
  const w=shedWidth,l=shedLength,base=g(...shed.world(w/2,-l/2))
  const b=batch.at(shed.east,base,shed.south,shed.yaw)
  b.box(0x827973,w/2,.065,-l/2,w,.24,l)
  b.add('wall',0xddd3b9,w/2,2.489,-l+.1,w,6.811,.221)
  b.box(0x776450,w/2,.832,-l+.22,w,1.63,.043)
  for(const x of [.117,w-.117]){
    b.box(0xa7aaa7,x,5.342,-l/2,.106,1.944,l)
    b.box(steel,x,4.323,-l/2,.179,.116,l+.257)
    b.add('wall',0xb99479,x,.296,-l/2,.171,1.554,l)
    for(let i=0;i<=8;i++){
      const z=-.18-(l-.36)*i/8
      b.add('wall',i%3?0xb17b60:0xb39880,x,1.394,z,.256,4.661,.314)
      b.box(steel,x,4.624,z,.186,3.331,.194)
      if(detail&&i<8){
        const p=b.at(x,0,z-(l-.36)/16,pi/2)
        wire(p,(l-.36)/8-.114,1.068,3.226,0,0x746e63)
      }
    }
  }
  const rise=.828
  for(const side of [-1,1]){
    b.box(0xb9b9af,w*(.5+side*.25),6.241+rise/2,-l/2,w/2+.645,.097,l+.883,0,-side*.078)
    for(let i=0;i<=8;i++){
      const p=b.at(w*(.5+side*.25),0,-.18-(l-.36)*i/8)
      p.box(steel,0,6.517,0,w/2+.476,.186,.12,0,-side*.078)
      p.box(steel,0,5.779,0,w/2+.144,.125,.147)
      if(detail)for(let j=0;j<7;j++){
        const x=((j+.5)/7-.5)*w/2,h=.651-side*x*.078
        p.box(steel,x,5.804+h/2,0,.071,Math.hypot(w/14,h),.07,0,Math.atan2(w/14,h)*(j%2?1:-1))
      }
    }
  }
  b.box(0x72716a,w/2,5.114,0,w,1.686,.121)
  for(const [x,size] of [[1.987,3.97],[w-2.814,5.629]]){
    b.box(silver,x,5.194,.103,size,1.993,.075)
    if(detail)for(let i=.104;i<size;i+=.215)
      b.box(0x888f8f,x-size/2+i,5.19,.154,.035,1.967,.058)
  }
  for(const x of [.143,w/2,w-.143]){
    b.box(steel,x,2.879,.009,.167,5.964,.233)
    b.add('wall',0xab755c,x,1.326,.011,.339,2.871,.366)
  }
  if(detail){
    wire(b.at(w/2,0,.141),w,.253,4.059,0,steel)
    for(let i=0;i<=10;i++)b.box(0x8a8d83,w*i/10,2.251,.122,.059,4.239,.059)
    for(let j=1;j<8;j++)b.box(0xaaa99f,w*.5,6.241,-l*j/8,w+.462,.108,.06)
  }
}

function yardFence(b:Batch,g:Ground,detail:boolean){
  for(let i=1;i<=daviEnd.length;i++){
    if(i===3)continue
    const a=along(daviEnd[i-1]),c=along(daviEnd[i%daviEnd.length])
    const gate=i===2||i===4,wall=i>6
    span(b,g,a,c,gate?3.1:wall?6.6:2.761,(p,w,r,j,n)=>{
      const colour=gate?blue:0x817468
      if(wall){
        p.add('wall',0xa99b85,0,.859,0,w+.069,2.294,.157,0,r)
        return
      }
      p.box(colour,-w/2,1.052,0,gate?.126:.085,2.263,.122)
      if(j===n-1)p.box(colour,w/2,1.06,0,.13,2.276,.128)
      for(const y of [.144,2.073])p.box(colour,0,y,0,w+.022,.082,.084,0,r)
      wire(p,w,.196,1.843,r,gate?blue:0x807e75)
      if(gate){
        for(const y of [.748,1.597])p.box(blue,0,y,0,w,.056,.074,0,r)
        for(let k=1;k<5;k++)p.box(blue,(k/5-.5)*w,1.097,0,.037,1.944,.041)
      }
      if(i>=5){
        for(let k=0;k<4;k++){
          const h=1.4+.778*Math.sin(j*3.41+k*1.046)
          p.add('leaf',k%2?0x6c8042:0x536437,(k/4-.317)*w,h/2+.113,-.16,1.767,h+.683,1,k*.77)
          if(detail)p.add('tuft',0xa19f60,(k/4-.349)*w,.106,.167,1.156,.706,.91)
        }
      }
    })
  }
  const [x,z]=largo.world(161.457,-1.119)
  const sign=b.at(x,g(x,z),z,largo.yaw+.036)
  sign.box(0xe5dfca,0,1.473,.083,4.846,1.108,.066)
  sign.box(0xc19e77,0,1.033,.123,4.841,.169,.036)
  sign.letters('CURVELO',0x516277,0,1.518,.125,2.762,.501)
  for(let i=1;i<outerWall.length;i++)span(b,g,along(outerWall[i-1]),along(outerWall[i]),3.05,(p,w,r,j)=>{
    p.add('wall',0xb29a78,0,.631,0,w+.043,1.816,.182,0,r)
    p.add('leaf',0x748845,0,1.343,0,w*1.39,2.11,1,.037,.127,j*.088)
  })
}

export function endStreet(b:Batch,g:Ground,road:Surface,cement:Surface,earth:Surface,lawn:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  const at=(s:number,d:number,yaw=0)=>{
    const [x,z]=largo.world(s,d)
    return b.at(x,foot(x,z),z,largo.yaw+yaw)
  }
  cement.patch(daviWalk.map(centimetres),foot,.026,.487)
  road.patch(daviDrive.map(centimetres),g,.025,1.766)
  earth.patch(daviEnd.map(along).map(centimetres),g,.021,2.02)
  lawn.grid(...largo.world(162.037,-4.905),18.798,7.028,largo.yaw+.036,.028,g,1.257)
  // Two worn tracks soften the transition to the earthen apron.
  for(const a of [146.897,148.944]){
    for(let i=0;i<12;i++){
      const d=-1.31-i*1.123,s=a+.028*i*i
      at(s,d,-.046*i).add('shade',0x6b5748,0,.046,0,.688,1,2.384)
    }
  }
  yardFence(b,g,detail)
  for(const [i,[s,d]] of shadeRow.entries())
    pollard(at(s,d),7.238+.353*i,6.788+.201*i,327+i*27,detail)
  for(const [a,c,h,w] of endShade)streetTree(at(a,c),h,w,a,true,detail)
  for(const [i,[a,c,w,d]] of compound.entries()){
    const p=at(a,c)
    p.add('wall',0xc4b49b,0,i?1.191:.686,0,w,i?3.326:1.476,d)
    p.box(0x897562,0,i?2.832:1.416,0,w+.216,.114,d+.178)
  }
  for(const [a,c] of edgePosts){
    const p=at(a,c)
    p.add('post',0xc55e3d,0,.487,0,.174,1,.174)
    for(const y of [.382,.796])p.add('post',0xe1d8bc,0,y,0,.178,.172,.178)
  }
  if(!detail)return
  kerb(b,g,daviPavement.slice(0,4).map(along))
  kerb(b,g,daviPavement.slice(5).map(along))
  const paint=markings(b,g)
  paint(...largo.world(121.647,7.292),...largo.world(175.437,7.581),.117,0xd5ae6d,.049)
  paint(...largo.world(119.202,4.483),...largo.world(143.668,4.375),.094,0xd5cec0,.047)
  paint(...largo.world(151.487,4.191),...largo.world(178.723,4.002),.1,0xd5cec0,.048)
  for(let s=121.536;s<174.221;s+=1.747)
    markings(b,foot)(...largo.world(s,-.619),...largo.world(s,1.414-.018*Math.max(0,s-144)),.016,0xa69988,.033)
  car(at(...curbCar,pi/2).at(0,.045,0),0xc4c5c4,false)
}
