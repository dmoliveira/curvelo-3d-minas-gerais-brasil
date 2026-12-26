import {type Group,Matrix4} from 'three'
import type {FixedGround} from './fixedGround'
import {contriaGardenStreet} from './contriaGardenStreet'
import {marcioStreet} from './marcioStreet'
import {diamanteCrest} from './diamanteCrestStreet'
import {deadEndSign} from './diamanteCrestPlan'
import {diamanteRowStreet} from './diamanteRowStreet'
import {contriaStop} from './diamanteRowPlan'
import {crecheStreet} from './crecheStreet'
import {schoolPoles} from './crechePlan'
import {playground} from './playground'
import {parkingBays} from './largoBays'
import {apronPoles,exitStop} from './largoApron'
import {bridgePole} from './bridgePlan'
import {streamBridge} from './bridge'
import {pasture} from './pasture'
import {policenaStreet} from './policena'
import {policenaPosts} from './policenaPlan'
import {fieldPoles,cornerPost} from './fieldPlan'
import {endStreet} from './daviEnd'
import {endPoles} from './daviEndPlan'
import {churchStreet} from './somStreet'
import {somPole} from './somPlan'
import {contriaStreet} from './contria'
import {largoStreet} from './largoStreet'
import {oddStreet} from './largoYards'
import {artPole,largo,shopPole,stopPole} from './largoPlan'
import {indaiaWest} from './indaiaWestStreet'
import {westPoles} from './indaiaWestPlan'
import {diamanteStreet} from './diamanteStreet'
import {upper,upperStop} from './diamantePlan'
import {indaiaStreet} from './indaiaStreet'
import {brickPole} from './indaiaPlan'
import {arenaStreet} from './arenaStreet'
import {clubPole,sideStop} from './arenaPlan'
import {carWash} from './carWash'
import {washPoles,washSign} from './washPlan'
import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {milton,davi,homes} from './miltonPlan'
import {centimetres,fencedLots,forkApron,forkWalk,homeCars,homeKerb,homePoles,homeRise,homeSigns,homeSolids,homeTrees,toWorld} from './miltonWalk'
import {gateTree,pollard} from './miltonTrees'
import {streetTree} from './streetTree'
import {markings,powerLine} from './pedroStreet'
import {car} from './motor'

const pi=Math.PI,yellow=0xefbc56,chalk=0xefe9d9

export function stop(b:Batch,mounted=false){
  if(!mounted)b.add('post',0x4d4b46,0,1.38,0,.065,2.85,.065)
  for(const [diameter,colour,z] of [[.738,0x736f6c,-.019],[.726,0xaa2724,.012],[.692,0xfff6df,.021],[.639,0xb52824,.029]])
    b.add('octagon',colour,0,2.579,z,diameter,.028,diameter,0,0,pi/2)
  b.letters('PARE',0xfffbef,0,2.571,.049,.488,.196)
}

export function stopPaint(b:Batch,ground:Ground,[x,z]:Pair,yaw:number,w=3.221){
  const dx=Math.sin(yaw),dz=Math.cos(yaw)
  const tilt=Math.atan((ground(x-dx,z-dz)-ground(x+dx,z+dz))*.5)
  const across=Math.atan((ground(x+dz,z-dx)-ground(x-dz,z+dx))*.5)
  const p=b.at(x,ground(x,z)+.072,z,yaw)
  p.transform.multiply(new Matrix4().makeRotationZ(across))
  p.transform.multiply(new Matrix4().makeRotationX(tilt-pi/2))
  p.letters('PARE',0xe4dec9,0,0,0,w,1.954)
}

