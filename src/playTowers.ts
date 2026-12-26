import {pi,type Batch} from './kit'
import {length,width} from './playPlan'

const orange=0xf78821,gold=0xffb62e,lime=0x95cf34,green=0x169455,teal=0x218768
const purple=0x6349ba,blue=0x307cce,red=0xcf3936,wood=0x854531,ink=0x343d3c
const pair=[-1,1]

export function rod(b:Batch,color:number,r:number,x:number,y:number,z:number,u:number,v:number,w:number){
  const dx=u-x,dy=v-y,dz=w-z
  b.add('post',color,(x+u)/2,(y+v)/2,(z+w)/2,r,Math.hypot(dx,dy,dz)+.006,r,
    Math.atan2(-dz,dx),-Math.atan2(Math.hypot(dx,dz),dy))
}

function cap(b:Batch){
  for(let i=0;i<3;i++){
    const d=1.711-i*.474
    b.add('pyramid',i===1?0x209e5b:0x26b969,0,3.102+.186*i,0,d,.59-.152*i,d)
    b.box(0x127447,0,2.839+.259*i,0,d*.899,.072,d*.899)
  }
  b.add('ball',0x5fc96d,0,3.596,0,.151,.124,.15)
}

function playPalm(b:Batch){
  b.add('post',gold,0,2.771,0,.077,.924,.077)
  for(let j=0;j<8;j++){
    const p=b.at(0,3.258,0,j*pi/4)
    p.add('produce',j%2?0x22a96a:0x30c472,0,-.026,.209,.24,.106,.507,0,0,.097)
    p.add('produce',j%2?0x19905c:0x19b96b,0,-.157,.492,.211,.086,.403,0,0,.812)
  }
  b.add('ball',lime,0,3.267,0,.21,.127,.211)
}

function tower(b:Batch,roof:boolean){
  for(const x of pair)for(const z of pair){
    const p=b.at(.553*x,0,.553*z)
    p.add('wood',wood,0,1.404,0,.095,2.838,.093)
    p.add('post',red,0,1.267,0,.151,.172,.144)
    p.add('ball',gold,0,2.823,0,.127,.116,.127)
  }
  b.box(0x734031,0,1.268,0,1.227,.142,1.235)
  for(let j=0;j<8;j++)b.box(j%2?0xbe7040:0xbc623e,0,1.34,(j-3.5)*.145,1.179,.029,.142)
  if(roof)cap(b)
  else playPalm(b)
}

function crossing(b:Batch,x0:number,x1:number,z:number,depth:number,orangeSide:boolean,detail:boolean){
  const n=12,step=(x1-x0)/n
  const height=(t:number)=>1.325+Math.sin(t*pi)*depth
  for(let i=0;i<n;i++){
    const from=height(i/n),to=height((i+1)/n)
    const x=x0+(i+.5)*step,roll=Math.atan2(to-from,step)
    const y=(from+to)/2,w=Math.hypot(step,to-from)
    b.box(i%2?0xf0af41:0xe69528,x,y,z,w-.012,.102,.811,0,roll)
    for(const j of pair){
      const p=b.at(x,y,z+j*.416)
      p.box(orangeSide?red:green,0,.021,0,w+.017,.173,.083,0,roll)
      p.box(orangeSide?gold:lime,0,.906,0,w+.015,.135,.093,0,roll)
      if(orangeSide){
        p.box(orange,0,.335,0,w+.016,.468,.072,0,roll)
        if(i%3===0)p.box(gold,0,.692,0,w,.341,.073,0,roll)
      }else p.add('post',green,0,.472,0,.043,.879,.043)
      if(detail&&i%3===1)p.add('ring',gold,0,.714,0,w*2.269,.431,.321)
    }
  }
}

function climbingNet(b:Batch,detail:boolean){
  for(const y of [1.319,2.287])rod(b,teal,.052,0,y,-.696,0,y,.696)
  for(const j of pair)rod(b,teal,.052,0,1.306,j*.636,0,2.288,j*.636)
  if(detail)for(const side of pair)for(let j=-4;j<=4;j++){
    const x=j*.263,l=Math.max(-.451,-.631-x),r=Math.min(.451,.631-x)
    if(r>l)rod(b,0x4eb781,.017,0,1.803+l*side,x+l,0,1.803+r*side,x+r)
  }
}

