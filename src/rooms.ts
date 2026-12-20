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

// Narrow ribs span the nave at the same stations as the piers. Leave
// the semicircular end to the separate blue half-dome.
function vault(b:Batch,r:number){
  const y=10.338,rise=2.472,angle=pi/32
  for(let i=0;i<32;i++){
    const a=i*angle,c=(i+1)*angle
    const dx=r*(Math.cos(c)-Math.cos(a)),dy=rise*(Math.sin(c)-Math.sin(a))
    const x=r*Math.cos(a)+dx/2,h=y+rise*Math.sin(a)+dy/2
    const roll=Math.atan2(dy,dx),w=Math.hypot(dx,dy)+.017
    b.box(0xffe8c1,x,h,2.912,w,.16,36.113,0,roll)
    for(let j=0;j<=7;j++){
      const z=westEnd+j*bay
      b.box(j%2?0x84ac9d:0xd6916c,x*.989,h-.112,z,w,.19,.259,0,roll)
      b.box(gold,x*.984,h-.182,z,w,.076,.08,0,roll)
    }
  }
  for(const s of sides){
    b.box(0xd6916c,s*(r-.1),y,2.956,.342,.151,36.109)
    b.box(gold,s*(r-.099),y-.146,2.956,.381,.124,36.109)
  }
  b.add('vault',0xffdac2,0,8.172,-15.312,10.286,4.428,.361)
}

function altar(b:Batch,large:boolean){
  for(let j=0;j<5;j++){
    const h=.152*(j+1),z=-11.1-j*.4
    b.add('marble',large?0xfff5de:0x514b46,0,h/2,z,13-j*.22,h,.44)
    if(!large)b.box(0x9b2834,0,h+.012,z,2.47,.035,.439)
  }
  b.add('marble',cream,0,.38,-16.9,large?14.72:16.9,.76,8.16)
  const rear=b.at(0,.76,-19.3)
  if(!large)retabulo(rear)
  const altar=b.at(0,.76,-14.37)
  if(large){
    altar.add('wood',0x78412e,0,.631,0,3.639,1.262,1.36)
    altar.add('marble',cream,0,.181,0,3.861,.115,1.435)
    for(let j=-3;j<=3;j++){
      const tile=altar.at(j*.483,.624,.686)
      tile.box(gold,0,0,0,.432,.672,.081)
      tile.add('wood',oak,0,0,.053,.366,.597,.044)
      tile.add('ring',gold,0,0,.102,.29,.351,.33)
      tile.add('blade',gold,0,0,.112,.146,.163,.054)
    }
    altar.box(0xfffef4,0,1.151,.766,4.026,.334,.043)
    for(let i=-13;i<=13;i++)
      altar.add('ring',cream,i*.148,.977,.772,.164,.168,.572)
    altar.box(0xfffef4,0,1.402,0,4.053,.046,1.581)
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
    if(large)continue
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
    vault(b,column)
    for(const z of [-9,1,11]){
      b.add('brass',gold,0,12.503,z,.062,.427,.062)
      b.add('ring',gold,0,12.371,z,.832,.828,1.041,0,0,pi/2)
      b.add('globe',0xfff4c5,0,12.223,z,.312,.281,.312)
    }
    b.add('aisle',0xffffff,0,.018,5.3,2.272,32.26,1,0,0,-pi/2)
    for(const k of sides)b.add('wood',0x956250,k*3.022,-.021,4.284,3.775,.063,27.002)
    for(const k of sides)b.add('mosaic',0xffffff,k*5.36,.014,5.28,1.12,30.13,1,0,0,-pi/2)
  }
  altar(b,large)
  block(0,-14.75,4.44,2.28)
  block(0,-19.32,12.04,4.53)
  for(const s of sides){
    block(s*3.1,-15.17,1.48,.37)
    if(large){
      block(s*8.39,-10.533,5.458,1.062)
      block(s*4.84,-14.07,.872,6.138)
      block(s*6.121,-11.196,2.176,.453)
      block(s*6.736,18.459,1.998,.788)
      b.add('marble',cream,s*8.841,.132,-10.533,4.556,.264,1.062)
      b.add('wall',0xeecca1,s*8.364,3.33,-11.023,5.848,6.662,.172)
      continue
    }
    block(s*(hw+6.5)*.5,-12.1,hw-6.5,2.31)
    b.add('marble',cream,s*(hw+6.5)*.5,.58,-12.13,hw-6.5,1.16,2.4)
  }
}

function basilicaAisles(b:Batch,block:ReturnType<typeof barrier>,column:number){
  const jade=0x7fb89d,wheat=0xffc591
  for(const s of sides){
    b.add('wall',0xf4f1db,s*5.34,9.806,0,.31,6.468,42)
    block(s*towerX,20,2.412,2.875)
    // Each bay meets its own pair of lights. The marble pilasters
    // above the statues catch the ends of the ribs across the nave.
    for(let j=0;j<=7;j++){
      const x=s*column,z=westEnd+j*bay,y=3.98
      const shaft=b.at(x,0,z,-s*pi/2)
      block(x,z,.943,.939)
      shaft.add('shade',0x27170d,0,.035,0,2.43,1,2.5)
      shaft.add('marble',0x93949b,0,y*.5,0,.687,y,1.009)
      shaft.add('marble',0xa9aaa3,0,5.253,0,.488,2.696,.881)
      for(const k of sides){
        const next=j+(k===s?0:1)
        shaft.add('marble',next%2?wheat:jade,k*.384,y*.5,0,.261,y,.878)
      }
      for(const [h,d,c] of [[.168,1.044,oak],[.336,.974,cream],[y-.152,.984,oak],[y,1.037,0xe3ad7e]])
        shaft.box(c,0,h,0,d,h===.168?.333:.139,d)
      shaft.add('marblePost',wheat,0,8.069,.264,.653,4.273,.648)
      shaft.add('ball',0xce9d66,0,5.966,.258,.564,.599,.539)
      for(const [h,d,c] of [[5.913,.608,gold],[6.126,.682,cream],[9.933,.696,gold],[10.044,.788,oak]])
        shaft.add('post',c,0,h,.242,d,.162,d)
      shaft.box(gold,0,10.147,.288,.818,.111,.811)
      if(j===7)continue
      const arch=b.at(x,0,z+bay/2,-s*pi/2)
      const hue=j%2?0xfac79e:0x97c4af,edge=j%2?0xb3684c:0x537e7e
      const span=bay-.974
      arch.add('vault',hue,0,y,0,span,2.483,.81)
      for(const k of sides)arch.box(hue,k*(span/2+.237),5.264,0,.492,2.438,.766)
      arch.add('wall',hue,0,6.589,.128,bay,.278,.574)
      for(const k of sides){
        arch.add('arch',edge,0,y,k*.412,span/.92+.377,5.645,1.239)
        arch.add('arch',cream,0,y,k*.442,span/.92+.053,5.368,1.112)
        arch.add('arch',gold,0,y,k*.465,span/.92,5.383,.456)
        arch.box(edge,0,6.784,k*.291,bay,.148,.452)
        arch.box(gold,0,6.869,k*.308,bay,.046,.477)
      }
      arch.box(hue,0,8.487,.168,bay,3.087,.021)
      for(const k of sides){
        const tile=arch.at(k*1.503,6.161,.447)
        for(let n=0;n<6;n++){
          const a=n*pi/3
          tile.add('blade',n%2?jade:edge,.165*Math.cos(a),.165*Math.sin(a),0,.328,.138,.059,0,a)
        }
        tile.add('gilding',gold,0,0,.042,.11,.11,.064)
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
