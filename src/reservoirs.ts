import * as T from 'three'
import {Batch,pi,sign,Walls} from './kit'
import {waterTower,tibiraTank,tibiraTower,pumpHouse} from './placement'
import type {Ground} from './landmarks'
import type {Pair} from './places'

const white=0xf6f3de,blue=0x27588a,metal=0x545957,tau=2*pi

// Keep the silhouettes round at street level. The first pair in a profile
// is the bottom rim. Successive pairs turn the surface toward the roof.
function vessel(root:T.Group,profile:Pair[],color:number){
  const material=new T.MeshStandardMaterial({color,roughness:.87})
  const geometry=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64)
  const shell=new T.Mesh(geometry,material)
  shell.castShadow=shell.receiveShadow=true
  root.add(shell)
  return material
}

function rail(b:Batch,r:number,y:number,color:number,h:number,count:number){
  const arc=pi/count
  for(let i=0;i<count;i++){
    const post=b.at(0,0,0,i*arc*2)
    post.box(color,0,y+h/2,r,h*.121,h,h*.121)
    const bay=post.at(0,0,0,arc)
    bay.box(color,0,y+h,r*Math.cos(arc),r*2*Math.sin(arc)+.06,h*.15,h*.12)
  }
}

function collision(walls:Walls,[x,z]:Pair,r:number){
  walls.add(x,z,r*1.37,r*1.37)
  for(let i=0;i<16;i++){
    const a=i*pi/8
    walls.add(x+(r-.2)*Math.sin(a),z+(r-.2)*Math.cos(a),.4*r,.39,a)
  }
}

