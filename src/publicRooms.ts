import {exhibition} from './exhibition'
import * as T from 'three'
import {Batch,pi,random,sign,Walls} from './kit'
import {barrier,opening,type Room} from './rooms'

type Venue='library'|'museum'|'archive'|'hotel'|'hall'|'station'|'market'|'classroom'|'liceu'|'club'
export type Plan={kind:Venue,name:string,frame:Room['frame'],width:number,depth:number,height:number,
  gap:number,paint:number,floor?:number,door?:number,stairs?:Room['stairs']}
const sides=[-1,1],oak=0xad7756,walnut=0x674333,cream=0xfff1ce
const trim={library:0x347771,archive:0x925536,museum:0x815042,station:0x236773,hall:0x336858,hotel:0x704245,market:0x21598b,classroom:0x385d51,liceu:0x33463d,club:0x784d39}
const boards={library:'LEITURA',archive:'ACERVO MUNICIPAL',museum:'CENTRAL DO BRASIL',station:'PASSAGENS',hall:'ATENDIMENTO',hotel:'RECEPÇÃO',market:'HORTIFRÚTI',classroom:'CURVELO  ·  MG',liceu:'LICEU MINEIRO',club:'CURVELO CLUBE'}

function flowerpot(b:Batch){
  b.add('post',0xa95a40,0,.3,0,.59,.6,.59)
  b.add('post',0xffd7a0,0,.53,0,.62,.08,.62)
  b.add('post',0x483a21,0,.61,0,.56,.04,.56)
  for(let j=0;j<14;j++){
    const angle=.23+j*.047,leaf=b.at(0,.57,0,j*2.4)
    leaf.add('blade',j%2?0x356d47:0x63994c,.28*Math.sin(angle),.39,0,.21,1.39-j*.045,.087,0,-angle)
  }
}

function shelves(b:Batch,market:boolean,seed:number){
  const rand=random(seed)
  const colors=[0x466572,0xb3553d,0xc99249,0x628575,0xe9d7ae,0x774a4a,0x345667]
  const c=market?0xe3e3d7:oak
  b.add('wood',market?0xbdbbae:walnut,0,1.1,-.19,2.28,2.2,.084)
  for(const k of sides)b.add('wood',c,k*1.11,1.1,0,.09,2.2,.45)
  for(let j=0;j<6;j++){
    const y=.195+j*.39
    b.add('wood',c,0,y,0,2.25,.056,.51)
    if(j===5)break
    let x=-1.035
    while(x<.94){
      const w=market?.22:.048+rand()*.078,h=.2+rand()*.142
      const tone=colors[Math.floor(rand()*colors.length)]
      b.box(tone,x+w/2,y+.028+h/2,.04,w-.005,h,.29)
      b.box(cream,x+w/2,y+h*.72,.188,w-.009,market?.111:.014,.012)
      x+=w
    }
  }
}

function desk(b:Batch,w:number,c:number){
  b.add('wood',walnut,0,.49,0,w,.98,.77)
  b.add('marble',cream,0,1.04,0,w+.19,.107,1)
  b.box(c,0,.59,.4,w-.25,.55,.039)
  b.add('brass',0xe4b060,0,.21,.4,w,.053,.045)
  for(let j=0;j<4;j++)b.box(j%2?0xffedc1:0xbb895a,-w*.33,1.113+.04*j,.08,.4,.04,.29,.07*j)
  b.add('shade',0x34211c,0,.021,0,w+2.1,1,2.1)
}