function climbers(p:Batch,detail:boolean){
  const ladder=p.at(-6.902,0,4.122)
  for(let i=0;i<7;i++){
    const x=1.821-.169*i
    ladder.box(purple,x,.182+i*.181,0,.213,.173,.792)
  }
  for(const s of pair){
    const z=s*.408
    rod(ladder,lime,.061,1.917,.038,z,.61,1.37,z)
    rod(ladder,lime,.05,1.882,.083,z,1.882,.914,z)
    rod(ladder,lime,.05,1.882,.914,z,.61,2.216,z)
    ladder.add('ball',lime,1.882,.914,z,.084,.084,.084)
  }
  // Arc of red holds on the back and a free-standing slide with
  // five differently coloured treads and a low lime handrail.
  for(let j=0;j<9;j++){
    const t=(j+.5)/9,a=1.163*(1-t)+.127
    const y=1.332*Math.sin(t*pi*.468),z=8.432-1.372*t
    p.box(red,-7.079,y,z,.687,.147,.284,0,0,a)
    if(detail)p.add('ball',0xf36947,-7.079+.141*(j%2-.5),y+.091,z+.061,.189,.092,.163)
  }
  const q=p.at(-2.392,0,6.554)
  for(const j of pair){
    q.add('post',ink,j*.24,.53,0,.053,1.054,.054)
    q.add('post',teal,j*.24,.888,.028,.044,1.79,.044)
    rod(q,green,.045,j*.246,.014,1.058,j*.246,.816,1.058)
    rod(q,lime,.051,j*.247,.793,1.059,j*.247,1.76,.123)
    for(let k=0;k<5;k++)q.add('post',lime,j*.244,.458+k*.201,.955-k*.182,.031,.769,.031)
  }
  for(const [j,tint] of [blue,red,gold,lime,green].entries())
    q.box(tint,0,.11+j*.193,.963-j*.187,.54,.157,.231)
  q.box(blue,0,.986,.074,.572,.099,.344)
}

function swings(p:Batch){
  const beam=p.at(-9.207,0,1.817)
  rod(beam,green,.071,-1.686,2.273,0,1.691,2.273,0)
  for(const s of pair){
    const x=s*1.529
    for(const k of pair)rod(beam,teal,.069,x,2.334,0,x+.107*s,.029,k*.693)
    rod(beam,lime,.043,x+.033*s,1.518,-.225,x+.033*s,1.518,.225)
    const seat=beam.at(s*.655,.507,0)
    seat.add('body',red,0,0,0,.516,.091,.298)
    for(const k of pair)rod(seat,0xc1b89d,.022,k*.223,0,0,k*.256,1.775,0)
  }
}

export function playTowers(p:Batch,detail:boolean){
  p.add('playFloor',0xffffff,-length/2,-.044,width/2,length,.091,width)
  for(const s of pair){
    p.box(0xefdca9,-length/2,.018,width*(1+s)/2,length+.199,.123,.145)
    p.box(0xe6ce9f,-length*(1+s)/2,.018,width/2,.146,.123,width)
  }
  p.add('slides',0xffffff,0,0,0,1,1,1)
  for(const [u,v,d,w] of [[-9.221,5.285,7.42,4.226],[-2.416,6.516,.909,2.187],[-5.524,1.863,1.932,.932],[-11.528,7.961,2.161,2.5]])
    p.add('shade',0x38302f,u,.018,v,d,1,w)
  tower(p.at(-7.059,0,6.542),true)
  tower(p.at(-6.829,0,4.112),false)
  tower(p.at(-11.55,0,3.817),true)
  tower(p.at(-11.594,0,6.482),false)
  crossing(p,-10.984,-7.624,6.532,.277,true,detail)
  crossing(p,-10.999,-7.423,3.96,.231,false,detail)
  climbingNet(p.at(-6.938,0,5.331,-.094),detail)
  climbingNet(p.at(-11.587,0,5.154),detail)
  // Supports beneath the cantilevered exits. The tube is otherwise
  // open all the way through to the purple steps.
  for(const [x,z,h,w] of [[-5.54,1.724,.208,.373],[-10.526,8.771,.238,.362],
    [-14.224,3.812,.235,.396],[-2.392,4.927,.242,.316]]){
    p.add('post',ink,x,h/2-.02,z,.119,h+.037,.119)
    p.add('post',0x87765b,x,.039,z,w,.064,w)
  }
  p.add('post',green,-11.507,.73,7.873,.125,1.502,.125)
  p.box(wood,-2.392,.922,6.516,.487,.16,.296)
  // Open tube mouth and the traffic-cone shape above the spiral.
  p.add('ring',gold,-5.214,.538,1.618,.912,.919,.966,pi/2-.096,0,.116)
  p.add('ring',gold,-6.829,1.679,3.523,.978,.973,1.544)
  p.add('spire',gold,-11.606,2.971,6.467,.919,1.472,.919)
  p.add('post',0xf69f19,-11.606,3.646,6.467,.172,.164,.172)
  for(const s of pair){
    const wing=p.at(-12.109,1.977,3.83+s*.433)
    wing.add('body',orange,-.19,.122,0,.781,.394,.103,0,.349)
    wing.add('ring',orange,-.176,-.04,0,.531,.384,.788)
  }
  if(detail){
    for(const side of pair)for(let i=0;i<6;i++){
      const a=i*pi/3
      p.add('produce',side===1?red:gold,-6.828+side*.578,2.195+Math.cos(a)*.254,
        4.122+Math.sin(a)*.246,.109,.334,.321)
    }
    for(const side of pair)p.add('produce',gold,-6.828+side*.655,2.195,4.122,.123,.331,.339)
    for(let i=0;i<4;i++)p.add('post',[red,blue,gold,green][i],-6.498,1.832,6.134+i*.234,.156,.909,.156)
    for(const z of [.367,1.468])p.add('post',ink,-.341,.427,z,.043,.894,.043)
    for(const y of [.317,.817])p.box(ink,-.341,y,.921,.045,.045,1.123)
  }
  climbers(p,detail)
  swings(p)
}
