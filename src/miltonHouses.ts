import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {davi,homes,wall130} from './miltonPlan'
import {villa,villaDepth} from './policenaPlan'
import {clay,coping,gate,gable,lime,pearl,number,oxide,slate,tiles,wall,damp} from './miltonDetails'

const pi=Math.PI
function house(batch:Batch,ground:Ground,u:number){
  return batch.at(homes.east,ground(...homes.world(u,0)),homes.south,homes.yaw)
}

// A shallow tile roof is visible over the ochre wall. A separate low
// garage roof sits beyond the tree. Let the stains follow the pavement.
export function ochreHouse(batch:Batch,ground:Ground,detail:boolean){
  const b=house(batch,ground,-19.53),top=2.874,colour=0xe7c99d
  wall(b,-27.321,-26.461,top,colour)
  wall(b,-23.878,-19.946,top,colour)
  wall(b,-19.107,wall130.left,top,colour)
  wall(b,-26.461,-23.878,top,colour,1.937)
  wall(b,-19.946,-19.107,top,colour,2.229)
  gate(b,-25.171,-.19,2.59,2.127,0xddd3ac,detail)
  gate(b,-19.527,.173,.847,2.057,0xb8a280,detail)
  b.box(0xb59a76,-21.243,top,-.119,12.16,.066,.284)
  b.box(0x59534a,-20.397,1.679,.029,.249,.166,.072)
  b.add('gable',0x5a5042,-20.397,1.786,.049,.352,.095,.123)
  b.box(0xdfcbac,-16.338,.818,.018,.495,.389,.038)
  for(const [x,w,high] of [[-18.696,6.27,2.768],[-25.503,3.51,2.216]]){
    b.add('wall',colour,x,.85,-2.942,w,high+1.026,5.58)
    tiles(b,x,high,-.39,w+.078,5.62,.722,clay,detail)
  }
  if(!detail)return
  b.box(0x726251,-19.531,1.732,.018,.735,.192,.033)
  for(let i=-7;i<=7;i++)b.box(0xc4a886,-19.531+i*.047,1.732,.048,.014,.181,.028,0,-.266)
  for(const [a,c] of [[-27.32,-26.47],[-23.85,-19.955],[-19.107,-15.17]]){
    const n=Math.ceil(c-a)
    for(let i=0;i<n;i++){
      const x=a+(i+.5)*(c-a)/n
      damp(b,x-.537,x+.537,(x+19.53)*.076-.12,1.991+.686*Math.cos(3*i),0x887669)
    }
  }
  for(const [x,w] of [[-18.43,.931],[-16.93,.371],[-21.314,.39],[-19.073,.229],[-24,.661]]){
    const trail=b.at(x,top,.013)
    trail.transform.multiply(new Matrix4().makeRotationZ(pi))
    trail.add('rainMarks',0x967e64,0,1.318,0,w,2.67,1)
  }
}

// Two tall, open crowns frame the unfinished cement front. The taller
// wall on the left screens the low clay roof over the back of the lot.
export function cementHouse(batch:Batch,ground:Ground,detail:boolean){
  const b=house(batch,ground,-29.21),render=0xab8e73
  wall(b,-39.153,-30.572,2.841,render)
  wall(b,-30.572,-27.886,2.841,render,2.14)
  wall(b,-27.886,-27.321,2.841,render)
  gate(b,-29.227,.172,2.686,1.968,0xaaa9a0,detail)
  b.add('wall',0xa88f7d,-35.767,1.631,-3.182,6.739,5.089,5.762)
  b.add('wall',render,-29.873,1.11,-3.27,5.103,3.458,5.96)
  b.box(0x9b816c,-35.759,4.19,-3.204,6.836,.139,5.917)
  b.box(0x7a6150,-33.249,2.752,-.066,11.8,.144,.232)
  b.box(0x967960,-33.249,2.374,-.062,11.8,.117,.269)
  b.box(0x4b4841,-27.664,1.601,.052,.187,.22,.091)
  if(detail){
    for(let i=0;i<10;i++){
      const x=-30.446+i*.27
      b.add('rainMarks',i%2?0xb66d39:0xaba297,x,.702,.011,.267,1.32,1)
      b.box(0x79716a,x,1.143,.013,.015,1.87,.012)
    }
    b.box(slate,-29.234,1.126,.039,.08,.184,.063)
    for(let i=0;i<6;i++){
      const x=-38.449+1.436*i
      damp(b,x-.704,x+.704,(x+29.21)*.076-.081,2.56,0x927c6b)
    }
  }
}

