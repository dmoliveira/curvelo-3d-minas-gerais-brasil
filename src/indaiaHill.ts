import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {claySide,gate90,upperTrees,upper} from './diamantePlan'
import {davi} from './miltonPlan'
import {clay,damp,gate,oxide,tiles,wall} from './miltonDetails'
import {span} from './streetEdge'
import {featherPalm} from './miltonCorner'
import {pollard} from './miltonTrees'
import {streetTree} from './streetTree'

const pi=Math.PI,ash=0x78828c
// A thin line of loops on the capping, open to the sky.
export function coil(p:Batch,w:number,base:number,detail:boolean){
  if(!detail)return
  const n=Math.ceil(w/.347)
  for(let k=0;k<n;k++)p.add('wireLoop',0xc7c6bd,w*((k+.5)/n-.5),base+.208,-.048,.483,.483,.483,.88)
  p.box(0x686b67,0,base+.262,-.057,w,.013,.017)
}

// The rough brick and vent slots next to the last court frame are
// visible from the fork. Only a narrow wooden door meets the street.
export function clayAnnex(b:Batch,g:Ground,detail:boolean){
  const base=g(...claySide.world(5.505,.27))+.103
  const p=b.at(claySide.east,base,claySide.south,claySide.yaw)
  const sand=0x9c8672,cement=0xa7a298
  wall(p,0,.819,3.443,cement)
  wall(p,.819,1.691,3.443,cement,1.894)
  wall(p,1.691,5.505,3.374,sand)
  wall(p.at(0,0,-.327),0,4.764,3.22,0xba9377,-2,8.67)
  tiles(p.at(0,0,0,pi),-2.384,3.103,9.372,5.061,9.29,.279,clay,false)
  const leaf=p.at(1.255,-.19,-.09)
  leaf.add('wood',0xb28b66,0,1.033,0,.851,2.121,.105)
  leaf.box(oxide,0,.014,0,.92,.26,.26)
  const w=10.835,top=4.618,ridge=11.87
  wall(p.at(0,0,-.284),5.504,16.34,3.514,0x9c8877,-1.14,4.424)
  wall(p,5.505,16.34,3.959,0xa5907d)
  p.add('gable',0x9b8772,11.625,4.401,-2.33,9.404,1.011,4.667)
  wall(p,5.505,9.265,top,0xaa8d76,3.504)
  p.add('brick',0xedc5aa,6.351,4.577,-.021,1.641,.653,.096)
  tiles(p.at(5.213,0,-2.306,-pi/2),0,4.871,0,5.05,ridge-5.213,.069,clay,detail)
  tiles(p.at(16.536,0,-2.306,pi/2),0,3.99,0,5.05,16.536-ridge,.95,clay,detail)
  p.box(oxide,5.441,4.786,-2.282,.071,.124,5.093)
  p.box(oxide,5.505+w,3.96,-2.282,.069,.111,5.088)
  coil(p.at(2.739,0,0),5.47,3.39,detail)
  wall(p.at(0,0,.021),11.428,16.336,2.158,0xc6c6b9,.504,.052)
  if(!detail)return
  for(let i=0;i<8;i++)leaf.box(0x664634,(i-3.5)*.102,1.058,.056,.009,2.047,.012)
  leaf.add('brass',0xb9afa3,-.339,1.152,.084,.043,.17,.084)
  for(let j=0;j<9;j++){
    p.add('disk',0xc0b09e,1.984+j*.394,2.886,.018,.137,.137,1)
    p.add('disk',0x423936,1.984+j*.394,2.887,.025,.079,.079,1)
  }
  for(let j=0;j<2;j++){
    p.box(0xbca68f,6.594+1.178*j,3.281,.008,1.146,.187,.024)
    p.box(0x342c25,6.594+1.178*j,3.302,.024,.906,.088,.016)
  }
  for(let j=1;j<=4;j++)p.box(0xbcb1a1,5.51+j*2.141,1.754,.014,.047,4.145,.041)
  damp(p,1.689,5.445,-.083,1.392,0x776350)
  damp(p,5.509,11.395,.123,1.424,0x8d6d50)
  damp(p.at(0,0,.046),11.47,16.287,.534,.87,0xb4a99a)
  for(let j=0;j<23;j++)p.box(0xc5c3b6,11.555+j*.205,2.103+.066*Math.sin(j*2.53),.042,.223,.152,.021)
  for(let j=0;j<4;j++)for(let i=0;i<6-j;i++)
    p.box((i+j)%3?0xa9694b:0xad7958,2.313+j*.056+i*.244,.088+j*.133,.022,.234,.122,.028)
}

