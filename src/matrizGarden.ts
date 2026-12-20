import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import type {Surface} from './city'
import {matrizFrame as f} from './placement'
import {churchFloor,stairsAtMatriz,treadEnd,flightEdges,type MatrizStair} from './matrizPlan'
import {featherPalm} from './civicGarden'
import {westLane} from './westPark'
import {parishWall} from './parishWall'

const pi=Math.PI,west=f.yaw+pi/2
const plaster=0xe2ab63,stone=0xe8bd83,dark=0x423d36
const cm=([x,z]:Pair):Pair=>[x*100,z*100]
const atWall=(v:number)=>13.603-.10435*v
const edge=(v:number)=>f.world(atWall(v),v)
export const gardenCorner=edge(-30.76)
const bound=(k:number)=>Math.max(0,Math.min(k,1))

// The topsoil rises toward the foundations. Leave a lower lip at the
// three curved stone seats where the edging dips below knee height.
function bank(ground:Ground):Ground{
  const base=ground(f.east,f.south)+churchFloor
  return (x,z)=>{
    const [u,v]=f.local(x,z)
    const y=ground(x,z),run=atWall(v)-9
    const t=bound((atWall(v)-u-.586)/(run-.586))
    const south=bound((v+30.77)/9.7)
    const rise=Math.min(1.424,base-y-.152)
    return y+.394+(rise-.394)*t*south
  }
}

// The coping follows the flared edge of each stair but stops at a
// pier by the pavement. No railing across the open west tower corner.
function wing(b:Batch,walls:Walls,ground:Ground,stair:MatrizStair,sign:number){
  const {door,count}=stair
  const path:Pair[]=[]
  const level=ground(f.east,f.south)+churchFloor+.132
  const length=treadEnd(stair,count-1)
  const side=sign>0?1:0
  const last=door.v+flightEdges(stair,count-1)[side]+sign*.131
  const run=atWall(last)-9
  const foot=ground(...edge(last))+.839
  const bow=count===12?1.28:1
  for(let i=-1;i<=count;i++){
    const r=i<0?0:i===count?run:Math.min(run,treadEnd(stair,i))
    const along=door.v+sign*(Math.abs(flightEdges(stair,Math.max(0,Math.min(count-1,i)))[side])+.131)
    const p=f.world(9+r,along)
    if(i>=0){
      const q=path.at(-1)!,dx=p[0]-q[0],dz=p[1]-q[1],w=Math.hypot(dx,dz)
      if(w<.016)continue
      const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,a=Math.atan2(-dz,dx)
      const height=(s:number)=>foot+(level-foot)*(1-bound(s/Math.max(length,run)))**bow
      const prior=f.local(...q)[0]-9
      const top=(height(r)+height(prior))*.5,low=ground(x,z)-.138
      const tilt=Math.atan2(height(r)-height(prior),w)
      const shift=Math.tan(tilt)*(top-low)/2
      b.box(plaster,x+Math.cos(a)*shift,(top+low)/2,z-Math.sin(a)*shift,(w+.132)/Math.cos(tilt),(top-low)/Math.cos(tilt),.225,a,tilt)
      b.box(stone,x,top,z,w+.147,.058,.246,a,tilt)
      walls.add(x,z,w+.072,.223,a)
    }
    path.push(p)
  }
  return path
}

function lamp(b:Batch,x:number,y:number,z:number,yaw:number){
  const pole=b.at(x,y,z,yaw)
  pole.add('post',dark,0,1.558,0,.057,3.186,.057)
  pole.box(dark,0,3.141,.146,.065,.065,.364)
  pole.box(0x414444,0,3.118,.332,.207,.077,.312,0,0,.142)
  pole.box(0xffefc1,0,3.076,.33,.178,.021,.269,0,0,.142)
}

function leaves(b:Batch,r:number,h:number){
  for(let i=0;i<12;i++){
    const a=i*2.397,d=r*(.18+.24*Math.cos(a*5.213))
    const l=i%3===0?0x8a982e:i%3===1?0x6f7e2d:0x556b23
    b.add('blade',l,d*Math.cos(a),h*.388,d*Math.sin(a),r*.169,h,r*.139,a,.2+i*.048,.145)
  }
}

function hedge(b:Batch,ground:Ground,from:Pair,to:Pair,n:number,size:number){
  for(let j=0;j<=n;j++){
    const t=j/n,[x,z]=f.world(from[0]+(to[0]-from[0])*t,from[1]+(to[1]-from[1])*t)
    const h=size*(.934+.051*Math.cos(j*12.11))
    const bush=b.at(x,ground(x,z)+h*.458,z,j*.492)
    bush.add('trunk',0x7b6049,0,-h*.277,0,.083,h*.511,.083)
    for(let i=0;i<4;i++){
      const a=i*pi/2
      bush.add('leaf',i%2?0x54672f:0x75873c,.111*Math.cos(a),.073*Math.sin(3*j+i),.111*Math.sin(a),.826,h,.899,a)
    }
    if(j%2)bush.add('ball',0xd9b851,.112,h*.319,.253,.056,.051,.062)
  }
}

