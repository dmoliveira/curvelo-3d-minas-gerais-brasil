import * as T from 'three'

// Eaves are already stored in the atlas outline. Additional nodes are
// [x, z, inset] in centimetres relative to the same centroid. Every face
// starts on its own wall so the clay tiles can run down that specific slope.
export type HipPlan=[nodes:number[],faces:number[][]]

type Slope={points:T.Vector2[],insets:number[],faces:number[][],rise:number}

// The common four-sided case needs no additional download. Keep its ridge
// parallel to the long edges and fall back to a slab on folded outlines.
function quad(points:T.Vector2[],maxRise:number):Slope|undefined{
  let [a,b,c,d]=points
  if(a.distanceTo(b)>b.distanceTo(c))[a,b,c,d]=[b,c,d,a]
  const width=(a.distanceTo(b)+c.distanceTo(d))*.5
  const u=a.clone().lerp(b,.5),v=c.clone().lerp(d,.5)
  const inset=Math.min(.48,width*.42/u.distanceTo(v))
  const p=u.clone().lerp(v,inset),q=v.clone().lerp(u,inset)
  if(![p,q].every(r=>points.every((s,i)=>{
    const end=points[(i+1)%4]
    return (end.x-s.x)*(r.y-s.y)<(end.y-s.y)*(r.x-s.x)
  })))return
  return {points:[a,b,c,d,p,q],insets:[0,0,0,0,1,1],
    faces:[[0,1,4],[1,2,5,4],[2,3,5],[3,0,4,5]],rise:Math.min(1.5,width*.15,maxRise)}
}

function pitched(points:T.Vector2[],maxRise:number,x:number,z:number,plan?:HipPlan):Slope|undefined{
  if(maxRise<=0)return
  if(points.length===4)return quad(points,maxRise)
  // Edited street outlines can have fewer edges than the imported roof.
  if(!plan||plan[1].length!==points.length)return
  const [extra,faces]=plan
  const vertices=points.slice(),insets=points.map(()=>0)
  for(let j=0;j<extra.length;j+=3){
    vertices.push(new T.Vector2((x+extra[j])/100,(z+extra[j+1])/100))
    insets.push(extra[j+2])
  }
  const peak=Math.max(...insets)
  return {points:vertices,insets:insets.map(n=>n/peak),faces,rise:Math.min(maxRise,peak*.0032,2.4)}
}

const colors=[0xffffff,0xf6d2bc,0xe4c9b7,0xdeaf9d,0xcabcd0,0xf4dac2].map(c=>new T.Color(c))

export class Roofs {
  readonly tiled:boolean
  constructor(tiled=false){this.tiled=tiled}
  vertices:number[]=[]
  uv:number[]=[]
  colors:number[]=[]
  // A shallow curved ridge cap follows each shared sloping edge. It uses the
  // same geometry buffer and tile material as the roof and adds no draw calls.
  private cap(a:T.Vector2,b:T.Vector2,h:number,k:number){
    const span=a.distanceTo(b)
    if(span<.35)return
    const dx=(b.x-a.x)/span,dz=(b.y-a.y)/span
    for(let j=0;j<4;j++){
      const t=j*Math.PI/4,s=(j+1)*Math.PI/4
      const v=.097*Math.cos(t),w=.097*Math.cos(s)
      const y=.028+.081*Math.sin(t),z=.028+.081*Math.sin(s)
      const ax=a.x-dz*v,az=a.y+dx*v,bx=b.x-dz*v,bz=b.y+dx*v
      const cx=a.x-dz*w,cz=a.y+dx*w,ex=b.x-dz*w,ez=b.y+dx*w
      this.vertices.push(ax,h+y,az,bx,k+y,bz,cx,h+z,cz,cx,h+z,cz,bx,k+y,bz,ex,k+z,ez)
      this.uv.push(j*.05,0,j*.05,span,(j+1)*.05,0,(j+1)*.05,0,j*.05,span,(j+1)*.05,span)
    }
  }
  cover(outline:T.Vector2[],top:number,maxRise:number,x:number,z:number,id:number,detail:boolean,plan?:HipPlan,tint?:number){
    const slope=pitched(outline,maxRise,x,z,plan)
    const start=this.vertices.length
    if(!slope){
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(outline,[])){
        for(const p of [outline[c],outline[b],outline[a]]){
          this.vertices.push(p.x,top,p.y)
          this.uv.push(p.x,-p.y)
        }
      }
    }else{
      const {points,insets,faces,rise}=slope
      const heights=insets.map(v=>top-rise+v*rise)
      for(const face of faces){
        const corners=face.map(j=>points[j])
        const [a,b]=corners,dir=b.clone().sub(a).normalize()
        const triangles=face.length===3?[[2,1,0]]:T.ShapeUtils.triangulateShape(corners,[])
        for(const [i,j,k] of triangles){
          for(const index of [k,j,i]){
            const p=corners[index],u=p.x-a.x,v=p.y-a.y
            this.vertices.push(p.x,heights[face[index]],p.y)
            this.uv.push(dir.x*u+dir.y*v,Math.hypot(dir.y*u-dir.x*v,insets[face[index]]*rise))
          }
        }
        if(detail)for(let j=1;j<face.length;j++){
          const from=face[j],to=face[(j+1)%face.length]
          if(from<to)this.cap(points[from],points[to],heights[from],heights[to])
        }
      }
    }
    if(this.tiled){
      const c=tint===undefined?colors[Math.abs(id)%colors.length]:new T.Color(tint)
      for(let i=start;i<this.vertices.length;i+=3)this.colors.push(c.r,c.g,c.b)
    }
    return slope?.rise??0
  }
  mesh(material:T.Material) {
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(this.vertices,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    if(this.tiled)geometry.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,material)
    mesh.castShadow=mesh.receiveShadow=true
    return mesh
  }
}
