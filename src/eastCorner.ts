import {type Pair} from './places'
import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {basilicaFrame as jk,gardenWall as f} from './placement'
import {jkHouseSign,gateCurb as curb,jkSouth} from './jkPlan'
import {markings} from './pedroStreet'

const lineWhite=0xf2ebd5,gutter=0x786e5d

// Levels at both ends keep the lip and gutter on the sloping ground.
export function lip(b:Batch,ground:Ground,a:Pair,c:Pair,white:boolean,low=false){
  const length=Math.hypot(a[0]-c[0],a[1]-c[1]),n=Math.ceil(length/1.635)
  const angle=Math.atan2(a[1]-c[1],c[0]-a[0])
  const p=(t:number):Pair=>[a[0]+(c[0]-a[0])*t/n,a[1]+(c[1]-a[1])*t/n]
  for(let j=0;j<n;j++){
    const h=ground(...p(j)),k=ground(...p(j+1)),[x,z]=p(j+.5)
    const y=(h+k)/2,w=Math.hypot(length/n,k-h),roll=Math.atan2(k-h,length/n)
    const at=b.at(x,y,z,angle)
    at.box(white?lineWhite:0xd0a060,0,low?-.052:.005,0,w+.01,.17,.164,0,roll)
    at.box(gutter,0,.014,-.218,w+.007,.028,.276,0,roll)
    at.box(0x514b45,0,.033,-.103,w+.004,.016,.042,0,roll)
  }
}

export function noParking(b:Batch){
  b.add('post',0x91887c,0,1.236,0,.066,2.53,.066)
  b.add('disk',0xaaa79c,0,2.291,-.039,.571,.571,1,Math.PI)
  b.add('disk',0xffffff,0,2.291,.038,.569,.569,1)
  b.letters('E',0x302e29,0,2.291,.05,.249,.376)
  b.add('ring',0xb72e24,0,2.291,.064,.562,.562,.382)
  b.box(0xb72e24,0,2.291,.086,.502,.055,.024,0,-.763)
}

export function eastCorner(b:Batch,walls:Walls,ground:Ground,walk:Surface,road:Surface){
  const kerb=(x:number)=>jk.world(x,jkSouth(x))
  const {world:at}=f
  const j=(u:number,v:number)=>jk.world(u,v)
  const arc=[kerb(20.081),...([[-2.416,4.461],[-1.794,5.837],[-.735,6.919],[.604,7.555],[1.962,curb]] as Pair[]).map(p=>at(...p))]
  const patch=(s:Surface,points:Pair[],up:number)=>s.patch(points.map(([x,z])=>[x*100,z*100]),ground,up,1.47)
  // The residential side has an unbroken concrete footway. Widen
  // just this shoulder. The centre of the traffic loop stays put.
  patch(walk,[at(0,-.277),kerb(22.946),...arc,at(41.13,curb),at(42.65,7.163),
    at(43.33,5.972),at(44.27,-.129)],-.008)
  patch(road,[at(43.33,5.972),at(42.65,7.163),at(41.13,curb),...arc.slice().reverse(),
    kerb(74),kerb(112),j(113.097,34.335),j(114.37,35.586),j(120,36.37),j(120,29.205),j(19.1,29.524),j(10.57,30.51),at(7.7,18.44),
    at(27,15.372),at(47,16.721),at(47,4.179)],.015)
  walk.grid(...j(69,35.261),93.618,4.394,jk.yaw-.009,-.009,ground,1.24)
  for(let k=1;k<arc.length;k++)lip(b,ground,arc[k],arc[k-1],true)
  lip(b,ground,at(10.939,curb),at(1.962,curb),true)
  lip(b,ground,at(17.382,curb),at(10.939,curb),false,true)
  lip(b,ground,at(27.318,curb),at(17.382,curb),true)
  lip(b,ground,at(34.218,curb),at(27.318,curb),false)
  lip(b,ground,at(41.13,curb),at(34.218,curb),true)
  const cuts=[20.081,20.641,23.93,47.207,54.086,74,87.238,91.124,94.569,97.482,112]
  for(let i=1;i<cuts.length;i++)lip(b,ground,kerb(cuts[i-1]),kerb(cuts[i]),i!==4&&i!==9,[2,4,7,9].includes(i))
  const turn=[kerb(112),j(112.864,34.184),j(113.594,34.652),j(114.226,35.356),
    j(114.656,36.231),j(114.813,37.284),j(114.288,55.245)]
  patch(walk,[...turn,j(112.54,55.245),j(112,37.127)],.047)
  patch(road,[...turn,j(117,55.245),j(118.691,35.1),j(116,31.983)],.016)
  for(let k=1;k<turn.length;k++)lip(b,ground,turn[k-1],turn[k],true,k<5)
  const [u,v]=jk.world(...jkHouseSign)
  walls.add(u,v,.074,.074)
  noParking(b.at(u,ground(u,v),v,jk.yaw-Math.PI/2))
  const stripe=markings(b,ground)
  const line=(x:number,z:number,u:number,v:number,w=.132)=>stripe(...at(x,z),...at(u,v),w)
  line(1.699,curb+.248,4.293,curb+1.731)
  line(4.293,curb+1.731,10.343,curb+1.731)
  line(10.343,curb+1.731,10.343,curb+.216)
  for(let j=0;j<10;j++)line(1.887+j*.863,curb+.215,4.339+j*.642,curb+1.686,.187)
  for(const x of [27.89,42.062]){
    const [x0,z0]=jk.world(x,jkSouth(x)-.255)
    const grate=b.at(x0,ground(x0,z0),z0,jk.yaw)
    grate.box(0x302f27,0,.037,0,1.029,.027,.317,0,-.057)
    for(let k=-6;k<=6;k++)grate.box(0x72695d,k*.076,.055-k*.00435,0,.028,.023,.319)
  }
}
