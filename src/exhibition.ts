import * as T from 'three'
import {Batch,pi,sign} from './kit'
import type {barrier} from './rooms'

const brass=0xc39553,oak=0x95522e,iron=0x343339,ivory=0xfff7e1
const sides=[-1,1]

function signalBell(b:Batch){
  b.add('shade',0x442311,0,.017,0,1.95,1,1.78)
  b.add('wood',0x503626,0,.067,0,.92,.134,.83)
  b.add('wood',oak,0,.68,0,.78,1.14,.69)
  for(let j=-3;j<=3;j++)b.add('wood',0xb06942,j*.103,.687,.348,.089,1.1,.03)
  b.add('wood',0x5f3e30,0,1.282,0,.872,.087,.79)
  b.add('brass',brass,0,1.094,.369,.37,.12,.024)
  // Cast-iron cradle and pivot above the pedestal.
  for(const k of sides){
    b.add('brass',iron,k*.345,1.63,0,.068,.605,.078)
    b.add('brass',iron,k*.252,1.427,0,.052,.274,.064,0,-k*.82)
    b.add('post',iron,k*.346,1.923,0,.14,.109,.14,0,0,pi/2)
  }
  b.add('brass',iron,0,1.919,0,.84,.074,.08)
  b.add('bell',brass,0,1.454,0,1,1,1)
  b.add('brass',0x4c362a,0,1.602,0,.03,.391,.03)
  b.add('ball',0x674525,0,1.417,0,.091,.091,.09)
}

function fanlight(b:Batch,w:number,y:number){
  b.add('fanlight',0xfff5cd,0,y,0,w,w,1)
  b.add('arch',oak,0,y,.026,w+.15,w+.15,.88)
  b.add('arch',ivory,0,y,.046,w*.61,w*.61,.53)
  for(let i=-2;i<=2;i++){
    const a=i*pi/6
    b.box(0xb79573,w*.24*Math.sin(a),y+w*.24*Math.cos(a),.064,.034,.49*w,.044,0,-a)
  }
  b.box(ivory,0,y,.06,w+.21,.093,.126)
}

// The station gallery has a central bell, freestanding ochre panels,
// tall fanlights and a timber-lined ceiling in the Circuito photographs.
export function exhibition(b:Batch,root:T.Object3D,block:ReturnType<typeof barrier>,w:number,d:number,h:number,floor:number){
  const center=-d*.53
  signalBell(b.at(0,0,center))
  block(0,center,.92,.83)
  b.add('marble',0xcab9ac,0,-.11,-d/2,w,.22,d)
  b.add('wall',ivory,0,h/2,-d+.08,w,h,.18)
  const back=b.at(0,0,-d+.19)
  back.box(oak,0,1.314,0,2.42,2.63,.11)
  fanlight(back.at(0,0,.074),2.34,2.61)
  for(const s of sides){
    back.add('wood',0xb59073,s*.559,1.285,.072,1.08,2.52,.087)
    for(let i=0;i<3;i++)back.box(oak,s*.559,.47+.79*i,.12,.89,.66,.049)
    const x=s*(w/2-.08)
    b.add('wall',ivory,x,h/2,-d/2,.19,h,d)
    b.add('wood',oak,x-s*.102,.084,-d/2,.074,.17,d)
    b.add('wood',0xa66946,s*w/4,h-.46,-d/2,w*.51,.11,d,0,-s*.147)
    b.add('gable',ivory,0,h-.488,s<0?-d+.19:-.235,w,.9,.1)
    for(let i=0;i<3;i++){
      const z=-d*(i+.5)/3
      b.add('wood',0x573527,s*w/4,h-.557,z,w*.51,.14,.128,0,-s*.147)
      b.add('brass',iron,s*w*.24,h-.77,z,.026,.49,.026)
      b.add('light',0xfff5d6,s*w*.24,h-1.046,z,.084,.097,.81)
      const pane=b.at(x-s*.129,0,z,-s*pi/2)
      pane.box(0xac7c54,0,1.86,0,1.65,2.33,.059)
      pane.add('light',0xfff5e7,0,1.86,.037,1.43,2.17,.052)
      fanlight(pane.at(0,0,.042),1.51,3)
      for(const k of sides){
        pane.box(ivory,k*.257,1.86,.073,.047,2.23,.074)
        pane.add('wood',0xb98f65,k*.984,1.86,.09,.315,2.33,.077)
      }
      for(let j=-1;j<=1;j++)pane.box(ivory,0,1.86+j*.56,.079,1.47,.042,.093)
    }
    const px=s*(w/2-1.69),z=-d*(s<0?.62:.42)
    const panel=b.at(px,0,z,-s*pi*.319)
    panel.box(0xcb683f,0,1.36,0,2.53,2.72,.134)
    panel.box(0x553828,0,1.64,.092,2.04,1.21,.083)
    panel.box(ivory,-.6,.882,.081,.83,.17,.028)
    block(px,z,2.53,.17,-s*pi*.319)
    const map=new T.TextureLoader().load('./art/'+(s<0?'estacao':'saogeraldo')+'.webp')
    map.colorSpace=T.SRGBColorSpace
    const photo=new T.Mesh(new T.PlaneGeometry(1.91,1.075),new T.MeshBasicMaterial({map}))
    photo.rotation.y=-s*pi*.319
    photo.position.set(px,floor+1.64,z).add(new T.Vector3(0,0,.14).applyQuaternion(photo.quaternion))
    root.add(photo)
    const caption=new T.Group()
    caption.position.set(px,floor,z)
    caption.rotation.y=photo.rotation.y
    sign(caption,s<0?'ESTAÇÃO':'SÃO GERALDO',-.6,.88,.102,.78,.117,0,'#3f271c',null)
    root.add(caption)
    const screen=b.at(s*2.84,0,-d+1.83,s*.22)
    screen.box(ivory,0,1.23,0,2.73,2.46,.104)
    block(s*2.84,-d+1.83,2.73,.104,s*.22)
    for(const k of sides){
      screen.add('wood',oak,k*.614,1.59,.062,1.12,.81,.041)
      screen.box(0xe2c18f,k*.614,1.59,.092,1.032,.734,.024)
      for(let j=-3;j<=3;j++)screen.box(0x815d40,k*.614,1.59+.059*j,.108,.66-.051*(j%3),.012,.016)
    }
  }
}