function homeFront(b:Batch,ground:Ground,road:Surface,cement:Surface,detail:boolean){
  const line=homeKerb.map(toWorld)
  const foot:Ground=(x,z)=>ground(x,z)+homeRise(x,z)
  cement.patch(forkWalk.map(centimetres),foot,.002,.64)
  // Both turning movements share the same apron. Keep tar below the
  // concrete, including the narrow wedge in front of the rounded trees.
  road.patch(forkApron.map(toWorld).map(centimetres),ground,.024,1.32)
  road.grid(...milton.world(75.89,-2.562),4.52,11.841,milton.yaw,.037,ground,.289)
  if(!detail)return
  const stripe=markings(b,ground),joint=markings(b,foot)
  for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[u,v]=line[i]
    const l=Math.hypot(u-x,v-z),n=Math.ceil(l/1.125),yaw=Math.atan2(z-v,u-x)
    const at=(j:number):Pair=>[x+(u-x)*j/n,z+(v-z)*j/n]
    for(let j=0;j<n;j++){
      const [a,c]=at(j+.5),k=ground(a,c)
      const slope=ground(...at(j+1))-ground(...at(j))
      const [p]=homes.local(a,c),[r]=davi.local(a,c)
      const cut=p> -45&&p< -41||p> -31.16&&p< -24||p> -6.803&&p< -2.96||p> -2.463&&p<1.025||r>11.06&&r<14.71||
        r>34.55&&r<37.31||r>40.64&&r<45.4||r>56.08&&r<63.346
      const w=Math.hypot(l/n,slope),roll=Math.atan2(slope,l/n),part=b.at(a,k,c,yaw)
      part.box(j%3?0xd6d1c1:0xebe4db,0,cut?-.018:.047,0,w-.013,.172,.168,0,roll)
      part.box(0x877e74,0,.024,.223,w+.01,.031,.314,0,roll)
      part.box(0x514943,0,.049,.116,w,.017,.04,0,roll)
    }
  }
  for(let x=-49.5;x<5.1;x+=1.41)joint(...homes.world(x,.072),...homes.world(x,3.242+x*.017),.013,0x807669,.007)
  for(let u=0;u<84;u+=1.61)joint(...davi.world(u,.06),...davi.world(u,Math.min(1.857,2.1-u*.007)),.014,0x776e65,.01)
  for(const v of [-1,1]){
    const line=(x:number)=>milton.world(x,-.894-x*.027+v*.141)
    for(let u=-15.97;u<23;u+=2.95)stripe(...line(u),...line(u+1.118),.117,yellow,.049)
    stripe(...milton.world(24.14,-1.568+.146*v),...milton.world(117.08,-2.226+.146*v),.115,yellow,.051)
    stripe(...davi.world(8.22,5.778+.145*v),...davi.world(89.303,5.778+.145*v),.118,yellow,.05)
  }
  stripe(...davi.world(8.22,2.156),...davi.world(8.22,5.534),.224,chalk,.05)
  stopPaint(b,ground,davi.world(9.867,3.875),davi.yaw+pi/2,3.145)
  stripe(...davi.world(89.31,5.844),...davi.world(89.75,9.684),.217,chalk,.051)
  stopPaint(b,ground,davi.world(87.177,7.698),davi.yaw-pi/2,3.164)
}

