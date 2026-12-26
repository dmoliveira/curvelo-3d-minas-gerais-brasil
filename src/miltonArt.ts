import * as T from 'three'

// A panel of fired clay tiles. The channel, the roll over its neighbour
// and the little lip at each overlap also read in silhouette at the gutter.
// Local +Z runs down the roof. The same relief works for glazed ivory.
export function pantiles(){
  const xyz:number[]=[],rgb:number[]=[],ix:number[]=[]
  const profile=[[0,.81],[.13,.99],[.26,.82],[.36,.28],[.56,.05],[.71,.09],[.88,.33],[1,.81]]
  const vertex=(x:number,y:number,z:number,t:number)=>{
    xyz.push(x,y,z)
    rgb.push(t,t,t)
  }
  const quad=(a:number,b:number,c:number,d:number)=>ix.push(a,c,b,b,c,d)
  for(let row=0;row<4;row++)for(let col=0;col<6;col++){
    const shade=.935+.064*Math.sin(row*8.45+col*34.278)
    const start=xyz.length/3
    for(const [u,h] of profile){
      const x=(col+u)/6-.5,z=row/4-.5
      vertex(x,h-.126,z,shade*.76)
      vertex(x,h,z+.25,shade)
    }
    for(let j=0;j<profile.length-1;j++){
      const a=start+j*2
      quad(a,a+2,a+1,a+3)
    }
    // Separate normals on the end grain of each tile.
    const lip=xyz.length/3
    for(const [u,h] of profile){
      const x=(col+u)/6-.5,z=(row+1)/4-.5
      vertex(x,h,z,shade*.94)
      vertex(x,h-.19,z,shade*.63)
    }
    for(let j=0;j<profile.length-1;j++){
      const a=lip+j*2
      quad(a,a+2,a+1,a+3)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  return [geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.77})] as const
}

// A soft wash at the base of limewashed walls with flaked patches and
// vertical rain trails. Deterministic, shared by all the walls in the row.
export function rainMarks(){
  const w=512,h=160,canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  const g=canvas.getContext('2d')!,raster=g.createImageData(w,h)
  let seed=940713
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
  const noise=Array.from({length:64*64},r)
  function value(u:number,v:number){
    const i=Math.floor(u),j=Math.floor(v)
    const n=(x:number,y:number)=>noise[(x&63)+64*(y&63)]
    const a=u-i,b=v-j
    return (1-b)*((1-a)*n(i,j)+a*n(i+1,j))+b*((1-a)*n(i,j+1)+a*n(i+1,j+1))
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x/w,v=1-y/h,k=(y*w+x)*4
    const grain=value(u*44,v*9)*.48+value(u*169,v*27)*.36+r()*.16
    const stain=value(16*u,v*1.61)*.36+grain*.48+value(6*u,v*9)*.16
    const wet=T.MathUtils.smoothstep(stain-.58*v,.31,.617)
    const grit=.62+.45*grain
    raster.data[k]=Math.round(134*grit)
    raster.data[k+1]=Math.round(118*grit)
    raster.data[k+2]=Math.round(101*grit)
    raster.data[k+3]=Math.round(242*wet*(1-v))
  }
  g.putImageData(raster,0,0)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return new T.MeshLambertMaterial({map,transparent:true,depthWrite:false})
}
