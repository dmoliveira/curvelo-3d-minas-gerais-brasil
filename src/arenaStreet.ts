import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {hump,humpSign,posterRow,lotFront,arena,clubBike,clubWalk,courtGate,gateLine,kerbCar,upKerb} from './arenaPlan'
import {milton,davi} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {car,motorcycle} from './motor'
import {kerb,span,wire} from './streetEdge'
import {markings} from './pedroStreet'

const chalk=0xf4eacf,iron=0x347044,pi=Math.PI

export function arenaStreet(b:Batch,ground:Ground,cement:Surface,detail:boolean){
  const foot:Ground=(x,z)=>ground(x,z)+homeRise(x,z)
  cement.patch(clubWalk.map(toWorld).map(centimetres),foot,.007,.782)
  const ramp=[milton.world(52.4,4.95),milton.world(61.74,4.95),davi.world(40.512,35.633),davi.world(32.342,35.62)]
  cement.patch(ramp.map(centimetres),foot,.01,.446)
  kerb(b,ground,upKerb.map(toWorld))
  const gate=(start:number,end:number,recessed=false)=>{
    const a=toWorld([start,gateLine]),c=toWorld([end,gateLine])
    span(b,ground,a,c,2.611,(p,w,r)=>{
      p.box(iron,0,1.286,recessed?.183:0,.068,2.522,.077)
      const n=detail?Math.ceil(w/.143):5
      for(let i=0;i<n;i++){
        const x=(i+.5)*w/n-w/2
        p.box(iron,x,1.334+x*Math.tan(r),recessed?.183:0,.033,2.376,.047)
      }
      for(const y of [.194,.624,1.908,2.511])p.box(iron,0,y,recessed?.183:0,w+.009,.045,.068,0,r)
    })
  }
  gate(52.534,courtGate[0])
  gate(courtGate[1],61.73)
  gate(52.776,55.47,true)
  for(const x of [52.564,...courtGate,61.717]){
    const [u,v]=milton.world(x,gateLine)
    b.box(iron,u,ground(u,v)+1.33,v,.097,2.661,.097,milton.yaw)
  }
  const [x,z]=arena.world(-10.334,19.513)
  span(b,ground,milton.world(61.717,gateLine),[x,z],3.5,(p,w,r)=>{
    p.add('wall',iron,0,.896,0,w,2.13,.174,0,r)
    p.add('wall',0xb9d390,0,2.241,0,w,.62,.174,0,r)
  })
  northEdge(b,ground,detail)
  if(!detail)return
  slowZone(b,ground)
  const joint=markings(b,foot)
  for(let u=38.8;u<61.42;u+=1.43)joint(...milton.world(u,3.234),...milton.world(u,4.885),.017,0x766e60,.017)
  const [u,v]=milton.world(...clubBike),[a,c]=milton.world(...kerbCar)
  motorcycle(b.at(u,ground(u,v)+.066,v,milton.yaw-.505+pi/2),0x983c34)
  const vehicle=b.at(a,ground(a,c)+.048,c,milton.yaw+pi/2)
  vehicle.transform.multiply(new Matrix4().makeRotationX(-.075))
  car(vehicle,0xc0c2bc,false,true)
}

