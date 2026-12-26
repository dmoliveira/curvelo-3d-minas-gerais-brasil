import {Matrix4} from 'three'
import {random,type Batch,type Walls} from './kit'
import type {Pair} from './places'
import type {Surface} from './surface'
import type {Ground} from './landmarks'
import {centimetres,homeRise} from './miltonWalk'
import {featherPalm} from './miltonCorner'
import {davi} from './miltonPlan'
import {schoolPoles} from './crechePlan'
import {upper} from './diamantePlan'
import {lowerStreet,lowerPaths,lowerLeft,lowerRight,gravel,cornerPalms,lowerPoles,
  streetBasket,flowerBed} from './diamanteRowPlan'
import {markings,powerLine} from './pedroStreet'
import {streetTree} from './streetTree'
import {kerb} from './streetEdge'

const pi=Math.PI

function basket(p:Batch){
  p.add('post',0xe9e5da,0,.559,0,.086,1.216,.086)
  p.box(0x93938a,0,.941,0,.734,.038,.405)
  for(const s of [-1,1]){
    p.box(0xdfddd8,s*.34,1.105,0,.025,.391,.029,0,-s*.336)
    for(let i=0;i<6;i++){
      const h=.933+i*.065
      p.box(0xcccac5,0,h,s*(.197+i*.012),.735+.021*i,.023,.022)
      p.box(0xe9e7e2,s*(.368+.01*i),h,0,.023,.024,.412+.024*i)
    }
  }
}

function redGarden(b:Batch){
  const rand=random(512)
  b.add('shade',0x564735,0,.041,0,2.513,1,1.264)
  for(let j=-4;j<=4;j++){
    const y=1.677-.057*Math.abs(j),x=.164*j
    b.add('trunk',0x79513a,x/2,y/2,0,.047,Math.hypot(x,y),.048,0,-Math.atan2(x,y))
    for(let k=0;k<5;k++){
      const colour=[0xc05f50,0x804437,0x938239,0x9a4f35,0x5f8527][k]
      b.add('leaf',colour,x+.21*(rand()-.5),y-.161*k+.123*rand(),.224*rand(),
        .419,.286,1,j*2.41+k,.616*(rand()-.5))
    }
  }
  for(let i=0;i<47;i++){
    const x=(rand()-.5)*1.886,z=rand()*.424,h=.435+rand()*.413-.22*Math.abs(x)
    b.add('tuft',i%3?0x526c3d:0x678933,x,0,z,.626,h,.469,rand()*3.1)
    b.add('leaf',i%4?0xc187e1:0xe8b1eb,x,h*.71+.06,z,.098,.072,1,rand()-.424)
  }
}

function dustyBank(b:Batch,g:Ground,detail:boolean){
  const rng=random(2359)
  for(let i=0;i<13;i++){
    const c=125.342+i*4.611,a=-173.972-.163*(c-123)+3.896*rng()
    const [x,z]=davi.world(a,c)
    streetTree(b.at(x,g(x,z),z),9.973+rng()*4.936,10.897+rng()*6.698,i*591,true,false)
  }
  if(!detail)return
  for(let j=0;j<92;j++){
    const c=126.917+rng()*36.167,a=-143.041-rng()*10.438
    const [x,z]=davi.world(a,c)
    b.add('shade',0x6e5a4a,x,g(x,z)+.036,z,1.129+rng()*2.617,1,.141+rng()*.282,davi.yaw+pi/2+rng()*.419)
  }
  for(let j=0;j<134;j++){
    const c=128.917+rng()*37.327,a=-140.452-rng()*.976+Math.sin(c*.831)*.406
    const [x,z]=davi.world(a,c)
    const p=b.at(x,g(x,z),z)
    p.add('tuft',j%2?0x8b9549:0x898148,0,.014,0,.647,.181+rng()*.283,.549,j*2.4)
  }
}

