import type {Pair} from './places'
import type {Ground} from './landmarks'
import type {Surface} from './surface'
import {random,type Batch} from './kit'
import {davi} from './miltonPlan'
import {upper} from './diamantePlan'
import {brushEdge,brushTrees,lastLamp,panelEdge,vergeTip,westPoles} from './indaiaWestPlan'
import {centimetres} from './miltonWalk'
import {kerb,span} from './streetEdge'
import {damp,gate} from './miltonDetails'
import {streetTree} from './streetTree'
import {cable} from './pedroStreet'

const pi=Math.PI
function screens(b:Batch,g:Ground,detail:boolean){
  // Sheet metal gives way to six bays of horizontal concrete panels.
  const face=(c:number)=>davi.world(-27.08,c)
  for(const [l,r] of [[187.913,199.411],[200.521,205.403]]){
    span(b,g,face(r),face(l),3.172,(p,w,t,i)=>{
      p.add('wall',i%2?0x988879:0x908879,0,.965,-.103,w+.01,2.923,.208,0,t)
      p.box(0x8b8173,w/2,1.05,-.019,.113,2.686,.205)
      if(!detail)return
      damp(p,-w/2,w/2,-.283,1.191,0x686148)
      p.add('rainMarks',0x594c35,0,2.052,.014,w,.76,1,0,pi)
    })
  }
  const [u,v]=face(199.966)
  const door=b.at(u,g(u,v)+.087,v,davi.yaw+pi/2)
  gate(door,0,-.105,1.128,2.188,0x86452e,detail)
  door.box(0x6e3d2e,0,2.223,-.086,1.15,.125,.189)
  for(const [l,r] of [[205.403,206.406],[214.071,218.382]])
    span(b,g,face(r),face(l),1.189,(p,w,t,j)=>{
      p.box(j%2?0xb4b1ab:0xbdb8ae,0,.689,-.075,w+.008,1.636,.067,0,t)
      p.box(0x7c6d55,w/2,.746,-.111,.068,1.661,.144)
      if(detail)for(let i=.03;i<w;i+=.087)p.box(0x968c7b,i-w/2,.688,-.041,.027,1.647,.026)
    })
  span(b,g,face(214.071),face(206.406),1.282,(p,w,t)=>{
    for(let i=0;i<3;i++){
      p.add('wall',i%2?0xada49a:0xa0978d,0,.116+i*.536,-.085,w,.526,.097,0,t)
      p.box(0x716b58,0,.372+i*.536,-.045,w,.031,.025,0,t)
    }
    p.box(0x9d9389,w/2,.691,-.06,.113,1.728,.168)
    if(detail)damp(p.at(0,0,-.034),-w/2,w/2,-.144,.97,0x7b623d)
  })
  const wall=(c:number)=>davi.world(-13.68,c)
  for(const [l,r] of [[212.07,229.55],[233.32,239.54]])
    span(b,g,wall(l),wall(r),3.279,(p,w,t,i)=>{
      p.add('wall',i%2?0x919284:0x99978a,0,.769,-.114,w+.03,2.958,.233,0,t)
      p.box(0x827566,-w/2,1.023,-.026,.138,2.494,.157)
      if(!detail)return
      for(let j=0;j<10;j++)p.box(0x807a6e,0,.177+j*.204,.009,w,.011,.018,0,t)
      damp(p,-w/2,w/2,-.093,1.365,0x626345)
      p.add('rainMarks',0x504e37,0,1.748,.021,w,.91,1,0,pi)
    })
}