function northEdge(b:Batch,ground:Ground,detail:boolean){
  const [first,turn,end,edge,lot]=lotFront.map(toWorld)
  const paint=0xe1d4be
  span(b,ground,first,turn,1.143,(p,w,r)=>{
    p.add('wall',0xa9bb7b,0,.188,0,w+.012,.657,.157,0,r)
    for(const y of [.54,2.985])p.box(iron,0,y,0,w+.013,.069,.091,0,r)
    const n=detail?8:4
    for(let i=0;i<n;i++){
      const u=w*((i+.5)/n-.5)
      p.box(iron,u,1.763+u*Math.sin(r),0,.032,2.443,.052)
    }
  })
  span(b,ground,turn,end,2.061,(p,w,r,j)=>{
    p.add('wall',paint,0,1.125,0,w+.009,3.654,.228,0,r)
    p.box(0x938771,0,2.957,0,w+.018,.09,.257,0,r)
    p.add('rainMarks',0x6d665f,0,2.567,-.122,w,.799,1,pi,pi+r)
    if(detail)for(let i=-2;i<=2;i++){
      const dx=w*i/5
      p.add('ring',0x8f9087,dx,3.167+dx*Math.sin(r),0,.498,.476,.263,1.15)
    }
  })
  const [x,z]=milton.world(69.434,5.828)
  const doors=b.at(x,ground(x,z),z,milton.yaw+pi)
  for(const s of [-1,1])doors.add('wood',0x834f38,s*.443,1.166,.153,.871,2.358,.116)
  doors.box(0x462f21,0,1.283,.214,1.748,.094,.046)
  span(b,ground,end,edge,1.542,(p,w,r)=>{
    p.add('wall',0xaba59b,0,.872,0,w+.018,2.347,.189,0,r)
    for(const y of [.682,1.369])p.box(0x69655f,0,y,-.099,w,.019,.031,0,r)
  })
  span(b,ground,edge,lot,2.121,(p,w,r)=>{
    p.box(0x633e29,-w/2,1.011,0,.093,1.926,.089)
    p.box(0x633e29,0,1.84,0,w,.078,.065,0,r)
    if(detail)wire(p,w,.133,1.727,r,0x50443b)
  })
  // Adverts change. Keep the surveyed sizes and colours and use
  // original illustrations for the panels.
  const boards=[0x287b9a,0xf4eadb,0x384b66,0xb18e56]
  for(const [j,[u,w]] of posterRow.entries()){
    const [x,z]=milton.world(u,6.074)
    const p=b.at(x,ground(x,z),z,milton.yaw+pi)
    for(const s of [-1,0,1])p.add('wood',0x8f7355,s*w*.388,2.771,0,.148,6.538,.141)
    p.box(boards[j],0,4.158,.127,w,3.242,.145)
    if(!detail)continue
    if(j===0){
      p.letters('ESCOLA',0xe1f4ef,w*.23,4.698,.216,1.717,.43)
      p.letters('SESI',chalk,w*.23,4.047,.216,2.152,.694)
      for(let i=0;i<6;i++)p.box(0x89c2bc,-2.474,4.136,.213,2.454-.323*i,.121,.026,0,i*.458)
    }else if(j===1){
      p.letters('Educação',0x9b4339,1.812,4.643,.221,3.297,.581)
      p.letters('para a vida',0x9b4339,1.816,3.891,.221,3.055,.551)
      for(let i=0;i<6;i++)p.box([0xce633c,0x59a0b0,0xebb447][i%3],-3.362+i*.592,4.024,.214,.434,1.252+i*.175,.026,0,.252)
    }else{
      p.letters(j===2?'CURVELO 3D':'MINAS GERAIS',chalk,0,4.581,.215,w*.673,.612)
      for(let i=0;i<7;i++)p.add('gable',i%2?0x819d75:0x8eb881,w*(i-3)/8,3.403,.217,w*.238,1.118,.028)
    }
  }
}

function slowZone(b:Batch,ground:Ground){
  const [x,z]=toWorld(humpSign)
  const s=b.at(x,ground(x,z),z,milton.yaw-pi/2)
  s.add('post',0x51443c,0,1.529,0,.074,3.158,.074)
  bumpWarning(s)
  const stripe=markings(b,ground)
  for(let i=0;i<11;i++){
    const v=-7.87+i*.974
    stripe(...milton.world(hump-1.514,v),...milton.world(hump+1.559,v+.812),.292,0xd9a84e,.054)
  }
}

export function bumpWarning(s:Batch){
  for(const [tint,d,v] of [[0x65594c,.634,0],[0xeab83f,.588,.018]])
    s.box(tint,0,2.781,v,d,d,.036,0,pi/4)
  s.add('fanlight',0x41392f,0,2.709,.041,.383,.309,1)
  s.box(0x41392f,0,2.678,.04,.525,.062,.013)
}
