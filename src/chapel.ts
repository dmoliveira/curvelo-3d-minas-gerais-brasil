import type {Group} from 'three'
import {sign,type Batch,type Walls} from './kit'
import {opening,barrier,type Room} from './rooms'
import type {Chapel} from './placement'

const ivory=0xfff8ec,slate=0x34454d,oak=0xa36034,blue=0x3278b0
const sides=[-1,1]

function facade(b:Batch,root:Group,plan:Chapel,gap:number,lintel:number){
  const {roof,width:w,depth:d,height:h,door}=plan
  const g=b.at(door,0,0)
  for(const dir of sides){
    g.box(ivory,dir*(gap/2+.096),lintel/2,.067,.2,lintel,.29)
    // The leaves are folded out against the front wall.
    g.add(roof===9757?'glass':'box',roof===1467?0x8095a4:slate,dir*(gap/2+.48),lintel*.49,.24,.79,lintel*.98,.087)
    g.add('brass',0xe7c07f,dir*(gap/2+.78),1.14,.325,.055,.49,.061)
  }
  if(roof===1467){
    for(const z of [-.13,-d+.13])b.add('gable',blue,0,h+.855,z,w,1.72,.265)
    for(const dir of sides){
      const slope=-dir*Math.atan2(1.72,w/2)
      b.box(0x929595,dir*w/4,h+.857,-d/2,5.78,.16,d+.53,0,slope)
      b.box(ivory,dir*w/4,h+.89,.31,5.91,.27,.26,0,slope)
      b.box(ivory,dir*(w/2-.13),h/2,.075,.28,h+.13,.23)
      for(const u of [2.48,4.02])for(const y of [1.88,4.82]){
        const f=b.at(dir*u,y,.083)
        f.box(ivory,0,-.29,0,1.26,1.51,.21)
        f.add('fanlight',ivory,0,.46,.104,1.26,1.26,1)
        f.add('window',slate,0,-.235,.136,.96,1.39,.139)
        f.add('fanlight',slate,0,.46,.209,.96,.96,1)
        f.box(ivory,0,0,.233,.059,1.9,.068)
        for(const j of [-.34,.46])f.box(ivory,0,j,.233,1.04,.054,.062)
        f.box(ivory,0,-1.03,.041,1.44,.11,.407)
      }
    }
    b.add('fanlight',slate,0,lintel,.049,gap,gap,1)
    b.add('arch',ivory,0,lintel,.126,gap+.24,gap+.24,1.91)
    b.add('disk',slate,0,6.14,.082,1.06,1.06,1)
    b.add('ring',ivory,0,6.14,.104,1.27,1.27,1)
    for(let i=0;i<4;i++)b.box(ivory,0,6.14,.118,1.04,.032,.046,0,i*Math.PI/4)
    return sign(root,'IGREJA PENTECOSTAL CASA DE DEUS',0,5.03,.22,3.54,.67,0,'#183d68','#fffbec')
  }
  b.box(0xb9bcb8,0,h-.3,-d/2,w+.1,.16,d+.13)
  b.box(ivory,0,h-.04,.039,w+.22,.124,.47)
  if(roof===9757){
    g.box(ivory,0,2.93,.41,6.73,.28,1.27)
    b.add('glass',slate,3.08,1.23,.065,1.03,2.46,.12)
    b.box(ivory,3.08,1.33,.147,.046,2.66,.05)
    for(let i=0;i<8;i++)g.box(0xe3dcd5,-2.41+.1*i,1.32,.31,.079,2.6,.081)
    return sign(root,'IG. EL SHADDAY',door,3.79,.117,5.31,.84,0,'#ebc27d','#221f1e')
  }
  b.box(0x838b91,0,h+.013,.17,w+.17,.187,.64)
  for(const dir of sides){
    const x=dir*3.96
    g.box(ivory,x,1.85,.06,3.02,1.73,.22)
    g.add('window',slate,x,1.85,.174,2.86,1.56,.062)
    for(let i=-6;i<=6;i++)g.box(ivory,x+i*.217,1.85,.23,.042,1.59,.04)
    g.box(ivory,x,1.85,.23,2.93,.053,.06)
  }
  return sign(root,'ASSEMBLEIA DE DEUS',door,3.72,.182,5.75,.88,0,'#f1ece2','#263340')
}

