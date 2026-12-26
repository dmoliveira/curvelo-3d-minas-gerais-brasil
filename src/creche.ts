import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {school} from './crechePlan'
import {damp,wall} from './miltonDetails'

const pi=Math.PI,plaster=0xb8ad9b,concrete=0xc6bbab,wallTop=4.5

// Unpainted openings as seen from the street in January 2026. Keep the
// reveals deep and the rows of windows open to the space beyond them.
function openings(b:Batch,w:number,y:number,h:number,panels:number[][],detail:boolean){
  wall(b,0,w,y,plaster,-1.217,.199)
  wall(b,0,w,wallTop,concrete,y+h,.211)
  let x=0
  for(const [l,r] of panels){
    if(l>x)wall(b,x,l,y+h,plaster,y,.19)
    x=r
    if(!detail)continue
    b.box(0xcfc2ac,(l+r)/2,y,-.101,r-l,.052,.277)
    b.box(0x847867,(l+r)/2,y+h-.016,-.085,r-l,.033,.168)
    b.box(0x877667,l,y+h/2,-.037,.023,h,.079)
  }
  if(x<w)wall(b,x,w,y+h,plaster,y,.19)
  b.box(0xd5cbbe,w/2,wallTop,-.091,w+.055,.055,.265)
  if(detail){
    damp(b,0,w,-.359,.944,0x765e4b)
    for(let j=.43;j<w;j+=4.261)b.box(0xb9a991,j,wallTop-.264,.009,.136,.464,.023)
  }
}

function wing(p:Batch,w:number,d:number,detail:boolean,front:boolean){
  // Twin shallow metal roofs sit inside the parapets. The shorter
  // connector in the middle leaves two courts open to the sky.
  p.box(0x9c9287,w/2,.041,-d/2,w,.177,d)
  p.add('wall',plaster,w/2,1.687,-d+.09,w,5.431,.192)
  p.add('wall',plaster,w-.103,1.678,-d/2,.199,5.429,d)
  p.box(0xa9a69d,w/2,3.961,-d/2,w+.031,.107,d+.016,0,front?.059:-.059)
  p.box(0xd7cec0,w-.101,4.488,-d/2,.244,.071,d)
  if(!front)openings(p,w,1.339,1.453,[[.279,1.921],[2.317,3.939],[4.355,5.987],[6.786,8.313]],detail)
  for(let j=0;j<4;j++){
    const end=-j*d/4
    const near=front&&j===1
    const face=p.at(near?1.716:0,0,end-d/4,-pi/2)
    openings(face,d/4,near?.11:1.037,near?2.491:1.453,near?[[2.366,6.853]]:
      [[.202,2.032],[2.366,4.196],[4.541,6.389],[7.122,8.982]],detail)
    if(near)for(const z of [-d/4,-d/2])p.add('wall',plaster,.882,1.924,z,1.814,4.99,.167)
    if(j)p.add('wall',0x948572,w/2,1.575,end,w,3.199,.18)
  }
  if(!detail)return
  for(let j=0;j<4;j++)p.add('post',0xb7b5ac,w/2,4.227,-1.079-j*9.08,.314,.46,.313)
  for(let j=0;j<3;j++){
    const q=p.at(1+j*3,0,-d+1)
    q.add('post',0xa19d91,0,4.391,0,.197,.619,.198)
    q.add('ball',0xccccbb,0,4.66,0,.397,.235,.402)
  }
}

export function creche(b:Batch,ground:Ground,detail:boolean){
  const [x,z]=school.world(7.21,-9.04)
  const p=b.at(school.east,ground(x,z)+.147,school.south,school.yaw)
  wing(p.at(7.21,0,-7.98),9.03,36.98,detail,true)
  wing(p.at(23.3,0,-7.98),8.79,36.98,detail,false)
  const annex=p.at(7.21,0,-4.14)
  openings(annex,12.05,1.328,1.429,[[1.153,2.752],[4.205,5.774],[6.941,8.39],[9.188,11.397]],detail)
  annex.add('wall',plaster,6.029,1.523,-3.788,12.061,4.99,.157)
  for(const a of [.099,11.949])annex.add('wall',concrete,a,1.689,-1.947,.207,5.536,3.857)
  annex.box(0xb6ad9f,6.018,4.078,-1.966,11.975,.122,3.864,0,0,.059)
  p.box(0xa3a295,19.771,3.589,-29.558,7.318,.152,12.716)
  for(const x of [18.71,20.93])for(const z of [-35.812,-29.558,-23.32])
    p.box(concrete,x,1.626,z,.243,3.91,.272)
  const porch=p.at(4.77,0,-26.67,-pi/2)
  porch.add('wall',concrete,0,4.136,-1.332,8.843,1.479,2.877)
  for(const s of [-1,1])porch.add('wall',concrete,s*3.899,1.688,-.337,.96,4.288,.848)
  for(const c of [-10.923,-17.286,-35.122,-42.614]){
    p.add('wall',plaster,5.779,2.233,c,2.917,4.878,.162)
    p.add('wall',0xae9f8c,4.41,2.227,c,.199,4.887,1.448)
  }
  if(!detail)return
  for(const z of [-13.728,-21.781,-33.416]){
    for(const x of [3.497,4.376])for(const s of [-1,1])
      p.add('post',0x856247,x,1.625,z+s*1.448,.049,3.787,.052)
    for(let j=0;j<4;j++)for(const u of [-1,1])
      p.add('post',0x977752,3.507,.488+j*.888,z,.033,3.005,.033,0,0,u*1.263)
    p.box(0x937251,3.976,2.694,z,1.08,.055,3.079)
  }
}
