import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {milton} from './miltonPlan'
import {odd} from './policenaLots'
import {clay,damp,gate,gable,ivory,number,oxide,tiles,wall} from './miltonDetails'

const white=0xf2f1e9,beige=0xe7ddc7,iron=0x363637,slate=0x454f53,pi=Math.PI
const house=(b:Batch,g:Ground,x:number)=>b.at(odd.east,g(...odd.world(x,.143))+.145,odd.south,odd.yaw)
function meter(b:Batch,x:number,y:number){
  b.box(0xdad6c7,x,y,.014,.325,.414,.047)
  b.box(iron,x+.027,y+.073,.045,.109,.106,.013)
}

export function whiteHouse(b:Batch,g:Ground,detail:boolean){
  const p=house(b,g,48.474)
  // The end gables are visible behind the peach wall on the approach.
  p.add('brick',0xffebcd,42.954,1.794,-9.368,.145,4.381,17.49)
  for(const x of [0,3.584,6.899,10.434,14.766,17.978])p.box(0x948776,42.882,1.671,-x,.183,4.529,.19)
  p.box(0x978a7a,42.886,3.122,-8.987,.176,.191,18.162)
  wall(p.at(0,0,-2.104),42.897,55.54,3.087,white,-1.318,5.217)
  wall(p.at(0,0,-7.321),43.043,48.721,3.814,beige,-.661,10.732)
  tiles(p,45.961,3.863,-7.213,5.923,10.874,.355,clay,false)
  wall(p,42.816,43.019,4.003,white)
  wall(p,43.019,45.433,3.254,white,1.993)
  wall(p,45.433,47.409,3.254,white)
  wall(p,47.409,50.772,3.254,white,2.072)
  wall(p,50.772,55.541,3.254,white)
  const porch=p.at(0,0,-.581)
  wall(porch,42.993,43.844,2.017,white)
  wall(porch,44.733,45.44,2.017,white)
  gate(porch,44.288,.024,.892,1.973,0xc4beb0,detail)
  gate(p.at(0,0,-.311),49.09,.041,3.359,2.051,0xf4f4eb,detail)
  for(const x of [42.936,45.503,47.334,50.836])p.add('wall',white,x,.882,-.332,.166,2.588,.677)
  p.box(0xa79e90,44.221,.007,-.244,2.574,.069,.799)
  // The roof drops over the garage, then rises on the far side.
  for(const s of [-1,1]){
    const side=p.at(49.182,0,-3.608,-s*pi/2)
    side.add('wall',white,0,3.172,-3.133,7.197,.191,6.268)
    tiles(side,0,3.253,0,7.4,6.398,.744,0xc99d76,detail)
    p.box(white,49.182+s*3.139,3.256,-.069,6.438,.762,.133,0,s*.116)
  }
  for(const [l,r] of [[45.467,47.39],[50.796,55.511]])p.box(0xc6bba9,(l+r)/2,1.742,.016,r-l,.026,.021)
  if(!detail)return
  damp(p,45.466,47.382,-.23,1.231,0x67644f)
  damp(p,50.798,55.478,-.216,1.133,0x696550)
  p.box(iron,44.998,1.868,-.559,.298,.174,.026)
  p.letters('57',white,44.997,1.868,-.541,.231,.107)
  meter(porch,44.998,1.531)
  porch.box(0x666354,43.481,1.482,.035,.315,.064,.071)
  for(const x of [44.654,51.908]){
    p.box(0x502927,x,2.334,.038,.261,.261,.046,0,pi/4)
    p.box(0xddae63,x,2.331,.062,.211,.037,.009)
  }
}

// Preserve the text that was still painted on the wall in January
// 2026. It is not a claim about the current tenant or opening hours.
export function department(b:Batch,g:Ground,detail:boolean){
  const p=house(b,g,58.61)
  wall(p,55.541,59.879,2.419,white)
  wall(p,60.747,62.057,2.419,white)
  wall(p,59.879,60.747,2.419,white,2.105,.254)
  gate(p,60.313,.014,.884,2.104,beige,detail)
  wall(p.at(0,0,-3.222),55.649,61.971,3.728,white,-1.117,16.5)
  p.box(0xdfd5c3,58.79,3.757,-11.485,6.494,.138,16.597)
  for(const s of [-1,1])gate(p,63.933+s*.931,.013,1.862,2.193,beige,detail)
  p.letters('DEPARTAMENTO',0x302f33,57.611,1.929,.017,3.627,.344)
  p.letters('DE',0x302f33,57.618,1.508,.017,.618,.317)
  p.letters('FISCALIZAÇÃO',0x302f33,57.607,1.062,.017,3.278,.392)
  p.letters('55 G',iron,61.036,1.732,.022,.392,.13)
  if(!detail)return
  p.add('rainMarks',0x867c6a,58.802,2.167,.008,6.493,.478,1,0,pi)
  damp(p,55.58,59.85,-.131,.454,0xb9b4a0)
  for(const x of [60.722,62.044,65.814])p.add('wall',0xbaad9c,x,.804,-.046,.137,2.913,.209)
}

