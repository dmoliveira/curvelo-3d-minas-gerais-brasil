import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {largo} from './largoPlan'
import {along} from './contriaPlan'
import {churchWalk,cornerKerb,gasLot,gasTree,junction,lowTree,scooter,somPole,shadeRow} from './somPlan'
import {centimetres,homeRise} from './miltonWalk'
import {number,wall} from './miltonDetails'
import {pollard} from './miltonTrees'
import {motorcycle} from './motor'
import {streetTree} from './streetTree'
import {markings} from './pedroStreet'
import {kerb,span} from './streetEdge'

const red=0xb64743,ink=0x382e2a,cream=0xfff4dd,pi=Math.PI

// 193 is a working yard. Its projection on the map stays closed to
// visitors, even though the mesh panels reveal the building behind.
export function gasShop(batch:Batch,g:Ground,detail:boolean){
  const b=batch.at(largo.east,g(...largo.world(101.076,-1.009)),largo.south,largo.yaw)
  b.add('wall',red,101.891,1.336,-12.557,5.117,4.792,16.99)
  b.box(0x838584,101.881,3.788,-12.497,5.322,.146,17.424,0,.166)
  b.add('wall',red,101.025,1.427,-2.869,7.472,5.57,2.482)
  b.box(0x939288,101.068,4.1,-2.11,7.713,.141,3.846,0,0,-.12)
  const p=b.at(97.237,0,-.023,.038)
  wall(p,0,2.229,4.641,red)
  wall(p,2.229,3.267,4.641,red,2.449)
  wall(p,3.267,7.564,4.641,red)
  p.box(ink,2.745,1.387,-.839,1.184,2.619,.148)
  for(const x of [2.174,3.362])p.box(red,x,1.121,-.737,.184,2.721,1.496)
  p.box(0x813738,3.787,4.628,-.078,7.671,.065,.274)
  p.box(0xca3633,5.401,3.362,.028,3.189,.775,.057)
  p.letters('NACIONALGÁS',cream,5.333,3.361,.064,2.663,.366)
  p.letters('Central Gás',cream,5.317,2.577,.022,2.864,.692)
  number(p,'193',.756,2.784,.517,.231,-.221)
  if(!detail)return
  for(const y of [2.977,3.741])p.box(cream,5.402,y,.065,3.187,.025,.021)
  p.box(0x333e42,1.225,1.746,.044,.671,.516,.088)
  p.box(0x48619c,1.234,2.365,.028,1.067,.421,.05)
  p.box(0x904341,2.767,2.465,.067,1.286,.066,.09)
  for(let j=0;j<14;j++)p.box(0x847e78,2.267+j*.073,1.278,-.109,.018,2.352,.044)
  for(let j=0;j<11;j++)p.box(0x908b83,2.745,.267+j*.21,-.108,1.036,.023,.041)
  const canopy=b.at(99.247,0,-11.538,-pi/2)
  for(const x of [-4.367,-.956,3.755]){
    canopy.box(ink,x,1.432,.014,1.276,2.471,.083)
    canopy.add('glass',0x475764,x+1.437,2.356,.027,1.038,.579,.078)
  }
}

export function backShed(batch:Batch,g:Ground){
  const b=batch.at(largo.east,g(...largo.world(94.721,-13.831)),largo.south,largo.yaw)
  b.box(0x8c8984,94.432,3.619,-15.203,8.647,.137,11.53,0,0,.048)
  for(const s of [90.623,98.741])for(const d of [-9.843,-14.82,-20.657])
    b.box(0x65564c,s,1.59,d,.153,4.436,.154)
}

