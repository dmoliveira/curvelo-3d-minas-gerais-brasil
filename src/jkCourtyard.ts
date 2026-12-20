import {clippedTree} from './aerialRoots'
import {courtWallJK,streetTreeJK} from './jkPlan'
import type {Batch,Walls} from './kit'
import {pi} from './kit'
import {basilicaFrame as f} from './placement'
import type {Ground} from './landmarks'
import {gableRoof} from './jkVerandas'

const smoke=0x777777,putty=0xada99c,white=0xf8f3e2,iron=0xc7c5b6,shade=0x34352e

// The two grilles are different. The left pattern is staggered like
// brickwork. The right one has a central hinged leaf and long side lights.
function grilles(b:Batch,w:number,h:number,door:boolean,close:boolean){
  const half=w/2
  b.box(iron,0,h,.014,w,.032,.03)
  for(const s of [-1,1])b.box(iron,half*s,h/2,.014,.035,h,.03)
  b.box(iron,0,.013,.014,w,.029,.03)
  if(!close)return
  const cols=door?6:8,rows=door?9:8
  if(door){
    for(let k=1;k<cols;k++)b.box(white,k*w/cols-half,h*.421,.018,.021,h*.842,.026)
    b.box(white,0,h*.843,.018,w,.027,.026)
    for(let k=-3;k<=3;k++)b.box(white,k*w/8,h*.92,.018,.014,h*.16,.024)
    b.box(iron,.318,.378,.021,.023,.757,.021)
    b.box(0x8a8879,-.238,1.071,.053,.123,.035,.053)
  }
  const step=(door?.845:1)*h/rows
  for(let j=0;j<rows;j++){
    const y=step*(j+.5)
    if(door){
      for(let i=-2;i<=2;i++){
        if((i+j)%2)continue
        b.box(white,i*w/cols,y,.018,w/cols,.019,.027)
      }
    }else{
      b.box(white,0,j*step,0,w,.021,.028)
      for(let k=0;k<cols-(j%2?0:1);k++){
        const x=(k+(j%2?.5:1))*w/cols-half
        b.box(white,x,y,0,.021,step,.023)
      }
    }
  }
}

function garage(b:Batch,w:number,slits:boolean,close:boolean){
  const height=slits?2.209:2.17
  b.box(shade,0,height/2,0,w+.078,height+.086,.065)
  b.box(white,0,height/2,.042,w,height,.052)
  if(!slits){
    if(close)for(let i=-10;i<=10;i++)b.box(iron,i*w/21,height/2,.085,.059,height,.046)
    b.box(0x9d947c,0,height+.01,.084,w+.029,.043,.093)
    return
  }
  for(let i=0;i<4;i++){
    const x=(i-1.5)*w/4
    b.box(0x4c5954,x,1.305,.083,w/4-.066,1.335,.032)
    if(close)for(let k=-6;k<=6;k++)b.box(iron,x,1.305+k*.101,.109,w/4-.048,.018,.035)
    b.box(iron,x-w/8,.324,.085,.017,.646,.017)
  }
  b.box(0x6a6859,-.068,1.06,.155,.055,.21,.084)
}

