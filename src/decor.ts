import * as T from 'three'
import {belfry} from './basilicaPlan.ts'

function canvas(width:number,height:number){
  const sheet=document.createElement('canvas')
  sheet.width=width;sheet.height=height
  return sheet.getContext('2d')!
}

function texture(ctx:CanvasRenderingContext2D){
  const map=new T.CanvasTexture(ctx.canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  return map
}

// The leaded lancets share a radial crown and a field of alternating lozenges.
// Use local coordinates so the pattern remains stable across instances.
function lancet(){
  const c=canvas(256,640)
  c.beginPath();c.arc(128,128,127,Math.PI,2*Math.PI)
  c.lineTo(255,640);c.lineTo(1,640);c.closePath();c.clip()
  c.fillStyle='#182237';c.fillRect(0,0,256,640)
  const palette=['#65dddc','#85cef2','#e79555','#ffe9a6','#779bdd','#9de6dc','#e7d19a']
  c.strokeStyle='#28313e';c.lineWidth=4
  for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
    const x=28+i*50+(j%2?25:0),y=217+j*40
    c.beginPath();c.moveTo(x,y-40);c.lineTo(x+25,y);c.lineTo(x,y+40);c.lineTo(x-25,y);c.closePath()
    c.fillStyle=palette[(i+5+j*3)%7];c.fill();c.stroke()
  }
  for(const x of [13,243]){
    c.fillStyle='#c47a3d';c.fillRect(x-11,173,22,467)
    for(let i=0;i<13;i++){
      c.fillStyle=i%2?'#faf1ca':'#b4e9f7';c.fillRect(x-6,191+i*34,12,28)
    }
  }
  c.translate(128,130)
  for(const r of [124,112,94]){
    c.beginPath();c.arc(0,0,r,0,2*Math.PI)
    c.fillStyle=r===112?'#d99645':'#243152';c.fill();c.stroke()
  }
  for(let i=0;i<12;i++){
    c.rotate(Math.PI/6)
    c.beginPath();c.ellipse(0,59,14,36,0,0,2*Math.PI)
    c.fillStyle=i%2?'#facb68':'#70d3fa';c.fill();c.stroke()
    c.beginPath();c.arc(0,104,4,0,Math.PI*2);c.fillStyle='#fff6bc';c.fill()
  }
  c.beginPath();c.arc(0,0,25,0,Math.PI*2);c.fillStyle='#ffefd0';c.fill();c.stroke()
  return new T.MeshBasicMaterial({map:texture(c),alphaTest:.5})
}

function encaustic(){
  const c=canvas(384,384)
  c.fillStyle='#264440';c.fillRect(0,0,384,384)
  c.translate(192,192)
  c.strokeStyle='#dfcba5';c.lineWidth=10
  c.strokeRect(-185,-185,370,370)
  for(let j=0;j<8;j++){
    c.rotate(Math.PI/4)
    c.beginPath();c.moveTo(0,24);c.bezierCurveTo(-85,92,-9,112,0,171)
    c.bezierCurveTo(9,112,85,92,0,24);c.closePath()
    c.fillStyle=j%2?'#bda56d':'#eee1c3';c.fill()
    c.beginPath();c.ellipse(0,77,10,34,0,0,Math.PI*2);c.fillStyle='#79372d';c.fill()
    if(!(j%2)){c.beginPath();c.arc(0,198,32,0,Math.PI*2);c.stroke()}
  }
  c.fillStyle='#b57b49';c.beginPath();c.arc(0,0,25,0,Math.PI*2);c.fill();c.stroke()
  const map=texture(c)
  map.wrapS=map.wrapT=T.RepeatWrapping
  return new T.MeshStandardMaterial({map,roughness:.36})
}

