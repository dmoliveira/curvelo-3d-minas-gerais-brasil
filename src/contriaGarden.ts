import {Matrix4} from 'three'
import {random,type Batch} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {upper} from './diamantePlan'
import {davi} from './miltonPlan'
import {gardenEdge,gardenFront,stoneGate,stoneEnd,gatewayDepth,palmCorner} from './contriaGardenPlan'
import {damp,gate,tiles,painted as wall} from './miltonDetails'
import {coil} from './indaiaHill'
import {span} from './streetEdge'

const pi=Math.PI,ochre=0xe3bb8c,trim=0xe9c79a,stone=0xcfab76,timber=0x66402e,dark=0x362b22
const straw=0xd79a60

// The wall has a stone base and follows the grade. A pair of horizontal
// mouldings above the garage carry round the corner into Contria.
function wallRun(b:Batch,g:Ground,from:Pair,to:Pair,h:number,course:number,detail:boolean){
  span(b,g,upper(from),upper(to),3.69,(p,w,r)=>{
    p.transform.multiply(new Matrix4().makeRotationZ(r))
    p.add('stucco',ochre,0,(h+course)/2,-.137,w+.026,h-course+.056,.26)
    p.add('fieldstone',stone,0,(course-.281)/2,-.13,w+.023,course+.618,.307)
    p.box(trim,0,h-.132,-.103,w+.018,.104,.336)
    p.box(0xf1cc9b,0,h,-.07,w+.032,.116,.421)
    if(detail){
      p.box(0xa37451,0,h-.214,.028,w+.041,.037,.046)
      if(w>1.2)coil(p,w,h+.031,true)
    }
  })
}

function flowerBox(p:Batch,w:number){
  const rng=random(992)
  for(let i=0;i<31;i++){
    const x=w*(rng()-.5),z=.13+.121*rng()
    const h=.27+.531*rng()
    const leaf=p.at(x,h*.161,z)
    leaf.add('tuft',i%3?0x49642d:0x687941,0,0,0,.536,h,.427,2.39*i)
    for(let k=0;k<3;k++){
      const y=-.117-k*.147-rng()*.134
      const tint=k===0?0x87954d:0x5e763c
      leaf.add('leaf',tint,.052*Math.sin(k+i),y,.204,.32,.269,1,k*1.1+i,.141,.213)
      if(k===1&&i%3===0)
        leaf.add('leaf',i%2?0xc9512e:0xff8764,.13,y-.06,.317,.124,.169,1,.36)
    }
  }
  for(let i=0;i<5;i++){
    const u=(i-2)*.677
    p.add('leaf',0x586437,u,.535,-.293,1.465,1.224,1,i*2.3)
    p.add('leaf',0x648147,u,.655,-.301,1.287,1.108,1,i*2.3+pi/2)
  }
}

function entrance(b:Batch,g:Ground,detail:boolean){
  const [x,z]=upper(stoneGate),w=stoneEnd[1]-stoneGate[1]
  const p=b.at(x,g(...davi.world(gardenEdge,(stoneGate[1]+stoneEnd[1])/2))+.137,z,davi.yaw-pi/2)
  // Open in front of the dark twin leaf. The stone piers and the
  // upper planter carry across the full depth of the recess.
  for(const a of [.174,w-.173]){
    p.add('fieldstone',stone,a,1.093,-gatewayDepth/2,.365,3.229,gatewayDepth+.067)
    p.box(0x8c6a46,a,2.542,.097,.421,.16,.421)
  }
  const back=p.at(0,0,-gatewayDepth)
  wall(back,0,.834,2.68,0xb99264,-1.392,.326)
  wall(back,2.702,w,2.68,0xb99264,-1.392,.326)
  wall(back,.834,2.702,2.68,0xb99264,2.337)
  gate(back,1.768,.059,1.867,2.292,dark,detail)
  p.add('fieldstone',stone,w/2,3.107,-.821,w+.634,.918,2.096)
  p.box(0x9e7953,w/2,2.63,-.689,w+.764,.137,2.277)
  p.box(0x614931,w/2,3.571,-.824,w+.636,.076,2.125)
  p.add('terracotta',0xdeae85,w/2,-.022,-.861,w-.444,.161,1.891,0,.048)
  p.add('light',0xffe0b7,w/2,2.551,-.674,.209,.051,.197)
  if(!detail)return
  for(const s of [-1,1]){
    back.add('brass',0xb59568,1.773+s*.153,1.134,.018,.067,.411,.059)
    back.box(0x82735e,1.777+s*.702,1.297,.084,.033,2.233,.043)
  }
  p.box(0x504733,w-.384,1.519,-.367,.121,.296,.183)
  p.box(0xa8926b,w-.419,1.586,-.357,.069,.123,.114)
  back.letters('20',0xf8f0db,3.041,1.723,.043,.198,.133)
  flowerBox(p.at(w/2,3.655,.126),w+.509)
}

