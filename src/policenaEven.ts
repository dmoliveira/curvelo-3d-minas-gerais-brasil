import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {even} from './policenaLots'
import {clay,gate,gable,ivory,number,tiles,wall,damp,oxide} from './miltonDetails'

const pi=Math.PI,cream=0xf7f1e3,grey=0x989d9d,ink=0x3a3934

function panelRow(b:Batch,detail:boolean){
  const panel=b.at(4.942,3.877,-2.663)
  panel.transform.multiply(new Matrix4().makeRotationX(.257))
  panel.box(0x79797b,0,0,0,6.019,.101,2.127)
  panel.box(0x354763,0,.067,0,5.971,.038,2.056)
  if(!detail)return
  for(let i=-3;i<=3;i++)panel.box(0xc3bdaf,.996*i,.084,0,.041,.027,2.073)
  for(let i=-2;i<=2;i++)panel.box(0x9c9eaa,0,.088,i*.497,5.972,.022,.016)
}

function vent(b:Batch,x:number,y:number,w:number,h:number){
  b.box(ink,x,y,.011,w,h,.024)
  for(let j=-3;j<=3;j++)b.box(grey,x+w*j/7,y,.024,.012,h,.016)
  for(let j=-2;j<=2;j++)b.box(grey,x,y+h*j/5,.022,w,.014,.015)
}

// The stepped pair of red roofs at 44 has a pale parapet, three
// horizontal bands and a solar array visible above the recessed door.
export function stripedHouse(batch:Batch,g:Ground,detail:boolean){
  const b=batch.at(even.east,g(...even.world(4.27,.112))+.16,even.south,even.yaw)
  const top=3.238,door=0xe0d7c7
  wall(b,0,1.993,top,cream)
  wall(b,5.122,8.823,top,cream)
  wall(b,9.931,11.825,top,cream)
  wall(b,1.993,5.122,top,cream,2.165,.424)
  wall(b,8.823,9.931,top,cream,2.077,.579)
  for(const [x,w,h,z] of [[3.557,3.13,2.173,-.376],[9.377,1.115,2.077,-.521]]){
    gate(b.at(0,0,z),x,.006,w,h,door,detail)
    b.box(0xc6aa90,x,h+.087,.002,w+.19,.097,.063)
    for(const side of [-1,1]){
      b.add('wall',cream,x+side*(w/2+.071),h/2,-.344,.146,h+.124,.701)
      if(detail)for(let i=0;i<10;i++)
        b.add('wall',[0xc8b099,0xe1ccae,0xd2af92][(i+Math.round(w))%3],x+side*(w/2+.043),
          (h+.118)*(i+.5)/10,.015,.135,(h+.118)/10-.004,.053)
    }
    b.box(0xb1a291,x,-.051,z/2,w,.125,-z+.24)
  }
  for(const y of [2.218,2.592,2.966]){
    const tint=0xe5e1d9
    b.box(tint,5.912,y+.113,.027,11.835,.224,.121)
    b.box(0xaba395,5.912,y-.002,.037,11.838,.043,.133)
  }
  b.box(0xdfdbd2,5.913,top,-.069,11.876,.104,.33)
  for(const x of [.123,11.668])for(let i=0;i<9;i++)b.add('wall',[0xcdb798,0xe8ceac,0xd6b596][i%3],x,.117+i*.242,.047,.262,.237,.042)
  wall(b.at(0,0,-2.182),.453,11.816,3.665,cream,-.782,9.203)
  tiles(b,5.938,3.568,-1.547,11.913,5.051,1.359,clay,detail)
  wall(b.at(0,0,-6.245),.526,11.472,4.575,cream,3.184,6.311)
  gable(b,5.987,4.574,-6.245,10.923,6.312,1.275,clay,detail)
  panelRow(b,detail)
  // Short return between the two properties and a separate ridge
  // further up the lot, behind the grey unpainted house on Milton.
  wall(b.at(11.741,0,-.028,pi/2),0,5.431,3.238,cream)
  wall(b,11.826,14.118,2.492,cream)
  b.box(oxide,12.951,2.509,-.095,2.347,.07,.307)
  wall(b.at(0,0,-12.442),.526,10.711,3.194,0xe3d8c4,-1.173,19.942)
  gable(b,5.614,3.194,-12.515,10.178,19.746,1.435,clay,false)
  if(!detail)return
  damp(b,0,1.973,-.121,.946,0x898371)
  damp(b,5.137,8.775,-.136,.787,0x877e71)
  damp(b,9.972,11.761,-.092,1.119,0x767364)
  vent(b,1.323,.284,.484,.474)
  b.box(ink,10.859,1.682,.04,.424,.159,.098)
  b.add('gable',ink,10.859,1.825,.077,.495,.128,.096)
  b.box(0xeae1cf,11.281,1.206,.042,.384,.443,.113)
  b.box(ink,11.318,1.271,.103,.092,.119,.025)
  b.letters('44',0xaba295,10.435,1.812,.014,.167,.159)
  b.add('post',grey,2.083,3.867,-5.74,.038,1.488,.038)
  b.add('disk',ivory,2.111,4.541,-5.691,.588,.526,1,.831,.47,-.471)
  for(const x of [.206,11.578])b.add('post',grey,x,3.899,-.257,.071,2.043,.071)
}

// A tall grey sliding leaf spans the drive at 56. The adjacent door
// sits at the end of a shaded, narrow recess inside a stone surround.
export function silverHouse(batch:Batch,g:Ground,detail:boolean){
  const b=batch.at(even.east,g(...even.world(-6,.151))+.11,even.south,even.yaw)
  wall(b,-28.681,-6.416,2.54,0xe9e9e3)
  wall(b,-1.421,-1.082,2.51,grey)
  wall(b,-.289,0,2.51,grey)
  wall(b,-1.142,-.267,2.51,grey,2.117,1.018)
  gate(b,-3.912,.03,5.018,2.286,0xa7b2b7,detail)
  gate(b.at(0,0,-.946),-.689,.033,.879,2.112,0x646d72,detail)
  for(const x of [-1.163,-.214])b.add('wall',grey,x,.671,-.53,.162,3.318,1.063)
  b.add('wall',0xe8e5dc,-25.59,1.196,-11.1,6.042,3.87,21.86)
  tiles(b,-25.647,2.866,.164,6.3,22.563,.549,ivory,false)
  tiles(b,-13.74,2.75,-1.84,16.027,5.42,.537,ivory,false)
  for(const x of [-20.81,-15.487,-10.332,-6.331])b.box(grey,x,1.217,-2.123,.071,3.024,.071)
  if(!detail)return
  damp(b,-28.671,-6.449,-.215,.782,0xb2aa90)
  vent(b,-6.986,.456,.521,.232)
  number(b,'56',-6.975,2.183,.248,.176,.452)
  b.box(0xa29e93,-.667,2.641,-.085,.571,.114,.182)
  for(let i=0;i<43;i++)b.add('ring',0x8b8a80,-28.433+i*.515,2.632,-.108,.54,.531,.395,1.156)
}