// Polished, veined stone on the piers. The colour comes from each instance.
function veins(){
  const c=canvas(256,512),img=c.createImageData(256,512)
  for(let i=0;i<256*512;i++){
    const x=i%256*Math.PI/128,y=i/256*.071
    const f=Math.sin(3*x+y+.6*Math.cos(5*x-y*.7))+.27*Math.sin(14*x+.4*y)+.11*Math.cos(33*x+y*.65)
    const v=190+Math.round(26*f+26*Math.sin(f*4)-67*Math.exp(-Math.abs(f-.3)*21))
    img.data.set([v,v+6,v,255],i*4)
  }
  c.putImageData(img,0,0)
  return new T.MeshStandardMaterial({map:texture(c),roughness:.29})
}

function feather(){
  const c=canvas(128,128),g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#ffffffff');g.addColorStop(.48,'#ffffff93');g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  return new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
}

// A perforated ceramic cobogó. The diagonal reveals cast real shadows
// onto the setback glazing. One extrusion is shared across all instances.
function lattice(){
  const screen=new T.Shape()
  screen.moveTo(-.5,-.5);screen.lineTo(.5,-.5);screen.lineTo(.5,.5);screen.lineTo(-.5,.5);screen.closePath()
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const x=(i+.5)/4-.5,y=(j+.5)/5-.5
    const diamond=new T.Path()
    diamond.moveTo(x-.112,y);diamond.lineTo(x,y+.089)
    diamond.lineTo(x+.112,y);diamond.lineTo(x,y-.089);diamond.closePath()
    screen.holes.push(diamond)
  }
  return new T.ExtrudeGeometry(screen,{depth:1,bevelEnabled:false}).translate(0,0,-.5)
}

// A free-standing parapet with a clear circular opening. Its top
// and opening extend above the slab instead of covering it with paint.
export function piercedGable(){
  const front=new T.Shape()
  front.moveTo(-3.078,0)
  front.lineTo(3.078,0);front.lineTo(3.078,.778)
  front.lineTo(0,2.339);front.lineTo(-3.078,.778);front.closePath()
  const eye=new T.Path()
  eye.absarc(0,1.011,.511,0,2*Math.PI,true)
  front.holes.push(eye)
  return new T.ExtrudeGeometry(front,{depth:1,curveSegments:18,bevelEnabled:false}).translate(0,0,-.5)
}

// The four gables rise into the roof. The lower edge of each plane
// runs from an eave corner to the crest of the adjacent gable.
function belfryRoof(){
  const vertices:number[]=[]
  for(let j=0;j<4;j++){
    const c=Math.cos(j*Math.PI/2),s=Math.sin(j*Math.PI/2)
    const edge=(x:number)=>[x*c+s*.5,0,.5*c-x*s]
    const peak=[s*.5,3.053/belfry.rise,.5*c]
    vertices.push(...edge(-.5),...peak,0,1,0,...peak,...edge(.5),0,1,0)
  }
  const roof=new T.BufferGeometry()
  roof.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  roof.computeVertexNormals()
  return roof
}

