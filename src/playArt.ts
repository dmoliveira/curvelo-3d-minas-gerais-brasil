import * as T from 'three'

const orange=0xff8521,yellow=0xffb11c,green=0x19ac62,blue=0x2065d2
type Point=[number,number,number]

// Each slide is a continuous curved shell. Keep the section upright on
// the spiral instead of letting its normal turn over on the way down.
// All four use one vertex-coloured mesh, including the rims at the exits.
function slides(){
  const vertices:number[]=[],indices:number[]=[],colors:number[]=[]
  const tint=new T.Color()
  function chute(path:Point[],r:number,colour:number,closed=false,tip=1,lining=false){
    const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
    const count=path.length*7,segments=closed?28:18
    const row=segments+1,offset=vertices.length/3
    for(let i=0;i<=count;i++){
      const t=i/count,centre=curve.getPointAt(t),tangent=curve.getTangentAt(t)
      const right=new T.Vector3(-tangent.z,0,tangent.x).normalize()
      const up=new T.Vector3().crossVectors(right,tangent)
      const end=t>tip
      for(let j=0;j<=segments;j++){
        const angle=(j/segments-.5)*Math.PI*(closed?2:1.029)
        const lip=!closed&&(j===0||j===segments)
        const radius=r*(lip?1.103:closed&&(i>count-3||i<2)?1.065:1)
        const pt=centre.clone().addScaledVector(right,radius*Math.sin(angle))
          .addScaledVector(up,radius*(closed?-Math.cos(angle):.652*(1-Math.cos(angle))))
        vertices.push(pt.x,pt.y,pt.z)
        tint.set(end?yellow:colour)
        if(lip)tint.lerp(new T.Color(0xffdb85),.23)
        if(lining)tint.multiplyScalar(.106+.218*Math.abs(2*t-1)**7)
        else if(closed&&i%13===0)tint.multiplyScalar(.734)
        colors.push(tint.r,tint.g,tint.b)
        if(i&&j){
          const k=offset+i*row+j
          if(lining)indices.push(k-row-1,k,k-1,k-row-1,k-row,k)
          else indices.push(k-row-1,k-1,k,k-row-1,k,k-row)
        }
      }
    }
    if(closed&&!lining)chute(path,r-.024,colour,true,1,true)
  }
  chute([[-6.828,1.691,3.551],[-6.789,1.628,3.087],[-6.63,1.393,2.434],
    [-6.263,1.03,1.91],[-5.774,.646,1.686],[-5.229,.538,1.622]],.419,blue,true,.932)
  chute([[-11.572,1.377,7.054],[-11.148,1.317,7.419],[-10.906,1.177,7.972],
    [-11.217,.991,8.468],[-11.854,.803,8.417],[-12.132,.644,7.876],
    [-11.798,.489,7.384],[-11.166,.387,7.354],[-10.786,.297,7.896],
    [-10.654,.209,8.541],[-10.213,.177,9.012]],.39,green,false,.891)
  chute([[-12.137,1.353,3.812],[-12.441,1.267,3.812],[-12.978,.874,3.812],
    [-13.765,.281,3.812],[-14.241,.191,3.812],[-14.514,.174,3.812]],.356,orange)
  chute([[-2.392,1.031,6.517],[-2.392,.987,6.222],[-2.392,.621,5.69],
    [-2.392,.239,5.074],[-2.392,.192,4.706]],.277,orange)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function playParts(rng:()=>number){
  // Fine grey aggregate visible within the pale concrete border.
  const size=128,data=new Uint8Array(size*size*4)
  for(let i=0;i<data.length;i+=4){
    const value=Math.floor(62+82*rng()+27*rng()**6)
    data[i]=value-8;data[i+1]=value;data[i+2]=value+6;data[i+3]=255
  }
  const grain=new T.DataTexture(data,size,size)
  grain.colorSpace=T.SRGBColorSpace
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.generateMipmaps=true
  grain.magFilter=T.LinearFilter
  grain.minFilter=T.LinearMipMapLinearFilter
  grain.repeat.set(8.31,5.6)
  grain.needsUpdate=true
  return {
    slides:[slides(),new T.MeshStandardMaterial({roughness:.427,vertexColors:true,side:T.DoubleSide})],
    playFloor:[new T.BoxGeometry(),new T.MeshLambertMaterial({map:grain})]
  } as const
}