export function jkHome(batch:Batch,ground:Ground,id:number,close:boolean){
  const at=(x:number,z:number,yaw=0)=>batch.at(...point(x,z),f.yaw+yaw)
  function point(x:number,z:number):[number,number,number]{
    const [u,v]=f.world(x,z)
    return [u,ground(u,v),v]
  }
  if(id===10379){
    const p=at(101.49,21.97,-.0247)
    p.add('wall',smoke,0,1.096,-3.074,3.579,3.272,6.221)
    p.add('wall',smoke,0,2.824,-3.074,3.57,.327,6.342,0,.095)
    p.box(white,0,2.996,-3.017,3.774,.116,6.436,0,.095)
    p.box(smoke,0,1.164,.074,3.592,2.323,.15)
    garage(p.at(.422,.069,.139),2.58,false,close)
    // Satellite dish and support above the return.
    const dish=p.at(-.569,3.206,-.846,-.897)
    dish.add('post',iron,0,-.146,.072,.04,.782,.04)
    dish.add('ball',0xc6c0af,0,.196,0,.568,.579,.071,0,0,-.462)
    dish.add('post',iron,0,.077,.177,.027,.457,.027,0,0,1.14)
    return
  }
  const p=at(108.006,22.054,-.008)
  // Retain the L-shaped rear wing under the lower tile roof.
  p.add('wall',putty,-4.111,1.258,-11.218,8.482,4.043,10.119)
  gableRoof(p,-4.046,3.206,-6.188,8.534,1.296,10.17,-1.227,true)
  p.add('wall',0xbab4a1,0,1.259,-9.663,9.427,4.236,13.97)
  gableRoof(p,0,3.231,-1.137,9.343,1.456,15.46,-.399,true)
  // The short projecting gable stands above the porch, behind the fascia.
  const peak=p.at(-.388,3.29,-.767)
  peak.add('gable',0xaead9e,0,.649,-.132,8.636,1.392,.263)
  for(const s of [-1,1]){
    peak.box(white,s*2.17,.735,0,4.603,.146,.21,0,-s*.318)
    peak.box(white,s*4.284,.234,0,.129,.574,.213)
  }
  p.add('wall',smoke,0,2.98,-1.594,9.521,.796,3.349)
  p.box(white,0,3.387,-1.533,9.89,.153,3.894)
  p.add('wall',0x565448,-1.679,1.13,-2.387,6.223,3.199,.366)
  p.box(0xa79a7b,-1.722,.264,-1.371,5.907,.194,2.752)
  p.add('window',0x4d6559,-2.756,1.556,-2.186,2.38,1.51,.052)
  p.add('wood',0x73513b,.14,1.34,-2.153,1.02,2.166,.076)
  for(const x of [-4.579,-1.428,-.932,1.085])p.add('wall',smoke,x,1.164,-1.095,.382,3.083,2.284)
  p.add('wall',smoke,2.978,1.128,-1.11,3.528,3.11,2.24)
  garage(p.at(2.919,-.013,.014),2.889,true,close)
  // Stone at the left pier widens toward the pavement.
  p.add('flagstone',0x999989,-2.812,-.044,0,3.782,.895,.173)
  p.add('flagstone',0x999989,-.114,-.078,0,2.062,.811,.171)
  p.add('flagstone',0x999989,-4.426,1.47,.033,.512,2.283,.167,0,.086)
  p.box(0x9c6c53,-2.971,.401,.071,2.613,.062,.262)
  grilles(p.at(-2.941,.426,.076),2.44,2.153,false,close)
  grilles(p.at(.071,.141,.086),1.591,2.442,true,close)
  p.box(white,.157,.086,.158,1.154,.116,.424)
  p.add('post',iron,-1.164,1.319,.009,.067,2.641,.068)
  p.letters('89',iron,-.924,1.113,.126,.219,.166)
  if(close)for(let i=0;i<5;i++)peak.add('ring',iron,.687+.036*i,.394,.289,.711,.703,.37,.46,i*.628)
}

export function courtyard(b:Batch,walls:Walls,ground:Ground){
  const [x,z]=f.world(...streetTreeJK)
  clippedTree(b.at(x,ground(x,z),z),8.864,9.72,138,true)
  const base=ground(...f.world(98,21.84))
  for(let i=1;i<courtWallJK.length;i++){
    const [x,z]=f.world(...courtWallJK[i-1]),[u,v]=f.world(...courtWallJK[i])
    const w=Math.hypot(x-u,z-v),angle=Math.atan2(z-v,u-x)
    const at=b.at((x+u)/2,base,(v+z)/2,angle)
    const h=2.167+(i<4?.307:i===4?.122:0)
    walls.add((x+u)/2,(v+z)/2,w+.026,.218,angle)
    if(i===1||i===3){
      const floor=ground((x+u)/2,(v+z)/2)-base+.079
      const height=2.112-floor
      at.box(iron,0,floor+height/2,.024,w,height,.067)
      const n=i===1?5:26
      for(let k=0;k<n;k++)at.box(white,((k+.5)/n-.5)*w,floor+height/2,.059,w/n-.029,height,.044)
      if(i===1){
        at.box(white,0,1.162,.074,w,.071,.063)
        at.add('wall',smoke,0,2.31,0,w,.387,.219)
      }else at.box(iron,0,1.035,.085,.024,height,.032)
      at.add('wall',smoke,0,floor-.244,0,w,.519,.281)
    }else{
      at.add('wall',smoke,0,h/2-.247,0,w+.032,h+.494,.219)
      if(i===6){
        at.add('wall',0x665e55,0,.893,.115,w,1.247,.023)
        at.add('wall',smoke,0,.846,.133,w,1.178,.031)
        at.add('wall',smoke,0,1.856,.16,w,.718,.129)
      }
    }
    if(i<=5||i===7)at.add('wall',smoke,-w/2,h/2-.166,0,.159,h+.337,.322)
  }
}
