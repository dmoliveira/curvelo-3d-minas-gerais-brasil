import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {markings} from './pedroStreet'
import {hotelCurb} from './busStop'
import {decks,half,run,rise,refuge} from './raised'

const pi=Math.PI,chalk=0xfff6de,ink=0x26262b,brick=0xb45346,amber=0xf8b937

function crossing(b:Batch,ground:Ground,deck:typeof decks[number]){
  const {x,z,u,v,n,length,c,s,yaw}=deck
  const angle=Math.atan(rise/run),pitch=Math.atan2(ground(u,v)-ground(x,z),length)
  const midX=(x+u)/2,midZ=(z+v)/2
  const tilt=Math.atan2(ground(midX-half*s,midZ+half*c)-ground(midX+half*s,midZ-half*c),half*2)
  // One segment per stripe. The centre line and the edges of the ramp
  // follow the slight change of grade between the footways.
  for(let i=0;i<n;i++){
    const width=length/n,px=x+c*(i+.5)*width,pz=z+s*(i+.5)*width
    const strip=b.at(px,ground(px,pz),pz,yaw)
    strip.box(i%3===0?0xb45649:brick,0,rise/2,0,width+.004,rise+.046,half*2,0,pitch,-tilt)
    strip.box(chalk,0,rise+.028,0,width*.48,.011,half*1.792,0,pitch,-tilt)
    for(const dir of [-1,1]){
      const side=dir*(half+run/2),slope=dir*angle-tilt
      strip.box(0xb6594c,0,rise/2+side*tilt,side,width+.003,.041,Math.hypot(run,rise)+.012,0,pitch,slope)
      const arrow=strip.at(0,0,0,dir>0?pi:0)
      arrow.add('gable',chalk,0,rise/2+side*tilt+.024,-half-run*.5,width*.703,run*.809,.009,0,-pitch*dir,pi/2-dir*slope)
    }
  }
  for(const [a,bz,dir] of [[x,z,-1],[u,v,1]]){
    const px=a+c*dir*.496,pz=bz+s*dir*.496
    const rest=b.at(px,ground(px,pz),pz,yaw)
    rest.box(0xda9f4b,0,.086,0,1.041,.101,1.834,0,pitch,-tilt)
    for(let i=-2;i<=2;i++)rest.box(0xf9c465,i*.166,.142+pitch*i*.166,0,.059,.017,1.684,0,pitch,-tilt)
    for(const s of [-1,1])rest.box(chalk,0,.141,s*.962,1.089,.016,.086,0,pitch,-tilt)
  }
}

// Warm paving slabs inside the white curb. Clip each course to the
// two active edges so it never covers the adjacent asphalt.
function slabs(b:Batch,ground:Ground){
  for(let z=-395.667;z<=-384.89;z+=.312){
    const limits:number[]=[]
    for(let i=0;i<refuge.length;i++){
      const [x,a]=refuge[i],[u,d]=refuge[(i+1)%refuge.length]
      if((a>z)!==(d>z))limits.push(x+(u-x)*(z-a)/(d-a))
    }
    const left=Math.min(...limits)+.064,right=Math.max(...limits)-.072
    for(let i=0,x=left;x<right-.026;i++){
      const end=Math.min(right,Math.floor(x/.842+1)*.842)
      if(end-x>.031){
        const mid=(x+end)/2
        b.box(i%3===1?0xb8a182:0xbea584,mid,ground(mid,z)+.078,z,end-x-.012,.084,.302)
      }
      x=end+.001
    }
  }
}