// At Policena the pitched gable sits behind a separate tiled lean-to.
// The two framed, chamfered panels run down the slope to the radius.
export function endHouse(batch:Batch,ground:Ground,detail:boolean){
  const b=house(batch,ground,-42.413),ink=0x353c38
  const panel=b.at(-47.605,0,0)
  panel.transform.multiply(new Matrix4().makeShear(.112,0,0,0,0,0))
  wall(panel,-3.263,3.271,2.323,0xe5e9ea)
  wall(b,-44.335,-41.416,2.694,pearl,2.263)
  wall(b,-41.416,-40.601,2.694,pearl)
  wall(b,-40.601,-39.717,2.694,pearl,2.378)
  wall(b,-39.717,-39.151,2.694,pearl)
  gate(b,-42.876,.124,2.924,2.141,ink,detail)
  gate(b,-40.159,.249,.886,2.132,ink,detail)
  number(b,'166',-41.102,1.84,.247,.157,.292)
  b.box(0x3d3b34,-40.915,1.678,.011,.238,.123,.082)
  b.add('gable',slate,-40.915,1.765,.05,.29,.061,.054)
  for(const x of [-44.435,-41.324,-40.713,-39.633,-39.268]){
    b.add('wall',lime,x,.994,.037,.181,3.412,.195)
  }
  b.box(lime,-41.839,2.637,.014,5.389,.176,.267)
  b.box(ink,-42.876,1.13,.021,2.91,.085,.042)
  b.box(ink,-40.159,1.216,.021,.859,.075,.04)
  const angle=Math.atan(.113)
  for(let i=0;i<=2;i++){
    const x=-50.776+3.171*i,top=1.956+i*.356
    b.add('wall',lime,x,top/2-.631,.073,.251,top+1.292,.224)
    if(i===2)break
    const cap=b.at(x+1.5855,top+.081,.063)
    cap.transform.multiply(new Matrix4().makeRotationZ(angle))
    cap.box(pearl,0,-.041,0,3.212,.227,.157)
    for(const s of [-1,1]){
      cap.box(0xd1d7d3,s*1.053,-.606,.029,1.347,.072,.107,0,-s*.742)
      cap.box(pearl,s*1.053,-.455,.023,1.126,.25,.107,0,-s*.742)
    }
    cap.box(0xcbd1d1,0,-.166,.044,1.204,.055,.087)
  }
  villaSide(batch,ground,detail)
  tiles(b,-44.688,2.755,-1.73,10.32,4.319,1.025,clay,detail)
  b.box(oxide,-44.688,2.657,-1.743,10.32,.114,.098)
  for(const x of [-49.4,-44.45,-39.751])b.box(oxide,x,1.028,-1.969,.135,3.44,.135)
  if(detail){
    b.add('post',0x837a6f,-42.249,4.361,-6.218,.062,1.637,.062)
    b.add('disk',0xccc6b9,-42.249,5.073,-6.195,.851,.631,1,-.61,.213,-.895)
  }
}

// On Policena the cap runs level, independent of the stepping relief
// on Milton. Behind it three arched openings flank two small oculi.
function villaSide(batch:Batch,ground:Ground,detail:boolean){
  const w=batch.at(villa.east,ground(...villa.world(12,.85))+.145,villa.south,villa.yaw)
  const grey=0xceccc4,ink=0x292929,height=2.402
  wall(w,0,1.327,height,pearl)
  wall(w,1.327,2.219,height,pearl,2.128)
  gate(w,1.773,.011,.893,2.118,grey,detail)
  w.box(0x5e5d59,1.77,1.072,.001,.821,.244,.027)
  number(w,'48',2.506,1.889,.159,.174,.002)
  wall(w,2.219,villaDepth,height,pearl)
  coping(w,0,villaDepth,height,detail)
  for(const x of [.117,1.231,2.331,5.624,8.773,11.928,15.079,18.215,21.408,24.549,villaDepth-.093])
    w.box(lime,x,.977,.009,.211,2.848,.187)
  const room=w.at(0,0,-1.109)
  wall(room,2.024,21.606,3.85,0xf6f2e8,-1.034,9.188)
  gable(w.at(0,0,-5.703,pi/2),0,3.85,21.606,9.188,19.582,1.419,clay,detail)
  if(!detail)return
  damp(w,.07,1.321,-.221,.978,0x80776e)
  damp(w,2.241,villaDepth,-.281,1.195,0x8e9181)
  damp(w,2.239,villaDepth,.52,1.713,0xe4e0d6)
  for(const x of [4.616,11.687,14.947]){
    room.add('fanlight',ink,x,3.002,.017,1.143,1.163,1)
    room.box(ink,x,2.542,.005,1.143,.925,.026)
    room.add('arch',0xb7b2a1,x,3.002,.027,1.273,1.281,1.236)
    for(let i=-2;i<=2;i++)room.box(0x524f4a,x+i*.211,2.951,.046,.029,i%2?1.151:1.041,.029)
    room.box(0x484543,x,3.002,.051,1.139,.056,.034)
    if(x===4.616)for(const s of [-1,1])for(let i=0;i<11;i++)room.box(0xb8b7ac,x+s*.39,3.147-i*.057,.063,.327,.063,.041,0,0,.367)
  }
  for(const x of [7.762,9.344]){
    room.add('disk',ink,x,3.064,.015,.701,.701,1)
    room.add('ring',0xb9b2a1,x,3.064,.036,.779,.779,.969)
    for(let i=-1;i<=1;i++)room.box(0x474542,x+i*.143,3.063,.049,.026,.59,.031)
  }
  room.box(lime,17.39,3.016,.202,.949,.552,.403)
  room.add('disk',0x797873,17.224,3.015,.406,.459,.459,1)
  for(let i=-4;i<=4;i++)room.box(grey,17.226+i*.041,3.015,.409,.011,.467,.012)
}