// Historic EAU 172, Avenida Antônio Olinto. A ribbed shaft opens into a
// flared drum and a walk-around gallery below the shallow conical cap.
export function historicTower(root:T.Group,b:Batch,walls:Walls,ground:Ground){
  collision(walls,waterTower,3.77)
  const finish=vessel(root,[[3.51,-.92],[3.51,10.85],[6,13.36],[6,13.57],
    [5.29,13.57],[5.29,18.09],[5.43,18.15],[5.43,18.33],[.19,20],[0,20]],white)
  const glow={value:0}
  // Warm pools of light on the tower only, without extra scene lights.
  finish.onBeforeCompile=shader=>{
    shader.uniforms.glow=glow
    shader.vertexShader='varying vec3 towerPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n towerPos=position;')
    shader.fragmentShader='varying vec3 towerPos; uniform float glow;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float sector=cos(16.*atan(towerPos.x,towerPos.z));
        float y=towerPos.y;
        float light=smoothstep(1.,5.,y)*(1.-smoothstep(10.,13.,y))*.47+
          smoothstep(13.5,14.6,y)*(1.-smoothstep(17.7,18.3,y));
        totalEmissiveRadiance+=vec3(1.,.172,.045)*glow*light*(.52+.4*sector);
      `)
  }
  b.add('post',blue,0,.37,0,7.42,.98,7.42)
  for(let i=0;i<32;i++){
    const edge=b.at(0,0,0,i*tau/32)
    edge.box(blue,0,18.28,5.43,1.1,.14,.13)
    edge.box(white,0,12.1,4.76,.086,3.55,.085,0,0,.78)
  }
  for(let j=0;j<12;j++){
    const pier=b.at(0,0,0,j*tau/12)
    pier.box(white,0,5.84,3.53,.31,10.12,.31)
    pier.box(white,0,12.05,4.79,.16,3.58,.12,0,0,.78)
    const bay=pier.at(0,0,0,pi/12)
    for(const y of [2.21,5.12,8.07,10.64])bay.box(white,0,y,3.49,1.78,.16,.19)
    if(j%3===1)bay.box(0x385461,0,1.49,3.55,.68,.52,.06)
  }
  rail(b,5.91,13.57,blue,.94,32)
  const lettering=new T.Group()
  root.add(lettering)
  for(const v of [-13.2,4.4,13.2]){
    const u=-11.45-.05*v
    sign(lettering,'copasa',u-.155,1.33+ground(waterTower[0]+u,waterTower[1]+v)-root.position.y,v,2.01,.69,-pi/2+.05,'#123969',null)
  }
  for(const [n,letter] of [...'copasa'].entries()){
    const a=(n-2.5)*.182
    sign(lettering,letter,5.33*Math.sin(a),15.93,5.33*Math.cos(a),1.14,1.84,a,'#16406b',null)
  }
  // Follow the verge along the avenue, with an opening for the gates.
  const [x,z]=waterTower
  for(let i=-4;i<=4;i++){
    const v=i*4.4,u=-11.45-.05*v
    const panel=b.at(u,ground(x+u,z+v)-root.position.y,v,-pi/2+.05)
    panel.box(white,0,1.12,0,4.44,2.6,.26)
    panel.box(blue,0,2.42,0,4.43,.13,.37)
    panel.box(blue,-2.18,1.17,0,.27,2.52,.43)
    if(i===-2)for(let j=-9;j<=9;j++)panel.box(0xd1cbbd,j*.208,1.22,.16,.062,2.34,.082)
    walls.add(x+u,z+v,4.44,.32,-pi/2+.05)
  }
  return (today:boolean,night:number)=>{
    lettering.visible=today
    glow.value=today?night:0
  }
}

// The low tank (w758756091) south of the pump house and a separate,
// slender elevated tank north of it are both visible from Rua Lino de Oliveira.
export function tibira(root:T.Group,b:Batch,walls:Walls,ground:Ground){
  const [x,z]=tibiraTank
  collision(walls,tibiraTank,6.45)
  vessel(root,[[6.45,-.92],[6.45,4.8],[6.52,4.81],[6.52,4.97],[0,5.04]],0xa3967b)
  for(let i=0;i<16;i++)b.at(0,0,0,i*tau/16).box(0x847765,0,2.32,6.44,.095,4.81,.083)
  const offset=([u,v]:Pair):[number,number,number]=>[u-x,ground(u,v)-root.position.y,v-z]
  const tower=new T.Group()
  tower.position.set(...offset(tibiraTower))
  root.add(tower)
  collision(walls,tibiraTower,2.23)
  vessel(tower,[[2.13,-.7],[2.13,17.25],[3.83,18.6],[3.83,26.59],[0,26.76]],white)
  const stem=b.at(...offset(tibiraTower))
  rail(stem,3.8,26.59,metal,.9,24)
  for(const s of [-1,1]){
    stem.add('post',0x786d5f,s*2.18,8.55,0,.21,17.35,.21)
    stem.add('post',metal,s*3.08,17.85,0,.2,2.26,.2,0,-s*.88)
    stem.add('post',metal,s*3.93,22.55,0,.19,8.1,.19)
    stem.add('post',metal,s*.33,13.68,4,.056,27.4,.056)
  }
  for(let i=1;i<77;i++)stem.box(metal,0,.35*i,4,.74,.04,.05)
  for(let i=2;i<=16;i+=3)stem.box(metal,0,i,3.05,.12,.094,1.97)
  stem.add('post',metal,0,27.9,0,.058,3.26,.058)
  // Low concrete footing and open steel fence on the oblique street.
  for(let i=-4;i<=4;i++){
    const v=i*3-6.46,u=-10.46-.44*v
    const fence=b.at(u,ground(x+u,z+v)-root.position.y,v,-pi/2+.415)
    fence.box(0x807969,0,.12,0,3.35,.36,.22)
    fence.box(metal,-1.64,1.06,0,.089,2.12,.097)
    for(const h of [.36,1.91])fence.box(metal,0,h,0,3.34,.063,.072)
    for(let n=-5;n<=5;n++)fence.box(metal,n*.291,1.13,0,.027,1.64,.027)
    walls.add(x+u,z+v,3.35,.22,-pi/2+.415)
  }
  const house=b.at(...offset(pumpHouse))
  walls.add(...pumpHouse,6.42,4.75)
  house.add('wall',white,0,1.68,0,6.42,3.55,4.75)
  house.box(blue,0,.48,0,6.51,1.03,4.83)
  house.box(0x385066,-3.23,1.46,0,.12,2.83,1.39)
  house.add('gable',white,0,3.83,0,4.75,.86,6.42,pi/2)
  for(const s of [-1,1])house.add('roof',0xffe1c5,0,3.92,s*1.27,7,.22,2.89,0,0,s*.32)
}