export function decor(){
  const quad=new T.PlaneGeometry(),horizontal=quad.clone().rotateX(-Math.PI/2)
  const mosaic=encaustic()
  mosaic.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vMapUv*=round(vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz))/.52);
    `)
  }
  return {
    belfry:[belfryRoof(),new T.MeshStandardMaterial({roughness:.86,side:T.DoubleSide})],
    cobogo:[lattice(),new T.MeshStandardMaterial({roughness:.86})],
    lancet:[quad,lancet()],
    marblePost:[new T.CylinderGeometry(.48,.5,1,24),veins()],
    mosaic:[quad,mosaic],
    shade:[horizontal,feather()],
    flame:[new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:0xffe3a1})],
    gilding:[new T.SphereGeometry(.5,10,8),new T.MeshStandardMaterial({metalness:.52,roughness:.27})]
  } as const
}

// A profile revolved around the clapper, with a rolled lip and a hollow bore.
export function bellGeometry(){
  const profile=[
    [.01,.43],[.087,.43],[.098,.4],[.146,.38],[.163,.34],[.16,.326],
    [.168,.26],[.192,.16],[.23,.092],[.286,.042],[.29,.014],[.31,.01],
    [.31,0],[.26,0],[.215,.061],[.151,.215],[.13,.31],[.09,.36],[.01,.36]
  ]
  return new T.LatheGeometry(profile.reverse().map(([x,y])=>new T.Vector2(x,y)),40)
}

// Profiles for the open chapels. One unit of depth, centred on the origin,
// lets the exterior reveals and the inner window panels share a contour.
export function reliefs(){
  const panel=(s:T.Shape)=>new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:15}).translate(0,0,-.5)
  const arch=new T.Shape()
  arch.moveTo(-.5,-.5)
  arch.lineTo(-.5,.14)
  arch.quadraticCurveTo(-.49,.36,0,.5)
  arch.quadraticCurveTo(.49,.36,.5,.14)
  arch.lineTo(.5,-.5)
  arch.closePath()
  const rise=new T.Shape()
  rise.moveTo(-.5,-.5);rise.lineTo(.5,.5);rise.lineTo(.5,-.5);rise.closePath()
  const crown=new T.Shape()
  crown.moveTo(-.5,-.5);crown.lineTo(-.5,.5)
  for(let j=0;j<3;j++){
    const x=j/3-.5
    crown.bezierCurveTo(x+.041,-.049,x+.292,-.049,x+1/3,.5)
  }
  crown.lineTo(.5,-.5);crown.closePath()
  // Matriz, in metres. The shoulder arcs meet the central crest above
  // the choir. Give the pediment a real return when seen from the sides.
  const fronton=new T.Shape()
  fronton.moveTo(-5.26,9.83)
  fronton.lineTo(-5.26,11.03)
  fronton.bezierCurveTo(-5.09,12.04,-3.51,12.98,-2,13.15)
  fronton.lineTo(-2,13.36)
  fronton.bezierCurveTo(-2,14.57,-1.09,15.48,0,15.48)
  fronton.bezierCurveTo(1.09,15.48,2,14.57,2,13.36)
  fronton.lineTo(2,13.15)
  fronton.bezierCurveTo(3.51,12.98,5.09,12.04,5.26,11.03)
  fronton.lineTo(5.26,9.83)
  fronton.closePath()
  // Casa Luciano. A tapered plaster scroll, mirrored around the key
  // above each opening. Also used edge-on for the balcony corbels.
  const curl=new T.Shape()
  curl.moveTo(0,.9)
  curl.bezierCurveTo(.11,.51,.49,-.08,.826,.219)
  curl.bezierCurveTo(.985,.35,.851,.679,.693,.543)
  curl.bezierCurveTo(.628,.493,.688,.379,.764,.437)
  curl.bezierCurveTo(.779,.398,.692,.283,.592,.374)
  curl.bezierCurveTo(.432,.582,.641,.882,.882,.739)
  curl.bezierCurveTo(1.132,.584,.986,.033,.709,.014)
  curl.bezierCurveTo(.261,-.066,.059,.332,0,.573)
  curl.closePath()
  // Low segmental moulding. Its thickness stays constant across
  // the crown, unlike the top half of an elliptical torus.
  const architrave=new T.Shape()
  architrave.moveTo(-.5,0)
  architrave.quadraticCurveTo(0,1.5,.5,0)
  architrave.lineTo(.5,.242)
  architrave.quadraticCurveTo(0,1.742,-.5,.242)
  architrave.closePath()
  return {arch:panel(arch),rise:panel(rise),crown:panel(crown),fronton:panel(fronton),
    curl:panel(curl),architrave:panel(architrave)}
}

// One shared, arched palm frond. The paired leaflets bend away from the
// midrib and taper to a point. Roll and inclination vary per instance.
export function palmFrond(trailing=false){
  const vertices:number[]=[],colors:number[]=[]
  const point=(t:number,s:number,along=0)=>{
    const length=.1+.49*Math.sin(t*Math.PI)**.67
    const f=Math.abs(s)
    // The older fronds of the avenue palms hang almost vertically.
    // Turn the leaflets as well as the spine at the outer end of the arc.
    if(trailing){
      const a=1.743*t*t
      const span=f*(.069+.31*t)+along
      return [2.45*Math.sin(t*1.472)+span*Math.cos(a),
        2.75*t-4.91*t**2.32-length*f*f*(.54+t*.33)-span*Math.sin(a),length*s*.862]
    }
    return [t*2.67+f*(.08+.38*t)+along,
      t*(2.46-3.85*t)-length*f*f*(.54+t*.33),length*s]
  }
  function face(a:number[],b:number[],c:number[],shade:number){
    vertices.push(...a,...b,...c)
    for(const k of [1,.93,.86])colors.push(shade*k,shade*k,shade*k)
  }
  for(let j=0;j<24;j++){
    const a=j/24,b=(j+1)/24
    const l=point(a,-.09),r=point(a,.09),p=point(b,-.09),q=point(b,.09)
    face(l,r,p,1.16);face(p,r,q,1.16)
    for(const s of [-1,1]){
      const t=(j+.5)/24
      const u=point(a,0),v=point(b,0),w=point(t,s*(.95+.08*Math.cos(j*4+s)))
      const e=point(t,s*.59,-.07),f=point(t,s*.59,.07)
      const shade=.84+Math.cos(j*2.4+s)*.13
      if(s===1){
        face(u,e,v,shade);face(v,e,f,shade);face(e,w,f,shade)
      }else{
        face(u,v,e,shade);face(v,f,e,shade);face(e,f,w,shade)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  return geo
}

// Narrow strap leaves for the rosettes in Praça Tiradentes. The tips
// turn back down past the attachment point. Vertex tint varies with
// the blade and its position along the stem, even in the cool shade.
export function strapLeaves(){
  const vertices:number[]=[],colors:number[]=[],indices:number[]=[]
  for(let i=0;i<31;i++){
    const a=i*2.39996,c=Math.cos(a),s=Math.sin(a)
    const f=i/30,span=.41+Math.sin(i*2.23)*.104+f*.411
    const tint=.94+.16*Math.sin(i*3.46)
    for(let j=0;j<=5;j++){
      const k=vertices.length/3,t=j/5
      const half=(.043+.023*Math.sin(t*Math.PI))*(1-t**3)
      const r=span*Math.sin(t*1.46)
      const y=t*(1.48-.57*f)-t*t*(.98+1.03*f)
      const shade=tint*(.72+.48*t-.14*f)
      for(const side of [-1,1]){
        vertices.push(c*r-s*half*side,y,s*r+c*half*side)
        colors.push(shade*(.88+.26*t),shade,shade*.85)
      }
      if(j)indices.push(k-2,k-1,k,k,k-1,k+1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// Pleated, almost circular blades of a fan palm. The ribs share
// a continuous centre and divide into individual hanging tips.
export function palmFan(){
  const vertices:number[]=[],colors:number[]=[]
  const leaf=(i:number,r:number,ridge:number,shade:number)=>{
    const t=(i/25-.5)*4.475
    vertices.push(Math.sin(t)*r,Math.cos(t)*r,(.085*ridge-.19*r*r)*r)
    colors.push(.97*shade,shade,.984*shade)
  }
  for(let i=0;i<25;i++){
    const end=1+.072*Math.cos(i*3.43)
    const tone=.952+.089*Math.sin(i*4.19)
    for(const side of [-1,1]){
      const tip=i+.5,edge=tip+.5*side
      const dark=tone*(side>0?.79:1)
      leaf(tip,0,0,.511)
      leaf(side<0?edge:tip,.714,side<0?0:1,dark*.927)
      leaf(side<0?tip:edge,.714,side<0?1:0,dark)
      leaf(side<0?tip:edge,.714,side<0?1:0,dark)
      leaf(side<0?edge:tip,.714,side<0?0:1,dark)
      leaf(tip,end,1,dark*1.142)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  return geo
}
