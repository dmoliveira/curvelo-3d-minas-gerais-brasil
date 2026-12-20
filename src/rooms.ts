import * as T from 'three'
import {Batch,clamp,pi,Walls} from './kit'
import {base,bay,basilicaApproach,entranceSteps,front,halfNave,portals,rearWest,towerX,westEnd} from './basilicaPlan'
import {basilicaSides} from './basilicaSides'
import {parishAisles} from './matrizNave'
import {churchFloor} from './matrizPlan'
import {retabulo} from './retabulo'
import {matrizEntry,matrizDoorsInside} from './matriz'
import {basilicaFrame,matrizFrame} from './placement'

type Frame=typeof basilicaFrame
export type Room={
  name:string,frame:Frame,width:number,front:number,back:number,
  floor:number,door:number,lightHeight:number,church?:boolean,sanctuary?:number,octagonal?:boolean
  stairs?:{width:number,run:number,landing:number}
}
export const churches:Room[]=[
  {name:'Basílica de São Geraldo',frame:basilicaFrame,width:2*halfNave,front,back:-21,floor:base,door:0,lightHeight:6.5,church:true,stairs:{width:halfNave*2,run:entranceSteps.run,landing:0}},
  {name:'Matriz de Santo Antônio',frame:matrizFrame,width:18,front:21.3,back:-21,floor:churchFloor,door:0,lightHeight:5.5,church:true,stairs:{width:3.63,run:.799,landing:.117}}
]

export function inside(rooms:Room[],x:number,z:number){
  for(const room of rooms){
    const [u,v]=room.frame.local(x,z)
    if(room.frame===basilicaFrame&&v<westEnd&&(u<rearWest||u>10.46))continue
    if(room.octagonal&&Math.abs(u)+Math.abs(v-room.back/2)>room.width/Math.SQRT2)continue
    if(Math.abs(u)<room.width/2&&v>room.back&&v<room.front)return room
  }
}
export function approach(rooms:Room[],x:number,z:number){
  for(const room of rooms){
    if(!room.stairs)continue
    const {width,run,landing}=room.stairs
    const [u,v]=room.frame.local(x,z)
    if(room.frame===basilicaFrame){
      const rise=basilicaApproach(u,v)
      if(rise>0)return rise
      continue
    }
    if(Math.abs(u-room.door)<width/2&&v>=room.front&&v<room.front+run+landing)
      return room.floor*clamp(1-(v-room.front-landing)/run,0,1)
  }
  return 0
}
export function roomFloor(room:Room,x:number,z:number){
  const [u,v]=room.frame.local(x,z)
  return room.floor+(room.church?clamp((-v-(room.sanctuary??10.9))*.38,0,.76)*clamp((room.sanctuary?room.width/2:8.65)-Math.abs(u),0,1):0)
}
export function furnishLights(room:Room,lamps:T.PointLight[],floor:number){
  const span=room.front-room.back
  lamps.forEach((lamp,i)=>{
    const [x,z]=room.frame.world(room.church?0:(i%2?-.165:.165)*room.width,room.back+span*[.19,.48,.817][i])
    lamp.position.set(x,floor+room.floor+room.lightHeight,z)
    lamp.distance=room.church?24:15
    lamp.color.set(i===1?0xfff0db:0xffd7a0)
    lamp.intensity=room===churches[1]?(i===0?98:66):room.church?(i===0?137:97):21
  })
}
export function barrier(walls:Walls,frame:Frame){
  return (x:number,z:number,w:number,d:number,yaw=0)=>walls.add(...frame.world(x,z),w,d,frame.yaw+yaw)
}

const cream=0xfff2d6,gold=0xcb9348,oak=0x98634b,sides=[-1,1]
// A real break in the wall keeps camera, light, and collision geometry in sync.
export function opening(b:Batch,x:number,z:number,w:number,h:number,gap:number,lintel:number,color:number,depth=.34,offset=0){
  for(const s of sides)b.add('wall',color,x+offset/2+s*(w+gap)*.25,h/2,z,(w-gap)/2-s*offset,h,depth)
  b.add('wall',color,x+offset,(h+lintel)/2,z,gap+.01,h-lintel,depth)
}