// A small original enamel-style illustration. Keep time-sensitive
// notices off the board, as they can change between parish bulletins.
function parishBoard(b:Batch){
  const brown=0x693725,cream=0xffe3a9,gold=0xe2ad50
  for(const s of [-1,1])b.add('post',0x555044,s*.879,1.232,0,.066,2.65,.066)
  b.box(0xb68145,0,1.893,.011,2.375,1.458,.059)
  b.box(brown,0,1.893,.047,2.328,1.398,.021)
  b.box(0x904b2e,.352,1.843,.066,1.503,1.088,.016)
  b.letters('PARÓQUIA',cream,.35,2.375,.097,.774,.137)
  b.letters('Santo Antônio',0xffe7bb,.35,2.17,.097,1.321,.223)
  b.box(gold,.35,2.019,.079,1.21,.015,.011)
  b.letters('Praça Tiradentes',cream,.35,1.482,.095,1.014,.147)
  // Twin towers and cross in the small medallion under the heading.
  b.add('ring',gold,.35,1.797,.089,.381,.382,.143)
  for(const s of [-1,1])b.box(cream,.35+s*.077,1.78,.096,.034,.146,.015)
  b.box(cream,.35,1.729,.095,.139,.059,.021)
  b.box(gold,.35,1.84,.098,.019,.119,.014)
  b.box(gold,.35,1.869,.098,.069,.016,.014)
  const icon=b.at(-.809,1.707,.079)
  icon.add('disk',gold,-.042,.43,0,.536,.536,.1)
  icon.add('disk',brown,-.042,.43,.008,.481,.481,.1)
  icon.add('disk',0x341f16,-.066,.337,.021,.362,.368,.1)
  icon.add('disk',0xe6ad74,-.019,.292,.023,.268,.291,.1)
  icon.add('fanlight',0xba7b47,.036,-.464,.023,.725,1.24,1)
  icon.add('fanlight',0x61311f,.038,-.463,.024,.607,1.17,1)
  icon.add('disk',gold,.229,.131,.033,.306,.309,.1)
  icon.add('disk',0xffdfb8,.229,.131,.037,.207,.215,.1)
  icon.add('fanlight',cream,.242,-.256,.048,.267,.641,1)
  icon.box(0xad663e,.064,-.196,.062,.517,.096,.013,0,-.288)
}

export const parishTrees=[
  // u and v relative to the towers, height above the bank, crown diameter
  [11.322,7.473,9.682,8.67],[12.483,1.367,11.348,10.76],[13.65,-11.479,11.673,10.615]
]

function westGarden(b:Batch,walls:Walls,lawn:Surface,ground:Ground,lights:Pair[],modern:boolean){
  const grass=bank(ground)
  const panel=parishWall(b,walls,ground)
  const wall=(start:Pair,end:Pair,post:number[],seats:number[])=>{
    const points=[start,...post.map(edge),end],curve:Pair[]=[start]
    for(let i=1;i<points.length;i++){
      const span=panel(points[i-1],points[i],seats.includes(i),i===points.length-1)
      curve.push(...span.slice(1))
    }
    return curve
  }
  const [tower,chapel]=stairsAtMatriz.filter(s=>s.side===1)
  const north=wing(b,walls,ground,tower,-1)
  const centre=wing(b,walls,ground,chapel,1)
  const rear=wing(b,walls,ground,chapel,-1)
  const front=wall(north.at(-1)!,centre.at(-1)!,[9.388,6.178,3.254,.024],[3])
  const back=wall(rear.at(-1)!,gardenCorner,[-11.673,-14.757,-18.148,-21.588,-24.776,-27.79],[2,5])
  for(const patch of [
    [...north.slice(0,-1),...front,...centre.slice(0,-1).reverse()],
    [...rear.slice(0,-1),...back,f.world(9.766,-30.76),f.world(9.766,-21.015),f.world(9,-21.015)]
  ]){
    lawn.patch(patch.map(cm),grass,0,.851)
    walls.enclose(patch)
  }
  for(const [u,v,h,r] of [[11.502,-10.652,3.138,2.103],[11.558,-13.958,3.232,2.375],[11.721,-17.479,3.453,2.245]]){
    const [x,z]=f.world(u,v)
    const root=b.at(x,grass(x,z),z,h)
    featherPalm(root,h,r)
    for(let i=0;i<10;i++){
      const a=i*2.401,from=u+Math.cos(a)*1.279,to=v+Math.sin(a)*1.679
      const [p,q]=f.world(from,to)
      leaves(b.at(p,grass(p,q),q,a),.657,.701+.172*Math.cos(a*3))
    }
    walls.add(x,z,.245,.245)
  }
  hedge(b,grass,[9.585,12.168],[11.472,12.014],6,.553)
  hedge(b,grass,[9.705,-3.753],[13.126,-2.515],10,.812)
  hedge(b,grass,[9.665,-7.655],[11.416,-8.109],5,.405)
  hedge(b,grass,[10.58,4.924],[11.321,.117],10,.345)
  if(modern){
    const [x,z]=f.world(13.574,-9.891)
    parishBoard(b.at(x,grass(x,z)-.158,z,west-.182))
    walls.add(x,z,2.281,.067,west-.182)
    for(const [u,v] of [[11.921,10.984],[12.782,-1.312],[14.434,-12.636],[15.759,-25.015]]){
      const point=f.world(u,v)
      lamp(b,point[0],grass(...point),point[1],west-.134)
      lights.push(point)
    }
  }
}

export function matrizGarden(b:Batch,walls:Walls,ground:Ground,walk:Surface,lawn:Surface,lights:Pair[],modern:boolean){
  const curb=(z:number):Pair=>[westLane.x(z)+westLane.east,z]
  const paving:Pair[]=[curb(-311.738),[181,-312.28],f.world(-9,16),f.world(8.72,16),
    f.world(8.72,-30.91),[156.46,-256.91],curb(-258.214)]
  walk.patch(paving.map(cm),ground,.038,.917)
  westGarden(b,walls,lawn,ground,lights,modern)
  return bank(ground)
}
