import {random,type Batch,type Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {centimetres,homeRise} from './miltonWalk'
import {damp} from './miltonDetails'
import {upper} from './diamantePlan'
import {bankBack,bankKerb,frontFence,sideFence,squareEdge,whiteEdge,schoolLot,schoolPoles,
  northPaving,northPaths,schoolTrees,trainingCones,trainingCars,siteBike} from './crechePlan'
import {streetTree} from './streetTree'
import {pollard} from './miltonTrees'
import {markings,powerLine,cable} from './pedroStreet'
import {span,kerb} from './streetEdge'
import {car,motorcycle} from './motor'

const pi=Math.PI
function siteBoards(b:Batch,g:Ground,close:boolean){
  const rng=random(413)
  const run=(a:Pair,c:Pair,metal=false)=>{
    span(b,g,upper(a),upper(c),metal?1.976:1.285,(p,w,r)=>{
      const h=2.123+rng()*.168
      const col=metal?0xbfbdb4:[0xbab1a3,0xb4a895,0xaca398,0xc8bba7,0x9c9288][Math.floor(rng()*5)]
      if(metal)p.box(col,0,1.104,0,w+.021,h+.113,.066,0,r)
      else p.add('wood',col,0,1.026,0,w+.008,h+.049,.076,0,r,(rng()-.5)*.059)
      p.box(0x604f41,w/2,.962,-.086,.061,h+.141,.099)
      if(!close)return
      if(metal){
        for(let i=0;i<15;i++){
          p.box(i%4?0x8b8882:0x8f8a7d,0,.151+.146*i,.046,w+.033,.037,.069,0,r)
          p.box(0xe5e0d6,0,.181+.146*i,.059,w+.03,.023,.046,0,r)
        }
      }else{
        damp(p.at(0,0,.061),-w/2,w/2,-.16,.617,0x483e32)
        p.add('rainMarks',0x453c35,0,1.734,.09,w,.823,1,0,pi)
        for(let j=0;j<2;j++)p.box(0x393733,w*.403,.487+j*1.161,.068,.027,.035,.082)
      }
    })
  }
  const [q,r,s,t]=frontFence
  const [first,second,third,last]=sideFence
  // Low clay-brick site shed with a corrugated door at either end.
  span(b,g,upper(q),upper(r),20,(p,w)=>{
    p.add('brick',0xd39b6e,0,1.374,-.118,w-2.188,3.236,.234)
    p.add('brick',0xc88f66,0,1.294,-3.87,w,3.356,.226)
    for(const sign of [-1,1]){
      p.add('brick',0xd39b6e,sign*(w-.143)/2,1.265,-1.849,.149,3.236,3.647)
      p.box(0x908d80,sign*(w-1.101)/2,1.31,-.106,1.134,2.974,.069)
      if(close)for(let j=-4;j<=4;j++)p.box(0xb4b2a6,sign*(w-1.101)/2+j*.107,1.334,-.053,.069,2.899,.043)
    }
    for(const sign of [-1,1])p.box(0xd1cfc3,sign*w/4,3.033,-1.238,w/2+.393,.111,5.724,0,-.067*sign)
    if(close){
      damp(p,-w/2+1,w/2-1,-.309,1.17,0x594530)
      for(let j=0;j<5;j++)p.box(0x54483c,w*(j-2)/4,2.792,-1.149,.093,.121,5.586,0,0,.027)
    }
  })
  run(r,s)
  const silver:Pair=[-154.697,106.122]
  run(s,silver,true)
  run(silver,t)
  run(t,first)
  run(first,second)
  run(second,third)
  const left:Pair=[-138.457,115.403],right:Pair=[-132.455,115.254]
  run(third,left)
  run(left,right,true)
  run(right,last)
  for(const [a,c] of [[last,[-118.963,69.424]],[[-118.963,69.424],[-143.654,69.114]]] as [Pair,Pair][])
    span(b,g,upper(a),upper(c),3.84,(p,w,t)=>p.add('wall',0xb1a48b,0,.718,0,w+.072,3.134,.173,0,t))
  // A simplified public works notice. The project name on the 2024
  // board predates the 2026 naming of the creche.
  const [x,z]=davi.world(-153.628,111.907)
  const p=b.at(x,g(x,z),z,davi.yaw-pi/2+.239)
  for(const x of [-1.832,1.831])p.box(0x554936,x,2.256,-.06,.121,4.47,.114)
  p.box(0xeae7dc,0,3.336,.082,4.624,2.537,.082)
  p.box(0xa43126,0,4.413,.13,4.624,.379,.051)
  p.letters('SECRETARIA MUNICIPAL DE EDUCAÇÃO',0xf4eaca,0,4.421,.174,4.194,.239)
  p.letters('Creche Municipal Santa Cruz',0x403d3b,0,3.892,.148,3.422,.237)
  p.letters('PRAÇA LARGO PADRE RENATO',0x554b44,0,3.465,.148,2.884,.164)
  p.letters('817,58 m²',0x4b453f,-1.53,2.979,.148,.951,.165)
  p.letters('PREFEITURA DE CURVELO',0x76463c,.086,2.386,.148,2.523,.189)
  for(const y of [3.724,3.245,2.781])p.box(0x958c81,0,y,.153,4.486,.019,.016)
}

function woodedBank(b:Batch,g:Ground,near:boolean){
  const rng=random(513),leaves=random(173)
  for(let i=0;i<29;i++){
    const c=43.324+4.61*i
    const a=-186.93+.216*(c-114.427)-rng()*5
    const [x,z]=davi.world(a,c)
    const p=b.at(x,g(x,z),z,davi.yaw)
    const h=6.981+rng()*6.03,w=8.035+rng()*5.292
    streetTree(p,h,w,i*6+62,true,false)
    for(let j=0;j<(near?10:4);j++){
      const y=h*(.133+.493*leaves()),u=w*(leaves()-.5),v=w*(leaves()-.5)
      for(const s of [-1,1])p.add('leaf',[0x536638,0x608535,0x577432,0x769248][j%4],
        u,y,v,w*.834,h*.737,1,s*.776+leaves()*.354,leaves()*.47-.16)
    }
  }
  if(!near)return
  for(let i=0;i<218;i++){
    const c=42.115+.521*i
    const a=-182.821+.213*(c-114)-rng()*2.171
    const [x,z]=davi.world(a,c)
    const p=b.at(x,g(x,z),z,davi.yaw)
    const h=1.117+rng()*2.996
    p.add('leaf',i%4===1?0x52712e:0x475f38,0,h/3,0,2.916,h,1,rng()*2)
    p.add('tuft',i%2?0x678134:0x879338,.649,0,0,1.367,1.484+h*.923,1.052,i)
  }
}

function roadside(b:Batch,walls:Walls,g:Ground,lights:Pair[],near:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  for(const [i,[a,c,h,w]] of schoolTrees.entries()){
    const [x,z]=davi.world(a,c)
    const p=b.at(x,foot(x,z),z,davi.yaw)
    if(i===12||i===13){
      pollard(p,h,w,2091+i,near)
      streetTree(p,h*.883,w*.963,i*156,true,false)
    }else{
      streetTree(p,h,w,i*748+451,true,near)
      // Broad, uneven crowns along the site have multiple low forks.
      if(i<11){
        const rng=random(i*15+401)
        for(let j=0;j<(near?9:5);j++){
          const at=j*2.397+i
          const y=h*(.558+.263*rng())
          for(let m=0;m<2;m++)p.add('leaf',j%2?0x486136:0x66833a,Math.cos(at)*w*.273,y,Math.sin(at)*w*.259,
            w*.53,h*.596,1,at+1.599*m,rng()*.4-.21)
        }
      }
    }
    p.box(0x705d49,0,-.046,0,.513,.133,.557)
  }
  const poles=schoolPoles.map((pt,i):[number,number,number]=>[...upper(pt),davi.yaw+(i===0?pi/2:-.213)])
  powerLine(b,walls,g,poles,[[3,4],[4,5]])
  for(const [i,[x,z]] of poles.entries()){
    const p=b.at(x,g(x,z),z,davi.yaw+(i<3?-pi/2:pi/2)-.216)
    p.add('post',0x625f55,0,7.901,1.361,.079,3.068,.078,0,0,1.198)
    p.box(0x777875,0,8.416,2.966,.343,.142,.713)
    p.add('light',0xffefd1,0,8.376,2.989,.277,.082,.536)
    if(i<2)p.letters(i?'14':'15',0xf8f2df,0,1.964,.159,.246,.212)
    if(i===1||i===2){
      const a=upper(schoolPoles[i-1])
      cable(b,a,g(...a)+7.29,[x,z],g(x,z)+7.476,.039)
    }
    lights.push([x,z])
  }
  const [ax,az]=upper(siteBike)
  motorcycle(b.at(ax,foot(ax,az)+.032,az,davi.yaw+.229),0x363942)
  for(const [i,pt] of trainingCars.entries()){
    const [x,z]=upper(pt)
    const p=b.at(x,g(x,z)+.043,z,davi.yaw+pi/2+(i?-.524:.573))
    car(p,i?0x2f3847:0xdddcd6,false)
    for(const s of [-1,1])p.box(0xe2a943,s*.876,.818,-.034,.032,.126,2.876)
  }
  for(const [i,pt] of trainingCones.entries()){
    const [x,z]=upper(pt)
    const p=b.at(x,g(x,z)+.043,z,davi.yaw)
    p.add('spire',i%3===0?0xaca28e:0xbe542c,0,.374,0,.323,.794,.333)
    p.box(0x6e6156,0,.036,0,.368,.042,.368)
    p.add('post',0xeae0ce,0,.427,0,.169,.13,.163)
    if(i%3===2)p.add('post',0xc6bca5,0,.833,0,.033,1.48,.033)
  }
}

export function crecheStreet(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,earth:Surface,lights:Pair[],near:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(northPaving.map(centimetres),g,.037,1.592)
  earth.patch(schoolLot.ring.map(centimetres),g,.014,1.345)
  cement.patch(northPaths[0].map(centimetres),foot,.031,.55)
  cement.patch(northPaths[1].map(centimetres),foot,.027,.532)
  earth.patch([...whiteEdge,...sideFence.slice().reverse()].map(upper).map(centimetres),foot,.039,.563)
  earth.patch([...frontFence.slice(2),...squareEdge.slice(5).reverse()].map(upper).map(centimetres),foot,.041,.622)
  kerb(b,g,bankKerb.map(upper))
  kerb(b,g,squareEdge.map(upper))
  kerb(b,g,whiteEdge.map(upper),0xeee8d9)
  siteBoards(b,g,near)
  roadside(b,walls,g,lights,near)
  woodedBank(b,g,near)
  const paint=markings(b,g)
  paint(...davi.world(-160.732,116.261),...davi.world(-183.497,17.011),.116,0xfff6e3,.055)
  paint(...davi.world(-179.634,114.381),...davi.world(-159.775,113.616),.133,0xefede1,.055)
  paint(...davi.world(-146.581,121.737),...davi.world(-118.728,121.039),.119,0xd2a359,.049)
  if(!near)return
  const joint=markings(b,foot)
  for(let i=1;i<bankBack.length;i++){
    const [l,r]=bankBack[i-1],[a,c]=bankBack[i]
    for(let n=0;n<c-r;n+=1.77){
      const s=l+(a-l)*n/(c-r)
      joint(...davi.world(s,r+n),...davi.world(s+1.673,r+n-.377),.023,0x796d5e,.042)
    }
  }
  const rng=random(116)
  for(let i=0;i<139;i++){
    const c=28+82*rng(),a=-178.398+.231*(c-114)+24.641*rng()
    const [x,z]=davi.world(a,c)
    b.add('shade',0x69543c,x,g(x,z)+.053,z,.383+rng()*1.722,1,.319+rng()*.668,i)
  }
}
