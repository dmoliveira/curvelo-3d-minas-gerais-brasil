import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {brickPole} from './indaiaPlan'
import {centimetres,homeRise} from './miltonWalk'
import {hillWalls} from './indaiaHill'
import {upper,leftLip,rightLip,oppositeLip,upperPaths,diamanteRoad,bin65,smallPalms,upperPoles} from './diamantePlan'
import {featherPalm} from './miltonCorner'
import {markings,powerLine} from './pedroStreet'
import {kerb,span} from './streetEdge'
import {random} from './kit'

const pi=Math.PI
function walkTiles(b:Batch,g:Ground){
  const rng=random(391),cols=37,rows=7
  const w=14.7/cols,d=2.697/rows
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=2.19+w*(i+.5),c=128.48-(j+.5)*d
    const [x,z]=davi.world(a,c)
    const dh=g(...davi.world(a+w/2,c))-g(...davi.world(a-w/2,c))
    const dv=g(...davi.world(a,c-d/2))-g(...davi.world(a,c+d/2))
    const colour=[0xe4b58e,0xd6956f,0xd9aa83,0xe5c29c,0xd39366,0xf1d0b0][Math.floor(rng()*6)]
    b.box(colour,x,g(x,z)+.042,z,w-.005,.031,d-.004,davi.yaw,Math.atan(dh/w),Math.atan(dv/d))
  }
}

function verge(b:Batch,g:Ground){
  const here=(a:number,c:number)=>{
    const [x,z]=davi.world(a,c)
    return b.at(x,g(x,z)+.037,z,davi.yaw)
  }
  // The elephant ears grow to one side of the bevelled driveway.
  const plant=here(1.819,115.286)
  for(let i=0;i<14;i++){
    const p=plant.at(0,0,0,i*2.49),h=1.385+.511*Math.sin(i*2.3)
    p.add('trunk',0x5b7d30,0,h/2,.348,.031,Math.hypot(h,.69),.031,0,0,Math.atan2(.69,h))
    p.add('leaf',i%3?0x3b6127:0x689334,0,h,.889,.986,1.263,1,.268,i%2?.08:-.25,-.484)
    p.add('leaf',0x547432,.126,.83*h,.712,.481,.971,1,.624,-.086,.491)
  }
  for(let j=0;j<15;j++){
    const bough=here(6.332,99.516+j*.31)
    bough.add('leaf',j%2?0x597a28:0x738b35,0,2.951+Math.sin(j*.77)*.242,.02,1.541,1.416,1,j*.47)
    if(j%3===1)bough.add('leaf',0xd55277,.26,2.854,0,.364,.221,1,j*.47)
  }
  const rng=random(845)
  for(let i=0;i<29;i++){
    const p=here(5.691+1.089*rng(),110.092+1.616*rng())
    p.add('tuft',i%3?0x5e7e30:0x7a9035,0,.021,0,.526,.189+rng()*.198,.572,i)
  }
  for(let i=0;i<43;i++){
    const p=here(17.534+.523*rng(),74.858+.88*i)
    p.add('tuft',i%3?0x7c9337:0x91954b,0,.013,0,.49+rng()*.597,.166+rng()*.217,.677,i)
  }
  for(let i=0;i<45;i++)
    here(-14.882+i*.362,115.116).add('leaf',i%2?0x5d6e27:0x6b7b34,0,.145,0,.786,.644,1,i*.479)
  for(const a of [19.557,23.881,24.893])for(let j=0;j<5;j++){
    const p=here(a+j*.209-.415,126.282)
    for(let k=0;k<4;k++)p.add('leaf',k%3?0x532742:0x763c5c,0,.191,0,.698,.499,1,k*.837)
  }
  const post=here(...bin65)
  post.add('post',0x727066,0,.386,0,.079,.816,.079)
  post.box(0x65635a,0,.741,0,.794,.036,.383)
  for(const s of [-1,1]){
    post.box(0x827e73,0,1.229,.282*s,1.134,.031,.031)
    post.box(0x827e73,.552*s,1.229,0,.031,.031,.574)
    for(let j=0;j<14;j++)
      post.box(0x79756b,(j-6.5)*.072,.981,s*.239,.018,.489,.019,0,(6.5-j)*.036,s*.18)
  }
}

