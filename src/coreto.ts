import * as T from 'three'
import {pi,type Batch,type Walls} from './kit'
import {atDoor,coretoDeck,coretoFrame,coretoName} from './placement'
import {barrier,type Room} from './rooms'

const {apothem,rise,run,steps}=coretoDeck
const angle=pi/8,cos=Math.cos(angle),tan=Math.tan(angle),sides=[-1,1]
const corn=0xe1b15f,butter=0xf2cd87,ochre=0xd79f50,sand=0xf5deab,white=0xfffcf1,cream=0xffefcd
const outer=apothem+run
type P=[number,number,number]

// A single mesh for the flared stair, both curved cheeks and the small
// alternating lozenges on the risers. No downloaded texture or decal.
function stair(root:T.Group,b:Batch,block:ReturnType<typeof barrier>){
  const position:number[]=[],color:number[]=[],indices:number[]=[]
  function quad(tint:number,a:P,c:P,d:P,e:P){
    const i=position.length/3
    position.push(...a,...c,...d,...e)
    const rgb=new T.Color(tint).toArray()
    for(let j=0;j<4;j++)color.push(...rgb)
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  const lip=(t:number)=>.529+.055*t+.248*t*t*t
  const sideHeight=(t:number)=>rise*(1-t)+.315+.016*Math.sin(t*pi)
  const railY=(t:number)=>sideHeight(t)+.522-.121*Math.sin(pi*t)
  const z=(t:number)=>apothem+run*t
  for(let j=0;j<steps;j++){
    const t=j/steps,v=(j+1)/steps
    const top=rise*(1-t),y=rise*(1-v),w=lip(v)+.025,u=lip(t)+.025
    quad(j%3?0xd1ad8e:0xd8b99d,[-u,top,z(t)],[-w,top,z(v)],[w,top,z(v)],[u,top,z(t)])
    const front=z(v)
    quad(0x906145,[-w,y,front],[w,y,front],[w,top,front],[-w,top,front])
    const n=Math.ceil(2*w/.089),dx=2*w/n
    for(let row=0;row<3;row++)for(let k=0;k<n-(row%2);k++){
      const cx=-w+(k+.5+.5*(row%2))*dx,cy=y+.031+.054*row,d=front+.002
      quad((row+k+j)%5===0?sand:cream,[cx-.436*dx,cy,d],[cx,cy-.024,d],[cx+.436*dx,cy,d],[cx,cy+.024,d])
    }
    quad(0x78503b,[-w,top-.012,front+.004],[w,top-.012,front+.004],
      [w,top,front+.004],[-w,top,front+.004])
  }
  for(const s of sides){
    const point=(t:number,offset:number,y:number):P=>[s*(lip(t)+offset),y,z(t)]
    for(let j=0;j<28;j++){
      const a=j/28,c=(j+1)/28
      const p=(t:number,w:number,h=0)=>point(t,w,sideHeight(t)+h)
      for(const k of [0,.161]){
        quad(butter,point(a,k,-.035),point(c,k,-.035),p(c,k),p(a,k))
        quad(cream,p(a,k,-.081),p(c,k,-.081),p(c,k),p(a,k))
      }
      quad(white,p(a,0),p(c,0),p(c,.161),p(a,.161))
      const t=(a+c)/2,dx=s*(lip(c)-lip(a)),dy=railY(c)-railY(a),dz=run/28
      // Handrails sweep outwards and dip slightly between the end posts.
      b.box(sand,...point(t,.081,railY(t)),.039,.04,Math.hypot(dx,dy,dz)+.002,
        Math.atan2(dx,dz),0,-Math.atan2(dy,Math.hypot(dx,dz)))
    }
    for(const t of [.242,.521,.773]){
      const h=railY(t)-sideHeight(t)
      b.add('post',sand,...point(t,.081,sideHeight(t)+h/2),.034,h,.034)
    }
    for(let j=0;j<5;j++){
      const t=(j+.5)/5
      block(s*(lip(t)+.078),z(t),.149,run/5+.018,Math.atan2(s*(lip(t+.1)-lip(t-.1)),run/5))
    }
    const base=b.at(s*.929,0,outer)
    base.box(sand,0,.526,0,.274,1.052,.278)
    base.box(ochre,0,.082,0,.325,.201,.326)
    base.box(butter,0,1.005,0,.309,.094,.317)
    base.add('spire',cream,0,1.117,0,.385,.143,.385,angle)
    block(s*.929,outer,.286,.286)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87}))
  mesh.castShadow=mesh.receiveShadow=true
  mesh.name='Coreto · escada'
  root.add(mesh)
}

function shoulders(b:Batch,w:number,bottom:number,top:number,r:number,depth:number){
  for(const s of sides)for(const y of [bottom,top])
    b.add('post',sand,s*w/2,y,depth,r*2,r*2,.024,0,0,pi/2)
}

