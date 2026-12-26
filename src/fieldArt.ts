import * as T from 'three'
import {halfLength,halfWidth} from './fieldLevels'

export const playingWidth=96,playingLength=132

// One continuous skin for the ground. The goalmouths and the middle
// of the pitch collect the most dust. Mow and mark the field just once,
// on the first visit, so it doesn't change when the city streams in.
export function wornGrass(rng:()=>number,turf:T.Texture){
  const canvas=document.createElement('canvas'),w=canvas.width=1536,h=canvas.height=1152
  const g=canvas.getContext('2d')!
  const scaleX=w/playingLength,scaleZ=h/playingWidth
  g.fillStyle='#99905c'
  g.fillRect(0,0,w,h)
  const scatter=(x:number,z:number,rx:number,rz:number,ink:string,weight:number)=>{
    g.save()
    g.translate(w/2+x*scaleX,h/2+z*scaleZ)
    g.scale(rx*scaleX,rz*scaleZ)
    const colour=g.createRadialGradient(0,0,0,0,0,1)
    colour.addColorStop(0,ink)
    colour.addColorStop(.58,ink+'a9')
    colour.addColorStop(1,ink+'00')
    g.globalAlpha=weight
    g.fillStyle=colour
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  scatter(1.48,-.541,57.6,31.2,'#b39165',.743)
  scatter(30.118,19.11,18.62,22.15,'#708849',.814)
  scatter(-27.12,-23.3,23.8,19.5,'#8a8d4b',.72)
  // The cleared space between the uphill goal and the roadside gate
  // is pale earth, interrupted by low grass regrowing along both edges.
  scatter(53.252,10.76,20.91,46.73,'#ce9664',.78)
  scatter(48.834,24.436,8.274,22.153,'#d3b386',.852)
  scatter(53.041,-25.616,12.114,24.257,'#859046',.848)
  scatter(-46.775,-6.912,8.414,34.43,'#878849',.741)
  scatter(-4.052,35.118,56.113,4.169,'#b8986f',.942)
  scatter(-1.087,-39.374,73.278,8.155,'#96954e',.884)
  for(let j=0;j<513;j++){
    const x=(rng()-.5)*playingLength,z=(rng()-.5)*playingWidth,d=.426+4.534*rng()
    const colour=['#cc9959','#766d3d','#78934d','#b5aa60','#cfad78'][j%5]
    scatter(x,z,d*1.361,d*.883,colour,.063+rng()*.242)
  }
  for(const side of [-1,1]){
    scatter(side*(halfLength-.827),.702,9.63,11.19,'#d0a473',.84)
    scatter(side*(halfLength-.922),0,3.69,6.28,'#dcb98b',.896)
    scatter(side*(halfLength-11),0,1.676,1.288,'#c8a070',.891)
  }
  scatter(.373,0,2.764,2.514,'#d3af7f',.813)
  g.save()
  g.translate(w/2,h/2)
  g.scale(scaleX,scaleZ)
  g.strokeStyle='#ece0be'
  g.lineWidth=.121
  g.globalAlpha=.44
  g.strokeRect(-halfLength,-halfWidth,2*halfLength,2*halfWidth)
  g.beginPath()
  g.moveTo(0,-halfWidth);g.lineTo(0,halfWidth)
  g.stroke()
  const arc=(x:number,z:number,r:number,a=0,b=2*Math.PI)=>{
    g.beginPath();g.arc(x,z,r,a,b);g.stroke()
  }
  arc(0,0,9.15)
  arc(0,0,.134)
  for(let j=0;j<2;j++){
    g.scale(-1,1)
    for(const [depth,r] of [[16.5,20.16],[5.5,9.16]])
      g.strokeRect(-halfLength,-r,depth,2*r)
    arc(11-halfLength,0,.122)
    const angle=Math.acos(5.5/9.15)
    arc(11-halfLength,0,9.15,-angle,angle)
    arc(-halfLength,-halfWidth,1,0,Math.PI/2)
    arc(-halfLength,halfWidth,1,-Math.PI/2,0)
  }
  g.restore()
  const layer=document.createElement('canvas'),ctx=layer.getContext('2d')!
  g.globalCompositeOperation='overlay'
  for(const [density,strength] of [[29,.096],[113,.186],[391,.267],[w,.436]]){
    layer.width=density
    layer.height=Math.round(density*h/w)
    const im=ctx.createImageData(layer.width,layer.height),data=im.data
    for(let i=0;i<data.length;i+=4){
      const shade=42+Math.floor(rng()*167)
      data[i]=data[i+1]=data[i+2]=shade
      data[i+3]=255
    }
    ctx.putImageData(im,0,0)
    g.globalAlpha=strength
    g.drawImage(layer,0,0,w,h)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  const material=new T.MeshLambertMaterial({map})
  material.onBeforeCompile=shader=>{
    shader.uniforms.grain={value:turf}
    shader.fragmentShader='uniform sampler2D grain;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 tile=vMapUv*vec2(36.87,26.81);
      float flecks=texture2D(grain,tile).g*.71+texture2D(grain,mat2(1.7,-.94,.94,1.7)*tile).g*.29;
      diffuseColor.rgb*=mix(.783,1.166,smoothstep(.064,.312,flecks));
    `)
  }
  return material
}
