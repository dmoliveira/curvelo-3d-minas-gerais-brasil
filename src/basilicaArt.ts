import * as T from 'three'

const pi=Math.PI
type Ink=CanvasRenderingContext2D
function surface(w:number,h:number){
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  return canvas.getContext('2d')!
}
function painted(c:Ink){
  const map=new T.CanvasTexture(c.canvas)
  map.anisotropy=8
  map.colorSpace=T.SRGBColorSpace
  return map
}
function disc(c:Ink,color:string,x:number,y:number,r:number){
  c.fillStyle=color
  c.beginPath()
  c.arc(x,y,r,0,2*pi)
  c.fill()
}
function shape(c:Ink,color:string,...points:number[]){
  c.beginPath()
  for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
  c.closePath()
  c.fillStyle=color
  c.fill()
}
function star(c:Ink,x:number,y:number,r:number,light:string,dark:string){
  c.save()
  c.translate(x,y)
  for(let i=0;i<8;i++){
    c.rotate(pi/4)
    shape(c,dark,0,0,-r*.243,r*.457,0,r,r*.243,r*.457)
    shape(c,light,0,0,-r*.243,r*.457,0,r)
  }
  c.restore()
}

// One repeat spans the width of the aisle. Each diamond has a
// two-tone eight-point star, flanked by smaller chains of diamonds.
function aisle(){
  const c=surface(768,384)
  c.fillStyle='#612f2c'
  c.fillRect(0,0,768,384)
  for(let i=0;i<7;i++)for(let j=-1;j<6;j++){
    if((i+j)%2===0)continue
    const x=i*96+96,y=j*96
    shape(c,'#f7ead2',x,y-76,x+76,y,x,y+76,x-76,y)
    star(c,x,y,57,'#b69279','#342837')
    disc(c,'#6a4431',x,y,5)
  }
  for(const s of [1,-1]){
    c.save()
    if(s<0){c.translate(768,0);c.scale(-1,1)}
    for(const [color,x,w] of [['#fff3d7',0,103],['#332f34',11,7],['#332f34',76,5],['#572f2b',93,16]] as const){
      c.fillStyle=color
      c.fillRect(x,0,w,384)
    }
    for(let j=0;j<8;j++){
      const y=j*48+24
      shape(c,'#713b34',47,y-26,73,y,47,y+26,21,y)
      shape(c,'#e2d8bd',47,y-9,56,y,47,y+9,38,y)
    }
    c.restore()
  }
  c.strokeStyle='#50473c55'
  c.lineWidth=2
  for(let i=0;i<8;i++)c.strokeRect(i*96,0,96,384)
  for(let j=0;j<4;j++)c.strokeRect(0,j*96,768,96)
  const map=painted(c)
  map.wrapT=T.RepeatWrapping
  map.repeat.y=32
  return new T.MeshStandardMaterial({map,roughness:.327})
}

// Painterly gold rays, clouds and a dove. This symbol and the palette
// stand in for the figurative fresco, with no photographs in the scene.
function canopy(){
  const c=surface(1024,512)
  const gradient=c.createLinearGradient(0,0,0,512)
  gradient.addColorStop(0,'#314780')
  gradient.addColorStop(.65,'#6492bd')
  gradient.addColorStop(1,'#a0c9d1')
  c.fillStyle=gradient
  c.fillRect(0,0,1024,512)
  for(let j=0;j<64;j++){
    const x=(j*137)%1003,y=17+(j*231)%441
    star(c,x,y,j%2?3:6,'#f9da83','#fff1bd')
  }
  c.save()
  c.translate(512,174)
  for(let j=0;j<36;j++){
    const length=j%3?267:325
    c.rotate(pi/18)
    shape(c,j%3?'#fff5d477':'#ffcf78b0',0,28,-10,length-34,0,length,10,length-34)
    shape(c,'#fff2c399',0,42,-8,length-33,0,length)
  }
  for(const [r,col] of [[68,'#483435'],[63,'#f6bf67'],[57,'#b57233'],[51,'#704036']] as const)
    disc(c,col,0,0,r)
  for(let j=0;j<16;j++){
    c.rotate(pi/8)
    disc(c,'#ffdd85',59,0,2.6)
  }
  for(const s of [-1,1]){
    c.save()
    c.scale(s,1)
    shape(c,'#fbf1cd',1,-7,48,-21,34,-6,17,5,0,10)
    for(let j=0;j<4;j++)shape(c,'#fff9df',5,2,41-j*6,-10+j*6,28-j*5,-1+j*4)
    c.restore()
  }
  shape(c,'#fff2d8',0,-15,-8,-6,-3,13,-13,32,13,32,3,13,8,-6)
  disc(c,'#fff8f1',0,-14,7)
  c.restore()
  for(let i=0;i<38;i++){
    const x=i*28,y=461+Math.sin(i*.6)*17
    disc(c,'#8aa8bd',x,y,22+i%5*7)
    disc(c,'#b8cdd5',x,y+11,22+i%5*7)
    disc(c,'#fff0cf',x,y+27,19+i%5*7)
  }
  return painted(c)
}