function display(b:Batch,train:boolean){
  b.add('wood',walnut,0,.39,0,2.57,.78,1.02)
  b.add('marble',cream,0,.81,0,2.7,.1,1.09)
  for(const k of sides)for(const s of sides)b.add('brass',0xb98842,1.28*k,1.18,s*.47,.041,.67,.041)
  for(const k of sides)b.add('brass',0xb98842,0,1.51,k*.47,2.61,.037,.044)
  if(train){
    for(const s of sides)b.box(0x615655,0,.885,s*.15,2.35,.048,.046)
    b.box(0x264939,0,1.04,0,1.96,.21,.4)
    b.box(0xffcc82,0,1.21,0,1.96,.14,.41)
    b.box(0x443c32,0,1.31,0,2.01,.08,.5)
    for(let i=-5;i<=5;i++)b.box(0x3c5e73,i*.17,1.22,0,.126,.115,.43)
    for(const s of sides)for(const k of sides)b.add('post',0x302b29,.69*s,.956,.2*k,.17,.065,.17,0,0,pi/2)
  }else{
    for(let j=-1;j<=1;j++){
      const page=b.at(j*.78,.875,0,.19*j)
      page.box(0xb6885e,0,0,0,.64,.019,.83)
      page.box(0xffe3a7,0,.012,0,.57,.01,.77)
      for(let i=-6;i<=6;i++)page.box(0x6c5246,0,.021,i*.047,i%4?.45:.32,.005,.009)
    }
  }
}

