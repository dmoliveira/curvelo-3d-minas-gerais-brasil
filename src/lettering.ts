import * as T from 'three'

// Plain painted lettering, without photographic textures or brand assets.
// Each row is a mask. Ink colour comes from the vertices and the width
// of the panel is set in metres by the individual frontage.
const lines=[
  'GRIS','Eficaz','GALERIA','835','ESPAÇO LIVRE','DUARTE','DESPACHANTE',
  'VIMAIS','RESTAURANTE','SABOR NO PÃO','WL PLACAS','PLACAS VEICULARES',
  'Fazendo a Festa','7','9','4','E','MOTOTÁXI','Sacolão Santo Antônio','BAR DO ZALEM','ROTATIVO',
  'OAB','O','A','B','729','731','Odontologia','SUPER MINAS','699','CAIXA','Café','Pão de queijo'
] as const
export type Lettering=typeof lines[number]
const width=512,height=80
export function letteringSheet(){
  const canvas=document.createElement('canvas')
  canvas.width=width;canvas.height=height*lines.length
  const ctx=canvas.getContext('2d')!
  ctx.font='bold 56px sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='white'
  lines.forEach((text,i)=>{
    ctx.save()
    ctx.translate(width/2,height*(i+.525))
    ctx.scale((width-36)/ctx.measureText(text).width,1)
    ctx.fillText(text,0,0)
    ctx.restore()
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  return new T.MeshBasicMaterial({map,vertexColors:true,alphaTest:.35})
}

// All words in a streamed area share one draw and one persistent atlas.
// Only the four vertices per word have to be replaced on a cell change.
export class StreetLetters{
  positions:number[]=[]
  colors:number[]=[]
  uvs:number[]=[]
  indices:number[]=[]
  add(transform:T.Matrix4,text:Lettering,ink:number,x:number,y:number,z:number,w:number,h:number){
    const row=lines.indexOf(text),start=this.positions.length/3,tint=new T.Color(ink)
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const p=new T.Vector3(x+w*(u-.5),y+h*(v-.5),z).applyMatrix4(transform)
      this.positions.push(p.x,p.y,p.z)
      this.colors.push(tint.r,tint.g,tint.b)
      this.uvs.push(u,1-(row+1-v)/lines.length)
    }
    this.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  mesh(material:T.MeshBasicMaterial){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(this.uvs,2))
    geo.setIndex(this.indices)
    const mesh=new T.Mesh(geo,material)
    mesh.name='street lettering'
    return mesh
  }
}