function chandelier(b:Batch,z:number,top:number){
  const y=top-3.84
  b.add('brass',gold,0,(top+y)/2,z,.044,top-y,.044)
  b.add('brass',gold,0,y+.43,z,.14,1.32,.14)
  for(const [r,h] of [[1.56,.05],[.79,.77],[.28,1.24]]){
    b.add('ring',gold,0,y+h,z,r,r,1,0,0,pi/2)
    if(r<.4)continue
    for(let i=0;i<8;i++){
      const arm=b.at(0,y+h,z,i*pi/4)
      arm.add('brass',gold,0,.04,.25,.049,.049,.52)
      arm.add('post',gold,0,.07,r*.47,.1,.31,.1)
      arm.add('flame',0xffe6be,0,.3,r*.47,.185,.29,.185)
      arm.add('gilding',gold,0,-.14,r*.47,.08,.25,.08)
    }
  }
  b.add('gilding',gold,0,y-.15,z,.33,.43,.33)
}

// A longitudinal barrel vault built in strips. Transverse ribs share its curve.
function vault(b:Batch,r:number,y:number,rise:number,color:number){
  const angle=pi/24
  for(let i=0;i<24;i++){
    const a=i*angle,c=(i+1)*angle
    const dx=r*(Math.cos(c)-Math.cos(a)),dy=rise*(Math.sin(c)-Math.sin(a))
    const x=r*Math.cos(a)+dx/2,h=y+rise*Math.sin(a)+dy/2
    const roll=Math.atan2(dy,dx),w=Math.hypot(dx,dy)+.017
    b.box(color,x,h,0,w,.16,41.89,0,roll)
    for(let j=-3;j<=3;j++)b.box(0xe4ceac,x*.992,h-.13,j*6,w,.22,.26,0,roll)
  }
  for(const s of sides)for(const [off,dy] of [[.12,0],[.24,-.21],[.08,-.44]])
    b.box(dy===-.21?gold:cream,s*(r-off),y+dy,0,.43,.2,41.9)
}

function altar(b:Batch,large:boolean){
  for(let j=0;j<5;j++){
    const h=.152*(j+1),z=-11.1-j*.4
    b.add('marble',large?0xfff5de:0x514b46,0,h/2,z,13-j*.22,h,.44)
    b.box(0x9b2834,0,h+.012,z,2.47,.035,.439)
  }
  b.add('marble',cream,0,.38,-16.9,large?14.72:16.9,.76,8.16)
  const rear=b.at(0,.76,-19.3)
  if(large)basilicaAltarpiece(rear)
  else retabulo(rear)
  const altar=b.at(0,.76,-14.37)
  if(large){
    altar.add('marble',cream,0,.62,0,3.64,1.25,1.36)
    altar.box(0x789985,0,.88,.75,1.11,.94,.13)
    altar.add('brass',gold,0,.9,.83,.06,.63,.05)
    altar.add('brass',gold,0,1.02,.83,.36,.064,.05)
  }else{
    altar.add('marble',0xfffaf5,0,.6,0,2.34,1.13,1.044)
    for(const [w,h,y,z,c] of [[3.97,.113,.077,.011,cream],[2.26,.946,.642,.521,gold],[2.17,.873,.642,.553,cream],[4.01,.076,1.16,0,gold]])
      altar.box(c,0,y,z,w,h,z>0?.06:1.387)
    for(const s of sides){
      for(const k of [1.331,1.714]){
        altar.add('marblePost',cream,s*k,.622,.418,.251,1.122,.251)
        for(const y of [.111,.205,1.013,1.112])altar.add('post',gold,s*k,y,.418,.32,.073,.32)
      }
      for(let j=0;j<3;j++)altar.add('arch',gold,s*(.313+j*.33),.722,.617,.311,.445,.55)
      altar.box(gold,s*.946,.616,.616,.042,.613,.044)
    }
    altar.add('disk',gold,0,.63,.61,.56,.56,1)
    altar.add('ring',cream,0,.63,.62,.411,.411,1)
    for(let i=0;i<8;i++)altar.add('blade',0xfff7cd,0,.63,.638,.047,.364,.036,0,i*pi/8)
    altar.box(0xffffff,0,1.182,.726,4.01,.226,.052)
    for(let i=-10;i<=10;i++)altar.add('ring',cream,i*.189,1.078,.732,.183,.115,.33)
  }
  altar.box(0xfff5e2,0,1.31,0,4.03,.18,1.56)
  for(const s of sides){
    for(let j=0;j<4;j++){
      const x=s*(2.55+j*.37),y=1.23+j*.13
      altar.add('post',gold,x,y*.5,-.79,.088,y,.088)
      altar.add('post',cream,x,y+.26,-.79,.125,.52,.125)
      altar.add('flame',0xffab43,x,y+.61,-.79,.098,.22,.098)
    }
    for(let i=0;i<21;i++){
      const v=i*2.4,r=.55*Math.sqrt(i/21)
      rear.add('ball',[0xb16895,0xfff5ea,0xd387b9,0x58764a][i%4],s*1.94+Math.cos(v)*r,1.54+Math.sin(v)*r,1.44,.29,.26,.27)
    }
  }
}

