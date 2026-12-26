import {pi,random,type Batch} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {milton} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {axis,bankSigns,bankWire,bridgeKerb,bridgeRoad,bridgeWalks,channelAt,channelDepth,rail,
  northEnd,southEnd,palms,seats,streamTrees,turn} from './bridgePlan'
import {palm,streetTree} from './streetTree'
import {markings} from './pedroStreet'
import {noParking} from './largoStreet'
import {kerb,span} from './streetEdge'

const cream=0xf0dfb6,red=0x993f37,white=0xf6f0db
const rot=milton.yaw+Math.atan(.0196)

function pier(b:Batch,side:number,sign:number,detail:boolean){
  b.add('wall',cream,0,1.104,0,.502,2.364,.506)
  b.add('wall',0xccbca0,0,.052,0,.559,.113,.561)
  b.add('wall',0xe6d5ac,0,2.277,0,.599,.122,.602)
  b.add('wall',0x79352d,0,2.401,0,.503,.121,.501)
  if(!detail)return
  for(let i=0;i<8;i++){
    const w=i%2?.106:.259,d=i%2?.234:.104
    const x=sign*(.26-w/2),z=-side*(.26-d/2)
    b.box(i%3?0xa14b39:0x8e3930,x,.259+i*.267,z,w,.117,d)
  }
  b.box(0xba9c7c,0,2.188,0,.516,.058,.514)
  b.box(0x634d3d,0,.107,0,.521,.048,.52)
  b.add('rainMarks',0x857969,0,1.108,-side*.255,.495,2.1,1,side===1?pi:0)
  for(const i of [-1,1])b.box(0xcca580,i*.082,2.401,0,.011,.123,.511)
}

function railing(b:Batch,length:number,detail:boolean){
  const n=7,span=(length-.492)/n
  b.add('post',red,0,1.097,0,.081,length,.081,0,pi/2)
  for(let j=0;j<=n;j++){
    const x=(j-n/2)*span
    b.add('post',red,x,.552,0,.078,1.128,.078)
    b.add('post',0x76332d,x,.041,0,.124,.097,.124)
  }
  // One continuous square wave, joined alternately to the lower and
  // upper cream rails. No filled faces between the bars.
  for(const h of [.163,.914])b.box(white,0,h,0,length,.028,.026)
  if(!detail)return
  const step=span/8
  for(let i=0;i<n*8;i++){
    const x=step*(i+.5-n*4)
    const s=i%2?1:-1
    b.box(cream,x,.538+s*.169,0,step+.018,.023,.022)
    b.box(white,x,.538+s*.272,0,.02,.217,.02)
    if(i%8)b.box(white,x-step/2,.538,0,.023,.35,.023)
  }
}

function creek(b:Batch,g:Ground,foot:Ground,detail:boolean){
  const bed=(u:number,v:number)=>g(u,v)-channelDepth(u,v)
  const rng=random(7864)
  for(const [i,[u,v,h,w]] of streamTrees.entries()){
    const [x,z]=milton.world(u,v)
    const base=b.at(x,bed(x,z),z,milton.yaw)
    streetTree(base,h,w,809+i,i!==0,detail)
    if(!i){
      base.add('streetWood',0x765746,0,0,0,.471,.742,.471)
      base.add('post',white,0,.341,0,.492,.873,.492)
      base.add('post',red,0,.86,0,.447,.18,.447)
      base.add('post',white,0,1.007,0,.414,.126,.414)
    }
    if(i===1||i===3||i===7||i===9||i===11)for(let j=0;j<17;j++){
      const a=j*2.399,r=w*(.159+rng()*.236)
      const p=base.at(Math.cos(a)*r,h*(.387+.37*rng()),r*Math.sin(a),a)
      for(let k=0;k<3;k++)p.add('leaf',[0x3e5f35,0x66823b,0x799038][k],0,.338*k,0,w*.348,h*.36,1,k*1.05,.236)
    }
  }
  for(const [k,line] of bankWire.entries()){
    for(let i=1;i<line.length;i++)span(b,bed,line[i-1],line[i],2.251,(p,w,r,j)=>{
      p.box(0x897865,w/2,.69,0,.084,1.689,.086)
      for(const height of [.287,.624,1.021,1.379])p.box(0x928671,0,height,0,w,.017,.016,0,r)
      if(!detail)return
      // The brush is behind the wire, leaving the footway clear.
      for(let a=0;a<5;a++){
        const t=(rng()-.5)*w,h=.824+2.249*rng()
        p.add('leaf',[0x5c7631,0x858941,0x5c7035,0x43572e][(a+j)%4],t,h*.453,(k?-1:1)*(.589+rng()),1.739,h,1,rng()*pi,.334)
      }
    })
  }
  for(const [u,v,h] of palms){
    const [x,z]=milton.world(u,v)
    palm(b.at(x,foot(x,z),z),h)
  }
  for(const side of [-1,1])for(const bank of [-1,1]){
    for(let i=0;i<16;i++){
      const v=(side<0?-3.94:10.161)+i*side*.872
      const u=channelAt(v)+bank*(3.45+2.754*rng())
      const [x,z]=milton.world(u,v)
      const bush=b.at(x,bed(x,z),z,rng()*pi)
      const h=1.644+rng()*3.593
      for(let k=0;k<3;k++)
        bush.add('leaf',[0x496735,0x627a38,0x8b963f][k],0,h*(.299+.14*k),0,2.646,h*.794,1,k*1.146,.293)
      if(!detail)continue
      const [a,c]=milton.world(channelAt(v)+bank*(1.422+.782*rng()),v)
      const p=b.at(a,bed(a,c)-.059,c,rng()*pi)
      p.add('tuft',0x839440,0,0,0,1.22,.727+rng(),1.157)
      p.add('leaf',0x56712f,0,.382,0,1.875,1.336,1,v,.243)
      p.add('leaf',0x758137,0,.51,0,1.338,1.314,1,v+1.5,-.39)
      p.add('produce',i%3?0x807057:0x918467,.199,-.132,.283,.772,.381,.82)
    }
  }
  if(!detail)return
  for(const p of seats){
    const [u,v]=toWorld(p),seat=b.at(u,foot(u,v),v,milton.yaw)
    seat.add('post',0xcbbda4,0,.217,0,.546,1.365,.546,0,pi/2)
    seat.box(0xe6ddc5,0,.474,0,1.404,.083,.553)
    for(const dir of [-1,1]){
      seat.add('post',0x59483b,dir*.682,.217,0,.361,.011,.361,0,pi/2)
      seat.add('post',0x342c26,dir*.691,.211,0,.314,.012,.314,0,pi/2)
    }
  }
}

