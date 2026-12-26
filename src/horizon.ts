import {schoolId} from './crechePlan'
import {brickId} from './indaiaPlan'
import {canopyIds} from './forecourts'
import * as T from 'three'
import {aguaBoa,outline,profile,type Building} from './footprints'
import type {Ground} from './landmarks'
import type {Blocks} from './places'
import {modelRoofs} from './placement'

export const streetRange=245
export const skylineRange=640

function shell(row:Building,ground:Ground){
  const points=outline(row)
  const levels=points.map(p=>ground(p.x,p.y))
  return {
    points,base:Math.min(...levels)-1.5,minTop:Math.max(...levels)+3.4,
    elevation:ground(row[0]/100,row[1]/100),
    roof:T.ShapeUtils.triangulateShape(points,[]),
    today:profile(row,true),past:profile(row,false)
  }
}

const clay=new T.Color(0xb6654b),concrete=new T.Color(0xb2aba2)
const walls=[0xc7b69d,0xdcd0bc,0xbca992,0xcac3af].map(c=>new T.Color(c))

// The same centroid chooses either a detailed, collidable building or a
// low-detail shell. Cache triangulations across streamed cells. All distant
// walls and roofs share one draw with no shadows, windows or physics.
export class Horizon {
  private cache=new WeakMap<Building,ReturnType<typeof shell>>()
  private material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1})
  mesh(blocks:Blocks,ground:Ground,x:number,z:number,modern:boolean){
    const visible:Building[]=[]
    let count=0
    const cx=Math.floor(x/128),cz=Math.floor(z/128),range=Math.ceil(skylineRange/128)
    for(let i=cx-range;i<=cx+range;i++)for(let j=cz-range;j<=cz+range;j++){
      for(const row of blocks.cells[i+':'+j]??[]){
        const d2=(row[0]/100-x)**2+(row[1]/100-z)**2
        if(d2<streetRange**2||d2>=skylineRange**2||modelRoofs.has(row[2])||canopyIds.has(row[2]))continue
        if(!modern&&(row[2]===brickId||row[2]===schoolId))continue
        if(modern&&row[2]===12411){
          for(const part of aguaBoa(row)){
            visible.push(part)
            count+=(part.length-6)/2
          }
        }else{
          visible.push(row)
          count+=(row.length-6)/2
        }
      }
    }
    const position=new T.BufferAttribute(new Float32Array(count*9),3)
    const color=new T.BufferAttribute(new Float32Array(count*9),3)
    const index:number[]=[]
    let start=0
    for(const row of visible){
      let shape=this.cache.get(row)
      if(!shape){
        shape=shell(row,ground)
        this.cache.set(row,shape)
      }
      const {points,base,minTop,elevation,roof}=shape
      const {height,floors,shop,shed}=modern?shape.today:shape.past
      const roofColor=!shop&&!shed&&floors<=2?clay:concrete
      const wall=walls[Math.abs(row[2])%walls.length]
      const top=Math.max(elevation+height,minTop)
      for(let k=0;k<points.length;k++){
        const p=points[k],a=start+k*3,b=start+((k+1)%points.length)*3
        position.setXYZ(a,p.x,base,p.y)
        position.setXYZ(a+1,p.x,top,p.y)
        position.setXYZ(a+2,p.x,top,p.y)
        color.setXYZ(a,wall.r*.52,wall.g*.52,wall.b*.52)
        color.setXYZ(a+1,wall.r,wall.g,wall.b)
        color.setXYZ(a+2,roofColor.r,roofColor.g,roofColor.b)
        index.push(a,b,a+1,a+1,b,b+1)
      }
      for(const [a,b,c] of roof)index.push(start+c*3+2,start+b*3+2,start+a*3+2)
      start+=3*points.length
    }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',position)
    geometry.setAttribute('color',color)
    geometry.setIndex(index)
    const mesh=new T.Mesh(geometry,this.material)
    mesh.name='skyline'
    mesh.frustumCulled=false
    return mesh
  }
}