// Patchy tussocks under the metal sheets, head-high reeds on the
// other side and a much darker, uneven canopy across the street end.
function thickets(b:Batch,g:Ground,detail:boolean){
  const rng=random(29471)
  const at=(a:number,c:number)=>{
    const [x,z]=davi.world(a,c)
    return b.at(x,g(x,z),z,davi.yaw)
  }
  for(const [i,[a,c,h,w]] of brushTrees.entries()){
    const p=at(a,c)
    if(i===8){
      p.add('trunk',0x89765c,0,h*.446,0,.443,h*.924,.391)
      for(let j=0;j<17;j++){
        const y=h*(.417+j*.031),k=j*2.399
        const q=p.at(0,y,0,k)
        q.add('trunk',0x867963,.883,.716,0,.129,2.347,.116,0,-.886)
        q.add('leaf',j%3?0x5e7e43:0x73894a,1.525,1.223,0,w*.804,3.335,1,0,.382)
      }
    }else streetTree(p,h,w,356+i*19,true,detail&&i<12)
    if(i>0)p.add('shade',0x324533,0,.019,0,w*.944,1,w*.812)
  }
  const leaves=[0x3a5833,0x4e702c,0x6d853b,0x93974c]
  for(const [a,c,w,d,high] of [[-15.687,193.678,9.371,18.166,2.245],[-14.993,229.79,8.466,3.226,3.128],
    [-37.461,218.588,11.372,14.119,3.615],[-32.591,232.306,18.523,9.484,3.784],
    [-10.344,211.578,12.364,24.811,3.889],[-38.157,237.537,35.643,11.232,5.763],[-43.443,188.88,14.792,30.183,2.89]]){
    const n=Math.ceil(w*d/(detail?2.019:6.31))
    for(let j=0;j<n;j++){
      const x=rng(),z=rng()
      const p=at(a+w*x,c+d*z)
      const h=(.42+.719*rng())*high*(a===-15.687?.413+1.104*x:1)
      const spread=(detail?1.836:3.241)+rng()*.913
      for(let k=0;k<3;k++)p.add('leaf',leaves[Math.floor(rng()*2+k)],0,.337*h,0,
        spread,h*1.29,1,j*2.14+k*1.05,(rng()-.5)*.7,(rng()-.5)*.4)
    }
  }
  if(!detail)return
  for(const [a,c,w,d,h] of [[-16.109,193.267,1.382,18.96,.914],[-16.66,229.472,3.759,4.475,1.815],
    [-27.053,194.151,1.674,24.418,.553],[-27.761,218.372,2.033,8.131,1.525],
    [-25.414,226.356,.79,5.075,1.721],[-13.985,212,.274,17.417,.526]]){
    for(let j=0;j<d*4.7;j++){
      const x=a+w*rng(),z=c+j/4.7
      const p=at(x,z)
      const size=h*(1.04+1.777*rng())
      p.add('tuft',j%4?0x789134:0x939147,0,-.062,0,.672,size,.626,rng()*pi)
      if(j%7)continue
      p.add('trunk',0xb9a86a,0,size*.258,0,.017,size*.693,.015,0,-.166)
      p.add('leaf',0xc8b779,size*.057,size*.576,0,.083,.361,1,0,-.364)
    }
  }
}

export function indaiaVerge(b:Batch,g:Ground,foot:Ground,lawn:Surface,lights:Pair[],detail:boolean){
  const grass=(points:Pair[],step=.817)=>lawn.patch(points.map(upper).map(centimetres),foot,.041,step)
  grass([brushEdge[0],brushEdge[1],[-5.826,212.07],[-5.826,194.032]])
  grass([...panelEdge,vergeTip[0],[-32.39,230.93],[-32.39,194.032]])
  grass([[-16.432,229.44],brushEdge[3],[-12.56,234.42],[-12.56,229.44]])
  grass([...vergeTip,[-12.56,234.42],[-12.56,244.421],[-32.39,244.421],[-32.39,230.93]])
  kerb(b,g,brushEdge.map(upper),0xf5f3e3)
  kerb(b,g,panelEdge.map(upper),0xdfd8c8)
  screens(b,g,detail)
  thickets(b,foot,detail)
  const [x,z]=upper(lastLamp),from=upper(westPoles[1])
  const p=b.at(x,g(x,z),z,davi.yaw-pi/2)
  p.add('post',0x948f84,0,4.29,0,.241,8.954,.241)
  p.add('post',0xf5f2da,0,.914,0,.271,1.998,.271)
  p.add('post',0x69675e,0,8.047,1.456,.073,3.174,.067,0,0,1.22)
  p.box(0x646765,0,8.574,2.988,.348,.17,.778)
  p.add('light',0xffe8c3,0,8.496,2.993,.328,.103,.612)
  cable(b,from,g(...from)+7.08,[x,z],g(x,z)+7.523,.041,1.237)
  lights.push([x,z])
}
