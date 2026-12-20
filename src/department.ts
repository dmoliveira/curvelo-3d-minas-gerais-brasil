import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const blue=0x3f79ac,steel=0xbcc3c3,apricot=0xe28c65,navy=0x174687,white=0xfbf8e9
const sides=[-1,1]
const front=streetFrame(7353,2).frame,side=streetFrame(7353,3).frame
const left=Math.tan((front.yaw-streetFrame(7353,1).frame.yaw)/2)
const right=Math.tan((side.yaw-front.yaw)/2)

// Five horizontal rows of dark panes wrap around both short returns.
// Adjacent panels sit at slightly different angles to the evening light.
function curtain(b:Batch,w:number,h:number,edge:number,close:boolean){
  const bottom=4.921,top=h-1.416,span=top-bottom,n=edge===2?18:3
  // Meet on the angle bisector at the outside of each projecting trim.
  // All three faces share one absolute sill and parapet on sloped ground.
  const a=edge===1?0:edge===2?left:right,c=edge===3?0:edge===2?right:left
  const band=(color:number,y:number,z:number,height:number,depth:number)=>{
    const reach=z+depth/2
    b.box(color,(c-a)*reach/2,y,z,w+(c+a)*reach+.008,height,depth)
  }
  band(blue,h-.702,.506,1.436,1.473)
  band(0x325a7b,top-.014,.751,.081,1.054)
  band(apricot,4.039,.586,1.768,1.61)
  band(0x9d604d,3.169,1.359,.062,.092)
  band(0xe8e0ce,3.151,.576,.054,1.593)
  band(0x414b5a,(bottom+top)/2,.395,span,.978)
  for(let j=0;j<n;j++){
    const x=((j+.5)/n-.5)*w
    b.add('glass',j%3===1?0x495561:0x42495a,x,(bottom+top)/2,.847,w/n+.007,span,.097)
    if(close){
      for(let i=0;i<5;i++){
        const tint=(j*17+i*7)%5===1?0x74797b:0x494d51
        b.add('glass',tint,x,bottom+(i+.5)*span/5,.897,w/n-.055,span/5-.04,.041,(j%3-1)*.004)
      }
    }
  }
  for(let i=0;i<=5;i++)band(steel,bottom+span*i/5,.94,.061,.081)
  for(let j=0;j<=n;j++)b.box(steel,w*(j/n-.5)+(j===0?-a:j===n?c:0)*.944,(bottom+top)/2,.951,.087,span,.106)
}
function fins(b:Batch,x:number,h:number,close:boolean){
  b.box(0x274876,x,h/2+.983,.117,1.144,h-2.13,.238)
  for(const s of sides)b.box(0x6099c3,x+s*.548,h/2+.962,.227,.089,h-1.892,.23)
  for(let y=2.094;y<h-.076;y+=close?.142:.324)
    b.box(0x5d8db9,x,y,.302,1.062,.071,.154,0,0,.249)
}

export function blueCorner(b:Batch,edge:number,w:number,h:number,close:boolean,ground:Ground){
  const lift=ground(front.east,front.south)-b.transform.elements[13]
  if(edge===0||edge===4){
    const sign=edge===0?-1:1
    b.add('wall',0x5c98ca,0,h-.16,.045,w,.462,.196)
    b.box(0x4374a3,0,h+.038,.084,w+.073,.077,.191)
    b.box(0x4171a1,0,.927,.057,w,2.115,.124)
    b.box(0x786f63,0,2.012,.114,w,.081,.156)
    fins(b,sign*(w/2-1.381),h-.263,close)
    if(edge===4)fins(b,w/2-2.547,h-.275,close)
  }else if(edge===1||edge===3){
    curtain(b.at(0,lift,0),w,h-lift,edge,close)
    b.box(blue,0,1.352+lift/2,.121,w+.146,3.538+lift,.292)
    if(edge===3){
      b.box(0x172839,-1.392,1.334,.275,1.152,2.694,.089)
      b.add('wood',0x433831,-1.392,1.335,.329,.983,2.47,.039)
      b.box(steel,-1.036,1.126,.378,.081,.244,.081)
    }
  }else if(edge===2){
    curtain(b,w,h,edge,close)
    b.box(navy,-.79,4.058,1.451,8.847,1.463,.235)
    b.letters('magazineluiza',white,-.79,4.061,1.579,8.239,1.18)
    b.box(blue,10.064,1.325,.127,4.318,3.284,.324)
    b.box(0x284e7a,10.064,2.985,.185,4.341,.297,.282)
    if(close)for(let j=-2;j<=2;j++){
      const x=-.79+j*1.94
      b.box(0x635951,x,4.952,1.563,.043,.044,.729,0,0,.253)
      b.box(0x484349,x,4.847,1.931,.267,.097,.267,0,0,.63)
      b.add('light',white,x,4.815,1.894,.208,.041,.202,0,0,.63)
    }
    for(let i=-4;i<5;i++)b.add('light',0xffefbf,i*2.786,3.104,.78,.713,.049,.226)
  }
}

