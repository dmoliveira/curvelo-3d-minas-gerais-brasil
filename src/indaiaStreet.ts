import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import type {Pair} from './places'
import {davi,milton} from './miltonPlan'
import {brickFence,brickKerb,cementTree,clubSide,cornerPavement,eastKerb,gateWalk,palm20,palmYard,siteWalk,siteYard} from './indaiaPlan'
import {centimetres,homeRise} from './miltonWalk'
import {kerb,span} from './streetEdge'
import {markings} from './pedroStreet'
import {streetTree} from './streetTree'
import {featherPalm} from './miltonCorner'

const pi=Math.PI
// The panels step up independently between posts. Two wooden gates
// interrupt the concrete, one on each street.
function panels(b:Batch,ground:Ground,detail:boolean){
  const shades=[0xc0b5a6,0xa39583,0x9c8872,0xbdb19f]
  for(let j=1;j<brickFence.length;j++){
    const gate=j===2||j===6
    span(b,ground,brickFence[j],brickFence[j-1],gate?3:1.885,(p,w,r,i,n)=>{
      const dx=w*Math.cos(r),dz=w*Math.sin(r)
      const h=(j<4?1.762:1.701)+.117*Math.sin((i+j)*3.272)
      const post=(s:number)=>p.add('wall',0x9f9688,s*dx/2,h/2-.068+s*dz/2,0,.119,h+.436,.188)
      post(-1)
      if(i===n-1)post(1)
      if(gate){
        for(let k=0;k<5;k++)p.add('wood',k%2?0x82644b:0xbca07b,0,.201+k*.313,0,dx-.058,.256,.058,0,r+.057*Math.sin(k))
        p.add('wood',0xc4a582,0,.794,.071,Math.hypot(dx-.079,1.043),.091,.08,0,Math.atan(1.043/dx))
        if(j===2)p.add('wood',0xb18967,0,.785,.082,Math.hypot(dx-.081,1.15),.106,.067,0,-Math.atan(1.15/dx))
        return
      }
      p.add('wall',shades[(j+i)%4],0,h/2-.162,0,dx-.038,h+.334,.102)
      if(!detail)return
      for(const y of [h-.554,h-1.099]){
        p.box(0x665949,0,y,.054,dx-.082,.023,.017)
        p.box(0x9c8a7a,0,y-.021,.057,dx-.097,.023,.021)
      }
      p.add('rainMarks',0xa28365,0,.64,.07,dx-.111,1.255,1)
      p.add('rainMarks',0x907863,0,h-.301,.067,dx-.137,.601,1,0,pi)
      if(j===1&&i===2){
        p.box(0xe9d7ab,0,1.003,.086,1.413,1.074,.009)
        p.box(0x537a9a,0,.822,.095,1.341,.399,.007)
        p.box(0x282737,0,.819,.099,.804,.177,.02)
        p.box(0x282737,.014,.978,.101,.499,.223,.02)
        for(const side of [-1,1])p.add('disk',0x282737,side*.27,.701,.119,.178,.178,1)
        p.letters('CURVELO 3D',0x42444f,0,1.313,.107,1.036,.169)
      }else if(j===1&&i===n-2){
        p.box(0x918a7d,0,1.261,.108,.287,.406,.096)
        p.box(0x473f3a,0,1.334,.16,.12,.078,.019)
      }
      for(let l=0;l<4;l++){
        const u=Math.sin(i*5+l*4+j)*dx*.41
        p.add('tuft',l%2?0x74893d:0x888e40,u,.135+Math.tan(r)*u,.238+.1*Math.sin(l),.36,.433,.354,j+l)
      }
    })
  }
}

export function indaiaStreet(b:Batch,ground:Ground,road:Surface,cement:Surface,earth:Surface,lawn:Surface,detail:boolean){
  const foot:Ground=(x,z)=>ground(x,z)+homeRise(x,z)
  road.patch(cornerPavement.map(centimetres),ground,.028,.842)
  cement.patch(siteWalk.map(centimetres),foot,.022,.631)
  cement.patch(gateWalk.map(centimetres),foot,.024,.598)
  earth.patch(siteYard.map(centimetres),ground,.027,1.241)
  lawn.patch(palmYard.map(centimetres),ground,.032,1.716)
  cement.patch(clubSide.map(centimetres),foot,.023,.611)
  kerb(b,ground,brickKerb,0xbcafa2)
  kerb(b,ground,clubSide.slice(0,eastKerb.length+1))
  panels(b,ground,detail)
  const plant=([x,z]:Pair)=>b.at(x,foot(x,z)+.03,z)
  const tree=plant(cementTree)
  streetTree(tree,4.784,4.35,439,true,detail)
  tree.add('post',0x666435,0,.001,0,1.03,.056,1.027)
  const palm=plant(palm20)
  palm.add('post',0x6c773b,0,-.008,0,.819,.058,.836)
  featherPalm(palm,1.32,621)
  // The open strip above the build is dirt, materials and patches of grass.
  for(const [a,c,h] of [[3.376,34.068,1.183],[2.943,37.665,.717],[-2.229,35.173,1.462]]){
    const sand=plant(davi.world(a,c))
    sand.add('pyramid',0xceaa7e,0,.293*h,0,5.47,h*1.446,4.234,.412)
    sand.add('pyramid',0xd7b488,.447,h*.321,.644,4.43,1.345*h,3.941,.672)
  }
  if(!detail)return
  const stack=plant(davi.world(5.546,39.038))
  for(let i=0;i<4;i++)stack.add('brick',0xffd4bc,.008,.153+.308*i,i*.053,1.146,.307,1.251-i*.143,.017*i)
  for(let i=0;i<41;i++){
    const c=29.628+(i*7.894)%15.347
    const a=2.108+Math.sin(i*6.84)*3.621
    const p=plant(davi.world(a,c))
    p.add('tuft',0x7a863c,0,0,0,.718,.638,.718,i)
  }
  const joint=markings(b,foot)
  for(let c=46;c<65.12;c+=.952)joint(...davi.world(6.533,c),...davi.world(8.938,c),.019,0x92867d,.036)
  for(let j=0;j<41;j++){
    const p=plant(milton.world(4.292+j*.475,3.591+Math.cos(5.71*j)*.139))
    if(Math.cos(j*.638)<-.173)continue
    p.add('tuft',j%2?0x858441:0x6c853d,0,.004,0,.645,.197,.512,j)
  }
}
