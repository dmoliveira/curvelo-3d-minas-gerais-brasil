import * as T from 'three'
import {Batch,pi,sign,Walls} from './kit'
import {market} from './placement'
import {barrier,opening,type Room} from './rooms'

const cream=0xffedce,iron=0x234644
const paints=[0x14655a,0xb94c2e,0x267a82,0xc28034]
const fruits=[0xe17c14,0x77a73d,0xc43820,0xffca49,0x854655]
const sides=[-1,1]

// Each counter is a set of timber trays on a tiled base. The centre aisle
// remains open through the building, including the southern service door.
function stall(b:Batch,seed:number){
  const tint=paints[seed%4]
  b.box(tint,0,.42,0,3.63,.84,1.16)
  for(const s of sides){
    for(const y of [.11,.73])b.add('wood',0xc69b75,0,y,s*.59,3.68,.095,.05)
    for(let i=-2;i<=2;i++)b.add('wood',0xe2bc89,i*.877,.42,s*.59,.092,.84,.082)
  }
  b.add('wood',0xcd9465,0,.89,0,3.83,.12,1.34)
  for(const s of sides)b.box(iron,s*1.74,1.59,-.51,.091,3.18,.091)
  for(let i=0;i<11;i++){
    const x=(i-5)*.368,c=i%2?cream:tint
    b.box(c,x,2.97,0,.371,.074,1.96,0,0,.22)
    b.box(c,x,2.65,.93,.371,.23,.081)
    b.add('disk',c,x,2.54,.974,.37,.195,1)
  }
  for(let j=0;j<3;j++){
    const tray=b.at((j-1)*1.18,1.032,0)
    for(const s of sides){
      tray.add('wood',0xdeac71,s*.54,0,0,.062,.23,1.14)
      tray.add('wood',0xbf8054,0,0,s*.54,1.1,.176,.054)
    }
    for(let i=0;i<12;i++){
      const color=fruits[(seed+j)%5]
      tray.add('produce',color,(i%4-1.5)*.239,.12+.038*Math.sin(i*7),(.5-Math.floor(i/4)*.5)*.59,.28,.234,.31,i*.3)
    }
    for(let i=0;i<3;i++){
      tray.add('produce',fruits[(seed+j)%5],(i-1)*.246,.288,.11,.247,.221,.251)
      tray.add('blade',0x508137,(i-1)*.246,.402,.11,.158,.049,.089,seed+i,.32)
    }
    tray.box(0xeadeb6,0,.155,.59,.31,.218,.042)
  }
}

// Five adjacent curved spans visible across Microsoft 17523 in IBGE sector
// 003. Curvature, trusses, entrances and counters are interpretations.
export function marketHall(b:Batch,root:T.Group,walls:Walls,rooms:Room[]){
  const {name,frame,width:w,depth:d}=market
  const block=barrier(walls,frame)
  rooms.push({name,frame,width:w,front:0,back:-d,door:0,floor:.12,lightHeight:4.04})
  b.add('terracotta',0xedd5ad,0,-.07,-d/2,w,.38,d)
  const span=w/5,r=span/2
  for(const s of sides){
    b.add('wall',cream,s*(w/2-.12),2.89,-d/2,.28,6.12,d)
    block(s*(w/2-.12),-d/2,.28,d)
    for(let i=0;i<6;i++){
      const side=b.at(s*w/2,0,-(i+.5)*d/6,s*pi/2)
      side.add('brick',0xbd8257,0,.64,.052,3.83,1.44,.18)
      side.add('window',0x60787d,0,3.71,.053,3.24,2.11,.14)
      for(let j=-3;j<=3;j++)side.box(iron,j*.44,3.71,.16,.049,2.16,.06)
      side.box(cream,0,2.59,.16,3.39,.15,.39)
    }
  }
  for(let i=-2;i<=2;i++){
    const x=i*span
    const bay=b.at(x,0,0)
    const profile=(u:number)=>5.85+2.15*(1-u*u/(r*r))
    for(let j=0;j<20;j++){
      const a=r*(j/10-1),c=a+r/10,h=profile(a),k=profile(c)
      const mid=(a+c)*.5,angle=Math.atan2(k-h,c-a),length=Math.hypot(c-a,k-h)
      bay.box(j%2?0x998a76:0xa09685,mid,(h+k)*.5,-d/2,length+.016,.14,d+.91,0,angle)
      for(const z of [.34,-d-.34,-d/2]){
        bay.box(z===-d/2?iron:cream,mid,(h+k)*.5-.12,z,length+.041,.27,.22,0,angle)
      }
    }
    for(const s of sides){
      const z=s===1?0:-d
      const side=bay.at(0,0,z,s===1?0:pi)
      if(i===0)opening(side,0,0,span,5.87,4.84,3.9,cream)
      else side.add('wall',cream,0,2.84,0,span,6.06,.32)
      if(i===0)for(const t of sides)block(t*(span+4.84)/4,z,(span-4.84)/2,.32)
      else block(x,z,span,.32)
      side.box(iron,0,5.81,.184,span,.24,.47)
      side.box(paints[2+i%2],0,4.64,.22,span-.39,1.01,.17)
      for(let j=-10;j<=10;j++){
        const u=j*span/21,h=Math.max(.1,profile(u)-5.84)
        side.add('glass',0x659393,u,5.86+h/2,0,span/21,h,.099)
        side.box(iron,u,5.86+h/2,.087,.052,h,.084)
      }
      for(const t of sides){
        side.box(0xbf7954,t*(r-.21),2.89,.14,.39,5.92,.53)
        if(!i)continue
        const shop=side.at(t*2.97,0,.18)
        shop.add('window',0x3c5a61,0,1.92,0,5.24,3.81,.1)
        for(let j=-2;j<=2;j++)shop.box(iron,j*1.02,1.92,.078,.088,3.84,.12)
        shop.add('brick',0xd4a17a,0,.46,.116,5.22,.97,.22)
        shop.box(paints[(i+2)%4],0,3.83,.55,5.71,.122,1.18,0,0,.24)
      }
    }
    for(const z of [-5,-d/2,-d+5]){
      bay.box(iron,0,5.67,z,span,.16,.14)
      bay.add('post',iron,0,5,z,.044,1.36,.044)
      bay.add('spire',iron,0,4.35,z,1.11,.41,1.11)
      bay.add('globe',0xffdf9b,0,4.11,z,.39,.39,.39)
      if(i<2){
        bay.add('post',iron,r,2.97,z,.28,5.94,.28)
        block(x+r,z,.32,.32)
      }
    }
  }
  for(const s of sides)for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const x=s*(3.64+k*10.44),z=-4.26-j*4.81
    stall(b.at(x,.12,z,-s*pi/2),j+k+1+(s===1?2:0))
    block(x,z,1.24,3.68)
  }
  for(const z of [-5,-d/2,-d+5]){
    for(let i=-5;i<=5;i++){
      const left=i*(span/11)
      b.box(iron,left,6.11,z,.072,1.14,.077,0,(i%2?-1:1)*.67)
    }
    b.box(iron,0,6.56,z,span-.42,.111,.127)
  }
  for(const z of [0,-d])sign(root,'MERCADO MUNICIPAL',0,4.64,z+(z===0?.32:-.32),10.96,.89,z===0?0:pi,'#fff5d2','#23655b')
}