function greyEnclosure(b:Batch,g:Ground,detail:boolean){
  // The newer entrance cuts the corner diagonally. It supersedes the
  // square walled garden visible on the earlier uphill pass.
  const base=g(gate90.east,gate90.south)+.134
  const p=b.at(gate90.east,base,gate90.south,gate90.yaw),w=6.925
  wall(p,0,.466,2.985,ash)
  wall(p,.466,4.248,2.985,ash,2.265)
  wall(p,4.248,w,2.985,ash)
  gate(p,2.357,-.031,3.782,2.286,0x59412f,detail)
  p.box(0x604735,2.356,2.256,-.036,3.779,.043,.086)
  for(const i of [4.922,6.407])p.box(0x464545,i,2.276,.004,.115,.047,.038)
  const t=b.at(gate90.east,base,gate90.south,davi.yaw)
  t.box(0x393737,-.556,1.663,.019,.42,.267,.036)
  t.letters('90',0xf9f8eb,-.558,1.658,.047,.29,.173)
  wall(t,-17.267,0,2.985,ash)
  if(detail)damp(t,-17.231,-.275,-.327,1.248,0x747564)
  const front=(c:number)=>davi.world(6.45,c)
  for(const [start,end] of [[109.215,92.011],[91.189,65.38]]){
    span(b,g,front(start),front(end),4.462,(q,l,r,i)=>{
      const width=l*Math.cos(r),h=start>100?2.872:2.783
      q.add('wall',i%2?0x898e92:0x8d9094,0,h/2-.126,-.091,l+.051,h+.512,.193,0,r)
      if(!detail)return
      q.box(0x928f90,0,h+.122,-.075,l+.046,.058,.228,0,r)
      damp(q.at(0,0,.02),-width/2,width/2,-.073,1.19,0x65615e)
      for(let j=0;j<3;j++)q.box(0x8f8883,j*width*.31-width*.34,1.584,.016,.03,2.632,.019)
    })
  }
  const [x,z]=front(91.6),door=b.at(x,g(x,z)+.13,z,davi.yaw+pi/2)
  wall(door,-.489,.489,2.893,ash,1.924)
  gate(door,0,.019,.82,1.934,0x655449,detail)
  door.box(0x484341,-1.156,1.59,.119,.487,.271,.26)
  door.add('gable',0x443938,-1.156,1.781,.118,.537,.132,.28)
  if(detail){
    door.box(0x282727,-1.949,1.751,.015,.187,.24,.051)
    for(let i=0;i<3;i++){
      const h=[.831,.697,.852][i]
      p.add('wall',i%2?0xc38d68:0xd6ac7c,4.961+i*.624,h/2-.051,.922,.237,h+.103,.246,.139*i,-.141+i*.133)
    }
  }
}

export function hillWalls(b:Batch,g:Ground,detail:boolean){
  greyEnclosure(b,g,detail)
  const front=(c:number)=>davi.world(19.752,c)
  span(b,g,front(90.956),front(114.442),3.752,(p,w,r,i,n)=>{
    p.add('wall',0x847665,0,1.127,-.117,w+.032,2.995,.274,0,r)
    p.box(0xf3efe4,0,2.643,-.089,w+.037,.134,.303,0,r)
    p.box(0x7a695e,-w/2,1.183,.022,.077,2.836,.137)
    if(detail){
      damp(p.at(0,0,.017),-w/2,w/2,0,1.08,0x675e4f)
      if(i<n-1)coil(p,w,2.636,true)
    }
  })
  for(const [a,c,h,d] of [[-.89,89.917,5.861,5.762],[1.017,99.038,4.826,5.672]]){
    const [x,z]=davi.world(a,c)
    pollard(b.at(x,g(x,z),z),h,d,Math.round(c),detail)
  }
  upperTrees.forEach((coord,i)=>{
    const [x,z]=upper(coord),p=b.at(x,g(x,z),z)
    if(!i){
      streetTree(p,11.463,12.742,754,true,detail)
      pollard(p.at(.334,.063,.038),10.2,9.416,743,detail)
    }else if(i===1){
      streetTree(p,9.267,9.182,312,true,detail)
      if(detail)for(let j=0;j<21;j++){
        const a=j*2.4
        p.add('leaf',j%3?0x61722e:0x879840,Math.sin(a)*2.174,5.812+Math.cos(j),Math.cos(a)*2.174,1.854,5.75,1,a,.192,.12)
      }
    }else featherPalm(p,[0,0,7.978,8.815,9.012,6.973][i],i*2.794)
  })
}
