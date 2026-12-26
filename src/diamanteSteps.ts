import type {Ground} from './landmarks'
import type {Batch} from './kit'
import {davi} from './miltonPlan'
import {damp,gate,ivory,number,painted as wall,tiles} from './miltonDetails'
import {eastFace} from './diamanteRowPlan'
import {span} from './streetEdge'

const chalk=0xbec5c5,ash=0x9c9d98,pi=Math.PI
const base210=(g:Ground)=>g(...davi.world(-117.931,122.56))

// The last wood panel of the creche butts into the pier marked 210.
// The eave is a very pale tile roof behind the dark vertical gate.
export function gate210(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-118.963,eastFace)
  const p=b.at(x,base210(g),z,davi.yaw)
  wall(p,0,1.178,3.109,0xc4c2b9)
  p.box(0xe6dfd6,.584,3.104,-.054,1.218,.069,.382)
  number(p,'210',.474,2.127,.383,.148,0)
  gate(p,3.467,.519,4.609,2.306,0x535861,detail)
  p.box(0x666465,3.456,2.836,-.061,4.624,.104,.167)
  wall(p,5.772,8.871,3.539,chalk)
  wall(p,8.871,11.821,3.839,chalk)
  wall(p,11.821,14.986,4.116,chalk)
  wall(p,14.986,16.741,4.873,chalk)
  if(detail){
    p.box(0x484846,.589,.824,.019,.534,.492,.061)
    for(let i=0;i<5;i++)p.box(0x5c635f,.59,.657+i*.084,.064,.547,.027,.048)
    p.box(0xdad9ca,.59,1.667,.021,.272,.131,.058)
    p.box(0x44453f,.59,1.674,.059,.237,.046,.037)
    p.box(0xe2ddd5,.898,1.966,.062,.159,.217,.104)
    p.add('light',0xffe3c1,.898,1.991,.129,.099,.064,.041)
    for(let j=0;j<3;j++)damp(p,5.783+j*3.284,9.067+j*3.284,.341+j*.376,.913,0x6b726f)
  }
  const front=p.at(0,0,-.196)
  wall(front,.134,13.632,2.794,ash,-3.227,4.096)
  tiles(front,6.892,2.938,.054,13.661,4.187,1.086,ivory,detail)
  p.box(0x555553,3.462,2.892,-.1,4.628,.067,.131)
  for(const a of [.252,13.457])p.add('wall',chalk,a,.886,-2.653,.218,4.619,4.927)
}

export function shed210(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-118.963,110.715)
  const p=b.at(x,base210(g),z,davi.yaw)
  wall(p,.172,16.291,4.188,0xc7ccc7,-3.144,6.295)
  p.box(0xf2f1e7,8.267,4.199,-.106,16.331,.079,.309)
  p.box(ash,8.234,3.921,-3.185,16.32,.153,6.353)
  const side=p.at(.177,0,0,-pi/2)
  side.add('wall',0x9ca29b,-3.181,1.397,.013,6.343,4.985,.154)
  if(!detail)return
  for(let k=0;k<13;k++)side.box(0x777c78,-.356-k*.458,2.489,.114,.027,2.957,.032)
  side.box(0xebedea,-3.179,4.203,.035,6.449,.067,.308)
  for(let j=0;j<3;j++){
    const light=side.at(-1.124-j*2.144,4.266,.169)
    light.add('post',ash,0,0,0,.029,.285,.029)
    light.box(0x4f5354,0,.082,.084,.234,.147,.078,0,0,-.447)
  }
}