export function pew(b:Batch,w:number){
  b.add('wood',oak,0,.48,0,w,.1,.48)
  b.add('wood',oak,0,.76,.21,w,.61,.083,0,0,.114)
  b.add('wood',0xc38552,0,1.07,.25,w+.07,.088,.153)
  b.add('wood',oak,0,.29,.4,w-.14,.065,.19)
  b.add('shade',0x2b1610,0,.048,.08,w*1.37,1,1.32)
  for(const k of sides){
    const x=k*(w*.5-.055)
    b.add('wood',oak,x,.35,0,.112,.72,.62)
    b.add('wood',oak,x,.72,0,.159,.095,.66)
    b.add('wood',oak,x,.078,0,.161,.149,.75)
    b.add('gilding',gold,x,.85,.262,.061,.059,.061)
  }
}

export function nave(batch:Batch,walls:Walls,room:Room){
  const large=room===churches[0],hw=room.width/2,floor=room.floor
  const block=barrier(walls,room.frame)
  const b=batch.at(0,floor,0)
  const wall=large?0xf4f1db:0xfff8ea
  const column=5.33
  const high=large?7:9.533
  if(large){
    const east=10.462,x=(east+rearWest)/2,w=east-rearWest
    b.add('marble',0xfff6ea,0,-.1,(westEnd+front)/2,hw*2,.2,front-westEnd)
    b.add('marble',0xfff6ea,x,-.1,(westEnd-21)/2,w,.2,westEnd+21)
    b.add('wall',wall,x,high/2,-20.86,w,high,.34)
    block(x,-20.86,w,.36)
    for(const side of [rearWest,east]){
      const u=side-Math.sign(side)*.17
      b.add('wall',wall,u,(high-floor)/2,(westEnd-21)/2,.34,high+floor+.25,21+westEnd)
      block(u,(westEnd-21)/2,.34,21+westEnd)
    }
  }else{
    b.add('marble',0xfff6ea,0,-.1,0,hw*2,.2,42.6)
    b.add('wall',wall,0,high/2,-20.86,12.473,high,.34)
    block(0,-20.86,hw*2,.36)
  }
  if(large){
    for(const z of [-20.85,20.85])b.add('wall',wall,0,10,z,11,6.13,.31)
    for(const {x,width,gap,lintel} of portals){
      opening(batch,x,20.91,width,8.123,gap,lintel,wall)
      for(const k of sides){
        block(x+k*(width+gap)/4,21.06,(width-gap)/2,.78)
        block(x+k*(gap/2+.051),20.655-gap/4,.132,gap/2)
      }
    }
  }else{
    const {gap,lintel}=matrizEntry
    opening(batch,0,20.91,18,10,gap,lintel,wall)
    matrizDoorsInside(batch.at(0,0,20.726,pi))
    // Thin whitewashed central panel between the two cream towers.
    for(const k of sides)batch.box(0xfffaef,k*(11+gap)/4,5,21.097,(11-gap)/2,10,.032)
    batch.box(0xfffaef,0,(10+lintel)/2,21.097,gap,10-lintel,.032)
    for(const k of sides)block(k*(18+gap)/4,21,(18-gap)/2,.52)
  }
  if(!large){
    parishAisles(batch,block)
    for(const s of sides){
      block(s*7,19,3.98,5.22)
      // Two open cross aisles and the central stone passage.
      for(let j=0;j<15;j++){
        const z=j===0?16.217:j<=12?12.109-(j-1)*1.456:-7.992-(j-13)*1.458
        const x=s*3.014
        pew(b.at(x,0,z),3.173)
        block(x,z+.08,3.211,.694)
      }
    }
    for(const z of [-11.69,1.137,12.071])chandelier(b,z,z<0?9.722:10.285)
  }else{
    basilicaSides(batch,block)
    basilicaAisles(b,block,column)
    vault(b,column,9.92,2.84,0xc9ddd7)
    for(const z of [-9,1,11])chandelier(b,z,12.52)
    b.add('mosaic',0xffffff,0,.014,5.3,2.61,32.26,1,0,0,-pi/2)
    for(const k of sides)b.add('mosaic',0xffffff,k*5.36,.014,5.28,1.12,30.13,1,0,0,-pi/2)
  }
  altar(b,large)
  block(0,-14.75,4.44,2.28)
  block(0,-19.32,12.04,4.53)
  for(const s of sides){
    block(s*3.1,-15.17,1.48,.37)
    if(large){
      block(s*8.841,-10.533,4.556,1.062)
      b.add('marble',cream,s*8.841,.58,-10.533,4.556,1.16,1.062)
      continue
    }
    block(s*(hw+6.5)*.5,-12.1,hw-6.5,2.31)
    b.add('marble',cream,s*(hw+6.5)*.5,.58,-12.13,hw-6.5,1.16,2.4)
  }
}