function turning(b:Batch,g:Ground,foot:Ground){
  const paint=markings(b,g)
  const stripe=(a:Pair,c:Pair)=>paint(...toWorld(a),...toWorld(c),.149,0xddd4be,.049)
  const fill=(a:Pair,c:Pair,d:Pair,e:Pair,n:number)=>{
    const mix=([u,v]:Pair,[x,z]:Pair,t:number):Pair=>[u+(x-u)*t,v+(z-v)*t]
    stripe(a,c);stripe(d,e)
    for(let j=0;j<=n;j++)stripe(mix(a,c,j/n),mix(d,e,j/n))
  }
  fill([-236.25,7.877],[-244.989,15.785],[-238.534,7.924],[-247.25,15.832],8)
  fill([-245.412,7.851],[-255.581,7.953],[-249.349,11.346],[-255.581,7.953],9)
  for(const sign of [-1,1]){
    const stripeAt=(u:number)=>milton.world(u,axis(u)+.139*sign)
    paint(...stripeAt(southEnd),...stripeAt(-228.58),.112,0xd3af6d,.05)
    paint(...stripeAt(-237.117),...stripeAt(-249.244),.113,0xd9b772,.051)
  }
  for(const [i,p] of bankSigns.entries()){
    const [x,z]=toWorld(p),post=b.at(x,foot(x,z),z,milton.yaw+(i?-.736:1.324))
    post.add('post',0x646059,0,1.38,0,.063,2.812,.063)
    if(i===2)post.add('post',0x4b4946,0,2.478,0,.531,.061,.531,0,0,pi/2)
    else if(i===1){
      post.add('octagon',0x5b544e,0,2.664,0,.648,.069,.648,0,0,pi/2)
      post.add('post',0x56504b,0,2.118,0,.512,.061,.512,0,0,pi/2)
    }else{
      noParking(post.at(0,0,.041),'INÍCIO')
      post.box(0xab261e,0,2.69,.089,.532,.058,.011,0,pi/4)
    }
  }
}

export function streamBridge(b:Batch,g:Ground,road:Surface,cement:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  road.patch(bridgeRoad.map(centimetres),g,.027,1.315)
  for(const walk of bridgeWalks)cement.patch(walk.map(centimetres),foot,.021,.441)
  const centre=(southEnd+northEnd)/2,length=Math.hypot(southEnd-northEnd,axis(southEnd)-axis(northEnd))
  const [x,z]=milton.world(centre,axis(centre)),deck=b.at(x,g(x,z),z,rot)
  deck.add('wall',0xb9ab92,0,-.279,0,length,.51,11.95)
  for(const side of [-1,1]){
    deck.add('fieldstone',0x98836a,side*(length/2-.517),-1.662,0,1.02,3.261,12.217)
    deck.box(0x786e5f,0,-.617,side*4.776,length,.34,.361)
    deck.add('wall',0xc6b8a3,0,.03,side*5.801,length,.387,.32)
    const kerbAt=(u:number)=>milton.world(u,bridgeKerb(u,side))
    span(b,g,kerbAt(southEnd),kerbAt(northEnd),1.533,(p,w,r)=>{
      p.box(0xfbf8ee,0,.104,0,w-.008,.257,.259,0,r)
    })
    for(const u of [northEnd,southEnd]){
      const [a,c]=toWorld(rail(u,side))
      pier(b.at(a,foot(a,c)+.013,c,rot),side,u===northEnd?1:-1,detail)
    }
    railing(deck.at(0,.231,side*5.724),length,detail)
    const beyond=side<0?[milton.world(-245.52,-.831)]:[toWorld(turn),milton.world(-241.544,17.493)]
    kerb(b,g,[kerbAt(northEnd),...beyond],white)
  }
  creek(b,g,foot,detail)
  if(detail)turning(b,g,foot)
}
