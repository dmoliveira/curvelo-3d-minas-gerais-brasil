import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {milton} from './miltonPlan'
import {largo} from './largoPlan'
import {centimetres,homeRise} from './miltonWalk'
import {lowerAvenue,driveLine,truckPlaza,daviLane,tipApron,islandRing,islandTrees,
  cargo,saplings,largoName,signPost,lastPost,signs} from './largoParking'
import {markings} from './pedroStreet'
import {kerb,span} from './streetEdge'
import {streetTree} from './streetTree'
import {delivery} from './freight'

const white=0xfffbea,iron=0x615f57,pi=Math.PI

function noParking(p:Batch,label?:'INÍCIO'|'FIM'){
  p.add('post',0x656460,0,2.689,0,.595,.044,.595,0,0,pi/2)
  p.add('disk',0xb22121,0,2.689,.024,.578,.578,1)
  p.add('disk',white,0,2.689,.027,.481,.481,1)
  p.letters('E',0x221f19,0,2.689,.031,.226,.32)
  p.box(0xaf1d19,0,2.689,.038,.534,.056,.013,0,-pi/4)
  if(label){
    p.box(iron,0,2.224,0,.476,.245,.041)
    p.box(0xffcf4d,0,2.224,.022,.454,.221,.013)
    p.letters(label,0x282117,0,2.225,.031,label==='FIM'?.243:.36,.112)
  }
}

function direction(p:Batch,detail:boolean){
  // The name faces uphill. The arm reaches out over the traffic
  // lane from the tip of the island so the post is clear of Davi.
  p.add('post',iron,0,2.412,0,.139,4.939,.139)
  const arm=[[0,4.827],[-.088,5.206],[-.299,5.484],[-.683,5.672],[-4.361,5.955]]
  for(let i=1;i<arm.length;i++){
    const [x,y]=arm[i-1],[a,c]=arm[i]
    p.add('post',iron,(x+a)/2,(y+c)/2,0,.125,Math.hypot(x-a,y-c)+.021,.125,0,Math.atan2(x-a,c-y))
  }
  const q=p.at(-2.986,6.559,.043)
  q.box(0x857f70,0,0,0,3.016,1.174,.072)
  q.box(0x2162a1,0,0,.042,2.976,1.134,.037)
  if(!detail)return
  for(const x of [-1.071,.953])q.box(iron,x,-.187,-.076,.066,1.347,.072)
  for(const y of [-.446,.403])q.box(iron,0,y,-.071,2.902,.054,.044)
  for(const y of [-.502,-.191,.499])q.box(white,0,y,.061,2.878,.017,.013)
  for(const side of [-1,1])q.box(white,side*1.435,0,.061,.016,1.013,.013)
  q.letters(largoName,white,0,.206,.067,2.733,.213)
  q.letters('C.Ss.R.',white,1.099,-.057,.068,.425,.115)
  q.letters('CURVELO',white,0,-.354,.068,.648,.123)
  noParking(p.at(0,0,.086),'INÍCIO')
}

function parkedTruck(b:Batch,g:Ground){
  const {middle:[x,z],yaw}=cargo
  const s=Math.sin(yaw),c=Math.cos(yaw)
  const wheel=(u:number,v:number)=>g(x+c*u+s*v,z-s*u+c*v)
  const front=5.275,rear=-3.348,rise=(wheel(0,front)-wheel(0,rear))/(front-rear)
  const pitch=Math.atan(-rise),roll=Math.atan((wheel(1,0)-wheel(-1,0))/2)
  const q=b.at(x,wheel(0,rear)-rise*rear+.044,z,yaw)
  q.transform.multiply(new Matrix4().makeRotationX(pitch))
  q.transform.multiply(new Matrix4().makeRotationZ(roll))
  q.transform.multiply(new Matrix4().makeScale(1.118,1.159,1))
  delivery(q,true)
}