function basilicaAisles(b:Batch,block:ReturnType<typeof barrier>,column:number){
  const trim=0x72947e
  const piers=[-18.016,...Array.from({length:8},(_,j)=>westEnd+bay*j)]
  for(const s of sides){
    b.add('wall',0xf4f1db,s*5.34,9.7,0,.31,6.68,42)
    block(s*towerX,20,2.412,2.875)
    // Centre every arch over the paired lights or the portal it serves.
    // The earlier 6 m spacing put the columns in the way of both doors.
    for(const [j,z] of piers.entries()){
      const x=s*column,y=4.45
      const shaft=b.at(x,0,z)
      block(x,z,.9,.9)
      shaft.add('shade',0x27170d,0,.035,0,2.43,1,2.5)
      shaft.add('marblePost',0xbad4af,0,y/2,0,.69,y,.69)
      for(const [h,d,c] of [[.21,1.07,trim],[.48,.97,cream],[.68,.88,trim],[y-.24,.88,trim],[y,.99,cream],[y+.18,1.12,gold]]){
        shaft.add('post',c,0,h,0,d,h===.21?.42:.17,d)
      }
      shaft.box(cream,0,y+.47,0,1.04,.47,1.07)
      shaft.add('wood',oak,-s*.46,2.81,0,.12,1.44,.73)
      shaft.add('brass',gold,-s*.539,2.79,0,.068,.89,.07)
      shaft.add('brass',gold,-s*.54,2.96,0,.07,.061,.49)
      if(j+1===piers.length)continue
      const width=piers[j+1]-z
      const arch=b.at(x,0,z+width/2,pi/2)
      arch.add('arch',trim,0,y+.28,0,width+.14,4.54,1.39)
      arch.add('arch',cream,0,y+.28,.02,width-.24,4.1,1.11)
      const r=width*.5-.211
      for(let a=0;a<12;a++){
        const angle=(a+.5)*pi/12,c=Math.cos(angle),sn=Math.sin(angle)
        const len=Math.hypot(r*sn,2.04*c)*pi/12
        arch.box(a%2?0xe7d4b7:cream,c*r,y+.34+sn*2.04,0,len+.028,.33,.72,0,Math.atan2(-2.04*c,r*sn))
      }
    }
    // Leave a clear walk from the top of the ramp and either side of
    // the stair handrail through to the central band of hydraulic tile.
    for(const z of [16.711,15.066,13.937,11.14,9.525,7.908,6.287,4.664,3.039,1.413,-2.037,-3.654,-5.282,-6.914,-8.534]){
      pew(b.at(3.06*s,0,z),3.19);block(s*3.06,z+.08,3.21,.69)
      if(z<14&&z> -8){
        pew(b.at(s*7.44,0,z),2.46);block(s*7.44,z+.08,2.48,.69)
      }
    }
  }
}

