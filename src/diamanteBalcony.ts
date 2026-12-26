import {Matrix4} from 'three'
import type {Ground} from './landmarks'
import type {Batch} from './kit'
import {davi} from './miltonPlan'
import {upper} from './diamantePlan'
import {corner229,westFace} from './diamanteRowPlan'
import {damp,painted as wall,tiles} from './miltonDetails'
import {frontage} from './survey'
import {coil} from './indaiaHill'

const pi=Math.PI,shell=0xf6eddb,white=0xfffefa,grey=0xa7a498
const honey=0xe3ab64,wood=0x6a3f26,glass=0x458d86

// Two opposing flush arcs pressed into the white sliding leaf.
function waveGate(b:Batch,detail:boolean){
  b.box(0x4f514e,0,1.185,-.123,3.582,2.436,.098)
  b.box(white,0,1.159,-.061,3.517,2.301,.054)
  b.box(0x918375,0,-.559,-.104,3.585,1.129,.156)
  for(const x of [-1.736,-1.329,1.329,1.736])b.box(0xe1e3dd,x,1.169,.002,.061,2.337,.067)
  for(const y of [.062,.416,1.886,2.302]){
    b.box(0xaeaa9f,0,y-.045,.011,3.494,.038,.056)
    b.box(white,0,y,.025,3.494,.068,.074)
  }
  if(!detail)return
  for(const s of [-1,1])for(let j=0;j<16;j++){
    const curve=(i:number)=>1.137+s*(.361+.354*(i/16)**2)
    const slope=curve(j+1)-curve(j)
    const y=(curve(j)+curve(j+1))/2
    const x=-s*2.658*((j+.5)/16-.5)
    for(const [h,tint] of [[0,white],[-.037,0xb0ada8]])
      b.box(tint,x,y+h,.034,Math.hypot(.1662,slope)+.003,.046,.041,0,-s*Math.atan(slope/.1662))
  }
}

// The slab ends at the stone column. It casts a deep shadow over a
// second balcony visible through the open side of the return.
function raked(p:Batch,left:number,right:number,base:number,top:number,d:number,detail:boolean){
  const w=right-left,h=top-base
  const slope=Math.atan2(h,w)
  const plane=p.at((left+right)/2,(top+base)/2,0)
  plane.transform.multiply(new Matrix4().makeRotationZ(slope))
  const half=Math.hypot(w,h)/2
  plane.box(wood,0,-.094,-d/2,2*half,.122,d)
  for(const s of [-1,1])plane.box(wood,s*(half-.066),.012,-d/2,.086,.209,d+.041)
  const tileSide=plane.at(Math.sign(h)*-half,.021,-d/2,-Math.sign(h)*pi/2)
  tiles(tileSide,0,0,0,d+.077,half*2,0,honey,detail)
  plane.box(0x6b4029,0,-.094,.026,2*half,.143,.059)
  if(detail){
    for(let i=0;i<=Math.floor(w/.497);i++)
      plane.box(0x583626,-half+.098+i*.497,-.229,-.508,.065,.143,1.077)
    for(let i=0;i<4;i++)plane.box(wood,0,-.158,-.187-.333*i,2*half,.067,.074)
  }
  plane.box(grey,0,-.412,-1.306,2*half-1.167,.482,.223)
}

function pier(b:Batch,x:number,w:number,h:number,detail:boolean){
  const p=b.at(x,0,0)
  p.add('wall',0xe0c89e,0,h/2,-.416,w,h,.899)
  if(detail)for(let j=0;j<h/.137;j++){
    p.box(j%2?0xdac19d:0xe9d6b1,0,j*.137,.036,w-.016,.085,.037)
    p.box(0xb49f83,0,j*.137+.053,.044,w-.016,.012,.038)
  }
}

function entry(b:Batch,g:Ground,detail:boolean){
  const [l,r]=corner229
  const corner=frontage(upper(r),upper(l),0)
  const width=Math.hypot(r[0]-l[0],r[1]-l[1])
  const base=g(corner.east,corner.south)+.182
  const q=b.at(corner.east,base,corner.south,corner.yaw)
  const top=2.706
  for(const s of [-1,1]){
    wall(q,s*.868-.396,s*.868+.396,top,shell)
    const n=7
    for(let j=0;j<n;j++)
      q.add('wood',0x8c7962,s*(1.255+(width/2-1.255)*(j+.5)/n),1.224,-.085,.089,2.883,.104,.15)
    for(const h of [.451,1.813])q.box(0x382f25,s*1.639,h,-.127,.84,.042,.057)
  }
  wall(q,-.478,.479,top,shell,2.246)
  q.box(white,0,1.11,-.056,.948,2.22,.072)
  q.box(0xe0d7c7,0,0,-.082,.968,.136,.23)
  for(const x of [-.422,.324])q.box(0xc6bfb1,x,1.138,.004,.034,2.121,.033)
  for(const y of [.142,1.811])q.box(0xddd8c9,0,y,.011,.927,.062,.068)
  q.box(white,0,top,-.089,2.621,.098,.324)
  q.letters('229',0x998473,.799,2.211,.026,.481,.238)
  q.letters('229',0x4d4138,.791,2.228,.039,.481,.238)
  if(detail){
    q.add('brass',0xa79f8c,.197,1.162,.052,.044,.959,.063)
    q.add('brass',0xab9f83,-.796,1.523,.044,.112,.201,.083)
    q.box(0x655d4e,-.796,1.551,.098,.094,.085,.031)
    q.box(0x56504c,.888,1.847,.017,.32,.094,.079)
    q.add('rainMarks',0x807255,0,.342,.035,2.59,.679,1)
  }
  const [x,z]=upper(r),side=b.at(x,base,z,davi.yaw+pi/2)
  wall(side,-19.973,0,2.988,shell,-1.233)
  side.box(0xede5da,-9.995,2.976,-.069,20.078,.065,.342)
  damp(side,-19.973,0,-.157,.675,0x70644d)
  coil(side.at(-9.959,0,-.148),19.882,2.988,detail)
  if(detail){
    const plate=side.at(-1.627,2.733,.031)
    plate.box(0x233857,0,0,0,.445,.318,.045)
    plate.letters('RUA',0xe3e9f1,0,.092,.026,.123,.056)
    plate.letters('DR. MÁRCIO DE',0xf0f0ee,0,.009,.026,.376,.075)
    plate.letters('CARVALHO LOPES',0xf0f0ee,0,-.089,.026,.386,.074)
  }
}