// A playable interpretation. Keep a clear aisle from the measured street
// side to the lectern, including the off-centre entrance on Integração.
export function meetingHall(batch:Batch,root:Group,walls:Walls,rooms:Room[],plan:Chapel){
  const {width:w,depth:d,height:h,door,frame,name,roof}=plan
  const floor=.115,b=batch.at(0,floor,0),block=barrier(walls,frame)
  const gap=roof===9757?3.16:2.64,lintel=roof===1467?2.82:2.66
  const paint=roof===1467?blue:roof===9757?ivory:0xdadbd5
  rooms.push({name,frame,width:w,front:0,back:-d,floor,door,lightHeight:3.42})
  opening(b,0,-.146,w,h,gap,lintel,paint,.3,door)
  b.add('marble',ivory,0,-.136,-d/2,w,.272,d)
  b.add('wall',ivory,0,h/2,-d+.14,w,h,.28)
  block(0,-d+.14,w,.28)
  for(const dir of sides){
    block(door/2+dir*(w+gap)/4,-.146,(w-gap)/2-dir*door,.3)
    const x=dir*(w/2-.13)
    b.add('wall',ivory,x,h/2,-d/2,.26,h,d)
    block(x,-d/2,.26,d)
    b.add('wood',oak,x-dir*.145,.48,-d/2,.083,.96,d)
    b.box(0x754835,x-dir*.16,1,-d/2,.129,.061,d)
  }
  const ceiling=h-.41
  const tall=roof===1467,wide=roof===2720
  const back=b.at(door,0,-d+.54)
  // A timber screen, two lamps and a simple cross behind the lectern.
  const top=tall?4.46:3.26
  for(let i=-9;i<=9;i++)back.add('wood',i%2?oak:0x7e4b33,i*.227,top/2,-.18,.205,top,.133)
  for(const side of sides){
    back.add('light',0xffcc82,side*2.1,top/2,-.15,.042,top,.058)
    back.box(slate,side*2.65,top-.47,.13,.68,.968,.49)
    for(const y of [top-.29,top-.67])back.add('disk',0x171d22,side*2.65,y,.39,.34,.34,1)
    b.add('brass',0xdcb977,door+side*.922,.036,-d*.46,.047,.02,d*.91)
  }
  back.add('light',0xffe1a9,0,top-.93,.01,.113,1.49,.105)
  back.add('light',0xffe1a9,0,top-.62,.01,.94,.112,.105)
  for(const dir of sides){
    const side=b.at(dir*(w/2-.18),0,-d/2,-dir*Math.PI/2)
    for(let x=-d/2+2;x<d/2-1;x+=3.64){
      const panel=side.at(x,0,0)
      panel.box(tall?0xd8e3ed:wide?0xe1e6dd:0xf2d6ba,0,ceiling/2,.008,.32,ceiling,.31)
      panel.add('brass',0xb89456,0,2.27,.207,.21,.56,.13)
      panel.add('light',0xffdfac,0,2.38,.317,.164,.33,.126)
      if(tall){
        panel.add('wall',blue,1.8,4.23,.013,2.79,2.34,.097)
        for(const j of [-1,0,1])panel.add('lancet',0xf0ebbc,1.8+j*.875,4.23,.073,.76,2.07,1)
      }else{
        panel.add('wood',oak,0,ceiling-.48,.13,3.62,.14,.12)
        if(wide)for(let i=0;i<4;i++)panel.box(0x7d9b94,.74+i*.71,2.14,.082,.56,1.54,.172)
      }
    }
  }
  b.box(ivory,0,ceiling,-d/2,w,.13,d)
  for(let z=-2;z>-d+1;z-=3.7){
    b.box(0xd8d2bf,0,ceiling-.17,z,w,.26,.13)
    if(tall){
      b.add('brass',oak,0,ceiling-.74,z,.057,1.28,.057)
      b.add('ring',0xb78a48,0,ceiling-1.42,z,1.68,1.68,1,0,0,Math.PI/2)
      for(let i=0;i<8;i++){
        const lamp=b.at(0,ceiling-1.41,z,Math.PI*i/4)
        lamp.add('brass',0xb78a48,0,.24,.402,.033,1.01,.034,0,0,-1.03)
        lamp.add('globe',0xffe6b6,0,.077,.78,.183,.314,.183)
      }
    }else for(const dir of sides)b.add('light',ivory,dir*w/4,ceiling-.32,z,1.24,.07,.22)
  }
  const cloth=roof===1467?0x39698c:roof===9757?0x965449:0x47776b
  b.box(cloth,door,.015,-d*.46,1.91,.022,d*.91)
  for(const dir of sides){
    const seats=Math.floor((w/2-dir*door-1.96)/.62)
    // A second aisle separates the far-right seating block in the broad hall.
    const divide=wide&&dir===1
    const split=divide?7:seats
    for(let z=-3.36;z>-d+5.2;z-=1.15){
      block(door+dir*(1.14+.31*split),z,split*.62,.58)
      if(divide)block(door+1.14+.31*(split+2+seats),z,(seats-split-2)*.62,.58)
      for(let i=0;i<seats;i++){
        if(i===split||i===split+1)continue
        const x=door+dir*(1.45+.62*i)
        b.box(cloth,x,.49,z,.56,.124,.52)
        b.box(cloth,x,.786,z+.212,.56,.59,.1,0,0,.113)
        b.add('wood',tall?oak:0x604738,x,1.079,z+.252,.565,.046,.117)
        b.box(slate,x,.64,z+.26,.31,.061,.053)
        for(const side of sides)b.box(slate,x+side*.196,.215,z,.04,.47,.434)
      }
    }
  }
  const podium=b.at(door,0,-d+2.78)
  podium.add('wood',oak,0,.61,0,.88,1.22,.48)
  podium.add('wood',0x693d2e,0,1.24,0,1.27,.098,.68,0,0,-.177)
  podium.add('brass',0xffcc73,0,.74,.25,.49,.072,.046)
  block(door,-d+2.78,1.19,.63)
  const piano=b.at(door+2.06,0,-d+2.29)
  for(const dir of sides)piano.box(slate,0,.46,0,.076,1.51,.27,0,dir*.92)
  piano.box(slate,0,.94,0,1.54,.17,.49)
  for(let i=0;i<24;i++)piano.box(ivory,(i-11.5)*.056,1.035,.07,.05,.064,.292)
  block(door+2.06,-d+2.29,1.54,.48)
  return facade(b,root,plan,gap,lintel)
}
