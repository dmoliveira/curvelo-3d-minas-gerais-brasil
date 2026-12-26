import type {Ground} from './landmarks'
import type {Batch} from './kit'
import {davi} from './miltonPlan'
import {westFace} from './diamanteRowPlan'
import {coil} from './indaiaHill'
import {damp,painted as wall,tiles} from './miltonDetails'

const pi=Math.PI,cream=0xfff8e8,sand=0xf2dfbd,ivory=0xe8dcc4,ochre=0xe1a966
const timber=0x693f2e,dark=0x45302a

// Local x is the distance down Diamante, with x = 0 at the joint with
// number 229. The threshold of the garage is lower than the front door.
function panel(b:Batch,x:number,bottom:number,w:number,h:number,divisions:number,detail:boolean){
  b.box(0x736659,x,bottom+h/2,-.093,w+.023,h+.068,.116)
  b.box(ivory,x,bottom+h/2,-.051,w-.049,h-.034,.058)
  b.box(0x85786b,x,bottom-.417,-.14,w,.841,.257)
  if(!detail)return
  for(let i=1;i<divisions;i++){
    const a=x+w*(i/divisions-.5)
    b.box(0xb2a189,a,bottom+h/2,-.012,.024,h-.074,.038)
    b.box(0xf2e5ce,a+.015,bottom+h/2,-.004,.022,h-.074,.049)
  }
  b.box(0xb5a990,x,bottom+.014,-.024,w,.027,.074)
  b.box(0xf9ead4,x,bottom+h-.064,-.019,w,.106,.077)
}

function screen(p:Batch,x:number,y:number,width:number,detail:boolean){
  const top=y+1.617
  wall(p,x,x+width,y,cream)
  wall(p,x,x+width,3.31,cream,top)
  const count=Math.ceil(width/.217)
  for(let j=0;j<count;j++)p.add('wood',0xb29283,x+(j+.5)*width/count,y+.807,-.106,
    width/count-.024,1.621,.091,-.271)
  if(!detail)return
  for(const h of [y+.068,top-.068])p.box(dark,x+width/2,h,-.154,width,.048,.048)
}

function front(p:Batch,detail:boolean){
  const lintel=(a:number,b:number,y:number)=>{
    p.box(0xe3d7c4,(a+b)/2,y,-.067,b-a+.018,.079,.31)
    coil(p.at((a+b)/2,0,-.049),b-a,y+.066,detail)
  }
  wall(p,0,.321,3.31,cream)
  screen(p,.321,1.147,.441,detail)
  wall(p,.762,5.37,3.31,cream)
  screen(p,5.37,.736,.453,detail)
  wall(p,5.823,6.779,3.31,cream)
  lintel(0,6.779,3.334)
  wall(p,6.779,7.56,3.112,cream)
  wall(p,7.56,9.652,3.112,cream,2.451,.929)
  // The reveal runs all the way to the door. Preserve the setback
  // behind the return as well as the floor visible through the opening.
  for(const s of [-1,1])p.add('stucco',cream,8.606+1.123*s,1.182,-.454,.167,2.632,.899)
  p.box(0xdfcdb7,8.606,-.091,-.426,2.094,.668,.907)
  const door=p.at(8.606,.236,-.833)
  wall(door,-1.059,-.603,2.412,sand)
  wall(door,.603,1.059,2.412,sand)
  panel(door,0,.012,1.209,2.197,3,detail)
  lintel(6.779,9.652,3.116)
  wall(p,9.652,10.766,2.961,cream)
  wall(p,10.766,13.787,2.961,cream,2.006)
  wall(p,13.787,14.012,2.961,cream)
  panel(p,12.276,-.197,3.021,2.205,8,detail)
  lintel(9.652,14.012,2.965)
  p.box(0x6b6c70,9.934,1.837,.036,.339,.171,.049)
  p.box(0xebeae4,9.934,1.837,.064,.314,.141,.019)
  p.letters('239',0x354456,9.934,1.837,.078,.253,.108)
  if(!detail)return
  door.add('brass',timber,-.472,1.041,.026,.043,.414,.053)
  const box=p.at(9.636,1.496,-.316,-pi/2)
  box.box(0x343333,0,0,0,.224,.298,.046)
  box.add('pyramid',0x4b443d,0,.196,0,.256,.092,.107)
  box.box(0x3c352e,0,.26,0,.053,.086,.071)
  box.box(0x918370,0,.041,.042,.176,.027,.029)
  door.box(0x373636,.833,1.59,.025,.127,.179,.058)
  for(const [x,y] of [[.543,.893],[2.374,.717]]){
    p.box(0x605d52,x,y,.017,.51,.201,.036)
    for(let i=-4;i<=4;i++)p.box(cream,x+i*.058,y,.049,.014,.218,.024)
    for(const i of [-1,0,1])p.box(cream,x,y+.096*i,.049,.52,.014,.022)
  }
  for(const [a,c,h] of [[0,3.228,.618],[3.228,7.36,.279],[9.713,10.733,.139],[13.803,14.052,-.152]])
    damp(p,a,c,h-.254,.582,0x635946)
}

