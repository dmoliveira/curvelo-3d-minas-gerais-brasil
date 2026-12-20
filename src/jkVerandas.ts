import {Matrix4} from 'three'
import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import {basilicaFrame as f} from './placement'
import {gardenTerrace} from './jkTerrace'
import {clippedTree} from './aerialRoots'
import {concretePole,jkObjects,lowerSign,shadeTree,upperStump,verandaWall} from './jkPlan'
import {noParking} from './eastCorner'

const cream=0xfaf0d9,milk=0xfffcf2,ochre=0xd4ac7e,shadow=0x53483e
const iron=0xcacac1,glass=0x465450,sides=[-1,1]

// A ridge can be off centre, as in the two interlocking gables on
// the first house. Shear only the infill. Each roof plane has its own pitch.
export function gableRoof(b:Batch,x:number,y:number,z:number,w:number,rise:number,d:number,shift:number,tile:boolean){
  const body=b.at(x,y+rise/2,z-d/2)
  body.transform.multiply(new Matrix4().set(1,shift/rise,0,shift/2,0,1,0,0,0,0,1,0,0,0,0,1))
  body.add('gable',tile?cream:milk,0,0,0,w,rise,d)
  for(const s of sides){
    const run=w/2-s*shift,angle=-s*Math.atan2(rise,run)
    const slope=b.at(x+shift+s*run/2,y+rise/2,z-d/2+.117)
    const width=Math.hypot(run,rise)
    slope.box(tile?cream:milk,0,.037,0,width+.14,.132,d+.856,0,angle)
    slope.add(tile?'roof':'wall',tile?0xc88559:0xc4c0b1,0,.144,0,width+.148,.095,d+.832,0,angle)
  }
}

function barred(b:Batch,w:number,h:number,close:boolean,diamond=false){
  b.box(0xe7e4d7,0,0,.036,w+.181,h+.183,.086)
  b.add('window',glass,0,0,.091,w,h,.047)
  b.box(iron,0,0,.132,.052,h,.034)
  b.box(0xb8b7a9,0,-h/2-.036,.156,w+.221,.057,.339)
  if(!close)return
  const n=diamond?3:5
  for(let i=0;i<=n;i++)b.box(iron,0,(i/n-.5)*h,.141,w,.023,.026)
  for(let k=0;k<=4;k++)b.box(iron,w*(k/4-.5),0,.149,.017,h,.022)
  if(!diamond)return
  const dx=w/6,dy=h/3
  for(let i=0;i<6;i++)for(let k=0;k<3;k++){
    const frame=b.at((i-2.5)*dx,(k-1)*dy,.193)
    for(const s of sides)frame.box(milk,0,0,0,Math.hypot(dx,dy),.014,.013,0,s*Math.atan2(dy,dx))
  }
  for(let k=-1;k<=1;k++){
    b.add('ring',milk,k*dx*1.6,0,.218,.178,.178,.713)
    for(let j=0;j<3;j++)b.box(milk,k*dx*1.6,h*.278,.218,.139,.014,.017,0,j*pi/3)
  }
}

function fence(b:Batch,w:number,bottom:number,top:number,close:boolean){
  const n=Math.ceil(w/(close?.137:.233))
  for(let j=0;j<=n;j++){
    const x=(j/n-.5)*w
    b.box(milk,x,(bottom+top)/2,0,.033,top-bottom,.051)
    if(close)b.add('ball',iron,x,top,.006,.044,.116,.053)
  }
  for(const h of [bottom+.145,top-.169])b.box(iron,0,h,0,w,.037,.034)
}