export function diamanteStreet(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,lawn:Surface,lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(diamanteRoad.map(centimetres),g,.029,1.418)
  // At the end of the pitch the wall takes up the level difference
  // between court and street. Keep the paving on its uphill side.
  const shoulder:Ground=(x,z)=>{
    const [a,c]=davi.local(x,z)
    return a>19.48&&c<77.4?foot(...davi.world(19.48,c)):foot(x,z)
  }
  for(const path of upperPaths)cement.patch(path.map(centimetres),shoulder,.017,.566)
  for(const strip of [
    [[-15.18,114.493],[2.077,114.493],[2.14,115.777],[-15.18,115.64]],
    [[4.343,112.124],[6.482,109.131],[6.77,104.992],[7.624,109.799],[5.31,112.776]],
    [[17.81,74.516],[18.734,74.516],[18.017,113.897],[17.36,113.931],[17.4,102.868]]
  ] as Pair[][])lawn.patch(strip.map(upper).map(centimetres),foot,.032,.527)
  kerb(b,g,rightLip.map(upper))
  kerb(b,g,leftLip.slice(0,4).map(upper))
  kerb(b,g,leftLip.slice(7).map(upper))
  kerb(b,g,oppositeLip.map(upper))
  hillWalls(b,g,detail)
  // The long white base between the field of play and the sloping
  // street is visible through the mesh but follows the kerb outdoors.
  span(b,g,davi.world(19.483,41.216),davi.world(19.483,74.639),2.936,(p,w,r)=>{
    p.add('wall',0xe5e2d9,0,-.938,0,w+.039,4.45,.173,0,r)
    if(detail)p.add('rainMarks',0x56504e,0,.797,.098,w,.911,1,0,pi)
  })
  for(const pt of smallPalms){
    const [x,z]=upper(pt),p=b.at(x,foot(x,z),z,davi.yaw)
    p.box(0x786b4e,0,.034,0,.819,.071,.729)
    featherPalm(p,2.283+.507*Math.sin(pt[0]),pt[0])
  }
  const line=markings(b,g)
  for(const [a,c] of [[-14.89,6.472],[19.776,47.991]])
    line(...davi.world(a,121.531-a*.006),...davi.world(c,121.531-c*.006),.103,0xd9b972,.051)
  const poles:[number,number,number][]=[
    [...brickPole,davi.yaw],
    ...upperPoles.map((p,i):[number,number,number]=>[...upper(p),davi.yaw+(i>1?pi/2:0)])
  ]
  powerLine(b,walls,g,poles,[[0,1],[1,2],[2,3],[3,4]],1)
  for(const [i,pt] of upperPoles.entries()){
    const [x,z]=upper(pt)
    lights.push([x,z])
    const p=b.at(x,g(x,z),z,davi.yaw-(i<2?pi/2:pi))
    p.add('post',0x737574,0,7.851,1.216,.078,2.547,.077,0,0,1.262)
    p.box(0x666764,0,8.266,2.504,.355,.083,.781)
    p.add('light',0xffedcd,0,8.193,2.476,.275,.048,.632)
  }
  if(!detail)return
  walkTiles(b,foot)
  verge(b,foot)
  const joint=markings(b,foot)
  for(let c=65.71;c<108.742;c+=1.207)
    joint(...davi.world(6.52,c),...davi.world(8.847-.016*(c-65.38),c),.017,0x9f9583,.028)
  for(let a=-14.7;a<2;a+=1.081)
    joint(...davi.world(a,115.642),...davi.world(a,117.273),.022,0x82776b,.028)
  for(const a of [14.08,10.249]){
    const [x,z]=davi.world(a,118.888),p=b.at(x,g(x,z),z,davi.yaw)
    p.add('post',0x5d5953,0,.034,0,.615,.016,.615)
    for(let i=0;i<6;i++)p.box(0x45423e,0,.045,(i-2.5)*.063,.436,.012,.015)
  }
}