export function diamanteRowStreet(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,earth:Surface,
  lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  const at=(a:number,c:number)=>{
    const [x,z]=davi.world(a,c)
    return b.at(x,foot(x,z)+.031,z,davi.yaw)
  }
  road.patch(lowerStreet.map(centimetres),g,.035,1.081)
  earth.patch(gravel.map(centimetres),g,.023,1.313)
  for(const path of lowerPaths)cement.patch(path.map(centimetres),foot,.028,.361)
  kerb(b,g,lowerLeft.slice(1).map(upper),0xe0dac9)
  kerb(b,g,lowerRight.slice(2,8).map(upper),0xf2eee7)
  kerb(b,g,lowerRight.slice(7).map(upper),0xefeade)
  const paint=markings(b,g)
  paint(...davi.world(-118.728,121.039),...davi.world(-100.469,121.609),.117,0xc39e61,.05)
  paint(...davi.world(-96.746,121.784),...davi.world(-86.619,121.965),.124,0xd0ac74,.051)
  // One short cross span to the pole with the stop sign. The three
  // supports on the corner follow the angled pedestrian entrance.
  const poles:[number,number,number][]=[
    [...upper(schoolPoles[0]),davi.yaw+pi/2],
    ...lowerPoles.map((p,i):[number,number,number]=>[...upper(p),davi.yaw+(i<2?pi/2:0)])
  ]
  powerLine(b,walls,g,poles,[[0,1,true],[1,2],[2,3]],1)
  for(const [i,[x,z]] of poles.slice(1).entries()){
    const post=b.at(x,g(x,z),z,davi.yaw+(i<2?pi:pi/2))
    post.add('post',0x797977,0,7.916,1.279,.083,3.12,.089,0,0,1.014)
    post.box(0x8f8b85,0,8.642,2.645,.341,.158,.782)
    post.add('light',0xffedd1,0,8.579,2.644,.291,.078,.619)
    lights.push([x,z])
  }
  dustyBank(b,g,detail)
  for(const [i,pt] of cornerPalms.entries()){
    const p=at(...pt)
    p.transform.multiply(new Matrix4().makeRotationX(.194*(i-1)))
    p.transform.multiply(new Matrix4().makeScale(.663,.934,.643))
    featherPalm(p,4.831+.297*i,1132+i)
    for(let j=0;j<4;j++)p.add('frond',0x557133,0,.381,0,.254,.513,.273,j*2.4,.093)
  }
  redGarden(at(...flowerBed).at(0,0,0,pi))
  basket(at(...streetBasket))
  // The first two risers sit alongside the dropped kerb. The walking
  // surface above is the same short ramp used for movement and map pins.
  for(let j=0;j<2;j++){
    const a=-112.934+.32*j
    const p=at(a,115.713)
    p.box(0x867f70,0,.011,0,.282,.105,1.546)
    p.box(0xc7bda8,.124,.038,0,.049,.061,1.55)
  }
  if(!detail)return
  const joint=markings(b,foot)
  for(let a=-118.461;a< -90.09;a+=1.67)joint(...davi.world(a,114.96),...davi.world(a,116.817),.015,0x898479,.049)
  for(const a of [-137.158,-135.441,-133.746,-132.411,-131.301,-129.216,-127.354,-125.683,-123.989,-121.644,-119.693,-116.088,-114.361,-112.613,-110.983,-109.233])
    joint(...davi.world(a,127.526),...davi.world(a,126.361+.014*(a+115)),.021,0x817968,.047)
  for(const [a,c] of [[-109.762,116.556],[-105.61,116.549],[-99.016,116.766],[-139.391,129.22],[-109.561,127.355]]){
    const p=at(a,c)
    for(let j=0;j<12;j++){
      const h=.69+.338*Math.sin(j*3.825)
      p.add('tuft',j%3?0x627436:0xb6a46a,.353*Math.sin(j),0,.168*Math.cos(j),.469,h,.547,j*2.46)
    }
  }
}