function signs(b:Batch,walls:Walls,ground:Ground){
  const post=(x:number,z:number,h:number,yaw:number)=>{
    const base=b.at(x,ground(x,z)+.113,z,yaw)
    base.add('post',0x565355,0,h/2,0,.078,h,.078)
    walls.add(x,z,.091,.091)
    return base
  }
  const arrow=post(161.484,-395.323,2.842,pi-.152)
  arrow.add('disk',0x545153,0,2.481,-.089,.781,.781,1,pi)
  arrow.add('disk',chalk,0,2.481,.058,.757,.757,1)
  arrow.add('ring',0xc23932,0,2.481,.067,.801,.801,.32)
  arrow.box(ink,0,2.481,.083,.098,.521,.024,0,.692)
  arrow.box(ink,.061,2.291,.083,.281,.082,.028)
  arrow.box(ink,.161,2.386,.083,.084,.281,.028)
  for(const [x,z,yaw] of [[161.542,-393.465,pi-.134],[165.641,-387.877,.582],[161.061,-385.244,1.662]]){
    const pole=post(x,z,3.447,yaw)
    pole.box(0x595757,0,3.004,0,.801,1.051,.062)
    pole.box(amber,0,3.004,.045,.76,1.009,.061)
    pole.box(ink,0,3.148,.083,.502,.502,.015,0,pi/4)
    pole.box(amber,0,3.148,.103,.447,.447,.019,0,pi/4)
    pole.add('disk',ink,-.017,3.291,.126,.096,.096,1)
    pole.box(ink,0,3.157,.132,.066,.177,.012,0,.318)
    for(const s of [-1,1]){
      pole.box(ink,s*.049,3.047,.138,.038,.16,.013,0,s*.628)
      pole.box(ink,s*.084,3.194,.138,.032,.16,.013,0,s*.872)
    }
    pole.letters('TRAVESSIA',ink,0,2.756,.099,.651,.122)
    pole.letters('ELEVADA',ink,0,2.616,.099,.585,.116)
    if(z< -391){
      pole.box(ink,0,.584,.046,.774,1.11,.099)
      pole.letters('MOTO',chalk,0,.908,.105,.605,.298)
      pole.letters('TÁXI',chalk,0,.619,.105,.574,.293)
      pole.box(chalk,0,.268,.106,.486,.087,.021)
      pole.add('gable',chalk,-.223,.268,.109,.235,.158,.026,0,pi/2)
      walls.add(x,z,.774,.148,yaw)
    }
  }
}

function edge(b:Batch,ground:Ground,x:number,z:number,u:number,v:number,limit=false){
  const len=Math.hypot(u-x,v-z),n=Math.ceil(len/.557),yaw=Math.atan2(u-x,v-z)
  for(let j=0;j<n;j++){
    const t=(j+.5)/n,px=x+(u-x)*t,pz=z+(v-z)*t
    const ramp=decks.some(({x,z,u,v})=>Math.min(Math.hypot(px-x,pz-z),Math.hypot(px-u,pz-v))<1.154)
    const step=len/n,dx=(u-x)/n*.5,dz=(v-z)/n*.5
    const slope=Math.atan2(ground(px-dx,pz-dz)-ground(px+dx,pz+dz),step)
    b.box(limit?0xc6bcac:0xf1e7d5,px,ground(px,pz)+(ramp?.024:.036),pz,.161,ramp?.157:.209,step+.003,yaw,0,slope)
  }
}

export function travessia(b:Batch,walls:Walls,ground:Ground,walk:Surface,road:Surface){
  const stripe=markings(b,ground)
  // Close the gap left between the estimated 8 m carriageways. The
  // island tapers southward to the link over to Rua Raimunda Souza Marques.
  road.patch([[15613,-41678],[16533,-41676],[16826,-40315],[17881,-38998],
    [17901,-38378],[15626,-37369],[15504,-39077]],ground,.015)
  walk.patch(refuge.map(([x,z]):Pair=>[x*100,z*100]),ground,.112)
  // White curb enclosing the refuge with a shallow cut by each ramp.
  for(const [i,[x,z]] of refuge.entries()){
    const [u,v]=refuge[(i+1)%refuge.length]
    edge(b,ground,x,z,u,v)
  }
  slabs(b,ground)
  for(const deck of decks)crossing(b,ground,deck)
  signs(b,walls,ground)
  for(const [from,to] of [[-418,-394.2],[-394.2,-378.635]])
    edge(b,ground,hotelCurb(from),from,hotelCurb(to),to,true)
  for(const z of [-376.304,-369.508])edge(b,ground,146.21,z,151.438,z,true)
  // Double yellow opens into a chevron. The red table has its own
  // white stop line on the approach from São Geraldo.
  for(const s of [-1,1]){
    stripe(158.54+s*.126,-418.427,159.6+s*.126,-405.006,.112,amber,.039)
    stripe(159.6+s*.126,-405.006,161.524+s*1.07,-395.236,.127,amber,.039)
  }
  stripe(160.454,-395.236,160.358,-393.445,.107,amber,.039)
  stripe(162.594,-395.236,163.125,-394.28,.11,amber,.039)
  for(let j=0;j<5;j++){
    const t=j*.176+.146,z=-405.006+9.771*t
    stripe(159.474+t*.985,z,159.726+t*2.866,z-.131,.286,amber,.04)
  }
  stripe(154.021,-393.934,160.25,-393.561,.352,chalk,.041)
  stripe(165.816,-388.837,175.154,-391.941,.306,chalk,.041)
}