// Each lower panel has a deep, nearly square vent. The one on the
// southeast diagonal is replaced by a recessed service door.
function panel(b:Batch,door:boolean){
  const wall=2.336,edge=2*wall*tan
  const face=b.at(0,0,wall)
  const w=door?.866:.362,h=door?1.817:.379
  const base=door?0:.878,dx=(edge-w)/2
  const opening=face.at(0,base+h/2,0)
  for(const s of sides){
    const x=(w+dx)/2*s
    face.box(butter,x,.982,-.133,dx+.006,2.012,.268)
    face.box(ochre,x,.244,.026,dx+.017,.565,.141)
    face.box(butter,x,.548,.003,dx+.011,.116,.133,0,0,-.21)
    const side=(1.452-w)/2
    face.box(white,(w+side)*s/2,1.211,.016,side,1.146,.037)
  }
  face.box(butter,0,1.915,-.133,w+.002,.208,.269)
  shoulders(face,1.457,.639,1.781,.165,.042)
  if(door){
    opening.box(0xb69b78,0,0,-.178,w,h,.066)
    for(const y of [-.417,.431]){
      opening.box(0x9b825b,0,y,-.133,.719,.731,.037)
      for(const s of sides)opening.box(0xcbb089,s*.168,y,-.102,.296,.662,.026)
    }
    opening.add('brass',0xd6a450,.37,0,-.063,.061,.124,.078)
    return
  }
  face.box(butter,0,base/2-.032,-.133,w,base+.064,.268)
  face.box(ochre,0,.243,.026,w,.566,.141)
  face.box(butter,0,.548,.003,w,.116,.133,0,0,-.21)
  face.box(white,0,(.638+base)/2,.016,w+.003,base-.638,.037)
  const bottom=base+h
  face.box(butter,0,(bottom+1.83)/2,-.133,w,1.83-bottom,.268)
  face.box(white,0,(bottom+1.784)/2,.016,w+.003,1.784-bottom,.037)
  opening.box(0x443128,0,0,-.221,w,h,.031)
  for(let k=-4;k<=4;k++)for(const s of sides){
    const x=k*.039
    opening.box(0xc1a173,x,-s*x,-.195,(w-2*Math.abs(x))*Math.SQRT2,.012,.015,0,s*pi/4)
  }
}

function balustrade(b:Batch,front:boolean){
  const width=2*2.318*tan
  for(const s of front?sides:[0]){
    const w=front?(width-1.058)/2:width,x=(width-w)*s/2
    b.box(sand,x,2.424,2.318,w,.813,.18)
    const face=w-.157
    for(const d of sides){
      const inset=b.at(x,0,2.318+.094*d,d>0?0:pi)
      inset.box(white,0,2.456,0,face,.662,.012)
      shoulders(inset,face,2.125,2.787,front?.06:.125,.012)
    }
    b.box(cream,x,2.883,2.318,w+.01,.135,.244)
    if(front)b.box(cream,s*.57,2.467,2.411,.107,.889,.208)
  }
}

function column(b:Batch){
  const d=2.345/cos
  b.box(corn,0,.994,d-.1,.387,2.004,.275)
  b.box(ochre,0,.225,d-.044,.402,.556,.328)
  b.box(butter,0,.526,d-.069,.387,.131,.33,0,0,-.318)
  b.box(white,0,2.078,d,.544,.098,.536)
  for(const [y,r,h] of [[2.162,.519,.091],[2.223,.451,.044],[4.548,.446,.046],[4.614,.51,.079]]){
    b.add('post',cream,0,y,d,r,h,r)
  }
  b.add('post',corn,0,3.381,d,.378,2.319,.378)
  b.box(white,0,4.701,d,.554,.119,.563)
  const z=2.229/cos
  b.box(sand,0,5.642,z,.304,.777,.272)
  b.add('post',sand,0,6.024,z,.302,.278,.302,0,0,pi/2)
}

export function coreto(b:Batch,root:T.Group,walls:Walls,rooms:Room[]){
  const block=barrier(walls,coretoFrame)
  const oct=(color:number,y:number,h:number,a:number)=>b.add('octagon',color,0,y,0,2*a/cos,h,2*a/cos)
  rooms.push({name:coretoName,frame:atDoor(coretoFrame,0,apothem),door:0,front:0,back:-2*apothem,
    width:2*apothem,floor:rise,lightHeight:2.258,octagonal:true,stairs:{width:1.765,run,landing:0}})
  stair(root,b,block)
  oct(0x73513b,.937,1.993,2.076)
  oct(sand,1.916,.08,apothem-.029)
  oct(white,1.984,.083,apothem)
  oct(0xc3ac94,rise-.013,.026,apothem-.014)
  for(let i=0;i<8;i++){
    const a=i*pi/4,side=b.at(0,0,0,a)
    if(i===0){
      side.box(butter,0,.932,2.219,1.958,1.922,.235)
      for(const s of sides)block(s*.77,2.384,.506,.312)
    }else{
      panel(side,i===3)
      block(2.35*Math.sin(a),2.35*Math.cos(a),2.004,.245,a)
    }
    column(b.at(0,0,0,a+angle))
    balustrade(side,i===0)
    // The parapet sits well back from the projecting slab.
    side.box(butter,0,4.884,2.345,4.69*tan,.335,.348)
    side.box(cream,0,5.576,2.184,4.454*tan,.601,.123)
    side.box(sand,0,5.734,2.256,.107,.444,.135)
    side.add('post',sand,0,5.512,2.256,.106,.132,.107,0,0,pi/2)
    side.add('post',sand,0,5.954,2.256,.107,.134,.107,0,0,pi/2)
  }
  oct(cream,5.094,.172,3.362)
  oct(0xc4bea8,5.218,.094,3.424)
  oct(0xf7e6c5,5.272,.036,3.426)
  oct(0x7c7a73,5.309,.047,2.159)
  b.add('post',sand,0,4.994,0,.246,.067,.246)
  b.add('globe',0xffeac4,0,4.928,0,.114,.107,.114)
}