function garage(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-61.923,115.411)
  const p=b.at(x,g(...davi.world(-58.981,115.411))+.168,z,davi.yaw)
  const h=3.174,w=6.271
  wall(p,0,.381,h,ochre,-1.661,.571)
  wall(p,5.638,w,h,ochre,-1.661,.571)
  wall(p,.381,5.638,h,ochre,2.623,.362)
  p.box(trim,w/2,h-.113,-.124,w+.049,.113,.475)
  p.box(0xf2cd9e,w/2,h,-.153,w+.091,.122,.601)
  for(const a of [.167,5.951])
    p.add('fieldstone',stone,a,.324,-.273,.497,1.539,.641)
  p.box(0x3f2e26,3.012,1.283,-.15,5.304,2.649,.137)
  p.box(timber,3.012,1.283,-.05,5.269,2.571,.077)
  for(const y of [.164,2.453])p.box(0x846247,3.012,y,.006,5.323,.111,.066)
  if(!detail)return
  for(let k=0;k<37;k++){
    const u=.381+(k+.5)*5.257/37
    p.box(k%2?0x644838:0x76563a,u,1.266,.013,.106,2.463,.048)
    p.box(0x453329,u+.064,1.299,.015,.023,2.388,.025)
  }
  p.box(0x3b372e,5.932,1.479,.039,.176,.414,.071)
  p.box(0x9b9284,5.912,1.527,.086,.106,.116,.028)
  coil(p.at(3.134,0,-.139),w,h+.065,detail)
}

function porch(p:Batch,detail:boolean){
  // Dark timber shutters over a shallow balcony, behind the stone
  // return. The canopy below has a separate line of exposed rafters.
  p.box(dark,0,1.289,.055,3.15,2.503,.153)
  for(const s of [-1,1]){
    p.box(timber,s*1.3,1.291,.157,.521,2.39,.078)
    if(detail)for(let j=0;j<18;j++)p.box(0x443329,s*1.31,.174+.124*j,.199,.462,.025,.023)
  }
  p.add('window',0x3d4141,0,1.322,.121,1.891,2.271,.063)
  p.box(timber,0,1.361,.165,.104,2.423,.149)
  p.box(0x563727,0,-.076,.543,3.593,.204,1.342)
  for(const y of [.132,.917])p.box(dark,0,y,1.173,3.505,.12,.084)
  for(const x of [-1.681,1.681])p.box(timber,x,.411,.664,.101,1.039,1.261)
  for(let j=0;j<12;j++)p.box(timber,(j-5.5)*.291,.504,1.174,.109,.769,.09)
  p.box(0x544538,0,2.586,.639,3.916,.146,1.538)
  for(const x of [-1.274,1.274])p.add('light',0xffeeba,x,2.511,.478,.096,.061,.117)
}

