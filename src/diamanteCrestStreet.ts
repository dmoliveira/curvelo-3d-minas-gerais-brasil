import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import type {Surface} from './surface'
import {davi} from './miltonPlan'
import {centimetres,homeRise} from './miltonWalk'
import {upper} from './diamantePlan'
import {lowerPoles} from './diamanteRowPlan'
import {westPoles} from './indaiaWestPlan'
import {bin187,crestPole,crestRight,crestStreet,crestWalk,deadEndSign,parkedTruck,sideBasket} from './diamanteCrestPlan'
import {markings,powerLine} from './pedroStreet'
import {span} from './streetEdge'
import {pickup} from './motor'

const pi=Math.PI

function endSign(p:Batch){
  // The diamond faces Diamante on the back of the stop plate.
  // The PARE face is visible from the side street.
  const sign=p.at(0,2.579,-.039,pi)
  for(const [size,tint,z] of [[.622,0x373735,0],[.603,0xf3a761,.022],[.543,0x373735,.033],[.51,0xffbd7c,.046]])
    sign.box(tint,0,0,z,size,size,.035,0,pi/4)
  for(const [i,line] of (['RUA','SEM','SAÍDA'] as const).entries())
    sign.letters(line,0x252321,0,.142-i*.139,.067,i===2?.295:.216,.108)
}

export function basket(p:Batch,light:boolean){
  const tint=light?0xc1c2bf:0x434844
  p.add('post',tint,0,.501,0,.077,1.074,.078)
  for(let j=0;j<4;j++){
    const d=.359+j*.076
    p.add('ring',tint,0,.838+j*.076,0,d,d,.046,0,0,pi/2)
  }
  for(let i=0;i<12;i++)
    p.add('post',tint,.212*Math.sin(i*pi/6),.974,.212*Math.cos(i*pi/6),.019,.356,.017,i*pi/6,0,-.391)
}

function drivewayKerb(b:Batch,g:Ground,foot:Ground){
  // The road edge follows the slope. Local drops at the three
  // garages change the vertical face without breaking the kerb line.
  for(let i=1;i<crestRight.length;i++){
    const [left,start]=crestRight[i-1],[right,finish]=crestRight[i]
    span(b,g,upper(crestRight[i-1]),upper(crestRight[i]),.784,(p,w,r,j,n)=>{
      const t=(j+.5)/n
      const a=left+(right-left)*t,c=start+(finish-start)*t
      const [x,z]=davi.world(a,c)
      const drive=c<126.56&&(a> -88.07&&a< -84.184||a> -79.65&&a< -75.514||a> -64.861&&a< -60.44)
      const h=drive?.081:Math.max(.127,foot(x,z)-g(x,z)+.054)
      p.box(j%4?0xe9e4d6:0xc7bfaf,0,h/2-.036,0,w-.009,h+.042,.157,0,r)
      p.box(0x8b8174,0,.019,.124,w+.017,.038,.184,0,r)
    })
  }
}

function plant(p:Batch,h:number,r:number){
  p.add('trunk',0x8a6755,0,h/2,0,.051,h,.058)
  for(let j=0;j<15;j++){
    const a=j*2.39+r
    const tint=[0x836035,0x9d673d,0x6e733a,0x964c3c][(j+r)%4]
    p.add('blade',tint,.159*Math.cos(a),h*(.738+j*.019),.152*Math.sin(a),.04,.448,.062,-a,-.719)
  }
  for(let j=0;j<4;j++)p.add('tuft',0x7b8a37,0,.016,0,.34,h*.279,.318,j*2.39)
}

export function diamanteCrest(b:Batch,walls:Walls,g:Ground,road:Surface,cement:Surface,lawn:Surface,
  lights:Pair[],detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  const at=(pt:Pair)=>{
    const [x,z]=upper(pt)
    return b.at(x,foot(x,z)+.033,z,davi.yaw)
  }
  road.patch(crestStreet.map(centimetres),g,.035,1.18)
  cement.patch(crestWalk.map(centimetres),foot,.028,.349)
  for(const [start,end] of [[-75.75,-71.42],[-67.74,-64.671]]){
    const edge=start< -70?128.08:128.061
    const bed:Pair[]=[[start,edge-.481],[end,edge-.373],[end,edge],[start,edge]]
    lawn.patch(bed.map(upper).map(centimetres),foot,.049,.47)
  }
  drivewayKerb(b,g,foot)
  const poles:[number,number,number][]=[lowerPoles[1],westPoles[2],crestPole].map(p=>[...upper(p),davi.yaw+pi/2])
  powerLine(b,walls,g,poles,[[0,2],[2,1]],2)
  const [x,z]=upper(crestPole)
  const pole=b.at(x,g(x,z),z,davi.yaw+pi)
  pole.add('post',0x6c6965,0,7.864,1.283,.077,3.16,.08,0,0,1.039)
  pole.box(0x706f6c,0,8.654,2.681,.338,.138,.744)
  pole.add('light',0xffebc6,0,8.605,2.679,.301,.087,.69)
  lights.push([x,z])
  if(detail){
    pole.box(0x514d45,0,6.57,-.125,.425,.666,.299)
    for(let j=0;j<4;j++)pole.add('ring',0x383734,-.158,6.634+j*.031,-.266,.683,.675,.061,.802)
  }
  endSign(at(deadEndSign))
  basket(at(bin187),false)
  basket(at(sideBasket),true)
  const [u,v]=upper(parkedTruck)
  const truck=b.at(u,g(u,v)+.053,v,davi.yaw+pi/2)
  const slope=(g(...davi.world(parkedTruck[0]+2,parkedTruck[1]))-g(...davi.world(parkedTruck[0]-2,parkedTruck[1])))/4
  truck.transform.multiply(new Matrix4().makeRotationX(-Math.atan(slope)))
  pickup(truck,0x36373c,true)
  if(!detail)return
  plant(at([-74.868,127.764]),.87,0)
  plant(at([-71.932,127.741]),1.079,2)
  for(const [i,a] of [-67.068,-66.832,-66.525].entries())plant(at([a,127.824]),.76+i*.094,i)
  const joint=markings(b,foot)
  for(const a of [-91.291,-89.386,-87.505,-86.304,-84.33,-81.687,-79.511,-75.827,-73.456,-71.381,-69.735,-67.808,-65.682,-63.504,-60.712,-59.102])
    joint(...davi.world(a,126.239),...davi.world(a,a< -75.82?127.831:a< -60.71?128.037:128.326),.017,0x877d71,.044)
  for(let c=130.316;c<159.709;c+=1.686)
    joint(...davi.world(-95.331,c),...davi.world(-92.878,c),.018,0x948b7e,.041)
  for(const a of [-84.316,-75.824])joint(...davi.world(a,126.216),...davi.world(a,127.899),.073,0x887664,.046)
}
