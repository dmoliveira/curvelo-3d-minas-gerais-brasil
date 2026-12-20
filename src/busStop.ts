import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {markings,powerLine} from './pedroStreet'
import {car} from './motor'
import {marketLane} from './marketStreet'
import type {Pair} from './places'

const pi=Math.PI,metal=0x313130,white=0xffffef

// West footway, starting at the last yellow centre-line studs. Align
// both the shelter and the stand south of it to the outer curb.
export const hotelCurb=(z:number)=>z<marketLane.finish?marketLane.x(z)-marketLane.west:
  z< -394.2?153.367+(z-marketLane.finish)*.026:153.985-(z+394.2)*.045

function busStop(b:Batch,walls:Walls,ground:Ground){
  const z=-416.518,x=hotelCurb(z)-1.202,yaw=pi/2+.026
  const stop=b.at(x,ground(x,z),z,yaw)
  for(const u of [-1.892,1.892]){
    stop.box(metal,u,1.169,0,.106,2.531,.107)
    stop.box(metal,u,2.333,.143,.129,.089,1.88)
    for(const s of [-1,1])stop.box(metal,u,2.144,.412*s,.078,.951,.086,0,0,1.119*s)
  }
  for(let j=-5;j<=5;j++){
    const v=j*.196,y=2.598-v*v*.191
    stop.box(0x353633,0,y,v,4.536,.093,.216,0,0,v*.382)
    for(const s of [-1,1])stop.box(metal,s*2.263,y-.035,v,.061,.161,.213,0,0,v*.382)
  }
  for(const s of [-1,1])stop.box(0x212122,0,2.382,s*1.031,4.546,.162,.064)
  // The information panel has abstract colours in place of an advert.
  stop.box(metal,0,1.316,-.215,3.913,1.636,.178)
  stop.box(0x577979,.016,1.321,-.113,3.676,1.429,.046)
  stop.box(0xdda04f,1.018,1.321,-.079,1.477,1.413,.031)
  for(let j=0;j<5;j++)stop.box(white,-.814,1.677-j*.142,-.082,1.212-.092*j,.041,.038)
  stop.box(white,.822,1.378,-.051,.806,.384,.021)
  for(const x of [.527,.784,1.029])stop.box(metal,x,1.437,-.034,.197,.161,.029)
  for(const x of [.594,1.079])stop.add('disk',metal,x,1.188,-.021,.167,.167,1)
  for(const s of [-1,1])stop.box(metal,1.162*s,.245,.165,.097,.478,.428)
  for(let i=0;i<3;i++)stop.box(0x454740,0,.49,.053+i*.159,3.736,.092,.142)
  walls.add(x,z,3.862,.663,yaw)
  const u=hotelCurb(z+2.876)-.373,p=b.at(u,ground(u,z+2.876),z+2.876,pi-.381)
  p.add('post',metal,0,1.294,0,.076,2.719,.076)
  busSign(p)
  walls.add(u,z+2.876,.076,.076)
}

export function busSign(p:Batch,metal=0x313130){
  p.box(metal,0,2.343,0,.552,.84,.052)
  p.box(white,0,2.428,.026,.488,.554,.019)
  p.add('body',metal,0,2.444,.051,.339,.349,.044)
  p.box(white,0,2.474,.086,.267,.136,.027)
  for(const s of [-1,1])p.box(white,s*.113,2.327,.087,.048,.046,.017)
  p.letters('ÔNIBUS',white,0,2.044,.047,.43,.144)
}

function stand(b:Batch,walls:Walls,ground:Ground){
  const x=152.916,z=-396.205
  const booth=b.at(x,ground(x,z),z,pi/2+.032)
  booth.box(white,0,1.013,0,2.319,2.091,1.279)
  booth.box(0x21487c,0,1.047,.627,2.179,1.893,.061)
  for(let i=0;i<14;i++)booth.box(0x244172,0,.206+i*.127,.673,2.158,.024,.049)
  booth.box(metal,0,2.128,.015,2.568,.146,1.531,0,.024)
  booth.box(0x223b67,-1.208,1.993,0,.107,.204,1.311)
  const frame=booth.at(-1.27,1.993,0,-pi/2)
  frame.letters('BANCA',white,0,0,.014,.719,.157)
  walls.add(x,z,2.356,1.319,pi/2+.032)
  const u=154.968,v=-397.697
  const hatch=b.at(u,ground(u,v)+.021,v,.027)
  car(hatch,0xba3226,false)
  hatch.add('shade',0x211c1e,0,.018,0,2.48,1,4.873)
  walls.add(u,v,1.816,4.087,.027)
}

export function busLane(b:Batch,walls:Walls,walk:Surface,ground:Ground,lights:Pair[]){
  walk.grid(151.516,-408.73,4.286,26.993,.03,-.018,ground,1.76)
  walk.grid(151.451,-386.821,4.84,18.528,-.045,.021,ground,1.55)
  busStop(b,walls,ground)
  stand(b,walls,ground)
  const mark=markings(b,ground)
  for(let j=0;j<9;j++){
    const z=-411.406+1.935*j
    mark(hotelCurb(z)+.083,z,hotelCurb(z)+2.315,z-1.347,.352,0xdcd7c7)
  }
  mark(hotelCurb(-411.58)+2.29,-411.58,hotelCurb(-395)+2.29,-395,.118,0xdcd7c7)
  for(const z of [-428.62,-418.422]){
    const x=hotelCurb(z)+1.592
    const text=b.at(x,ground(x,z)+.045,z,pi+.074)
    text.transform.multiply(new Matrix4().makeRotationX(-pi/2))
    text.letters('ÔNIBUS',0xe2dfd0,0,0,0,1.99,2.436)
  }
  const pole:Pair=[marketLane.x(-424.539)-5.654,-424.539]
  const west:Pair=[153.424,-394.548],east:Pair=[173.337,-397.623]
  powerLine(b,walls,ground,[pole,[marketLane.x(-427.986)+6.743,-427.986],west,east],
    [[0,2],[1,3],[2,3,true]],2)
  for(const [x,z] of [west,east]){
    const dir=x<160?1:-1
    const lamp=b.at(x,ground(x,z),z)
    lamp.box(0x716e6b,dir*1.198,7.239,0,.073,2.68,.075,0,-dir*1.073)
    lamp.box(0x716e6b,dir*2.524,7.903,0,.683,.158,.327)
    lamp.add('light',0xffedc4,dir*2.548,7.83,0,.596,.082,.307)
    lights.push([x+dir*2.548,z])
    lamp.add('ring',0x2b2c2b,.27,5.722,0,.717,.71,.986,1.824)
  }
  const transformer=b.at(pole[0],ground(...pole),pole[1])
  transformer.add('post',0x87877b,-.337,7.402,.49,.665,1.028,.665)
  for(const y of [6.936,7.234,7.876])transformer.add('post',metal,-.337,y,.49,.727,.069,.727)
}
