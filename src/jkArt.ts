import * as T from 'three'

// Small painted plates. Keep food, lettering and the hand-painted stripe
// in a single material per sign. No image or font requests from the street.
export function jkBoard(grill=false){
  const canvas=document.createElement('canvas')
  canvas.width=1120;canvas.height=300
  const c=canvas.getContext('2d')!
  const fade=c.createLinearGradient(0,0,0,300)
  fade.addColorStop(0,grill?'#572e31':'#ef8949')
  fade.addColorStop(1,grill?'#bb6d56':'#fbe272')
  c.fillStyle=fade;c.fillRect(0,0,1120,300)
  c.strokeStyle=grill?'#d69876':'#fff5bd'
  c.lineWidth=6;c.strokeRect(4,4,1112,292)
  const dot=(x:number,y:number,w:number,h:number,col:string,r=0)=>{
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,r,0,2*Math.PI);c.fill()
  }
  const stroke=(s:string,x:number,y:number,font:string,ink:string,outline:string,w:number)=>{
    c.textAlign='center';c.font=font;c.lineJoin='round';c.lineWidth=7
    c.strokeStyle=outline;c.strokeText(s,x,y,w)
    c.fillStyle=ink;c.fillText(s,x,y,w)
  }
  function plate(x:number,y:number,r:number,kind:number){
    c.save()
    c.translate(x,y);c.scale(r,r)
    dot(3,6,116,60,'#472d2a')
    dot(0,0,115,59,'#fff3ce')
    dot(0,0,103,47,'#dfbd9e')
    if(kind===2){
      for(let k=0;k<7;k++){
        const a=k*2.4,u=53*Math.sin(a),v=20*Math.cos(a)
        dot(u,v,23,17,'#bc6025')
        dot(u-3,v-5,21,15,'#f9af35')
        dot(u-8,v-11,8,4,'#ffe99d')
      }
    }else{
      for(let i=0;i<19;i++){
        const a=3.7+i*.133
        dot(Math.cos(a)*84,Math.sin(a)*35,14,10,i%2?'#62963a':'#8fbd4a')
      }
      dot(-36,8,48,28,'#fff0c0')
      for(let i=0;i<29;i++){
        const a=i*2.4
        dot(-37+36*Math.cos(a)*Math.sin(i),6+20*Math.sin(a),4,2,'#d3aa73',a)
      }
      dot(-32,-17,19,10,'#c74229');dot(-10,-20,15,9,'#ed5736')
      for(let i=-1;i<=1;i++){
        const u=40+i*14,v=2+i*14
        dot(u,v,37,14,'#813529',-.29)
        dot(u-3,v-4,31,9,kind===1?'#e3873e':'#bc5633',-.29)
        for(let k=-2;k<=2;k++)dot(u+k*9,v-4-k*2,2,7,'#652e22',-.63)
      }
    }
    c.restore()
  }
  if(grill){
    for(let i=0;i<19;i++){
      c.fillStyle=i%2?'#ffbb8d18':'#2a172516';c.fillRect(i*60,7,54,288)
    }
    stroke('Churrasquinho JK',445,79,'900 81px sans-serif','#ffe8ae','#46221a',814)
    for(let i=0;i<3;i++){
      const x=161+i*262
      plate(x,156,.95,i)
      stroke(['Jantinha','Porções','Bebidas'][i],x,265,'bold 46px serif','#fff4d6','#472626',241)
    }
    plate(971,89,1.033,1)
    stroke('Av. JK · 107',961,216,'bold 36px sans-serif','#fff6d7','#572827',220)
    stroke('Centro · Curvelo',960,255,'bold 28px sans-serif','#fff6d7','#572827',241)
  }else{
    plate(976,211,1.076,0)
    for(let i=0;i<2;i++){
      c.fillStyle='#fff6d6';c.fillRect(39+56*i,114,49,107)
      c.fillStyle=i?'#ca5549':'#ffc133';c.fillRect(43+56*i,123,41,93)
      c.fillStyle='#fff7dc';c.fillRect(45+56*i,129,6,77)
    }
    plate(175,241,.754,2)
    stroke('Sucos & Salgados',560,115,'italic 850 83px sans-serif','#392636','#ffe7b3',842)
    stroke('São Geraldo',555,196,'italic bold 66px sans-serif','#332639','#ffdfaa',565)
    stroke('Servimos almoço e cafezinho',562,258,'italic bold 35px serif','#492625','#ffe399',513)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  return new T.MeshStandardMaterial({map,roughness:.86})
}

// The same shallow bow as the balcony. Extrude the entire outline so
// the limewash crosses the two steps without seams on the street face.
export function steppedCoping(){
  const front=[]
  for(let i=-16;i<=16;i++){
    const x=i*.192
    front.push(new T.Vector2(x,-1.075+.049*x*x))
    if(Math.abs(i)===6)front.push(new T.Vector2(x+.002,-1.075+.049*x*x))
  }
  const plan=new T.Shape([...front,new T.Vector2(3.072,.117),new T.Vector2(-3.072,.117)])
  const geo=new T.ExtrudeGeometry(plan,{depth:1,bevelEnabled:false}).rotateX(-Math.PI/2)
  const {position,uv}=geo.attributes
  for(let i=0;i<position.count;i++){
    const x=position.getX(i)
    const step=x> -1.151&&x<1.153?.309:0
    const y=position.getY(i)*(1.803+step-.018*x*x)
    position.setY(i,y)
    uv.setXY(i,x,y/2.1)
  }
  geo.computeVertexNormals()
  return geo
}