export function miltonStreet(b:Batch,walls:Walls,ground:Ground,fixed:FixedGround,group:Group,lights:Pair[],near:(x:number,z:number,r:number)=>boolean){
  // Rebuilds are 48 m apart. Pick separate detail centres so the
  // northern footway keeps its fittings as the fork drops out of view.
  const detail=near(...milton.world(19,1),154)
  const park=near(...milton.world(-77.5,26),163)
  const north=near(...largo.world(134,3),134)
  const pitch=near(...milton.world(-144,-19),156)
  const bays=near(...milton.world(-158,38),151)
  if(near(...milton.world(-158,38),234)){
    fixed.draw(group,'playground',({road,cement,earth})=>{
      parkingBays(b,ground,road,cement,bays)
      playground(b,ground,cement,earth,near(...milton.world(-190.21,15.24),117))
    })
    const [x,z]=toWorld(exitStop)
    stop(b.at(x,ground(x,z)+.042,z,milton.yaw-.071))
  }
  const crossing=near(...milton.world(-222,3),123)
  if(near(...milton.world(-222,3),238))fixed.draw(group,'bridge',({road,cement})=>{
    streamBridge(b,ground,road,cement,crossing)
  })
  fixed.draw(group,'fork',({road,cement,earth,lawn})=>{
    homeFront(b,ground,road,cement,detail)
    carWash(b,ground,earth,cement,lawn,detail)
    arenaStreet(b,ground,cement,detail)
    indaiaStreet(b,ground,road,cement,earth,lawn,detail)
  })
  if(near(...davi.world(13.6,101.24),232)){
    fixed.draw(group,'diamante',({road,cement,lawn})=>{
      diamanteStreet(b,walls,ground,road,cement,lawn,lights,near(...davi.world(13,101),139))
    })
    const [ax,az]=upper(upperStop)
    stop(b.at(ax,ground(ax,az)+.138,az,davi.yaw+pi+.106))
  }
  if(near(...davi.world(-119,124),201)){
    fixed.draw(group,'diamanteRow',({road,cement,earth})=>{
      diamanteRowStreet(b,walls,ground,road,cement,earth,lights,near(...davi.world(-119,124),119))
    })
    const [x,z]=upper(contriaStop)
    stop(b.at(x,ground(x,z)+.128,z,davi.yaw+pi))
  }
  if(near(...davi.world(-98,194),212)){
    fixed.draw(group,'marcio',({road,cement,earth})=>{
      marcioStreet(b,walls,ground,road,cement,earth,lights,near(...davi.world(-98,194),128))
    })
  }
  if(near(...davi.world(-83,91),213)){
    fixed.draw(group,'contriaGarden',({road,cement})=>{
      contriaGardenStreet(b,walls,ground,road,cement,lights,near(...davi.world(-83,91),121))
    })
  }
  if(near(...davi.world(-80,126),221)){
    fixed.draw(group,'diamanteCrest',({road,cement,lawn})=>{
      diamanteCrest(b,walls,ground,road,cement,lawn,lights,near(...davi.world(-80,126),128))
    })
    const [x,z]=upper(deadEndSign)
    stop(b.at(x,ground(x,z)+homeRise(x,z)+.034,z,davi.yaw))
  }
  if(near(...davi.world(-153,89),197)){
    fixed.draw(group,'creche',({road,cement,earth})=>{
      crecheStreet(b,walls,ground,road,cement,earth,lights,near(...davi.world(-153,89),131))
    })
    const [x,z]=upper(schoolPoles[0])
    stop(b.at(x,ground(x,z)+.104,z,davi.yaw+pi/2).at(0,0,.164),true)
  }
  if(near(...davi.world(-20.4,158.6),204)){
    fixed.draw(group,'indaiaWest',({road,cement,lawn,earth})=>{
      indaiaWest(b,walls,ground,road,cement,lawn,earth,lights,near(...davi.world(-20.4,151),129))
    })
    const [x,z]=upper(westPoles[0])
    stop(b.at(x,ground(x,z)+.113,z,davi.yaw).at(0,0,.194),true)
  }
  fixed.draw(group,'largo',({road,cement,earth,lawn})=>{
    oddStreet(b,ground,cement,lawn,park)
    largoStreet(b,ground,road,earth,park)
    contriaStreet(b,ground,road,cement,lawn,park||north)
    churchStreet(b,ground,road,cement,earth,north)
    endStreet(b,ground,road,cement,earth,lawn,north)
  })
  const side=near(...milton.world(-57,-30),142)
  fixed.draw(group,'policena',({road,cement,earth,lawn})=>{
    policenaStreet(b,ground,road,cement,side)
    pasture(b,ground,earth,lawn,side)
  })
  for(const {ring} of fencedLots)walls.enclose(ring)
  homeSolids((x,z,yaw,w,d)=>walls.add(x,z,w,d,yaw))
  for(const [i,[u,v,h,d]] of homeTrees.entries()){
    const [x,z]=milton.world(u,v)
    const base=b.at(x,ground(x,z)+.113,z)
    if(i<=1)streetTree(base,h,d,107+i,true,detail)
    else if(i===3||i===4)gateTree(base.at(0,0,0,milton.yaw),h,d,i===4,detail)
    else if(i===5||i===6||i===7){
      // The three clipped crowns at the bend lean downhill. Keep the
      // sidewalk opening below them and the first trunk off the gate.
      const tree=base.at(0,0,0,milton.yaw)
      tree.transform.multiply(new Matrix4().makeShear(0,0,i===5?-.126:-.052,0,0,0))
      pollard(tree,h,d,i*8+73,detail)
    }else pollard(base,h,d,i*8+73,detail)
    if(detail){
      base.add('post',0x5c4937,0,.014,0,.794,.048,.733)
      if(i<5)base.add('tuft',0x95a457,.22,.033,-.072,.271,.254,.274)
    }
  }
  if(!detail&&!north&&!park&&!pitch&&!side&&!crossing&&!bays)return
  const poles:[number,number,number][]=[
    [...toWorld(cornerPost),milton.yaw+pi/2],
    ...homePoles.map((p):[number,number,number]=>[...toWorld(p),milton.yaw+pi/2]),
    ...washPoles.map((p,i):[number,number,number]=>[...davi.world(...p),(i>3?milton.yaw+pi:davi.yaw)+pi/2]),
    [...toWorld(clubPole),milton.yaw+pi/2],
    [...brickPole,milton.yaw-pi/2],
    [...largo.world(...shopPole),largo.yaw+pi/2],
    [...largo.world(...artPole),largo.yaw+pi/2],
    [...largo.world(...somPole),largo.yaw+pi/2],
    ...endPoles.map((p):[number,number,number]=>[...largo.world(...p),largo.yaw+pi/2]),
    ...fieldPoles.map((p):[number,number,number]=>[...toWorld(p),milton.yaw+pi/2]),
    ...policenaPosts.map((p):[number,number,number]=>[...toWorld(p),milton.yaw]),
    [...toWorld(bridgePole),milton.yaw+pi/2],
    ...apronPoles.map((p):[number,number,number]=>[...toWorld(p),milton.yaw])
  ]
  powerLine(b,walls,ground,poles,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,3],[8,9],[9,10],[10,2],[10,11],[11,12],[12,13],[13,14],[14,15],
    [0,16],[16,17],[17,18],[18,19],[19,20],[0,21],[21,22],[22,23],[20,24],[15,25],[25,26],[26,27],[28,19]])
  const [ax,az]=toWorld(policenaPosts[0])
  stop(b.at(ax,ground(ax,az),az,milton.yaw+pi).at(0,0,.159),true)
  const [px,pz]=largo.world(...shopPole)
  b.add('post',0x2861a6,px,ground(px,pz)+1.187,pz,.319,2.387,.319)
  const [tx,tz]=largo.world(...artPole)
  const sign=b.at(tx,ground(tx,tz)+.062,tz,largo.yaw+pi)
  stop(sign.at(0,0,.15))
  const [dx,dz]=largo.world(...stopPole)
  stop(b.at(dx,ground(dx,dz)+.121,dz,largo.yaw+pi/2))
  for(const [i,[x,z,yaw]] of poles.entries()){
    if(i===3||i===6)continue
    const post=b.at(x,ground(x,z),z,i>=21&&i<24||i>=25?milton.yaw+pi/2:yaw-pi/2)
    post.box(0x777875,0,7.562,-.015,.311,.203,.209)
    post.add('post',0x737574,0,8.012,1.059,.079,2.356,.079,0,0,1.186)
    post.box(0x747575,0,8.488,2.348,.302,.096,.793)
    post.add('light',0xffedcf,0,8.427,2.348,.243,.035,.588)
    lights.push([x,z])
  }
  if(!detail)return
  for(const [u,v,angle,tint] of homeCars){
    const [x,z]=milton.world(u,v),p=b.at(x,ground(x,z)+.024,z,milton.yaw+angle-pi/2)
    const du=1.3*Math.cos(angle),dv=-1.3*Math.sin(angle)
    const h=ground(...milton.world(u+du,v+dv))-ground(...milton.world(u-du,v-dv))
    p.transform.multiply(new Matrix4().makeRotationX(Math.atan2(h,2.6)))
    const cross=ground(...milton.world(u-dv,v+du))-ground(...milton.world(u+dv,v-du))
    p.transform.multiply(new Matrix4().makeRotationZ(Math.atan2(cross,2.6)))
    p.add('shade',0x24242c,0,.039,0,2.891,1,5.412)
    for(const x of [-.871,.871])for(const z of [-1.26,1.26])p.add('shade',0x24232b,x,.031,z,.637,1,.839)
    car(p,tint,false)
    if(u<0)for(const s of [-1,1])p.box(0x383939,s*.887,.49,-.149,.028,.053,1.819)
  }
  const [u,v]=toWorld(sideStop)
  stop(b.at(u,ground(u,v),v,davi.yaw))
  const [sx,sz]=davi.world(...washSign)
  stop(b.at(sx,ground(sx,sz),sz,davi.yaw-pi/2))
  for(const [i,p] of homeSigns.entries()){
    const [x,z]=toWorld(p),sign=b.at(x,ground(x,z)+.086,z,davi.yaw+pi/2)
    if(i)stop(sign)
    else{
      sign.add('post',0x45433f,0,1.429,0,.057,2.869,.057)
      sign.box(0x746f69,0,2.621,0,.561,.561,.048,0,pi/4)
      sign.box(0xe9bd36,0,2.621,-.028,.519,.519,.012,0,pi/4)
      sign.box(0x373334,0,2.582,-.038,.058,.329,.063)
      sign.box(0x373334,.072,2.641,-.038,.058,.198,.063,0,-.802)
    }
  }
}