// The yard drops a storey below the sill. The street has a narrow
// hinged gate under a continuous line of spear-top railings.
function twinGables(b:Batch,close:boolean){
  b.add('wall',cream,0,2.448,-7.168,8.902,6.716,14.336)
  b.add('wall',cream,1.723,2.451,-14.557,7.854,6.71,3.418)
  gableRoof(b,-2.304,5.806,.056,4.297,1.399,14.675,-1.287,true)
  gableRoof(b,2.147,5.806,.151,4.608,1.467,14.671,-.467,true)
  barred(b.at(2.417,4.284,.004),1.254,1.596,close,true)
  // Left porch with pierced side panels and two low, solid aprons.
  const porch=b.at(-1.518,.162,.834)
  porch.add('wall',cream,0,1.076,-.385,4.863,2.99,1.171)
  porch.box(milk,0,5.267,.141,5.144,.18,2.112)
  porch.add('roof',0xcc8564,0,5.459,.081,5.261,.12,2.345,0,0,.128)
  barred(porch.at(.197,3.806,-.824),2.023,1.79,close)
  porch.add('wood',0x745741,-1.665,3.618,-.727,.948,2.221,.135)
  for(const x of [-2.185,0,2.185]){
    for(const s of sides)porch.box(milk,x+s*.157,4.015,.633,.071,2.357,.17)
    for(let i=0;i<4;i++)porch.box(milk,x,3.254+i*.596,.633,.328,.074,.174)
    porch.add('wall',cream,x,2.946,.626,.438,1.458,.236)
  }
  for(const x of [-1.087,1.087]){
    porch.add('wall',cream,x,2.591,.624,1.863,.863,.238)
    porch.box(milk,x,3.037,.626,1.916,.086,.302)
  }
  // Garden floor, straight stair and the wall at the shed end.
  for(const s of sides)b.box(0x998b72,.111+3.277*s,.519,1.663,5.461,1.242,3.44)
  for(let i=0;i<8;i++){
    const h=.166+i*.157
    b.box(0xc9b694,.12,h/2,3.461-i*.213,1.027,h,.218)
  }
  for(let i=0;i<8;i++){
    const h=1.422+i*.187
    b.box(0xb7a882,-.536-i*.267,h/2,2.565,.272,h,1.089)
    b.box(0xebe1c9,-.536-i*.267,h,2.565,.279,.043,1.124)
  }
  b.box(cream,-3.369,1.323,2.252,1.575,2.762,1.744)
  b.add('wall',cream,6.536,1.424,-1.812,.184,3.643,11.204)
  const wall=b.at(.112,0,3.704,.0266)
  for(const s of sides){
    const w=s>0?5.639:5.579,mid=s*(w/2+.526)
    wall.add('wall',0xc5bca1,mid,.337,0,w,2.077,.217)
    wall.box(0xb3a591,mid,1.392,0,w,.081,.261)
    fence(wall.at(mid,0,0),w,1.419,3.143,close)
  }
  for(const x of [-6.107,-.502,.526,6.191])wall.box(cream,x,1.246,0,.118,3.771,.238)
  fence(wall,1.017,.138,3.141,close)
  wall.box(iron,0,.147,0,.987,.063,.087)
  wall.box(shadow,-.346,1.109,.113,.163,.036,.048)
  wall.box(0x756c58,-5.155,.736,.147,.315,.286,.093)
  wall.box(glass,-5.154,.738,.203,.179,.164,.022)
}

function patioRail(b:Batch,w:number,n:number,close:boolean){
  for(let j=0;j<n;j++){
    const frame=b.at(w*((j+.5)/n-.5),0,0)
    const span=w/n-.046
    for(const s of sides){
      const x=s*span/2
      frame.box(milk,x,.412,0,.025,.836,.024)
      frame.box(milk,0,.412+s*.408,0,span,.029,.026)
      frame.box(iron,x*.783,.413,0,.017,.612,.023)
      frame.box(iron,0,.413+s*.31,0,span*.793,.021,.021)
      if(close)for(const t of sides)frame.box(milk,x*.887,.412+t*.359,0,.139,.019,.023,0,s*t*.841)
    }
    if(close)for(let k=-4;k<=4;k++)frame.box(0xb3b6ac,span*k*.079,.416,.002,.009,.62,.012)
  }
}

