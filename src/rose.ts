import * as T from 'three'
import type {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {loadAsset} from './assets'
import {Batch,pi} from './kit'
import {roseHeight} from './basilicaPlan'

// Glass behind the pierced stone. Geometry carries the silhouette and
// daylight shadows; a shared painted texture supplies the smaller leadwork.
function glass(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')!
  c.translate(256,256)
  c.fillStyle='#fff1c4';c.fillRect(-256,-256,512,512)
  function circle(x:number,y:number,r:number,color:string,stroke='#32253b',width=3){
    c.beginPath();c.arc(x,y,r,0,2*pi)
    c.fillStyle=color;c.fill()
    c.lineWidth=width;c.strokeStyle=stroke;c.stroke()
  }
  circle(0,0,211,'#332943')
  for(let i=0;i<6;i++){
    c.rotate(pi/3)
    for(const side of [-1,1]){
      c.save();c.scale(side,1)
      c.beginPath();c.moveTo(0,-57);c.lineTo(79,-141)
      c.bezierCurveTo(72,-203,17,-203,0,-182)
      c.fillStyle='#82405c';c.fill();c.stroke()
      circle(33,-149,29,'#9d6086','#e2a456',4)
      circle(33,-149,18,'#436485')
      circle(33,-149,8,'#f7c972')
      circle(18,-91,16,'#645f8b')
      c.restore()
    }
    circle(0,-119,17,'#bd6b47')
    circle(0,-119,9,'#e8cd7e')
  }
  circle(0,0,51,'#6e3549')
  for(let i=0;i<8;i++){
    circle(0,26,13,'#456a89','#d4a555',3)
    c.rotate(pi/4)
  }
  circle(0,0,16,'#efc774')
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}

export async function roseWindow(root:T.Group,loader:GLTFLoader){
  const {scene}=await loadAsset('./city/saogeraldo.glb',url=>loader.loadAsync(url))
  const stone=scene.getObjectByName('rose') as T.Mesh
  stone.material=new T.MeshStandardMaterial({color:0x97ab88,roughness:.82})
  stone.castShadow=stone.receiveShadow=true
  // Sculta's XY plane exports in XZ. Rotate its thickness into the façade.
  stone.rotation.x=pi/2
  const pane=new T.CircleGeometry(1.98,80),map=glass()
  const molding=new T.Mesh(new T.TorusGeometry(1.62,.045,8,80),new T.MeshStandardMaterial({color:0x6e8365}))
  molding.position.z=.096
  for(const side of [1,-1]){
    const frame=new T.Group()
    frame.position.set(0,roseHeight,side>0?21.29:20.49)
    if(side<0)frame.rotation.y=pi
    const panel=new T.Mesh(pane,new T.MeshStandardMaterial({
      map,emissiveMap:map,emissive:0xffffff,color:side>0?0x675d6a:0xffffff,emissiveIntensity:side>0?.055:1.55,roughness:.35
    }))
    panel.position.z=-.104
    frame.add(panel,stone.clone(),molding.clone())
    root.add(frame)
  }
}

export function roseTrim(b:Batch){
  for(const side of [1,-1]){
    const front=b.at(0,roseHeight,side>0?21.29:20.49,side>0?0:pi)
    front.add('ring',0x65826a,0,0,0,4.51,4.51,1.64)
    front.add('ring',0xf6deb1,0,0,.103,.92,.92,.54)
  }
}
