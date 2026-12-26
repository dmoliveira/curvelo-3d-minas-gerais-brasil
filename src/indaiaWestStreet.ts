import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {upper,upperPoles} from './diamantePlan'
import {westStreet,westPaths,westPoles,westTrees,eastSide,westSide,greySide,raisedBin,redBin} from './indaiaWestPlan'
import {centimetres,homeRise} from './miltonWalk'
import {damp,gate,wall} from './miltonDetails'
import {kerb,span} from './streetEdge'
import {markings,powerLine} from './pedroStreet'
import {streetTree} from './streetTree'
import {pollard} from './miltonTrees'
import {featherPalm} from './miltonCorner'
import {indaiaVerge} from './indaiaVerge'
import {fanPalm} from './indaiaGardens'

const pi=Math.PI
function shoulderWalls(b:Batch,g:Ground,detail:boolean){
  const fore=(a:number)=>davi.world(a,114.58)
  // The small gate is shaded by a low tree and cuts through the
  // planted strip. Keep the junction side free of trunks.
  for(const [l,r] of [[-55.652,-29.795],[-27.388,-15.177]])
    span(b,g,fore(l),fore(r),4.689,(p,w,t)=>{
      p.add('wall',0x83898a,0,1.282,-.112,w+.025,3.832,.253,0,t)
      if(detail)damp(p,-w/2,w/2,-.036,1.213,0x485655)
    })
  const [x,z]=fore(-28.592),brown=b.at(x,g(x,z)+.115,z,davi.yaw)
  wall(brown,-1.23,1.23,3.076,0x83898a,2.228)
  gate(brown,0,-.062,2.407,2.302,0x65462f,detail)
  pollard(brown.at(-1.688,-.218,-1.6),7.236,6.841,765,detail)
  for(const [a,c,h] of [[-24,107,8],[-19.4,102.2,7.2],[-22.01,102.471,7.484],[-17.302,103.899,8.162],[-11.956,106.87,7.11]]){
    const [u,v]=davi.world(a,c),p=b.at(u,g(u,v),v)
    if(a< -23)fanPalm(p,h,-a,detail)
    else featherPalm(p,h,-a*1.448)
  }
  const flank=(c:number)=>davi.world(-13.68,c)
  const edge=(a:number,c:number)=>{
    const [u,v]=davi.world(a,c)
    return b.at(u,g(u,v),v,davi.yaw-pi/2)
  }
  for(const [l,r] of [[128.48,162.272],[162.272,177.6]]){
    const split=l>160
    span(b,g,flank(l),flank(r),3.384,(p,w,t,i)=>{
      const tint=split?0x9a9381:i%2?0xa49d94:0xaaa197
      p.add('wall',tint,0,1.524,-.131,w+.016,4.037,.272,0,t)
      p.box(0x898274,-w/2,1.595,.012,.119,3.912,.083)
      if(!detail)return
      damp(p.at(0,0,.014),-w/2,w/2,-.323,1.582,0x534b45)
      p.add('rainMarks',0x665848,0,2.894,.025,w,1.252,1,0,pi)
      if(split){
        for(let j=0;j<14;j++)p.box(0x847868,0,.486+j*.22,.01,w,.012,.022,0,t)
        for(let j=0;j<6;j++)p.box(0x89786b,(j-2.5)*w/6,1.796,.012,.018,3.425,.017)
      }
    })
  }
  const panel=edge(-13.68,152.84)
  panel.box(0x605f5e,0,.329,.186,.642,.336,.425)
  panel.box(0x898786,0,.532,.196,.689,.091,.464)
  panel.box(0x9b9b91,0,1.678,.069,.331,.577,.151)
  panel.box(0x36383b,0,1.756,.151,.168,.197,.029)
  panel.box(0x544d45,.178,2.137,.045,.05,4.667,.057)
  edge(-13.68,166.197).box(0xd8c4b5,0,1.768,.018,.94,1.613,.071)
  // Unfinished brick returns, dry earth forecourt and rust gate on
  // the next lot. Leave the trees at the street end visible beyond it.
  const [u,v]=davi.world(-27.08,178.545)
  const p=b.at(u,g(u,v)+.118,v,davi.yaw+pi/2)
  for(let j=0;j<6;j++){
    const x=-8.558+1.556*j
    p.add('wall',j%2?0x988775:0xa18f7e,x,.818,-.135,1.55,2.169+j*.031,.267)
    p.box(0x7a6d5c,x-.773,.772,0,.086,2.266,.103)
    if(!detail)continue
    damp(p,x-.775,x+.768,.039,1.137,0x634e3a)
    for(let j=0;j<2;j++)p.box(0x705f50,x,.562+j*.651,.008,1.527,.031,.032)
  }
  p.add('brick',0xf6b496,-9.344,1.298,-4.211,.223,3.939,8.331)
  p.add('brick',0xf2b79d,4.796,1.313,-4.209,.242,3.89,8.356)
  p.add('roof',0xead3b2,-2.49,2.243,-5.748,13.392,.152,4.216,0,0,.125)
  p.add('wall',0xad916c,3.934,.872,-.114,1.978,2.939,.241)
  gate(p,1.498,-.078,2.989,2.194,0x9a5739,detail)
  for(let i=0;i<2;i++)for(const s of [-1,1])p.box(0x734232,.745+1.489*i,1.015,0,.05,2.491,.033,0,s*.579)
  p.box(0x786b57,4.069,.569,.022,.632,.404,.094)
}