// The glazed upper floor projects over an open sales floor. The
// appliances are illustrative. Leave the aisle along the sign centre
// free from the curb all the way to the counter.
export function departmentStore(b:Batch,table:Batch,block:(x:number,z:number,w:number,d:number)=>void,width:number){
  b.box(0x2b557d,0,3.001,.067,width,.335,.412)
  b.letters('magazineluiza',white,0,2.995,.289,4.13,.298)
  for(const s of sides){
    const x=s*5.286
    b.box(0xeeeeea,x,1.579,.136,.269,3.217,.324)
    block(x,.136,.274,.324)
    b.box(navy,s*6.59,2.665,-4.91,3.603,.532,.118)
    b.letters(s>0?'Eletrodomésticos':'Móveis',white,s*6.59,2.672,-4.831,s>0?3.197:1.887,.476)
    const display=table.at(s*2.302,1.047,0)
    display.box(0x45484c,0,.037,0,.387,.059,.222)
    display.box(0x393932,0,.171,0,.078,.294,.051)
    display.box(0x232433,0,.412,0,.737,.443,.088)
    display.add('glass',0x3398ae,0,.421,.054,.685,.397,.026)
  }
  for(let i=0;i<3;i++){
    const x=5.949+i*.863
    const fridge=b.at(x,.091,-.553)
    const c=i===1?0xbcc3c2:0xfefdf2
    fridge.add('body',c,0,.964,0,.808,1.864,.865)
    fridge.box(0x454d51,0,1.369,.423,.756,.032,.027)
    fridge.box(0x8e8984,-.253,1.224,.443,.048,.618,.059)
    fridge.box(0x255a9f,.169,1.601,.444,.249,.216,.024)
    block(x,-.553,.828,.891)
  }
  for(let i=0;i<3;i++){
    const x=1.743+i*1.092
    const washer=b.at(x,.079,-1.272)
    washer.add('body',i===1?steel:white,0,.512,0,.956,.974,.929)
    washer.add('disk',0x222933,0,.46,.48,.621,.621,1)
    washer.add('ring',steel,0,.46,.487,.682,.682,.79)
    washer.add('disk',0x545351,-.24,.865,.477,.096,.096,1)
    washer.box(0x1c4553,.164,.862,.479,.299,.085,.069)
    block(x,-1.272,.982,.951)
  }
  for(const [x,w] of [[-6.933,2.793],[-3.135,3.125]]){
    const bay=b.at(x,.087,-.936)
    bay.add('wood',0x996842,0,.301,0,w,.594,.676)
    bay.box(0x1d202a,0,1.469,0,w-.353,1.357,.133)
    bay.add('glass',0x3e99bb,0,1.471,.079,w-.509,1.224,.077)
    for(const s of sides)bay.box(0x37393d,s*.743,.732,0,.063,.285,.067,0,s*.274)
    block(x,-.936,w,.687)
  }
  table.box(navy,0,.596,.337,4.747,.84,.091)
  table.letters('magazineluiza',white,0,.58,.394,4.13,.637)
}

// The low rail is on the diagonal face. A level landing leads to a
// side door, separate from the full-width public entrance on the square.
const landing=-.835,start=1.943,end=-2.002,outer=1.508
function profile(ground:Ground){
  const top=ground(...side.world(landing,.873))+.169
  const bottom=ground(...side.world(start,.873))+.014
  return {top,bottom,tilt:Math.atan2(bottom-top,start-landing)}
}

export function salesRise(x:number,z:number,ground:Ground){
  if(Math.abs(x-side.east)>3||Math.abs(z-side.south)>3)return 0
  const [u,v]=side.local(x,z)
  if(u<end||u>start||v<0||v>outer)return 0
  const {top,bottom}=profile(ground)
  const t=Math.max(0,(u-landing)/(start-landing))
  return Math.max(0,top+(bottom-top)*t-ground(x,z))
}

export function salesRamp(b:Batch,walls:Walls,ground:Ground){
  const rail=b.at(side.east,0,side.south,side.yaw)
  const {top,bottom,tilt}=profile(ground)
  const mid=(start+landing)/2,rise=(bottom+top)/2,span=Math.hypot(bottom-top,start-landing)
  const slab=.24
  rail.box(0xb7b1a4,(landing+end)/2,top-slab,.792,landing-end+.043,slab*2,1.486)
  rail.box(0xb7b1a4,mid+Math.sin(tilt)*slab,rise-Math.cos(tilt)*slab,.792,span,slab*2,1.486,0,tilt)
  for(const [x,y] of [[end,top],[landing,top],[mid,rise],[start,bottom]]){
    rail.add('post',0x284e7a,x,y+.469,outer,.059,.973,.059)
  }
  for(const y of [.677,.946]){
    rail.box(0x37678e,(landing+end)/2,y+top,outer,landing-end,.054,.054)
    rail.box(0x37678e,mid,y+rise,outer,span,.054,.054,0,tilt)
    rail.box(0x37678e,mid,y+rise,.322,span,.054,.054,0,tilt)
  }
  walls.add(...side.world((start+end)/2,outer),start-end,.059,side.yaw)

  const wing=streetFrame(7353,4).frame
  const wingWall=b.at(wing.east,ground(wing.east,wing.south),wing.south,wing.yaw)
  wingWall.add('wall',0x5783ab,1.138,1.189,1.033,3.313,3.259,.158)
  wingWall.box(0x6082a3,1.138,2.835,1.037,3.352,.067,.206)
  wingWall.add('wall',blue,-.477,1.187,.519,.148,3.266,1.162)
  wingWall.add('wood',0x443329,-.567,.995,.524,.056,2.145,.896)
  walls.add(...wing.world(1.138,.529),3.314,1.154,wing.yaw)
}