// A black louvred gate, flowering hedge and two tiers of red eaves span
// the interval between the ivory gable and the high workshop on Rua Davi.
export function gardenHouse(batch:Batch,ground:Ground,detail:boolean){
  const b=batch.at(davi.east,ground(...davi.world(23,0))+.167,davi.south,davi.yaw)
  const butter=0xfff4dc,ink=0x303333
  wall(b,10.931,11.523,2.409,butter)
  wall(b,14.472,26.849,2.653,butter)
  wall(b,30.285,34.07,2.653,butter)
  wall(b,26.849,30.285,2.653,butter,2.369,.757)
  b.box(0xfff5dc,11.238,2.38,-.146,.741,.118,.488)
  b.box(0xfff4d5,24.267,2.661,-.145,19.765,.152,.439)
  wall(b.at(0,0,-.697),11.451,14.51,2.034,ink)
  for(const x of [11.491,14.48])b.add('wall',butter,x,.242,-.429,.136,4.088,.923)
  b.box(ink,12.986,.663,-.596,2.897,2.899,.133)
  b.box(ink,28.5,1.075,-.443,1.066,2.622,.138)
  for(const [x,w] of [[27.45,1.222],[29.624,1.379]])
    b.add('wall',0xf3dfbd,x,.886,-.564,w,3.269,.43)
  for(const [x,r] of [[27.081,1],[30.033,-1]])
    b.add('wall',butter,x,.763,-.207,.827,3.227,.17,r*.679)
  b.box(0x967357,28.504,-.041,-.185,3.322,.872,.581)
  b.box(0x403935,27.321,2.116,.015,.243,.146,.069)
  b.add('gable',oxide,27.321,2.222,.02,.305,.092,.125)
  number(b,'66',26.961,2.032,.199,.158,.22)
  const red=0xa45c41
  // Two staggered eaves. The outer roof is wider than the arcade
  // behind it. Keep a band of darkness under each overhang.
  b.add('wall',butter,23.423,1.371,-13.891,17.264,6.835,6.932)
  b.add('wall',0xefd5a6,25.414,1.115,-8.947,13.618,5.796,3.132)
  tiles(b,23.206,5.509,-10.22,18.748,4.367,1.177,0xab6847,detail)
  tiles(b.at(23.206,0,-17.568,pi),0,5.509,0,18.748,2.981,1.177,red,false)
  b.box(oxide,23.206,5.449,-10.308,18.71,.126,.128)
  tiles(b,25.616,3.183,-3.681,13.954,6.834,1.183,red,detail)
  tiles(b,16.128,4.182,-7.921,5.077,2.616,.251,red,detail)
  for(const x of [19.514,22.997,25.202,28.381,31.514])b.box(oxide,x,1.276,-4.293,.154,3.936,.156)
  for(const x of [14.49,18.432])b.box(oxide,x,2.939,-8.229,.153,2.729,.146)
  b.box(oxide,25.616,3.125,-3.771,13.872,.148,.161)
  for(const x of [20.686,26.898]){
    b.add('fanlight',ink,x,2.896,-7.361,2.496,.5,1)
    b.box(ink,x,2.246,-7.373,2.493,1.301,.082)
  }
  if(!detail)return
  for(const x of [11.57,12.966,14.392])b.box(0x1a2023,x,.756,-.482,.066,2.704,.085)
  for(let j=0;j<23;j++){
    b.box(0x3f4444,12.96,.049+j*.092,-.509,2.819,.076,.046,0,0,-.196)
    b.box(0x33383a,28.504,.417+j*.085,-.351,.942,.069,.043,0,0,-.181)
  }
  for(let i=0;i<27;i++){
    const x=14.069+i*.172,h=2.859+.132*Math.sin(i*.77)
    const tuft=b.at(x,h,-1.37+.31*Math.cos(i))
    tuft.add('leaf',i%2?0x476636:0x4e7235,0,-.289,0,1.034,1.149,1,i)
    for(let j=0;j<3;j++)
      tuft.add('produce',j===1?0xe36545:0xc33028,.14*Math.sin(i+j),.095*Math.cos(i*2+j),.201,.128,.131,.147)
  }
  for(const x of [20.723,21.327])b.add('post',ink,x,.218,.016,.067,.123,.067,0,0,pi/2)
  b.box(0xddc9a3,15.893,2.082,.012,.413,.761,.016)
  b.add('post',0x857761,18.257,6.407,-12.194,.062,1.511,.069)
  const dish=b.at(18.246,7.171,-12.136,-.722)
  dish.add('disk',0xbabbb7,0,0,0,2.066,2.066,1,0,0,-.968)
  dish.add('ring',0x685e4f,0,0,0,2.074,2.074,.313,0,0,-.968)
  dish.add('post',0x635448,0,.282,0,.045,.66,.042)
  dish.box(0x985433,0,.618,0,.148,.066,.191)
}
