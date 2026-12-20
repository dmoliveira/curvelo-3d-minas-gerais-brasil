import * as T from 'three'
import {random} from './kit'
import {west,north} from './grid'
import type {Ground} from './landmarks'

// Only high-confidence open vegetation gets tall tufts. Each 5 m sample
// seeds the same cluster every time a neighbourhood streams back in.
export class Meadow {
  private pixels:ImageData
  private grass=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  constructor(land:T.Texture<HTMLImageElement>,time:{value:number}){
    const canvas=document.createElement('canvas')
    canvas.width=land.image.width;canvas.height=land.image.height
    const ctx=canvas.getContext('2d')!
    ctx.drawImage(land.image,0,0)
    this.pixels=ctx.getImageData(0,0,canvas.width,canvas.height)
    this.grass.onBeforeCompile=shader=>{
      shader.uniforms.breeze=time
      shader.vertexShader='uniform float breeze; attribute float tip;\n'+shader.vertexShader
        .replace('#include <begin_vertex>',`
          #include <begin_vertex>
          float gust=sin(.36*position.x+.29*position.z+breeze*2.);
          transformed.x+=tip*(.16+.26*gust);
          transformed.z+=tip*.13*sin(gust+breeze);
        `)
    }
  }

  add(group:T.Group,x:number,z:number,ground:Ground,clear:(x:number,z:number)=>boolean){
    const points:number[]=[],colors:number[]=[],tips:number[]=[]
    const {width,height,data}=this.pixels
    const cx=Math.floor((x-west)/5),cz=Math.floor((z-north)/5)
    for(let j=Math.max(0,cz-17);j<=Math.min(height-1,cz+17);j++)
      for(let i=Math.max(0,cx-17);i<=Math.min(width-1,cx+17);i++){
        const index=i+j*width
        if(data[index*4+1]<202)continue
        const rand=random(Math.imul(index,35731))
        const u=west+5*(i+rand()),v=north+5*(j+rand())
        if(Math.hypot(u-x,v-z)>84||!clear(u,v))continue
        const y=ground(u,v)-.13,size=.16+.38*rand()
        const straw=rand()>.72
        for(let n=0;n<13;n++){
          const angle=n*2.4,s=Math.sin(angle),c=Math.cos(angle),r=rand()*.48
          const a=u+c*r,b=v+s*r,h=size*(.56+rand()*.59)
          points.push(a-.056*s,y,b+.056*c,a+.056*s,y,b-.056*c,a+c*.42*h,y+h,b+s*.42*h)
          colors.push(.103,.123,.027,.17,.17,.045,...(straw?[.99,.74,.25]:[.54,.64,.14]))
          tips.push(0,0,h)
        }
      }
    if(!points.length)return
    const shape=new T.BufferGeometry()
    shape.setAttribute('position',new T.Float32BufferAttribute(points,3))
    shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    shape.setAttribute('tip',new T.Float32BufferAttribute(tips,1))
    shape.computeVertexNormals()
    const mesh=new T.Mesh(shape,this.grass)
    mesh.receiveShadow=true
    group.add(mesh)
  }
}