function checkDoor(p:Batch,from:number,to:number,nx:number,detail:boolean){
  const w=to-from,mid=(from+to)/2,d=nx>2?.345:.074,h=2.159,cell=(w-.068)/nx
  wall(p,from,to,2.853,white,h,d+.199)
  const door=p.at(0,0,-d)
  door.box(0x8c7f72,mid,.756,-.043,w,2.817,.109)
  door.box(0xf2f2ea,mid,1.108,.009,w-.038,2.069,.045)
  for(const s of [-1,1])p.box(white,mid+s*(w/2+.042),.852,-d/2,.114,2.713,d+.053)
  if(!detail)return
  for(let ix=0;ix<nx;ix++){
    const x=mid+(ix+.5-nx*.5)*cell
    door.box(0xa89f92,x-cell/2,1.091,.037,.019,h-.125,.016)
    for(let iy=0;iy<4;iy++){
      const y=.334+.51*iy
      door.box(0xc2b9a9,x,y+.241,.049,cell-.024,.033,.022)
      if((ix+iy)%2===0){
        door.box(0x9c958a,x,y,.047,cell-.031,.427,.031)
        for(let k=-2;k<=2;k++)door.box(0xf3eee2,x,y+k*.089,.068,cell-.031,.081,.048,0,0,.387)
      }
    }
  }
}

export function greenRow(b:Batch,g:Ground,detail:boolean){
  const p=house(b,g,75.033)
  wall(p,65.787,66.117,2.853,white)
  checkDoor(p,66.117,69.527,8,detail)
  wall(p,69.527,74.645,2.853,white)
  checkDoor(p,74.645,75.594,2,detail)
  wall(p,75.594,76.598,2.853,white)
  number(p,'65',72.104,2.544,.236,.173,.411)
  wall(p.at(0,0,-4.174),66.422,76.453,3.12,0xf6ebd9,-1.128,16.822)
  tiles(p,71.436,3.081,-4.121,10.058,16.893,.61,ivory,false)
  const green=0xbdd5a1
  wall(p,76.598,78.42,2.459,green)
  wall(p,81.438,82.347,2.459,green)
  wall(p,78.42,81.438,2.459,green,2.324)
  p.box(0x96bc87,79.494,2.463,-.087,5.716,.127,.313)
  number(p,'77',77.415,1.918,.224,.142,.006)
  p.add('gable',iron,77.392,1.574,.033,.238,.184,.131)
  p.box(iron,77.393,1.332,.037,.194,.35,.089)
  wall(p.at(0,0,-3.625),77.67,83.569,2.879,green,-1.331,19.061)
  tiles(p,80.637,2.834,-3.298,6.094,19.157,.85,clay,false)
  for(const s of [-1,1]){
    const gateX=79.929+s*.752
    p.box(slate,gateX,.879,-.044,1.499,1.694,.091)
    p.box(iron,gateX,2.054,-.041,1.504,.044,.049)
    for(let i=0;i<7;i++){
      const x=gateX+.211*(i-3)
      p.box(iron,x,1.153,.006,.028,2.087,.041)
      if(detail){
        p.add('ring',iron,x,1.882,-.022,.134,.126,.199)
        p.add('ring',iron,x,.346,.011,.122,.139,.241)
      }
    }
  }
  if(!detail)return
  for(let i=0;i<31;i++)p.add('ring',0x999b93,65.991+i*.343,2.994,-.108,.439,.486,.428,.92)
  p.box(iron,75.958,1.482,.009,.24,.127,.057)
  meter(p,74.116,1.136)
  damp(p,69.527,74.644,-.362,1.096,0xbfb9aa)
  damp(p,76.633,78.417,-.119,.974,0x69745c)
  p.box(0x68665d,76.922,.318,.024,.367,.231,.058)
}

export function paleEnd(b:Batch,g:Ground,detail:boolean){
  const p=house(b,g,86.999),blue=0x203964
  // The newer view shows a dark blue gate under one pale overhang.
  // Retain the second grey leaf and clipped tree around the bend.
  wall(p,82.347,82.732,2.554,white)
  wall(p,85.357,88.043,2.554,white)
  wall(p,90.628,92.733,2.554,white)
  gate(p,84.044,.019,2.633,2.055,blue,detail)
  gate(p,89.334,.014,2.592,2.076,0x7f9192,detail)
  p.box(blue,84.041,1.022,.009,2.597,.116,.064)
  p.box(0x697d83,89.331,1.097,.012,2.553,.131,.058)
  for(const x of [84.034,89.348]){
    p.box(iron,x,2.244,-.024,2.641,.049,.069)
    for(let i=-1;i<=1;i++)p.box(iron,x+i*.857,2.127,-.027,.048,.284,.054)
  }
  number(p,'87',82.511,1.907,.203,.145,.254)
  wall(p.at(0,0,-3.222),83.739,92.486,3.132,0xe8dfcc,-.848,11.778)
  tiles(p,87.409,2.638,.74,10.361,6.247,1.298,ivory,detail)
  tiles(p.at(0,0,-15.587,pi),-87.409,2.732,0,10.26,10.108,1.204,ivory,false)
  p.box(oxide,87.412,2.614,.659,10.417,.093,.122)
  p.add('wall',white,92.573,1.082,-6.327,.204,3.097,12.882)
  damp(p,85.461,88.044,-.276,1.346,0x75745c)
}

export function brickLoft(b:Batch,g:Ground,detail:boolean){
  const [x,z]=milton.world(-87.473,-48.094),p=b.at(x,g(x,z),z,milton.yaw-.058)
  p.add('wall',0xe8e0cd,0,1.154,0,10.101,4.327,13.993)
  p.add('brick',0xffe7d9,0,4.39,0,10.099,2.634,13.981)
  gable(p,0,5.707,6.933,10.132,13.872,.994,clay,detail)
  for(const x of [-4.669,-1.694,1.705,4.669]){
    p.box(0xad998a,x,4.477,7.013,.152,2.466,.127)
    if(detail)p.box(0x3d4140,x*.788,4.468,7.006,1.067,1.161,.065)
  }
}