// Build a half-dome and the gathered green curtain around the same
// semicircle. Vertical projection keeps the painting legible from the nave.
function apse(dome:boolean){
  const cols=dome?54:192,rows=dome?21:14
  const position:number[]=[],uv:number[]=[],indices:number[]=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const u=i/cols,v=j/rows,a=pi*(u-.5)
    const x=Math.sin(a),z=-Math.cos(a)
    const pleat=.023*Math.cos(96*pi*u+.154*Math.cos(v*5))*(.616+v*.43)
    const r=dome?Math.cos(v*pi/2):1+pleat
    const y=dome?Math.sin(v*pi/2):v-.069*v**3*Math.sin(u*pi*8)**2
    position.push(x*r,y,z*r)
    if(dome)uv.push(.5+x*r*.5,y)
    else uv.push(u,v)
    const n=i+j*(cols+1)
    if(i&&j)indices.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// A symbolic pair of stained lights. Use a different mantle on each
// side of the mullion and hold the contrast even when seen from below.
function light(red:boolean){
  const c=surface(192,512)
  c.beginPath()
  c.arc(96,96,95,pi,2*pi)
  c.lineTo(191,512);c.lineTo(1,512);c.closePath();c.clip()
  c.fillStyle='#201c36'
  c.fillRect(0,0,192,512)
  c.fillStyle=red?'#267ca9':'#2662a3'
  c.fillRect(18,84,156,353)
  for(let i=0;i<10;i++)for(let j=0;j<6;j++){
    const x=10+i*19,y=10+j*16
    shape(c,(i+j)%2?'#bb3242':'#902039',x,y-7,x+9,y,x,y+7,x-9,y)
  }
  for(const k of [-1,1]){
    const x=96+72*k
    for(let j=0;j<15;j++){
      c.fillStyle=j%3?'#e9cd8a':'#fffad8'
      c.fillRect(x-6,109+22*j,12,20)
    }
    for(const [r,color] of [[34,'#24182a'],[29,'#efbf5e'],[23,'#54c6ee']] as const)disc(c,color,96+39*k,114,r)
  }
  disc(c,'#24182a',96,95,47)
  disc(c,'#ffd489',96,95,41)
  disc(c,'#3c9ce1',96,95,36)
  c.fillStyle='#54bbe0';c.fillRect(40,111,112,67)
  star(c,96,97,28,'#ffec8e','#fffcde')
  for(let j=0;j<7;j++)for(const s of [-1,1]){
    const x=96+s*(46+11*Math.cos(j*1.8))
    disc(c,'#133d44',x,165+12*j,10)
    disc(c,j%2?'#e33d5c':'#ffc850',x,162+12*j,6)
  }
  disc(c,'#ffc969',96,186,37)
  disc(c,'#322c46',96,186,30)
  disc(c,'#d49a69',96,188,21)
  disc(c,'#664445',96,202,14)
  shape(c,'#24203c',39,429,46,236,82,208,113,208,145,236,156,429)
  shape(c,red?'#067c73':'#248ac2',45,423,51,243,138,239,149,423)
  shape(c,red?'#c6394a':'#e59835',47,336,53,232,106,211,144,243,112,288,57,408)
  shape(c,red?'#89273a':'#7b3c3a',56,293,128,248,65,322)
  shape(c,'#eec965',51,269,137,253,62,277)
  for(let i=0;i<6;i++){
    const x=55+i*17
    shape(c,'#11274399',x,418,x+9,327,x+5,418)
  }
  for(const y of [100,228,331,431]){c.fillStyle='#21182a';c.fillRect(0,y,192,5)}
  for(let i=0;i<7;i++)star(c,19+i*26,468,13,'#f2bf6c','#fcedc1')
  return new T.MeshBasicMaterial({map:painted(c),alphaTest:.5})
}

// A small votive panel at the three-way entrance to the square.
// Drawn with the same flat washes and gold edges as the aisle panels.
function votive(){
  const c=surface(256,416),gold='#dfb66a',brown='#422a2a',paper='#fbe6b2'
  const haze=c.createRadialGradient(151,112,10,106,146,295)
  haze.addColorStop(0,paper);haze.addColorStop(.6,'#c2976f');haze.addColorStop(1,'#684439')
  c.fillStyle=haze;c.fillRect(0,0,256,416)
  c.strokeStyle=paper;c.lineWidth=3;c.strokeRect(6,6,244,404)
  for(let i=0;i<39;i++){
    const a=i*.161
    shape(c,'#fbefc366',142,106,142+135*Math.cos(a),106+135*Math.sin(a),
      142+129*Math.cos(a+.062),106+129*Math.sin(a+.062))
  }
  disc(c,gold,141,109,78)
  disc(c,paper,141,109,74)
  disc(c,'#f5d492',141,109,71)
  c.save()
  c.translate(143,112);c.rotate(-.303)
  disc(c,brown,0,-9,47)
  for(let i=0;i<9;i++)disc(c,'#522d25',40*Math.cos(i*.4-3),38*Math.sin(i*.4-3)-11,12)
  shape(c,'#b26b48',-30,18,-17,65,28,66,25,9)
  shape(c,'#e5a576',-37,-21,-15,-30,18,-26,32,-6,20,27,-3,42,-22,40,-37,15)
  shape(c,'#f8c68f',-35,-21,-6,-27,-12,5,-23,12,-10,15,-13,36,-23,35,-35,15)
  shape(c,'#804532',-33,-6,-26,-9,-19,-6,-26,-4)
  shape(c,'#804532',-8,-7,2,-11,17,-6,4,-7,-4,-3)
  shape(c,brown,-7,0,9,-1,-2,3)
  shape(c,brown,-30,0,-19,1,-25,3)
  shape(c,'#9f5137',-21,23,1,20,-10,25)
  c.restore()
  shape(c,'#30222a',33,401,34,248,51,193,111,169,172,160,210,186,234,258,232,404)
  shape(c,'#684036',43,401,48,251,67,194,99,187,65,255,61,404)
  shape(c,'#684036',141,192,205,185,175,298,208,400,132,397,158,293)
  shape(c,'#442534',163,221,206,184,186,305)
  shape(c,paper,116,171,166,163,149,178,123,182)
  c.save()
  c.translate(101,246);c.rotate(-.479)
  c.fillStyle=gold;c.fillRect(-11,-139,22,275);c.fillRect(-57,-92,114,22)
  c.fillStyle='#35282c';c.fillRect(-9,-137,18,271);c.fillRect(-55,-90,110,18)
  c.restore()
  for(const [x,y,s] of [[140,219,-1],[95,288,1]]){
    c.save()
    c.translate(x,y);c.scale(s,1)
    shape(c,'#251f29',-73,103,-35,0,6,12,-29,91)
    shape(c,'#75473e',-23,29,-34,51,-51,64,-42,15)
    shape(c,'#dc9269',-26,7,4,-15,27,-9,21,16,-18,27)
    for(let j=0;j<4;j++)shape(c,'#f7c791',4,-15+j*7,44-j*6,-25+j*9,40-j*6,-17+j*9,0,-8+j*7)
    c.restore()
  }
  for(let i=0;i<8;i++)star(c,22+30*i,390,i%2?6:10,gold,paper)
  for(let i=0;i<4;i++)star(c,31+(i%2)*194,34+308*(i>>1),13,gold,paper)
  return new T.MeshStandardMaterial({map:painted(c),roughness:.85})
}

export function basilicaArt(){
  const panel=new T.PlaneGeometry()
  return {
    apse:[apse(true),new T.MeshStandardMaterial({map:canopy(),roughness:.71,side:T.DoubleSide})],
    drape:[apse(false),new T.MeshStandardMaterial({roughness:.719,side:T.DoubleSide})],
    votive:[panel,votive()],aisle:[panel,aisle()],
    ruby:[panel,light(true)],sapphire:[panel,light(false)]
  } as const
}
