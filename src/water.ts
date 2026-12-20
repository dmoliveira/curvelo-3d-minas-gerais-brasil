import * as T from 'three'
import {Batch,random,Walls} from './kit'
import type {Pair,Streets} from './places'
import type {Ground} from './landmarks'

// Feather the banks into the garden floor using the same projection and
// texture as the canopy mask. This keeps the source vegetation data intact.
export function grassyBanks(cover:T.Texture<HTMLImageElement|HTMLCanvasElement>,atlas:Streets){
  const mask=document.createElement('canvas')
  mask.width=cover.image.width
  mask.height=cover.image.height
  const ctx=mask.getContext('2d')!
  ctx.drawImage(cover.image,0,0)
  ctx.scale(mask.width/3600,mask.height/3800)
  ctx.translate(1640,2160)
  ctx.globalCompositeOperation='lighten'
  ctx.lineJoin=ctx.lineCap='round'
  const paint=(points:Pair[],width:number)=>{
    ctx.beginPath()
    for(const [x,z] of points)ctx.lineTo(x/100,z/100)
    for(const [scale,grey] of [[1.85,44],[1.3,90],[1,154]]){
      ctx.strokeStyle='rgb('+[grey,grey,grey].join(',')+')'
      ctx.lineWidth=scale*width
      ctx.stroke()
    }
  }
  for(const [wet,ring] of atlas.parks)if(wet)paint(ring,19)
  for(const line of atlas.waterways)paint(line,8)
  cover.image=mask
  cover.needsUpdate=true
}

// A bounded distance field keeps the water level at the shoreline without
// flattening a rectangular section of the city. The blend extends uphill.
export function basin(ring:Pair[],sample:Ground){
  const points=ring.map(([x,z])=>new T.Vector2(x/100,z/100))
  const area=new T.Box2().setFromPoints(points).expandByScalar(60)
  const centre=area.getCenter(new T.Vector2())
  const level=sample(centre.x,centre.y)
  const {x:left,y:top}=area.min
  const w=Math.ceil((area.max.x-left)/4)+1,h=Math.ceil((area.max.y-top)/4)+1
  function distance(x:number,z:number){
    let inside=false,best=Infinity
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      const u=b.x-a.x,v=b.y-a.y
      if((a.y>z)!==(b.y>z)&&x<a.x+(z-a.y)*u/v)inside=!inside
      const k=T.MathUtils.clamp(((x-a.x)*u+(z-a.y)*v)/(u*u+v*v||1),0,1)
      best=Math.min(best,(x-a.x-u*k)**2+(z-a.y-v*k)**2)
    }
    return Math.sqrt(best)*(inside?-1:1)
  }
  const field=new Float32Array(w*h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)field[j*w+i]=distance(left+4*i,top+4*j)
  function bank(x:number,z:number){
    const u=(x-left)/4,v=(z-top)/4
    if(u<0||v<0||u>=w-1||v>=h-1)return Infinity
    const i=Math.floor(u),j=Math.floor(v),k=j*w+i,a=u-i,b=v-j
    return (1-b)*((1-a)*field[k]+a*field[k+1])+b*((1-a)*field[k+w]+a*field[k+w+1])
  }
  return {ring,points,bank,level}
}

export function shoreline(lake:ReturnType<typeof basin>,b:Batch,walls:Walls,clear:(x:number,z:number)=>boolean){
  const {points,level}=lake
  const rand=random(Math.round(points[0].x*101))
  for(let i=1;i<points.length;i++){
    const a=points[i-1],p=points[i]
    const dx=p.x-a.x,dz=p.y-a.y,length=a.distanceTo(p)
    if(length<.01)continue
    const yaw=Math.atan2(-dz,dx),n=Math.ceil(length/3.2)
    // Positive winding in east/south coordinates. Local +Z faces the lake.
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,x=a.x+t*dx,z=a.y+t*dz
      if(!clear(x,z))continue
      walls.add(x,z,length/n+.03,.15,yaw)
      const edge=b.at(x,level-.052,z,yaw)
      const size=rand()*.32+.21
      for(let k=0;k<5;k++){
        const r=size*(.65+rand()*.73)
        edge.add('produce',rand()<.5?0x9e8161:0x6e6956,rand()*2.96-1.48,-.04,rand()*.6-.4,
          r*1.7,r*.72,r,rand()*3,rand()*.4)
      }
      if(rand()<.33)continue
      const reeds=edge.at(rand()-.5,0,rand()*.47)
      for(let k=0;k<14;k++){
        const h=rand()*.81+.37,u=rand()*1.53-.76,v=rand()*.76-.38
        reeds.add('blade',k%3?0x849438:0xbba84e,u,h*.4,v,.077,h,.081,rand()*3,rand()-.5)
        if(k%6===0){
          reeds.add('post',0x877438,u,h*.5,v,.019,h,.019)
          reeds.add('post',0x683e27,u,h,v,.054,.236,.054)
        }
      }
      if(rand()<.28)for(let k=0;k<7;k++){
        const r=.23+rand()*.25
        reeds.add('post',k%2?0x759d4c:0x57804a,rand()*1.7-.85,.027,rand()*1.27+.84,r,.018,r,rand()*3)
      }
    }
  }
}