export function largoStreet(b:Batch,ground:Ground,road:Surface,earth:Surface,detail:boolean){
  const foot:Ground=(x,z)=>ground(x,z)+homeRise(x,z)
  road.patch(lowerAvenue.map(centimetres),ground,.027,2.143)
  road.patch(daviLane.map(centimetres),ground,.032,1.812)
  road.patch(tipApron.map(centimetres),ground,.035,1.301)
  road.patch(truckPlaza.map(centimetres),ground,.023,2.614)
  earth.patch(islandRing.map(centimetres),foot,.027,.31)
  for(const [i,[a,c,h,d]] of islandTrees.entries()){
    const [x,z]=largo.world(a,c)
    const p=b.at(x,foot(x,z)+.023,z)
    streetTree(p,h,d,300+i*23,i!==0,detail)
    if(detail){
      p.add('shade',0x555144,0,.017,0,1.238,1,.938)
      for(let j=-2;j<3;j++)p.add('tuft',j%2?0x939446:0x789343,j*.329,.043,.137*(j%3),.294,.267,.254,i+j)
    }
  }
  for(const [i,[u,v,h,d]] of saplings.entries()){
    const [x,z]=milton.world(u,v)
    const p=b.at(x,foot(x,z),z,milton.yaw)
    if(i===0)streetTree(p,h,d,2591,true,detail)
    else{
      p.add('trunk',0x836240,0,h*.233,0,.096,h*.495,.096)
      for(let j=0;j<6;j++){
        const a=j*2.399
        for(const s of [0,1])p.add('leaf',j%2?0x899f43:0x748842,d*.223*Math.cos(a),h*(.586+j*.044),d*.223*Math.sin(a),d*.69,h*.512,1,a+s*pi/2,.134,a*.043)
      }
    }
  }
  const [a,c]=largo.world(...signPost)
  direction(b.at(a,foot(a,c),c,largo.yaw-pi/2),detail)
  if(!detail)return
  kerb(b,ground,[...islandRing,islandRing[0]],0xe0d8c3)
  const stripe=markings(b,ground)
  for(let i=1;i<driveLine.length;i++){
    span(b,ground,driveLine[i-1],driveLine[i],1.216,(p,w,r)=>{
      p.box(0xc4bbab,0,.031,0,w-.012,.127,.158,0,r)
      p.box(0x756e62,0,.021,.162,w+.002,.04,.161,0,r)
    })
  }
  const [x,z]=largo.world(...lastPost)
  const end=b.at(x,foot(x,z),z,largo.yaw-pi/2)
  end.add('post',0x969384,0,3.497,0,.157,7.016,.157)
  end.add('post',0xf7f1de,0,.584,0,.163,1.21,.163)
  noParking(end.at(0,0,.091),'FIM')
  for(const [i,at] of signs.entries()){
    const [a,c]=milton.world(...at)
    const post=b.at(a,foot(a,c),c,milton.yaw+pi/2)
    post.add('post',iron,0,1.339,0,.069,2.786,.069)
    noParking(post.at(0,0,.049),i?'INÍCIO':undefined)
  }
  const yellow=0xd7a953,chalk=0xc3bca9
  for(const side of [-1,1]){
    const from=(u:number)=>milton.world(u,-.079-.033*(u+54)+.14*side)
    stripe(...milton.world(-16.93,-.437+side*.141),...from(-54),.116,yellow,.049)
    stripe(...from(-54),...from(-167.06),.116,yellow,.049)
  }
  for(let s=20.752;s<32;s+=3.441)
    stripe(...largo.world(s,6.105),...largo.world(s+1.126,6.105),.121,yellow,.051)
  stripe(...largo.world(33.937,6.105),...largo.world(76.727,6.127),.128,yellow,.051)
  for(let j=0;j<5;j++){
    const u=-46.87-j*2.632
    stripe(...milton.world(u,5.217),...milton.world(u-.168,10.225),.112,chalk,.041)
  }
  for(const s of [-1,1])
    stripe(...milton.world(-56.247,9.593+s*1.641),...milton.world(-70.158,12.05+s*1.641),.111,chalk,.043)
  parkedTruck(b,ground)
}
