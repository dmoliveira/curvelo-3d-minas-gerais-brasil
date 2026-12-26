import {Matrix4} from 'three'
import {random,type Batch,type Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {centimetres,homeRise} from './miltonWalk'
import {upper} from './diamantePlan'
import {crestPole} from './diamanteCrestPlan'
import {gardenKerb,gardenRoad,gardenWalk,shedKerb,shedWalk,gardenLamp,wallPoles,
  gardenVan,yellowCar,datePalms,shrubs,gardenTrees} from './contriaGardenPlan'
import {markings,cable} from './pedroStreet'
import {span,kerb} from './streetEdge'
import {featherPalm} from './miltonCorner'
import {fanPalm} from './indaiaGardens'
import {streetTree} from './streetTree'
import {car,pickup} from './motor'

const pi=Math.PI
// Bent trunks and dense crowns of the short palms cut distinct
// silhouettes against the ochre plaster, especially looking uphill.
function datePalm(p:Batch,h:number,bend:number,seed:number,detail:boolean){
  const rng=random(seed)
  const lean=Math.atan2(bend,h)
  p.add('trunk',0x534034,bend*.5,h*.5,0,.21,Math.hypot(bend,h),.211,0,-lean)
  const tip=p.at(bend,h,0)
  const top=tip.at(0,0,0)
  top.transform.multiply(new Matrix4().makeRotationZ(-lean))
  top.add('post',0x533927,0,-.287,0,.326,.598,.314)
  if(detail)for(let j=0;j<42;j++){
    const a=j*2.388,t=j/42
    const radius=.141+.064*t
    top.add('blade',j%2?0x594331:0x776043,radius*Math.cos(a),-.656+t*.708,radius*Math.sin(a),
      .104,.238,.132,-a,-.451)
  }
  const count=detail?25:12
  for(let j=0;j<count;j++){
    const t=(j+.5)/count
    const f=.502+.091*rng()+.081*Math.sin(pi*t)
    const tint=[0x3e562b,0x4c6929,0x617732,0x6a8937][j%4]
    tip.add('frond',tint,0,0,0,f,f*.814,f,j*2.394+seed,.206+1.091*t,.096*Math.sin(j*2.37))
  }
  for(let j=0;j<4;j++)p.add('tuft',0x5c6a32,0,0,0,.391,.226,.384,j*2.39)
}

function bush(p:Batch,r:number,seed:number,detail:boolean){
  const rng=random(seed)
  const leaves=[0x3a5428,0x4a662b,0x607633,0x7d8c41]
  p.add('shade',0x453926,0,.041,0,r*2.111,1,r*2.296)
  p.add('ball',0x3a552a,0,r*.928,0,r*1.688,r*1.754,r*1.661)
  for(let i=0;i<(detail?36:15);i++){
    const t=(i+.5)/(detail?36:15),y=1.7*t-.801,a=i*2.399
    const q=Math.sqrt(1-y*y),h=r*(.928+y*.848)
    const x=q*r*.849*Math.cos(a),z=q*r*.821*Math.sin(a)
    p.add('leaf',leaves[Math.floor(rng()*2+t*1.9)],x,h,z,
      r*(.633+.161*rng()),r*(.409+.123*rng()),1,a,.224*Math.cos(i),.566*Math.sin(i))
    if(detail)p.add('leaf',leaves[i%3],x,h,z,.573*r,.502*r,1,a+pi/2,.814,.309)
  }
}

// A narrow cluster of thin stems at the ends of the planted run.
function cluster(p:Batch,h:number,detail:boolean){
  for(let i=0;i<7;i++){
    const s=i*2.38,len=Math.max(2.79,h*(.799+.177*Math.sin(i*1.651)))
    const stem=p.at(.29*Math.sin(s),-.037,.234*Math.cos(s),s)
    stem.transform.multiply(new Matrix4().makeRotationZ(.151*Math.sin(i*1.725)))
    stem.add('trunk',0x8a7156,0,len/2,0,.117,len,.119)
    for(let j=0;j<(detail?13:6);j++){
      const f=(.532+.112*Math.cos(j*2.112))*h/4.3
      stem.add('trailing',j%3?0x4a6e2b:0x68913a,0,len,0,f,f*.708,f,j*2.39,.245+j*.08)
    }
  }
  for(let i=0;i<4;i++)p.add('tuft',0x598333,0,0,0,1.236,.717,1.087,i*2.22)
}

function palmBeds(b:Batch,g:Ground,foot:Ground,detail:boolean){
  const at=(a:number,c:number,grade:Ground=g)=>{
    const [x,z]=davi.world(a,c)
    return b.at(x,grade(x,z)+.049,z,davi.yaw)
  }
  for(const [i,[a,c,h,bend]] of datePalms.entries()){
    const p=at(a,c,foot)
    datePalm(p.at(0,0,0,c>112?.162:-pi/2),h,bend,i*254+637,detail)
  }
  for(const [i,[a,c]] of shrubs.entries())bush(at(a,c,foot),.627+.066*Math.cos(i*4.37),i*21+46,detail)
  for(const [a,c,h] of [[-79.14,68.274,4.676],[-79.227,108.883,3.499],[-71.422,115.731,2.512]])
    cluster(at(a,c,foot),h,detail)
  for(const [i,[a,c,h,d]] of gardenTrees.entries()){
    const p=at(a,c)
    if(i===9)streetTree(p,h,d,43,true,detail)
    else if(i===8)fanPalm(p,h,i*672,detail)
    else{
      featherPalm(p,h,i*29)
      if(detail)for(let j=0;j<7;j++){
        const scale=.887+.088*Math.sin(i+j)
        p.add('trailing',j%2?0x4c6229:0x775d35,0,h-.141,0,scale,scale,scale,j*2.36,1.294,.501)
      }
    }
  }
  fanPalm(at(-76.161,112.851),4.724,53,detail)
  fanPalm(at(-73.139,85.371),5.702,775,detail)
  if(!detail)return
  for(const [a,c] of [[-78.821,76.459],[-78.939,88.231],[-79.214,103.771],[-79.347,113.354],[-74.457,115.727]]){
    const p=at(a,c,foot)
    for(let j=0;j<8;j++){
      p.add('tuft',j%2?0x596f2a:0x739131,.236*Math.sin(j),0,.254*Math.cos(j),.671,.407+.113*Math.cos(j*2),.876,j*2.373)
      p.add('leaf',j%2?0x557431:0x52722f,.226*Math.cos(j),.373+.173*Math.sin(j*2),.257*Math.sin(j),.565,.563,1,j*1.892,.518)
    }
  }
}

// Large, uneven paving stones lie between the plantings. Sample
// each short slab on the same grade used for the player's feet.
function gardenPaving(b:Batch,foot:Ground){
  const rng=random(682)
  const slabs=(from:Pair,to:Pair,w:number)=>{
    span(b,foot,upper(from),upper(to),1.237,(p,l,r)=>{
      p.transform.multiply(new Matrix4().makeRotationZ(r))
      for(const s of [-1,1]){
        const colour=[0x96765d,0xba9982,0xb59879,0x9e7555][Math.floor(rng()*4)]
        p.add('flagstone',colour,0,.026,s*w/4,l-.045,.049,w/2-.034,0,.013*(rng()-.5))
      }
    })
  }
  slabs([-79.463,65.793],[-79.513,88.136],1.913)
  slabs([-79.618,88.293],[-79.755,98.566],2.247)
  slabs([-79.806,102.178],[-80.237,112.077],2.778)
  slabs([-77.689,116.347],[-70.531,116.382],2.218)
  slabs([-70.453,116.496],[-58.711,116.545],2.291)
  const [x,z]=davi.world(-79.849,100.382)
  const entry=b.at(x,foot(x,z),z,davi.yaw-pi/2)
  entry.add('terracotta',0xb89470,0,.036,-.127,3.568,.061,2.737,0,0,-.021)
}

function poles(b:Batch,walls:Walls,g:Ground,lights:Pair[],detail:boolean){
  const [x,z]=upper(gardenLamp)
  const p=b.at(x,g(x,z),z,davi.yaw+pi)
  p.add('post',0x928776,0,3.406,0,.222,6.893,.221)
  p.add('post',0xf2efe6,0,.982,0,.24,1.907,.246)
  p.add('post',0x666862,0,5.878,1.236,.066,2.952,.068,0,0,1.131)
  p.box(0x54524f,0,6.608,2.586,.289,.119,.626)
  p.add('light',0xffe6bf,0,6.536,2.577,.267,.083,.582)
  lights.push([x,z])
  const [u,v]=upper(crestPole)
  cable(b,[x,z],g(x,z)+5.94,[u,v],g(u,v)+7.081,.032)
  for(const [i,pt] of wallPoles.entries()){
    const [a,c]=upper(pt)
    const pole=b.at(a,g(a,c),c,davi.yaw-pi/2)
    pole.add('post',0x858783,0,3.71,0,.136,7.512,.137)
    pole.box(0x595956,0,6.934,.059,.083,.313,.193)
    if(detail)pole.add('ring',0x323330,0,6.892,.142,.646,.654,.052)
    cable(b,[a,c],g(a,c)+7.103,[x,z],g(x,z)+5.833,.029)
    walls.add(a,c,.203,.184)
    if(i===1)cable(b,[a,c],g(a,c)+6.717,[u,v],g(u,v)+7.052,.028)
  }
}

export function contriaGardenStreet(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(gardenRoad.map(centimetres),g,.036,1.132)
  for(const path of [gardenWalk,shedWalk])cement.patch(path.map(centimetres),foot,.026,.463)
  kerb(b,g,gardenKerb.slice(1).map(upper),0xece7da)
  kerb(b,g,shedKerb.slice(2).map(upper),0xd6d1c3)
  palmBeds(b,g,foot,detail)
  poles(b,walls,g,lights,detail)
  for(const [i,pt] of [gardenVan,yellowCar].entries()){
    const [x,z]=upper(pt)
    const model=b.at(x,g(x,z)+.069,z,davi.yaw+(i?0:pi))
    const rise=g(...davi.world(pt[0],pt[1]+1.5))-g(...davi.world(pt[0],pt[1]-1.5))
    model.transform.multiply(new Matrix4().makeRotationX((i?-1:1)*Math.atan(rise/3)))
    if(i)car(model,0xbeca69,false)
    else delivery(model)
  }
  if(!detail)return
  gardenPaving(b,foot)
  const joint=markings(b,foot)
  for(let c=64.168;c<109.649;c+=1.413){
    joint(...davi.world(-89.841,c),...davi.world(-87.883,c),.021,0x85776c,.038)
    if(c<70.5||c>99.149)continue
    const [x,z]=davi.world(-88.016,c)
    for(let j=0;j<3;j++)
      b.add('tuft',j%2?0x8c8847:0x698234,x+.134*Math.sin(c*j),foot(x,z)+.032,z,.309,.236+.179*Math.sin(c),.443,1.77*j)
  }
}

// The delivery pickup has a solid raised cover over its bed. Keeping
// the short cab leaves the view across the gate clear on the bend.
function delivery(p:Batch){
  const white=0xf5f4ec
  pickup(p,white)
  p.add('body',white,0,1.386,-1.274,1.662,.925,1.763)
  p.add('body',0xe9e6df,0,1.382,-2.162,1.446,.854,.084)
  p.box(0x595954,0,1.054,-2.208,.298,.086,.054)
  p.box(0xd3d4d2,0,1.52,-2.212,1.277,.448,.067)
  for(const side of [-1,1]){
    p.add('body',0xdeddcf,side*.832,1.464,-1.269,.052,.592,1.416)
    for(const y of [1.094,1.617])p.box(0x777978,side*.678,y,-2.209,.067,.097,.038)
  }
  p.box(0xd5d3c8,0,1.844,-1.275,1.528,.046,1.712)
}