export function balconyHouse(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-105.742,westFace)
  const p=b.at(x,g(...davi.world(-117.931,122.56)),z,davi.yaw+pi)
  entry(b,g,detail)
  // The gate occupies the gap between the high and low halves of the
  // wall. The step in its cap follows the change in garden level.
  wall(p,2.914,5.176,3.445,shell)
  wall(p,5.176,10.398,3.218,shell)
  wall(p,13.955,15.91,2.923,shell)
  for(const [a,c,y] of [[2.914,5.176,3.435],[5.176,10.398,3.216],[13.955,15.91,2.958]])
    p.box(white,(a+c)/2,y,-.071,c-a+.028,.082,.373)
  waveGate(p.at(12.178,.536,0),detail)
  p.box(0x474849,15.534,.498,.018,.465,.386,.061)
  for(let j=0;j<5;j++)for(const s of [-1,1])
    p.box(white,15.534+(s>0?(j-2)*.115:0),.498+(s<0?(j-2)*.093:0),.052,
      s>0?.017:.47,s>0?.39:.015,.022)
  const q=p.at(0,0,-4.805)
  wall(q.at(0,0,-2.787),6.252,15.014,6.507,grey,-2.784,14.281)
  q.box(0xcec8bc,8.764,3.417,-1.35,12.512,.213,3.127)
  q.box(0xd9d7c7,14.746,4.761,-1.551,.293,3.178,3.151)
  q.box(grey,9.054,5.739,-.189,11.645,.321,.37)
  // A stone pier separates the two pitches and the little square
  // window looks out above the gate.
  pier(q,8.426,1.837,7.783,detail)
  q.box(0x57605c,8.41,5.274,.081,.827,.737,.077)
  q.add('glass',glass,8.41,5.29,.15,.765,.692,.091)
  q.box(0x867762,8.41,5.277,.21,.747,.029,.025)
  q.box(white,11.8,4.592,-2.713,2.439,2.283,.152)
  q.add('glass',0x428b7e,11.8,4.572,-2.583,2.217,2.191,.157)
  q.box(0x3b493b,12.669,4.585,-2.473,.399,2.11,.086)
  q.box(white,11.942,4.568,-2.453,.046,2.091,.073)
  for(const y of [3.601,4.472])q.box(white,11.981,y,.177,5.041,.071,.068)
  for(let j=0;j<=28;j++)q.box(white,9.488+.178*j,4.032,.176,.042,.862,.046)
  raked(q.at(0,0,1.06),6.652,15.816,8.126,6.184,17.91,detail)
  if(detail){
    const c=q.at(14.977,4.482,-1.746,pi/2)
    c.box(0xddd7ca,0,.645,.097,.856,.623,.528)
    c.add('disk',0x60584d,-.074,.645,.363,.501,.493,1)
    c.box(0x81796f,-.33,.094,.067,.058,.746,.062)
    q.add('light',0xffedd3,10.035,5.646,-2.661,.133,.215,.169)
  }
}

// The second survey splits this return at the pier. Keep the two
// footprints separate so both carry their own map hit area.
export function balconyReturn(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-105.742,westFace)
  const p=b.at(x,g(...davi.world(-117.931,122.56)),z,davi.yaw+pi)
  const q=p.at(0,0,-4.805)
  wall(q.at(0,0,-3.118),2.099,6.252,5.534,grey,-2.259,14.923)
  pier(q,2.647,.876,5.601,detail)
  q.box(0xd5cdbd,4.965,4.973,-.192,4.426,.282,.295)
  q.box(0x978671,2.217,4.496,-1.666,.278,2.179,3.36)
  raked(q.at(0,0,.931),1.273,7.964,5.417,6.988,18.912,detail)
  if(!detail)return
  for(let i=0;i<3;i++){
    const stalk=q.at(4.552+.774*i,2.956,1.188)
    const h=[.738,1.133,.914][i]
    stalk.add('trunk',0x978560,0,h/2,0,.054,h,.06)
    for(let j=0;j<16;j++)stalk.add('frond',j%2?0x818d33:0x758637,0,h,0,.182,.168,.183,j*2.4,.014+j*.057,.145)
  }
}