// Local origin at the centre of the front wall. The host mesh supplies the
// upper storeys and any portion of the street front outside this room.
export function lobby(batch:Batch,labels:T.Object3D,walls:Walls,rooms:Room[],plan:Plan){
  const {kind,name,frame,width:w,depth:d,height:h,paint,gap,floor=.12,door=0,stairs}=plan
  rooms.push({name,frame,width:w,front:0,back:-d,door,floor,stairs,lightHeight:h-.82})
  const b=batch.at(0,floor,0),block=barrier(walls,frame)
  const c=trim[kind],archive=kind==='archive'
  const study=kind==='classroom'||kind==='liceu'
  const tiled=archive||kind==='library'||kind==='club'
  const lintel=Math.min(2.93,h-.24)
  opening(batch,0,-.115,w,h+floor,gap,lintel+floor,paint,.23,door)
  block(0,-d+.08,w,.18)
  for(const s of sides){
    block(door*.5+s*(w+gap)/4,-.115,(w-gap)/2-s*door,.23)
    block(s*(w/2-.08),-d/2,.19,d)
  }
  if(kind==='museum'){
    exhibition(b,labels,block,w,d,h,floor)
    display(b.at(-2.95,0,-3.23,pi/2),true)
    block(-2.95,-3.23,1.09,2.7)
    return
  }
  b.add(study?'wood':tiled?'terracotta':'marble',study?0xd6ac83:0xfff7ea,0,-.11,-d/2,w,.22,d)
  b.box(0xfff5e8,0,h-.065,-d/2,w,.13,d)
  b.add('wall',0xffeed3,0,h/2,-d+.08,w,h,.18)
  for(const s of sides){
    b.add('wall',paint,s*(w/2-.08),h/2,-d/2,.19,h,d)
    b.add('wood',c,s*(w/2-.184),.56,-d/2,.091,1.12,d)
    b.box(cream,s*(w/2-.21),1.17,-d/2,.16,.09,d)
    b.add('wood',walnut,door+s*(gap/2+.054),lintel/2,-.13,.138,lintel,.38)
    const edge=s*(w/2-.86)
    if(Math.abs(edge-door)>gap/2+.54){
      flowerpot(b.at(edge,0,-1))
      block(edge,-1,.57,.57)
    }
    for(let i=0;i<3;i++){
      const z=-d*(i+.5)/3
      if(s===1)b.add('wood',tiled?oak:cream,0,h-.18,z,w,.23,.22)
      b.add('brass',walnut,s*w*.21,h-.35,z,.054,.32,.05)
      b.add('light',0xffecd7,s*w*.21,h-.54,z,1.42,.11,.38)
    }
  }
  for(const s of sides){
    // Carry the dado around the rear wall with a light timber cap.
    b.add('wood',c,s*w/4,.56,-d+.188,w/2,1.12,.084)
    b.box(cream,s*w/4,1.17,-d+.21,w/2,.09,.16)
    b.box(cream,s*(w/2-.23),h-.24,-d/2,.21,.24,d)
    b.add('brass',0xc9a459,s*(w/2-.34),h-.34,-d/2,.042,.073,d)
  }
  b.add('wood',c,0,1.39,-d+.24,Math.min(w-1.23,7.66),2.8,.11)
  sign(labels,boards[kind],0,floor+2.48,-d+.315,3.9,.53,0,'#fff0c2',null)
  if(study){
    // Leave an aisle aligned with the door, including the off-centre veranda.
    for(let j=-2;j<=2;j++){
      const x=j*2.32
      if(Math.abs(x)>w/2-1.21||Math.abs(x-door)<1.72)continue
      for(let i=0;i<3;i++){
        const z=-2-i*1.99,desk=b.at(x,0,z)
        desk.add('wood',oak,0,.73,0,1.67,.079,.62)
        desk.add('wood',walnut,0,.43,.57,1.59,.074,.37)
        desk.add('wood',oak,0,.72,.77,1.62,.24,.066)
        for(const s of sides){
          desk.box(c,s*.72,.37,0,.076,.72,.44)
          desk.box(c,s*.72,.41,.75,.076,.82,.074)
          desk.box(cream,s*.42,.784,0,.35,.026,.42,s*.22)
          desk.box(0xc88739,s*.39,.821,0,.019,.019,.25,s*.52)
        }
        block(x,z+.22,1.64,1.14)
      }
    }
    for(const s of sides){
      const x=s*(w/2-.64)
      shelves(b.at(x,0,-d+2.28,-s*pi/2),false,s+7)
      block(x,-d+2.28,.57,2.28)
    }
    sign(labels,'3 × 4 = 12      4 × 5 = 20',0,floor+1.89,-d+.327,3.54,.38,0,'#ebe4c4',null)
    b.add('wood',oak,0,1.32,-d+.39,5.32,.08,.241)
    desk(b.at(0,0,-d+2.32),2.32,walnut)
    block(0,-d+2.32,2.44,.99)
    return
  }
  if(kind==='club'){
    for(const s of sides){
      const x=s*w*.31
      for(const z of [-3.55,-7.41]){
        const table=b.at(x,0,z)
        table.add('post',oak,0,.77,0,1.62,.104,1.62)
        table.add('post',walnut,0,.367,0,.17,.734,.17)
        table.add('post',walnut,0,.062,0,.75,.083,.75)
        for(let i=0;i<4;i++){
          const chair=table.at(0,0,0,i*pi/2)
          chair.add('wood',walnut,0,.44,1.05,.43,.086,.45)
          chair.add('wood',oak,0,.72,1.25,.45,.43,.083)
          for(const k of sides)chair.box(walnut,k*.19,.31,1.15,.067,.62,.177)
        }
        block(x,z,2.49,2.49)
      }
    }
    desk(b.at(0,0,-d+1.6),3.95,0x4e6356)
    block(0,-d+1.6,4.14,.96)
    return
  }
  if(archive){
    for(const s of sides){
      const x=s*(w/2-1.41)
      display(b.at(x,0,-d*.45,-s*pi/2),false)
      block(x,-d*.45,1.08,2.68)
    }
    display(b.at(0,0,-d+1.39),false)
    block(0,-d+1.39,2.7,1.08)
    // Two large framed views use the game's own illustrations.
    for(const s of sides){
      const x=s*(w/2-.27),z=-d*.59
      b.add('wood',walnut,x,2.33,z,.14,1.66,2.81)
      const map=new T.TextureLoader().load('./art/'+(s<0?'estacao':'saogeraldo')+'.webp')
      map.colorSpace=T.SRGBColorSpace
      const picture=new T.Mesh(new T.PlaneGeometry(2.61,1.47),new T.MeshBasicMaterial({map}))
      picture.position.set(x-s*.081,floor+2.33,z);picture.rotation.y=-s*pi/2;labels.add(picture)
    }
    return
  }
  const market=kind==='market'
  if(kind==='library'||market){
    for(const s of sides){
      const x=s*(w/2-.59),n=Math.floor((d-2.5)/2.38)
      for(let j=0;j<n;j++)shelves(b.at(x,0,-3.25-j*2.38,-s*pi/2),market,98+j+s)
      block(x,-2.06-n*1.19,.57,n*2.38)
      for(let j=0;j<(market?3:1);j++){
        const u=s*(2.59+j*3.21),z=-d*.52
        if(market){
          b.add('wood',oak,u,.41,z,1.64,.82,4.07)
          for(let k=-3;k<=3;k++){
            const crate=b.at(u,.86,z+k*.57)
            crate.box(walnut,0,0,0,1.55,.13,.53)
            for(let a=-3;a<=3;a++)for(let l=0;l<2;l++)
              crate.add('ball',[0xa0ab43,0xe57132,0xc03e29,0x6e9337][(k+3)%4],a*.19,.144,.11-l*.22,.193,.2,.19)
          }
          block(u,z,1.64,4.07)
        }else{
          b.add('wood',oak,u,.69,z,1.32,.095,2.19)
          for(const k of sides)for(const a of sides){
            b.add('wood',walnut,u+k*.55,.34,z+a*.9,.12,.68,.12)
            b.add('post',k<0?0xcf8340:0x4b9a92,u+k*1.02,.22,z+a*.58,.51,.44,.51)
          }
          for(let k=0;k<3;k++)b.box(k%2?c:0xd47445,u,.757+.04*k,z-.56,.27,.04,.34,.16*k)
          block(u,z,2.47,2.14)
        }
      }
    }
  }else{
    for(const s of sides)for(let j=0;j<(kind==='station'?3:1);j++){
      const x=s*(3.65+j*2.21),z=-d*.44
      const bench=b.at(x,0,z,s*pi/2)
      bench.add('wood',walnut,0,.28,0,3.03,.35,.59)
      for(let i=-2;i<=2;i++){
        bench.box(c,.605*i,.5,0,.57,.135,.62)
        bench.box(c,.605*i,.78,-.33,.57,.72,.09,0,0,-.1)
      }
      for(const a of sides){
        bench.add('brass',0x90887d,a*1.49,.56,.18,.066,.38,.068)
        bench.add('brass',0x90887d,a*1.49,.746,-.03,.066,.064,.59)
        bench.add('brass',0x90887d,a*1.15,.124,0,.083,.25,.48)
      }
      bench.add('shade',0x422d14,0,.027,0,4.68,1,1.55)
      block(x,z,.79,3.07)
    }
  }
  const width=market?6.4:kind==='station'?8.4:3.99,z=-d+2
  desk(b.at(0,0,z),width,c)
  block(0,z,width+.18,.97)
  if(kind==='station'){
    for(const side of sides){
      const x=side*6
      b.box(0x392e24,x,2,-d+.24,3.36,1.46,.17)
      sign(labels,side<0?'EMBARQUE':'DESEMBARQUE',x,floor+2.39,-d+.34,3.13,.38,0,'#ffe7a2',null)
      for(let i=0;i<4;i++){
        b.box(cream,x,2.11-.19*i,-d+.333,2.84,.015,.019)
        for(let j=0;j<6;j++)b.box(0xebc889,x-1.19+j*.46,2.016-.19*i,-d+.333,.21,.061,.02)
      }
    }
  }
  if(kind==='station'||kind==='hall'){
    for(const s of sides){
      b.box(cream,s*width*.208,1.59,z,.046,1.12,.083)
      b.box(cream,s*width*.208,2.12,z,width*.423,.08,.12)
      if(kind==='station')sign(labels,s<0?'01':'02',s*width*.208,floor+1.84,z+.053,.54,.37,0,'#ffe6b4','#295458')
    }
  }
  if(kind==='hotel'){
    for(let i=-5;i<=5;i++)for(let j=0;j<3;j++){
      b.box(0xd3984e,i*.25,1.24+j*.24,-d+.33,.17,.18,.074)
      b.add('brass',0xffd179,i*.25,1.2+j*.24,-d+.38,.031,.103,.036)
    }
  }
}