function gardens(b:Batch,g:Ground,detail:boolean){
  const at=(a:number,c:number)=>{
    const [x,z]=davi.world(a,c)
    return b.at(x,g(x,z)+.042,z,davi.yaw)
  }
  westTrees.forEach((pt,i)=>{
    const p=at(...pt)
    streetTree(p,i?7.516:3.269,i?6.324:3.721,i*11+26,true,detail)
    if(i)pollard(p.at(-.584,.001,.448),6.946,5.112,37+i,detail)
    p.box(0x6e6146,0,0,0,.866,.061,.791)
  })
  const bin=at(...raisedBin)
  bin.add('post',0xb8b9b3,0,.555,0,.068,1.125,.068)
  for(let j=0;j<4;j++)bin.add('ring',0xc4bfb7,0,1.006+j*.064,0,.566+.062*j,1.055+.143*j,.033,0,0,pi/2)
  for(let j=0;j<7;j++)bin.box(0xccc9b9,0,1.088,0,.033,.038,.631,j*.441)
  const red=at(...redBin)
  red.add('post',0x9d4e34,0,.449,0,.061,1.078,.059)
  red.box(0xb8754c,0,1.138,0,.962,.033,.31)
  for(let i=-6;i<=6;i++)for(const s of [-1,1])
    red.box(0x734a39,i*.069,.998,s*.145,.013,.274,.016,0,-i*.038,s*.229)
  if(!detail)return
  for(let i=0;i<117;i++){
    const a=-55.561+i*.379
    if(a> -30.061&&a< -27.192)continue
    const p=at(a,115.064)
    p.add('tuft',i%4?0x527132:0x788138,0,.059,0,.537,1.08+.133*Math.sin(i),.594,i*.822)
    if(i%3===2){
      p.add('post',0x899142,0,.259,.026,.013,.547,.012)
      p.add('produce',0xf8f1dd,0,.529,.026,.058,.032,.044)
    }
  }
  for(let j=0;j<16;j++){
    const p=at(-25.781,164.098+j*.564)
    p.box(j%2?0xc7ad8e:0xcbb699,0,.053,0,1.416,.073,.397)
  }
  for(let i=0;i<4;i++){
    const p=at(-24.929-i*.51,163.054)
    p.box(0xe1c6a2,0,.051,0,.382,.063,1.149)
  }
  for(let i=0;i<36;i++){
    const p=at(-14.119,161.788+i*.414)
    p.add('tuft',0x719038,0,0,0,.57,.44+Math.cos(i)*.138,.679,i*.351)
  }
  const d=at(-20.287,173.716)
  d.add('post',0x4c4841,0,.038,0,.659,.022,.654)
  d.add('ring',0x635f58,0,.061,0,.498,.498,.031,0,0,pi/2)
}

export function indaiaWest(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,lawn:Surface,earth:Surface,lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(westStreet.map(centimetres),g,.028,1.247)
  for(const ring of westPaths)cement.patch(ring.map(centimetres),foot,.025,.541)
  const patch=(material:Surface,a:number,r:number,c:number,f:number)=>
    material.patch(([[a,c],[r,c],[r,f],[a,f]] as Pair[]).map(upper).map(centimetres),foot,.043,.461)
  patch(lawn,-27.067,-24.532,163.701,173.54)
  patch(lawn,-55.652,-29.815,114.58,115.598)
  patch(lawn,-27.367,-15.18,114.58,115.62)
  patch(earth,-27.069,-24.553,173.576,187.901)
  patch(lawn,-27.069,-24.568,187.91,194.025)
  patch(lawn,-16.317,-13.702,193.172,194.009)
  kerb(b,g,eastSide.map(upper),0xf4eee1)
  kerb(b,g,westSide.map(upper),0xe6dfd2)
  kerb(b,g,greySide.map(upper))
  indaiaVerge(b,g,foot,lawn,lights,detail)
  shoulderWalls(b,g,detail)
  gardens(b,foot,detail)
  const poles:[number,number,number][]=[[...upper(upperPoles[3]),davi.yaw+pi/2],
    ...westPoles.map((pt,i):[number,number,number]=>[...upper(pt),davi.yaw+(i===2?pi/2:0)])]
  powerLine(b,walls,g,poles,[[0,1,true],[1,2],[0,3]],1)
  for(const [x,z] of poles.slice(1)){
    const pole=b.at(x,g(x,z),z,davi.yaw-pi/2)
    pole.add('post',0x656460,0,7.86,1.31,.076,2.767,.072,0,0,1.277)
    pole.box(0x5f6264,0,8.236,2.65,.354,.181,.736)
    pole.add('light',0xffe8c3,0,8.171,2.677,.354,.109,.572)
    lights.push([x,z])
  }
  if(!detail)return
  const joint=markings(b,foot)
  for(let i=-55.359;i< -15.05;i+=1.076)
    joint(...davi.world(i,115.583),...davi.world(i,117.371),.014,0x938273,.033)
  for(let i=129.113;i<177.393;i+=1.104)
    joint(...davi.world(-16.215,i),...davi.world(-13.72,i),.016,0x807d78,.032)
  for(let i=177.69;i<193.302;i+=.232)
    joint(...davi.world(-16.226,i),...davi.world(-13.708,i),.013,0x9c9079,.032)
  for(let i=-16.163;i< -13.78;i+=.23)
    joint(...davi.world(i,177.62),...davi.world(i,193.188),.012,0x9c9079,.033)
}
