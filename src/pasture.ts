import {random,type Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {milton} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {bankTrees,pastureTrees,grazing,pastureLine,litterBasket,endBin} from './policenaLots'
import {featherPalm} from './miltonCorner'
import {streetTree} from './streetTree'
import {pollard} from './miltonTrees'
import {bicycle} from './squareLane'
import {span} from './streetEdge'
import type {Pair} from './places'

const verge:Pair[]=[[-61.263,-84.574],[-60.184,-86.783],[-56.514,-86.411],[-54.625,-83.431],
  [-53.855,-88.469],[-54.373,-91.686],[-57.154,-91.249],[-61.33,-92.065]]
const grass:Pair[]=[[-96.551,-88.35],[-78.784,-98.899],[-63.326,-92.644],[-54.133,-92.418],
  [-51.572,-82.629],[-40.757,-83.917],[-23.23,-108.74],[-28.664,-143.51],[-58.26,-149.54],[-93.677,-128.14]]

// The asphalt gives way to patches of earth, then a wire boundary.
// Keep the old path in the grass visibly separate from the public road.
export function pasture(b:Batch,g:Ground,earth:Surface,lawn:Surface,detail:boolean){
  earth.patch(verge.map(toWorld).map(centimetres),g,.037,.773)
  lawn.patch(grass.map(toWorld).map(centimetres),g,.029,2.48)
  const rng=random(268)
  for(let i=1;i<pastureLine.length;i++){
    const wall=i===pastureLine.length-1
    span(b,g,pastureLine[i-1],pastureLine[i],wall?2.377:3.111,(p,w,r)=>{
      if(wall){
        p.add('wall',0x817463,0,.571,0,w+.041,2.733,.192,0,r)
        p.add('brick',0xf5d3ae,0,2.198,0,w+.038,.571,.183,0,r)
        return
      }
      p.add('trunk',0x695039,-w/2,.383-w*.5*Math.sin(r),0,.143,1.594,.138,0,.18*(rng()-.5))
      for(const h of [.284,.699,1.042])p.box(0x958470,0,h,0,w+.067,.016,.014,0,r)
      if(!detail)return
      for(let k=0;k<5;k++){
        const a=w*(rng()-.5)
        p.add('tuft',k%2?0x8a9b39:0x6e8d42,a,.043+a*Math.tan(r),.454-rng(),.566,.334+rng()*.46,.58,k)
      }
    })
  }
  const root=([s,d]:Pair)=>{
    const [x,z]=milton.world(s,d)
    return b.at(x,g(x,z)+homeRise(x,z)+.029,z,milton.yaw)
  }
  for(const [j,[s,d,h,w]] of bankTrees.entries()){
    const p=root([s,d])
    if(j<3)pollard(p,h,w,j*3+601,detail)
    else{
      pollard(p,h,w+.269,j*41+21,detail)
      for(let k=0;k<8;k++)p.add('leaf',0xc0c480,.932*Math.cos(k*2.34),h-.983,.932*Math.sin(k*2.34),1.624,2.191,1,k,.301)
    }
    p.add('post',0x787540,0,0,0,.724,.044,.867)
  }
  // A palm and a large spreading crown are visible behind the gate.
  featherPalm(root([-45.208,-52.529]),4.642,543)
  pollard(root([-41.762,-59.31]),7.798,7.058,739,detail)
  for(const [j,[s,d]] of ([[-54.14,-78.4],[-53.64,-81.74],[-52.861,-84.268],[-52.721,-89.463]] as Pair[]).entries()){
    const p=root([s,d])
    for(let k=0;k<11;k++)p.add('leaf',k%3?0x638036:0x4b652e,.5*Math.cos(k*1.253),1.02+.219*(j%3),.518*Math.sin(k*1.253),1.676,2.496,1,j+k,.212,.113)
    if(j===2)p.add('ipe',0xd95e5d,0,1.742,-.846,1.147,1.366,1,-1.216)
  }
  for(const [j,[s,d,h,w]] of pastureTrees.entries())
    streetTree(root([s,d]),h,w,817+j*17,true,false)
  for(let j=0;j<23;j++){
    const bg=root([-80+53*rng(),-153.887-10*rng()])
    for(let i=0;i<5;i++)bg.add('leaf',0x48734a,0,3.831,0,8.94,7.917,1,j+i*1.257,.16,.115)
  }
  for(const [s,d,a,coat] of grazing)horse(root([s,d]).at(0,0,0,a),coat)
  if(!detail)return
  for(let j=0;j<98;j++){
    const p=root([-84.613+46.864*rng(),-96-rng()*33.914])
    p.add('tuft',j%2?0xa9ad52:0x8e9241,0,.046,0,1.026,.183+rng()*.345,.923,j)
  }
  for(let j=0;j<27;j++){
    const u=-62.17+rng()*8.252,v=-89.743-rng()*2.982
    root([u,v]).add('tuft',j%2?0x81903d:0x85a43f,0,.049,0,.336,.214,.317,j)
  }
  const basket=root(litterBasket).at(0,0,0,-Math.PI/2)
  basket.add('post',0xd3c8ae,0,.421,0,.064,.924,.064)
  for(let k=-1;k<=1;k++){
    for(const side of [-1,1])basket.box(0x968771,0,.922+k*.118,side*.192,.762,.018,.018)
  }
  for(let k=-5;k<=5;k++){
    basket.box(0xb4a38d,k*.075,.81,0,.013,.016,.377)
    for(const side of [-1,1])basket.box(0xa39c87,k*.075,.932,side*.192,.013,.243,.012)
  }
  root(endBin).add('post',0x4b5256,0,.291,0,.34,.598,.339)
  bicycle(root([-54.164,-69.016]).at(0,0,0,.091),0x363f4b)
}

// Small grazing horses seen from the public side. Local -X points
// toward the lowered muzzle. Stagger the feet and bend the rear hocks.
function horse(b:Batch,coat:number){
  const hair=coat===0x924b2b?0x47281d:0x9b846b
  b.add('shade',0x433624,0,.032,0,2.391,1,.893)
  b.add('ball',coat,-.066,1.085,0,1.664,.785,.664)
  b.add('ball',coat,.595,1.167,0,.719,.791,.723)
  b.add('ball',coat,-.59,1.103,0,.663,.872,.581,0,-.363)
  b.add('ball',coat,-.942,.878,0,.444,1.112,.456,0,-.678)
  b.add('ball',hair,-1.071,.962,0,.212,1.048,.173,0,-.633)
  b.add('ball',coat,-1.337,.343,0,.362,.561,.327,0,-.319)
  b.add('ball',0x704e3d,-1.413,.146,0,.253,.208,.278)
  for(const k of [-1,1]){
    const s=.203*k
    b.add('spire',coat,-1.389,.604,k*.101,.11,.193,.067,0,.637)
    b.add('ball',0x2d2823,-1.388,.434,.144*k,.051,.051,.023)
    b.add('ball',coat,.598,.912,s,.443,.801,.314,0,-.26)
    b.add('trunk',coat,.618,.515,s,.113,.482,.132,0,.631)
    b.add('trunk',coat,.737,.224,s,.109,.332,.119,0,-.108)
    const step=.139*k
    b.add('trunk',coat,-.586+step/2,.522,s,.183,.963,.169,0,step)
    for(const x of [-.616+step,.692])b.add('ball',0x49342a,x,.063,s,.164,.157,.13)
  }
  b.add('ball',hair,1.025,.962,0,.168,1.031,.162,0,.322)
  b.add('ball',hair,1.177,.558,0,.189,.612,.157,0,.194)
}