function curve(p:Batch,detail:boolean){
  // The dark slot turns with the wall. Rotating each upright about
  // the same centre leaves the gaps readable from the unpaved lane.
  const corner=p.at(15.41,0,-1.797)
  const bay=(b:Batch,w:number,n:number)=>{
    wall(b,-w/2,w/2,.198,cream,-1.82)
    wall(b,-w/2,w/2,2.552,cream,1.761)
    b.box(0xdbd3be,0,2.496,-.112,w+.039,.146,.362)
    for(let j=0;j<n;j++)b.add('wood',j%3?0xa28877:0xb88d74,w*((j+.5)/n-.5),.979,-.108,
      w/n-.028,1.607,.111,-.267)
    if(detail){
      b.box(dark,0,1.021,-.387,w+.086,1.804,.081)
      damp(b,-w/2,w/2,-.634,.835,0x514830)
      coil(b,w,2.528,detail)
    }
  }
  bay(p.at(14.707,0,0),1.414,6)
  for(let i=0;i<12;i++)bay(corner.at(0,0,0,(i+.5)*pi/24).at(0,0,1.797),.251,1)
  const side=p.at(17.207,0,-1.797,pi/2)
  wall(side,0,19.304,2.581,cream,-2.059)
  wall(side,1.12,17.401,3.051,cream,2.58)
  for(let i=0;i<5;i++)side.box(dark,1.873+i*.711,2.744,.015,.281,.244,.041)
  if(detail){
    damp(side,0,19.304,-.507,1.403,0x7c7061)
    coil(side.at(8.43,0,0),14.545,3.053,true)
  }
}

function curtain(b:Batch,x:number,y:number,w:number,h:number,detail:boolean){
  b.box(0x88796c,x,y,.026,w+.079,h+.093,.107)
  b.add('window',0xe0e2df,x,y,.059,w,h,.077)
  b.box(0xf8e8d1,x,y-h/2,.093,w+.097,.049,.136)
  if(!detail)return
  for(const s of [-1,1])b.box(0xe1d6bf,x+s*w/2,y,.113,.044,h,.047)
  if(w>1){
    for(let i=1;i<5;i++)b.box(0xd0c8bb,x+w*(i/5-.5),y,.114,.026,h,.026)
    for(let i=0;i<19;i++)b.box(0xd7dde1,x+w*((i+.5)/19-.5),y,.101,.016,h,.009)
  }
}

// Three staggered overhangs, terracotta above the garage, and four
// different types of light in the upper facade.
export function curvedHouse(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-121.65,westFace)
  const p=b.at(x,g(...davi.world(-128.386,123.016)),z,davi.yaw+pi)
  front(p,detail)
  curve(p,detail)
  const eaves=(a:number,c:number,depth:number,y:number,run:number,over:number)=>{
    const q=p.at(0,0,-depth)
    wall(q,a,c,y,cream,-2,run)
    q.box(dark,(a+c)/2,y+.03,over/2,c-a+over*1.76,.11,over)
    tiles(q,(a+c)/2,y+.064,over,c-a+over*1.88,Math.min(5.874,run)+over,1.082,ochre,detail)
    if(detail)for(let j=a-.133;j<c+.23;j+=.347)q.box(timber,j,y-.038,.378,.067,.097,.779,0,0,.149)
    return q
  }
  const left=eaves(.988,4.88,3.326,6.421,14.894,.812)
  curtain(left,2.883,4.751,2.272,1.362,detail)
  const middle=eaves(4.878,7.103,3.783,6.558,14.44,.767)
  middle.box(0x729092,5.886,4.691,.012,.361,2.448,.151)
  if(detail){
    for(let j=0;j<15;j++)middle.box(0xd8d4bd,5.886,3.49+j*.17,.094,.374,.019,.032)
    middle.box(0xd8d4bd,5.886,4.698,.094,.019,2.467,.032)
  }
  const right=eaves(7.101,10.643,5.839,6.427,13.914,.804)
  for(let i=0;i<3;i++)curtain(right,7.47+i*.861,4.863,.399,1.626,detail)
  wall(p.at(0,0,-8.783),.986,10.646,6.426,sand,-1.912,9.373)
  wall(p.at(0,0,-9.076),10.646,15.695,5.433,sand,-2.182,7.791)
  wall(p.at(0,0,-13.289),2.21,5.721,6.996,cream,5.258,2.76)
  p.box(0x9f8058,5.972,6.511,-13.788,10.937,.174,9.681,0,0,-.119)
  tiles(p,12.691,2.771,-1.836,6.361,6.694,1.057,ochre,detail)
  wall(p.at(0,0,-1.831),10.644,15.722,2.739,cream,-1.731,7.401)
  tiles(p,13.371,5.482,-8.281,5.794,8.696,.214,ochre,false)
  if(detail){
    const side=p.at(.981,0,-3.494,-pi/2)
    curtain(side,-9.063,4.949,.911,1.387,true)
    side.box(0xe9e3d9,-5.237,4.947,.27,1.014,.662,.584)
    side.add('disk',0x54524c,-5.405,4.947,.568,.511,.497,1)
    for(let j=-5;j<=5;j++)side.box(0xafa8a2,-5.402+j*.041,4.947,.579,.014,.433,.022)
  }
}