function depot(b:Batch,g:Ground,detail:boolean){
  // Short gate across the chamfer, then the long painted return uphill.
  for(let i=1;i<4;i++)span(b,g,along(junction[i-1]),along(junction[i]),22,(p,w,r)=>{
    if(i!==3){
      p.add('wall',red,0,1.278,0,w+.067,3.457,.159,0,r)
      p.box(0x8f3433,0,3.004,0,w+.118,.089,.232,0,r)
      if(i===2){
        p.letters('Central Gás',cream,0,1.823,.094,w-.369,.54)
        p.box(0xc93433,0,2.486,.093,w-.446,.527,.036)
        p.letters('NACIONALGÁS',cream,0,2.485,.12,w-.736,.328)
      }
      return
    }
    p.box(0x60584f,0,2.769,0,w,.117,.104,0,r)
    for(const side of [-1,1])p.box(0x90887b,side*(w/2-.037),1.419,0,.104,2.91,.116)
    const n=detail?43:15
    for(let j=1;j<n;j++)p.box(0x908980,-w/2+w*j/n,1.427,0,.017,2.639,.023)
    for(let j=0;j<13;j++)p.box(0x87867b,0,.163+j*.208,.012,w,.02,.021,0,r)
  })
}

export function churchStreet(b:Batch,g:Ground,road:Surface,cement:Surface,earth:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  cement.patch(churchWalk.map(centimetres),foot,.026,.472)
  earth.patch(gasLot.ring.map(centimetres),g,.026,1.421)
  road.grid(...largo.world(104.677,3.182),32.269,3.451,largo.yaw,.024,g,1.164)
  const paint=markings(b,g)
  depot(b,g,detail)
  const [x,z]=along(gasTree)
  pollard(b.at(x,foot(x,z),z),6.962,5.534,737,detail)
  const [tx,tz]=along(lowTree)
  const tree=b.at(tx,foot(tx,tz),tz)
  tree.add('trunk',0x705440,0,.764,0,.41,1.64,.402)
  const crown=tree.at(0,0,0,.72)
  crown.transform.elements[5]*=.701
  pollard(crown,4.008,1.846,35,detail)
  for(const [s,d] of shadeRow)
    streetTree(b.at(...treeBase(s,d,g)),6.855,6.291,s,true,detail)
  if(!detail)return
  kerb(b,g,cornerKerb.slice(0,7).map(along))
  kerb(b,g,cornerKerb.slice(8).map(along))
  for(let s=97.735;s<118.627;s+=1.398)
    markings(b,foot)(...largo.world(s,0),...largo.world(s,1.57),.013,0x8d7f6d,.032)
  const entry=b.at(...treeBase(110.973,.558,foot),largo.yaw+.031)
  entry.box(0xc76062,0,.012,0,1.078,.068,2.137)
  const [u,v]=along(scooter)
  motorcycle(b.at(u,g(u,v)+.031,v,largo.yaw-pi/2+.531),0xfaf9ec)
  for(let j=0;j<=6;j++){
    const s=94.676+j*3.179
    paint(...largo.world(s,1.945),...largo.world(s,6.446),.096,0xb2a589,.048)
  }
  paint(...largo.world(92.066,7.389),...largo.world(121.647,7.292),.109,0xd5ae6d,.048)
  const [a,c]=along(somPole)
  const p=b.at(a,g(a,c),c,largo.yaw+pi/2)
  p.add('post',0x9e9a8c,0,7.491,0,.763,.964,.758)
  for(const y of [7.06,7.195,7.322,7.446,7.569,7.712,7.861])p.add('post',0x868577,0,y,0,.811,.051,.824)
  p.add('disk',cream,0,2.944,.166,.473,.473,1)
  p.add('ring',0xcb3724,0,2.944,.183,.527,.527,.214)
  p.letters('E',0x353732,0,2.944,.191,.209,.291)
  for(const s of [-1,1])p.box(0xbe4426,0,2.944,.207,.49,.054,.017,0,s*pi/4)
}

function treeBase(s:number,d:number,g:Ground):[number,number,number]{
  const [x,z]=largo.world(s,d)
  return [x,g(x,z),z]
}
