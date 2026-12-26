import * as T from 'three'
import type {Ground} from './landmarks'
import type {Pair} from './places'

export class Surface {
  vertices:number[]=[]
  uv:number[]=[]
  indices:number[]=[]
  // Sample inside the actual park/lake boundary. Split long triangular faces
  // until their interiors follow the same terrain grid as the nearby streets.
  patch(points:Pair[],ground:Ground,offset:number,step=8) {
    const ring=points.map(([x,z])=>new T.Vector2(x/100,z/100))
    const faces=T.ShapeUtils.triangulateShape(ring,[])
    if(!faces.length)return
    const first=this.vertices.length/3
    // Each edge has one midpoint, independent of which face visits it
    // first. Keep that index local to the patch. Coincident edges of
    // asphalt and a raised walk deliberately have different heights.
    const split=new Map<number,number>()
    const tri=(a:number,b:number,c:number):void=>{
      const p=ring[a],q=ring[b],r=ring[c]
      const ab=p.distanceToSquared(q),ac=p.distanceToSquared(r),bc=q.distanceToSquared(r)
      if(Math.max(ab,ac,bc)<=step*step){
        this.indices.push(first+c,first+b,first+a)
        return
      }
      if(bc>ab&&bc>=ac)return tri(b,c,a)
      if(ac>ab)return tri(c,a,b)
      // Triangular indexing pairs two nonnegative integers without
      // rounding map coordinates or imposing a 16-bit index limit.
      const hi=Math.max(a,b),key=hi*(hi+1)/2+Math.min(a,b)
      let m=split.get(key)
      if(m===undefined){
        m=ring.length
        split.set(key,m)
        ring.push(p.clone().lerp(q,.5))
      }
      tri(a,m,c)
      tri(m,b,c)
    }
    for(const [a,b,c] of faces)tri(a,b,c)
    for(const p of ring){
      this.vertices.push(p.x,ground(p.x,p.y)+offset,p.y)
      this.uv.push(p.x,-p.y)
    }
  }
  // All slabs sample the same height field, including at tile boundaries.
  grid(x:number,z:number,w:number,d:number,angle:number,offset:number,ground:Ground,step=4) {
    const n=Math.ceil(w/step),m=Math.ceil(d/step)
    const cos=Math.cos(angle),sin=Math.sin(angle)
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++) {
      const a=w*(i/n-.5),b=d*(j/m-.5)
      const px=x+cos*a+sin*b,pz=z-sin*a+cos*b
      const k=this.vertices.length/3
      this.vertices.push(px,ground(px,pz)+offset,pz)
      this.uv.push(px,-pz)
      if(i&&j)this.indices.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
    }
  }
  mesh(mat:T.Material) {
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.vertices,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    geo.setIndex(this.indices);geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,mat)
    mesh.receiveShadow=true
    return mesh
  }
}
