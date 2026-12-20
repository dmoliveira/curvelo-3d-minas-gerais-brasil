import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import type {Surface} from './city'
import {markings,powerLine} from './pedroStreet'
import {bicycle} from './squareLane'
import {car,motorcycle} from './motor'

// w261098016 runs down the west side of Praça Tiradentes. The parking
// strip starts below the painted crossing, opposite the first garden.
const axis=(z:number)=>156.32-(z+372.79)*2.87/57.93
const yaw=Math.atan2(-2.87,57.93)
export const westLane={x:axis,west:3.26,east:4.07}
export const southWalk={x:(u:number)=>-372.79+(u-156.32)*.36/54.91,east:3.005}
const white=0xf2e7d1,ink=0x29282a,tin=0xbabdb6

function rack(b:Batch,walls:Walls,ground:Ground){
  const x=146.503,z=-369.636,angle=-.00656
  const rail=b.at(x,ground(x,z),z,angle),yellow=0xe6a82b
  for(const s of [-1,1]){
    rail.box(yellow,1.752*s,.273,0,.069,.553,.069)
    rail.box(yellow,0,.271+s*.216,s*.198,3.576,.048,.056)
  }
  for(let i=-5;i<=5;i++){
    const slot=rail.at(i*.321,0,0,.491)
    for(const k of [-1,1])slot.box(yellow,k*.053,.271,0,.025,.613,.029,0,0,.794)
  }
  bicycle(b.at(146.059,ground(146.059,-369.981)+.019,-369.981,.488),ink)
  walls.add(x,z,3.57,.487,angle)
  walls.add(146.059,-369.981,.524,1.748,.488)
}

function feeder(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const start:Pair=[152.206,-365.517],end:Pair=[151.306,-340.182]
  powerLine(b,walls,ground,[[153.424,-394.548],[...start,yaw],[...end,yaw],
    [150.969,-368.992,1.5642],[127.889,-369.768,1.5642],[113.675,-369.921,1.5642]],
    [[0,1],[1,2],[1,3,true],[3,4],[4,5]],1)
  for(const [x,z] of [start,end]){
    const pole=b.at(x,ground(x,z),z,yaw)
    pole.box(tin,1.176,7.35,0,2.69,.082,.082,0,.486)
    pole.add('body',tin,2.674,7.984,0,.971,.153,.421)
    pole.add('light',0xffebc8,2.741,7.916,0,.713,.089,.305)
    lights.push([x+2.741*Math.cos(yaw),z-2.741*Math.sin(yaw)])
  }
  const pole=b.at(start[0],ground(...start),start[1],yaw)
  for(const h of [5.44,5.816])pole.add('ring',ink,.347,h,0,.82,.71,.74)
  pole.box(ink,.31,6.228,0,.703,.138,.387)
  pole.add('post',0x344440,.597,6.831,0,.744,1.106,.744)
  for(const h of [6.343,6.521,7.192,7.342])pole.add('post',ink,.597,h,0,.791,.04,.791)
  for(const s of [-1,1])pole.add('post',ink,.597+s*.201,7.486,0,.074,.268,.074)
}

function rank(b:Batch,walls:Walls,ground:Ground){
  const mark=markings(b,ground)
  const from=-364.124,step=1.151
  mark(152.632,-365.567,154.785,-364.551,.102)
  mark(154.785,-364.551,axis(-345.05)-1.126,-345.05,.104)
  for(let i=0;i<4;i++){
    const x=152.718,z=-365.322+i*.302
    mark(x,z,x+.32+i*.392,z-.039,.167,white)
  }
  // Two openings also let a visitor walk straight to the doors from
  // the park. The mix of models and colours changes in real life.
  const paints=[0x282f34,0xede8de,0x404e6e,0x25282b,0xb12721,0x566065,0xa8a9a6,0x202826]
  for(let i=0;i<=16;i++){
    const z=from+i*step,x=axis(z)-2.192,a=1.354+.051*Math.sin(i*4.124)
    mark(x-1.025,z-.733,x+1.031,z-.387,.073,white)
    if(i===8||i===11)continue
    motorcycle(b.at(x,ground(x,z)+.024,z,a),paints[i%paints.length])
    walls.add(x,z,.69,1.86,a)
  }
  mark(axis(-345.05)-3.261,-345.458,axis(-345.05)-1.126,-345.05,.108,white)
}

export function westPark(b:Batch,walls:Walls,ground:Ground,walk:Surface,lights:Pair[]){
  const mid=-349.87
  walk.grid(axis(mid)-4.64,mid,2.78,35.301,yaw,.022,ground,1.585)
  rack(b,walls,ground)
  feeder(b,walls,ground,lights)
  rank(b,walls,ground)
  const park=(x:number,z:number,a:number,color:number)=>{
    const auto=b.at(x,ground(x,z)+.018,z,a)
    car(auto,color,false)
    auto.add('shade',ink,0,.016,0,2.45,1,4.75)
    walls.add(x,z,1.824,4.093,a)
  }
  for(const [z,dx,color] of [[-342.561,-2.41,0x30353a],[-333.57,-2.426,tin],
    [-362.817,3.03,0xcacac3],[-357.537,3.031,0x303e4a],[-345.231,3.03,0x777f84],
    [-333.748,2.976,0xeeeae1],[-328.833,2.977,tin],[-323.273,2.979,0x414745]]){
    park(axis(z)+dx,z,yaw,color)
  }
  for(const [x,c] of [[141.559,0x434a4e],[131.505,0xdfddd2],[123.762,tin],[116.044,0x454f53],[110.64,0xf7f3dc]]){
    park(x,southWalk.x(x)+1.918,-1.577,c)
  }
}
