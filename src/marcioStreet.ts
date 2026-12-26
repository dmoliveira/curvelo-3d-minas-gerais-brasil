import {random,type Batch,type Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {upper} from './diamantePlan'
import {lowerPoles} from './diamanteRowPlan'
import {basket} from './diamanteCrestStreet'
import {centimetres,homeRise} from './miltonWalk'
import {marcioRoad,marcioWalks,marcioPoles,marcioPosts,marcioHedge,marcioTrees,marcioPlants,
  marcioBins,marcioBike,marcioDrive,oddKerb,evenKerb,endBank,hedge} from './marcioPlan'
import {span} from './streetEdge'
import {markings,powerLine,cable} from './pedroStreet'
import {streetTree} from './streetTree'
import {pollard} from './miltonTrees'
import {motorcycle} from './motor'

const pi=Math.PI
function kerbs(b:Batch,g:Ground,edge:Pair[]){
  for(let i=1;i<edge.length;i++){
    const [a,c]=edge[i-1],end=edge[i]
    span(b,g,upper(edge[i-1]),upper(end),1.023,(p,w,r,j,n)=>{
      const t=(j+.5)/n
      const drive=marcioDrive(a,c+t*(end[1]-c))
      const h=.166-.113*drive
      p.box(j%5?0xe9e6d9:0xd7d2c6,0,h/2-.034,0,w-.006,h+.031,.163,0,r)
    })
  }
}

// The bare tree in front of 41 has two main forks and many fine twigs.
// The adjacent one over the parked motorcycle has a much denser crown.
function winterTree(p:Batch,detail:boolean){
  const rng=random(337)
  const count=detail?6:4
  p.add('trunk',0x705540,0,.896,0,.213,1.874,.239)
  function branch(b:Batch,h:number,d:number,n:number,angle:number){
    const tip=b.at(h*Math.sin(angle),h*Math.cos(angle),0)
    b.add('trunk',0x715843,h*Math.sin(angle)/2,h*Math.cos(angle)/2,0,d,h+.036,d,0,-angle)
    if(!n)return
    for(const side of [-1,1]){
      const arm=tip.at(0,0,0,rng()*1.371-.686)
      const lean=angle*.462+side*(.237+.474*rng())
      branch(arm,h*(.659+.171*rng()),d*.616,n-1,lean)
    }
  }
  for(let i=0;i<count;i++)branch(p.at(0,1.793,0,i*2.48),1.213+rng()*.687,.116,detail?5:3,.418+.333*rng())
}

function planting(b:Batch,g:Ground,foot:Ground,detail:boolean){
  const at=(pt:Pair)=>{
    const [x,z]=upper(pt)
    return b.at(x,foot(x,z)+.021,z,davi.yaw)
  }
  for(const [i,[a,c,h,w]] of marcioTrees.entries()){
    const p=at([a,c])
    if(i===1)winterTree(p,detail)
    else if(i===3)streetTree(p,h,w,316,true,detail)
    else pollard(p,h,w,831+i,detail)
  }
  for(const [i,pt] of marcioPlants.entries()){
    const p=at(pt),h=1.021+.412*Math.sin(i*2.71)
    p.add('post',0x70543b,0,h/2,0,.085,h,.082)
    for(let j=0;j<15;j++)p.add('blade',j%3?0x7f9949:0x5d7536,.146*Math.sin(j*2.41),
      h+.071*Math.cos(j),.14*Math.cos(j*2.41),.065,.576,.067,j*2.41,0,.81+.368*Math.cos(j))
    for(let j=0;j<4;j++)p.add('tuft',0x849c41,0,.018,0,.387,.275,.381,1.554*j)
  }
  // The paved end meets a hedge, with an opening off to one side
  // into a strip of bare earth. Retain the solid line under the leaves.
  for(let j=1;j<hedge.length;j++)span(b,g,upper(hedge[j-1]),upper(hedge[j]),3.114,(p,w,r)=>{
    p.box(0x534b3d,0,.421,-.048,w+.014,.966,.131,0,r)
    p.box(0x948879,0,.137,.091,w+.028,.348,.213,0,r)
    p.box(0x4c5a32,0,1.472,-.297,w+.071,2.988,.621)
  })
  const rng=random(897)
  for(const [i,pt] of marcioHedge.entries()){
    const p=at(pt)
    const height=i===5?2.897:4.702+.717*rng()
    p.add('ball',0x4b6930,0,height*.44,0,2.977,height*.931,2.135)
    const count=detail?43:14
    for(let j=0;j<count;j++){
      const a=j*2.37,t=(j+.5)/count
      const w=1.131+rng()*.94,side=1.23-.217*Math.cos(t*6.283)
      p.add('leaf',[0x668539,0x658337,0x476627,0x789439][j%4],side*Math.sin(a),
        height*(.211+.768*t),.928*Math.cos(a),w,w*.885,1,a,.601*rng(),.312*Math.cos(a))
    }
  }
  for(const pt of marcioBins)basket(at(pt),true)
  const [x,z]=upper(marcioBike)
  motorcycle(b.at(x,g(x,z)+.039,z,davi.yaw+.474),0x282827)
}

function poles(b:Batch,walls:Walls,g:Ground,lights:Pair[]){
  const [a,c]=upper(lowerPoles[2])
  const entries:[number,number,number][]=[[a,c,davi.yaw]]
  for(const p of marcioPoles)entries.push([...upper(p),davi.yaw])
  powerLine(b,walls,g,entries,[[0,1],[1,2],[2,3]],1)
  for(const [i,[x,z]] of entries.slice(1).entries()){
    if(i===2)continue
    const lamp=b.at(x,g(x,z),z,davi.yaw+pi/2)
    lamp.add('post',0x636562,0,7.513,1.461,.069,3.643,.058,0,0,1.037)
    lamp.box(0x515357,0,8.449,3.121,.338,.129,.746)
    lamp.add('light',0xffeabe,0,8.383,3.117,.298,.071,.656)
    lamp.box(0x3d4144,.219,5.044,.048,.237,.469,.346)
    lights.push([x,z])
  }
  for(const [i,pt] of marcioPosts.entries()){
    const [x,z]=upper(pt),[u,v]=upper(marcioPoles[i])
    const post=b.at(x,g(x,z),z,davi.yaw)
    post.add('post',0x555958,0,2.747,0,.134,5.661,.137)
    post.add('post',0x928c7c,0,.659,0,.183,1.367,.189)
    post.box(0x423e3b,0,5.37,0,.348,.113,.172)
    cable(b,[x,z],g(x,z)+5.349,[u,v],g(u,v)+7.067,.029)
    walls.add(x,z,.217,.211)
  }
}

export function marcioStreet(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,earth:Surface,lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(marcioRoad.map(centimetres),g,.035,1.032)
  for(const path of marcioWalks)cement.patch(path.map(centimetres),foot,.026,.437)
  earth.patch(endBank.map(centimetres),g,.041,.653)
  for(const line of [oddKerb.slice(1),evenKerb])kerbs(b,g,line)
  planting(b,g,foot,detail)
  poles(b,walls,g,lights)
  if(!detail)return
  const joint=markings(b,foot)
  for(let c=151.892;c<225.983;c+=1.574)
    joint(...davi.world(-105.717+.011*(c-151.892),c),...davi.world(-103.427+.017*(c-151.892),c),.019,0x8e8171,.046)
  for(let c=161.241;c<232.995;c+=1.639)
    joint(...davi.world(-95.508+.014*(c-161.241),c),...davi.world(-92.854+.016*(c-161.241),c),.02,0x8e8273,.044)
  for(const [a,c] of [[-102.954,172.618],[-102.741,211.646],[-104.877,225.563],[-94.461,213.308],
    [-95.138,169.994],[-94.278,227.454]]){
    const [x,z]=davi.world(a,c)
    for(let i=0;i<6;i++)b.add('tuft',i%2?0x7f8a47:0x9e953c,x+.163*Math.sin(i),foot(x,z)+.028,
      z+.191*Math.cos(i),.348,.221,.406,i*2.42)
  }
}