// Build the low pavilion and the upper house separately. The
// projecting stone chimney is visible over both sides of the wall.
function house(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-74.42,80.746)
  const p=b.at(x,g(...davi.world(-78.442,97.333))+.186,z,davi.yaw-pi/2)
  wall(p,0,16.391,3.897,ochre,-2.676,12.321)
  wall(p.at(0,0,-.692),16.391,27.389,6.738,0xe6c99e,-1.417,14.775)
  wall(p.at(0,0,-6.019),24.504,33.954,6.303,ochre,-1.102,12.587)
  tiles(p,7.881,3.927,1.051,17.339,7.608,1.352,straw,detail)
  tiles(p.at(0,0,-13.612,pi),-7.886,3.919,0,17.339,7.052,1.352,straw,false)
  tiles(p,22.958,6.79,.723,13.087,8.129,1.146,straw,detail)
  tiles(p.at(0,0,-15.419,pi),-22.951,6.764,0,13.092,8.023,1.173,straw,false)
  tiles(p,30.107,6.326,-5.271,9.361,7.582,1.167,straw,false)
  tiles(p.at(0,0,-20.137,pi),-30.106,6.316,0,9.37,7.283,1.176,straw,false)
  for(const [a,c,h] of [[7.86,17.285,3.857],[22.946,13.167,6.667]]){
    p.box(dark,a,h,.617,c,.178,.188)
    if(detail)for(let j=0;j<c;j+=.614)
      p.box(timber,a-c/2+j,h-.062,-.312,.08,.168,2.037,0,0,.183)
  }
  const column=p.at(24.534,0,-.241)
  column.add('fieldstone',stone,0,3.747,-.432,2.203,8.893,2.487)
  column.add('window',0x27312c,.033,4.742,.836,1.026,2.352,.071)
  column.box(dark,0,6.122,.829,1.176,.097,.271)
  porch(p.at(17.554,3.783,-.596),detail)
  const above=p.at(30.083,0,-6.196,pi/2)
  for(const x of [-4.203,-.392,2.546]){
    above.box(dark,x,4.752,.119,1.906,2.624,.164)
    above.add('window',0x303833,x,4.757,.206,1.757,2.486,.062)
    above.box(timber,x,4.748,.266,.065,2.49,.088)
  }
  if(!detail)return
  for(const x of [1.618,7.347,11.482]){
    p.box(dark,x,2.492,.117,2.663,2.568,.134)
    p.add('window',0x5c5850,x,2.516,.184,2.472,2.43,.039)
    p.add('fieldstone',stone,x-1.561,1.637,.283,.311,4.412,1.288)
  }
  for(const x of [14.787,22.4,26.755])p.box(timber,x,3.79,.275,.124,.141,1.523,0,0,.131)
}

export function stoneGarden(b:Batch,g:Ground,detail:boolean){
  house(b,g,detail)
  wallRun(b,g,gardenFront[0],[-78.454,88.738],3.073,1.249,detail)
  wallRun(b,g,[-78.454,88.738],stoneGate,2.982,.894,detail)
  wallRun(b,g,stoneEnd,palmCorner[0],3.313,1.254,detail)
  for(let j=1;j<palmCorner.length;j++)wallRun(b,g,palmCorner[j-1],palmCorner[j],3.283,1.264,detail)
  wallRun(b,g,palmCorner.at(-1)!,[-70.452,115.046],3.197,1.014,detail)
  wallRun(b,g,[-70.452,115.231],[-61.923,115.231],3.787,1.386,detail)
  const [x,z]=davi.world(-70.452,115.192)
  b.add('stucco',trim,x,g(x,z)+1.726,z,.283,4.121,.373,davi.yaw)
  entrance(b,g,detail)
  garage(b,g,detail)
  const panel=b.at(x,g(x,z),z,davi.yaw)
  if(detail)damp(panel.at(0,0,.262),-.132,.132,.372,.917,0xb69165)
}
