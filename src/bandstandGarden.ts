import {pi,random,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {coretoCentre} from './placement'
import {parkTrees} from './tiradentes'

const stone=0xc5bcaa,steel=0x565654,dark=0x3b4141,sides=[-1,1]

export function floodlights(b:Batch,walls:Walls,ground:Ground,lights:Pair[],x:number,z:number,yaw:number){
  const light=b.at(x,ground(x,z),z,yaw)
  light.add('post',steel,0,2.069,0,.087,4.21,.087)
  light.add('post',steel,0,.082,0,.257,.173,.257)
  light.box(dark,0,4.153,0,.631,.045,.059)
  for(const s of sides){
    light.box(dark,s*.221,4.22,0,.362,.069,.291,0,s*.448)
    light.add('light',0xfff5de,s*.24,4.185,0,.298,.019,.237,0,s*.448)
  }
  walls.add(x,z,.15,.15)
  lights.push([x,z])
}

function seats(b:Batch,walls:Walls,ground:Ground){
  // Slab seats with the back supports integrated into the end pieces.
  for(const [x,z,yaw] of [[176.212,-320.408,.026],[180.13,-320.51,.026],[193.318,-320.496,.028],
    [162.373,-335.338,-1.618],[161.977,-330.522,-1.618],[161.44,-325.369,-1.618],
    [162.951,-345.427,-1.618],[202.379,-334.35,1.24],[205.64,-344.551,1.235],
    [181.24,-365.34,.08],[188.83,-365.11,.08],[173.875,-353.7,-1.58]]){
    const seat=b.at(x,ground(x,z),z,yaw)
    seat.add('shade',0x4c4536,0,.006,0,2.19,1,1.05)
    seat.box(stone,0,.428,0,1.864,.094,.55)
    seat.box(stone,0,.846,-.357,1.872,.262,.099,0,0,-.219)
    for(const s of sides){
      seat.box(stone,s*.867,.183,-.049,.126,.496,.536,0,0,.319)
      seat.box(stone,s*.867,.559,-.253,.121,.844,.126,0,0,-.227)
      seat.box(stone,s*.867,.552,-.161,.127,.307,.132,0,0,-.529)
    }
    walls.add(x,z,1.866,.662,yaw)
  }
  // Follow the same arc for the seat, piers and collision boundary.
  for(const [r,start,count] of [[5.44,-.51,10],[5.44,pi-.46,9],[11.178,-1.169,8]]){
    const step=.571/r
    for(let j=0;j<count;j++){
      const a=start+(j+.5)*step
      const x=coretoCentre[0]+r*Math.sin(a),z=coretoCentre[1]+r*Math.cos(a)
      const part=b.at(x,ground(x,z),z,a)
      part.box(0xe3d7bf,0,.425,0,.602,.106,.492)
      if(!(j%3)||j===count-1)part.box(0x968b7a,0,.157,0,.174,.444,.363)
      walls.add(x,z,.594,.49,a)
    }
  }
}

// Thin tilted trunks grow from an enlarged foot. The straps droop
// below each crown while the pale flower sprays stand well above it.
function rosette(b:Batch,h:number,lean:number,seed:number){
  const rng=random(seed)
  b.add('shade',0x493d29,0,.062,0,1.463,1,1.31)
  b.add('trunk',0x736556,0,.402,0,.716,.866,.654,0,-.167*lean)
  b.add('trunk',0x816f58,.18*lean,.996,0,.442,.565,.386,0,-.35*lean)
  const span=h-1.14
  b.add('trunk',0x93836a,.608*lean,h-.5*span,0,.251,Math.hypot(span,lean*.784)+.126,.238,0,-Math.atan2(lean*.784,span))
  const crown=b.at(lean,h,0,seed)
  crown.add('ball',0x5f602b,0,0,0,.495,.532,.486)
  for(let i=0;i<3;i++){
    const scale=.92+.11*i
    crown.add('tuft',[0x829445,0x596b31,0x8c9946][i],0,.089*i,0,scale,1.09,scale,i*1.364,.092,0)
  }
  if(seed%3===0)return
  for(let i=0;i<3;i++){
    const plume=crown.at(0,0,0,i*2.143+seed*.46)
    const x=.58+rng()*.431,y=.59+.56*rng()
    plume.add('trunk',0x877b45,x/2,y/2,0,.056,Math.hypot(x,y),.056,0,-Math.atan2(x,y))
    for(let j=0;j<12;j++){
      const f=.714+.533*rng(),c=seed%2?0xe3ad80:0xebd89d
      plume.add('blade',c,x*f+rng()*.276-.138,f*y+.139*rng(),rng()*.39-.192,.144,.339,.137,0,-.831+rng()*.417)
    }
  }
}

export function planting(b:Batch,ground:Ground,x:number,z:number,u:number,v:number,flowers=0){
  const n=Math.ceil(Math.hypot(u-x,v-z)/.374)
  const rng=random(Math.round(x*z))
  for(let i=0;i<n;i++){
    const t=(i+.5)/n,a=x+t*(u-x),c=z+t*(v-z)
    const plant=b.at(a,ground(a,c)+.187,c,i*2.4)
    const s=.608+rng()*.216
    plant.add('tuft',i%2?0x9ba849:0xb1be57,0,0,0,s,s*.687,s)
    if(!flowers||rng()<.241)continue
    plant.add('post',0x748539,0,.195,0,.016,.45,.016)
    for(let j=0;j<3;j++)plant.add('blade',flowers,.048*(j-1),.435+j*.022,0,.084,.134,.071,0,1-j)
  }
}

function treeWells(b:Batch,ground:Ground){
  for(const [x,z] of parkTrees){
    if(z> -315||z< -365)continue
    const well=b.at(x,ground(x,z),z,x<169?-.049:-.341)
    well.add('post',0x796043,0,.017,0,.892,.034,.892)
    for(const s of sides){
      well.box(0xd4c7b3,s*.581,.079,0,.097,.203,1.54)
      well.box(0xd4c7b3,0,.079,s*.721,1.082,.203,.098)
    }
    well.add('tuft',0x667737,0,.062,0,.681,.293,.881)
  }
}

function blossoms(b:Batch){
  const rng=random(84)
  for(let i=0;i<3;i++){
    const crown=b.at(0,0,0,i*2.4)
    const x=.67+.22*i,y=3.01+.263*i
    crown.add('trunk',0x847562,x/2,y/2,0,.191,Math.hypot(y,x),.156,0,-Math.atan2(x,y))
    for(let j=0;j<5;j++)crown.add('leaf',0x82934f,x,y,0,2.437,2.019,1,j*.624,.26*rng(),rng()-.5)
    for(let j=0;j<39;j++){
      const a=rng()*2*pi,h=rng()*1.395-.66,r=1.018-.44*h*h
      crown.add('produce',0xf8eac9,x+r*Math.cos(a),y+h,r*Math.sin(a),.127,.123,.158)
    }
  }
}

export function bandstandGarden(b:Batch,walls:Walls,ground:Ground,lights:Pair[],modern:boolean){
  seats(b,walls,ground)
  treeWells(b,ground)
  for(const [x,z,yaw,h,lean,seed] of [[185.117,-331.932,.251,5.992,.93,25],
    [189.935,-331.519,-.51,5.081,-2.041,23],[193.069,-333.64,1.059,4.03,-1.28,27],
    [182.695,-345.483,1.349,5.212,1.384,27],[187.103,-346.446,.07,5.79,-1.641,52],
    [192.849,-345.041,.391,5.106,1.16,14]]){
    rosette(b.at(x,ground(x,z),z,yaw),h,lean,seed)
    walls.add(x,z,.636,.64)
  }
  for(const [x,z] of [[181.217,-332.181],[192.41,-331.24],[182.045,-347.2],[192.26,-346.853]]){
    const plant=b.at(x,ground(x,z),z)
    plant.add('trunk',0x685037,0,.672,0,.363,1.36,.363)
    for(let i=0;i<14;i++)plant.add('frond',i%2?0x3c5f31:0x567734,0,1.34,0,.393,.383,.382,2.399*i,i*.109)
    walls.add(x,z,.33,.33)
  }
  blossoms(b.at(176.84,ground(176.84,-325.47),-325.47))
  walls.add(176.84,-325.47,.38,.38)
  for(const [x,z,u,v,c] of [
    [163.33,-336.738,167.154,-336.815,0xe76f3d],[164.34,-344.04,168.07,-344.395,0xe8793b],
    [165.187,-321.366,167.59,-323.38,0xda6930],[167.59,-323.38,168.65,-334.28,0],
    [175.27,-323.215,180.617,-323.523,0xe67c47],[180.617,-323.523,182.42,-324.04,0xda6439],
    [180.716,-330.927,185.658,-330.485,0],[182.695,-346.81,185.694,-347.781,0],
    [198.373,-323.092,201.03,-332.426,0],[173.625,-367.08,186.481,-366.84,0]]){
    planting(b,ground,x,z,u,v,c)
  }
  if(!modern)return
  for(const [x,z,yaw] of [[164.281,-337.708,0],[164.339,-343.49,.563],[179.906,-321.029,-.721],
    [192.346,-321.542,.1],[204.296,-344.698,-.97],[165.84,-350.72,1.33],
    [196.69,-357.26,-.9],[176.859,-365.33,.182],[166.38,-323.412,0],[181.235,-345.388,.44]]){
    floodlights(b,walls,ground,lights,x,z,yaw)
  }
  for(const [x,z,yaw] of [[164.24,-336.994,-1.56],[162.049,-321.468,.042],[196.076,-322.698,.42]]){
    const bin=b.at(x,ground(x,z),z,yaw)
    bin.add('post',0x32745b,0,.703,0,.095,1.423,.095)
    bin.add('post',0xe7e4d0,0,.818,.302,.46,.668,.46)
    bin.add('post',dark,0,1.024,.302,.471,.152,.471)
    bin.add('ball',0xeae8d7,0,1.108,.302,.496,.358,.496)
    bin.add('post',0x30604c,0,.93,.302,.47,.091,.47)
    walls.add(x,z,.52,.622,yaw)
  }
}