function fortyTwo(b:Batch,close:boolean){
  const rock=0xe5d1c3,deck=2.809
  // The part above the low shutter comes out to the building line.
  // The larger patio is set back behind the steps, a full bay deeper.
  b.add('wall',milk,.204,2.331,-8.65,5.612,6.411,12.461)
  b.add('wall',milk,4.079,2.431,-11.034,7.046,7.162,13.776)
  b.box(milk,-1.069,4.012,-1.449,4.301,2.96,2.899)
  b.add('flagstone',rock,0,.961,-2.031,6.441,3.563,4.066)
  b.box(0xd7cec2,-.898,1.103,.046,2.849,2.339,.138)
  const shop=b.at(-.921,0,.117)
  shop.box(shadow,0,1.162,.021,2.656,2.183,.054)
  shop.add('window',0x779392,-.942,1.168,.056,.628,2.107,.042)
  shop.box(0xa6aaaa,.322,1.164,.062,1.947,2.096,.047)
  if(close){
    for(let j=0;j<24;j++)shop.box(j%3?0xbec0b7:0xb1b4ad,.322,.175+j*.087,.103,1.901,.079,.029)
    for(let j=0;j<8;j++)shop.box(0xc5c2ad,-1.232+j*.081,1.172,.088,.034,2.062,.03)
  }
  for(const x of [-1.298,-.642,1.302])shop.box(iron,x,1.158,.115,.046,2.148,.033)
  shop.box(0x383630,1.23,1.176,.138,.047,.252,.034)
  b.add('marble',0xd0bfb4,0,deck-.038,-1.519,6.51,.084,3.134)
  barred(b.at(-.94,4.395,0),2.657,1.295,close,true)
  const roofEdge=b.at(-.781,5.386,-.056)
  gableRoof(roofEdge,0,0,0,4.861,1.153,13.933,1.874,false)
  // Keep the top of the ridge behind the front concrete awning.
  b.box(milk,0,5.295,-1.434,6.734,.166,3.86)
  b.add('wall',0xe6e4dc,0,5.406,-1.434,6.736,.065,3.857)
  for(const x of [1.039,3.046]){
    b.add('wall',milk,x,4.007,-.156,x>2?.339:.227,2.553,.311)
    b.box(milk,x,4.007,-2.636,.326,2.553,.257)
  }
  b.letters('42',shadow,3.029,3.182,.024,.269,.182)
  b.add('wall',milk,2.074,3.977,-2.377,2.48,2.522,.27)
  barred(b.at(1.972,4.139,-2.246),1.782,1.292,close)
  patioRail(b.at(1.996,deck,-.116),1.777,3,close)
  b.add('terracotta',ochre,3.111,3.097,-1.302,.227,.712,1.958)
  b.add('disk',0xefdfc7,2.044,5.205,-.992,.42,.42,1,0,0,pi/2)
  // Second wing. Both stairs land on the blue and white back wall.
  const side=b.at(5.398,0,-2.751)
  side.add('wall',milk,0,4.006,-1.423,4.441,2.741,.23)
  side.add('wall',0x859eb9,1.987,3.996,-.444,.806,2.49,1.739)
  side.add('wood',milk,-1.766,3.852,-1.272,.833,2.225,.134)
  barred(side.at(.197,4.079,-1.284),1.868,1.494,close)
  side.box(milk,0,5.137,-.567,4.577,.209,1.936)
  side.add('wall',milk,2.086,4.016,-.107,.241,2.47,.303)
  side.add('terracotta',0xc4a07f,0,1.23,-.897,4.495,3.026,1.81)
  patioRail(side.at(0,deck,-.073),3.971,5,close)
  b.add('terracotta',0x91715d,5.405,.066,-1.772,4.641,.274,3.481)
  for(let k=0;k<11;k++){
    const x=3.266+.225*k,y=.835+.167*k
    b.add('terracotta',0xc69273,x,y/2,-1.48,.232,y,1.822)
    b.box(milk,x,y,-1.48,.271,.04,1.866)
  }
  b.add('wall',milk,7.692,1.89,-2.496,.183,3.285,5.045)
  b.box(iron,7.692,3.545,-1.439,.221,.081,3.046,0,0,.167)
  b.add('flagstone',rock,5.479,.102,-.265,4.57,.869,.517,0,-.159)
  fence(b.at(5.467,0,-.026),4.463,.944,2.97,close)
  // The gate base inclines toward the narrow, upper end of the drive.
  for(let j=0;j<26;j++){
    const x=3.29+j*.17,y=.924-j*.024
    b.box(iron,x,(y+1.041)/2,-.026,.026,1.051-y,.034)
  }
  b.box(iron,5.462,.572,0,4.508,.058,.048,0,-.146)
  // Antenna and service drops above the lower veranda.
  b.add('post',iron,1.063,7.35,-2.781,.031,3.187,.031)
  b.box(iron,1.063,8.856,-2.781,2.032,.026,.026,.481)
  for(let j=-3;j<=3;j++)b.box(iron,1.063+j*.211,8.867,-2.781-j*.11,.023,.022,.632,.481)
  for(const x of [3.474,7.568])b.box(iron,x,2.779,-.151,.067,5.756,.082)
  b.box(0xccc2ab,3.67,1.458,.062,.329,.441,.144)
  b.box(glass,3.67,1.447,.143,.24,.221,.037)
}

export function verandaStreet(b:Batch,walls:Walls,ground:Ground){
  const at=([u,v]:[number,number],angle=0)=>{
    const [x,z]=f.world(u,v)
    return b.at(x,ground(x,z),z,f.yaw+angle)
  }
  for(const [p,w,d] of jkObjects)walls.add(...f.world(...p),w,d,f.yaw)
  for(let i=1;i<verandaWall.length;i++){
    const [x,z]=f.world(...verandaWall[i-1]),[u,v]=f.world(...verandaWall[i])
    walls.add((x+u)/2,(z+v)/2,Math.hypot(x-u,z-v),.218,Math.atan2(z-v,u-x))
  }
  at(upperStump).add('stump',0x958473,0,0,0,.656,.779,.657,.525)
  const pole=at(concretePole)
  pole.add('post',0xdfdbc7,0,4.358,0,.209,8.719,.209)
  pole.add('post',0xffffff,0,.833,0,.244,1.706,.244)
  clippedTree(at(shadeTree),10.732,9.722,118,true)
  noParking(at(lowerSign,-pi/2-.294))
}

export function verandaHouse(batch:Batch,ground:Ground,id:number,close:boolean){
  const at=(u:number,v:number,base=v)=>{
    const [x,z]=f.world(u,v)
    return batch.at(x,ground(...f.world(u,base)),z,f.yaw+pi)
  }
  if(id===6722)twinGables(at(81.171,40.561,36.862),close)
  else if(id===14987)fortyTwo(at(94.993,36.693),close)
  else gardenTerrace(at(105.71,37.02),close)
}