// No row of street windows here. The wall climbs in three steps
// and continues at one pitch to the stop at the head of Contria.
export function contriaReturn(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-102.24,eastFace)
  const p=b.at(x,base210(g),z,davi.yaw)
  const w=12.388,h=5.939,d=44.972
  p.add('wall',chalk,w/2,1.088,-.123,w+.055,8.391,.248,0,.084)
  p.box(0xcecfc7,w/2,h-.645,-.081,w+.192,.075,.454,0,.084)
  warehouseSide(b,g,detail)
  p.add('wall',0xc4c0b8,.117,.312,-d*.5,.229,7.106,d+.008,0,0,-.093)
  p.add('wall',ash,w/2,-.269,-d+.084,w,3.974,.197)
  p.add('wall',ash,-8.254,-.145,-d+14.357,16.534,3.981,.201)
  p.add('wall',0xbabbb5,-16.442,-.168,-20.757,.153,5.114,19.552,0,0,-.075)
  p.add('wall',ash,-8.249,.35,-11.08,16.508,5.716,.174)
  p.box(0xaeaaa3,-8.233,2.113,-20.382,16.607,.146,20.172,0,0,-.081)
  p.box(0xb4b1ab,w*.5,3.461,-d*.5,w+.231,.191,d+.097,0,0,-.088)
  p.box(0xc0beb7,w/2,4.953,-2.561,w+.31,.137,5.225,0,.086,-.042)
  if(!detail)return
  p.add('post',0x3e4141,1.586,5.764,-.207,.031,2.998,.034,0,0,.014)
  for(let i=0;i<6;i++){
    const u=.862+2.198*i
    p.box(0xbabbb5,u,4.978+.084*u,.062,.184,.286,.124)
    damp(p,u-.782,u+1.316,1.631+.106*u,.82,0x898771)
  }
}

// The side of the warehouse is plainer than its stepped front.
// The charcoal band has three changes in height and stops at a
// narrow pedestrian door before the drive into the yard.
function warehouseSide(b:Batch,g:Ground,detail:boolean){
  const face=(c:number)=>davi.world(-89.852,c)
  const base=0x44484f,top=0xcdd0d3
  for(const [from,to,h,band] of [[63.315,67.511,4.034,1.531],[68.394,75.154,4.191,1.329],
    [75.154,81.233,4.109,1.671],[81.233,89.613,3.891,1.419],
    [89.613,109.342,3.423,1.195],[109.342,114.945,3.489,1.434]]){
    span(b,g,face(to),face(from),4.875,(p,w,r)=>{
      p.add('stucco',top,0,(h+band)/2,-.139,w+.027,h-band+.056,.238,0,r)
      p.add('stucco',base,0,(band-.582)/2,-.139,w+.022,band+.642,.256,0,r)
      p.box(0xbebeb8,0,h,-.128,w+.046,.091,.321,0,r)
      if(detail)damp(p.at(0,0,.015),-w/2,w/2,-.063,.541,0x645d58)
    })
  }
  const [x,z]=face(67.957)
  const door=b.at(x,g(x,z)+.144,z,davi.yaw+pi/2)
  wall(door,-.46,.461,4.089,top,2.103)
  gate(door,0,.063,.877,2.117,0x8a9292,detail)
  door.letters('51',0x494b49,-.917,1.679,.031,.266,.147)
  for(const c of [68.158,82.514]){
    const [u,v]=face(c)
    const sign=b.at(u,g(u,v)+3.123,v,davi.yaw+pi/2)
    sign.add('disk',0x375976,0,0,.027,.297,.284,1)
    sign.add('ring',0x8d9ca4,0,0,.038,.243,.244,.068)
    sign.box(0x303c4a,0,.008,.045,.126,.052,.016)
  }
  // The ventilators clear the parapet at the crest.
  for(const c of [83.697,106.331]){
    const [u,v]=davi.world(-91.298,c),vent=b.at(u,g(u,v)+3.343,v)
    vent.add('post',0x909396,0,.351,0,.563,.877,.564)
    vent.add('ball',0xb7b9bc,0,.721,0,.911,.714,.944)
    if(detail)for(let i=0;i<14;i++)vent.add('post',0x919597,.436*Math.sin(2*pi*i/14),.704,.436*Math.cos(2*pi*i/14),.035,.463,.036,0,0,.07)
  }
  if(!detail)return
  for(const c of [73.172,81.179]){
    const [u,v]=face(c),meter=b.at(u,g(u,v),v,davi.yaw+pi/2)
    meter.box(0xb9bcb5,0,1.548,.053,.301,.466,.089)
    meter.box(0x4b5052,0,1.647,.109,.222,.183,.038)
    meter.box(0x8c8f8e,0,2.846,.037,.031,2.332,.033)
  }
}