function basilicaAltarpiece(rear:Batch){
  const trim=0x789985
  rear.box(0xf6edd9,0,3.92,0,11.72,7.84,.43)
  rear.add('disk',trim,0,5.14,.25,4.96,4.92,1)
  rear.box(trim,0,2.57,.25,4.96,5.15,.09)
  for(const r of [5.22,5.67,6.03]){
    rear.add('arch',r===5.67?cream:gold,0,5.14,.39,r,r,.75)
    for(const k of sides)rear.box(r===5.67?cream:gold,k*r*.46,2.56,.35,.15,5.13,.21)
  }
  for(const s of sides){
    for(let n=0;n<3;n++){
      const x=s*(3.23+n*.98),height=6.18-.35*n
      rear.add('marblePost',0xfffff9,x,height/2,.61,.6,height,.6)
      for(const end of [0,height-.14])for(let j=0;j<4;j++)
        rear.add('post',j%2===0?gold:cream,x,end+.11*j,.61,.97-.08*j,.125,.97-.08*j)
      for(let i=-2;i<=2;i++)rear.add('gilding',gold,x+.138*i,height+.26,.96,.116,.32,.14,0,-.14*i)
      for(const y of [1.2,3.1,5])rear.add('gilding',gold,x,y,.935,.13,.23,.12)
    }
    for(let j=0;j<3;j++)rear.box(j===1?gold:cream,s*4.27,6.83+j*.19,.53,3.68,.22,1.26,0,-s*.077)
    for(let i=0;i<2;i++){
      rear.add('ring',gold,s*(3+i*1.53),7.49-i*.09,.72,.9,.84,1)
      rear.add('blade',trim,s*(3+i*1.53),7.47-i*.09,.73,.35,.51,.25)
    }
    rear.add('arch',gold,s*3.19,7.3,.51,1.66,1.55,.7)
  }
  // Gilded rays behind the carved cross.
  for(let i=0;i<48;i++){
    const a=i*pi/24
    rear.add('brass',i%2?0xd5a35a:0xf9d585,Math.sin(a)*1.4,4.6+Math.cos(a)*1.49,.44,
      .052,i%2?1.55:1.18,.061,0,-a)
  }
  rear.add('disk',0xf7cf78,0,4.6,.49,1.78,1.78,1)
  rear.add('ring',gold,0,4.6,.54,1.9,1.9,.92)
  for(const [w,h,d,c] of [[.29,4.43,.65,0x623423],[.13,4.29,.79,gold]]){
    rear.box(c,0,4.03,d,w,h,.2)
    rear.box(c,0,4.67,d,2.51,w,.2)
  }
  for(let i=0;i<3;i++)rear.add('marble',cream,0,.23+i*.45,1.09,7.7-i*1.25,.47,2.2-i*.54)
  rear.add('brass',gold,0,1.91,1.08,1.22,1.25,.88)
  rear.add('arch',gold,0,2.49,1.4,1.3,.93,.7)
}
