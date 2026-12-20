import {CanvasTexture,MeshStandardMaterial,SRGBColorSpace} from 'three'

// An original illustration at the scale of the painted wall, including
// small vignettes on the piers. The windows are separate raised meshes.
const cloud='#fff8e8',ink='#293d4e',gold='#f4c150',blue='#2a70bd',teal='#245a55'
const sky='#88c2e9',sage='#56865e',coral='#eb766d',paper='#fbe098'
type Pen=CanvasRenderingContext2D

function paint(w:number,h:number,draw:(p:Pen)=>void){
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const p=canvas.getContext('2d')!
  p.fillStyle=sky
  p.fillRect(0,0,w,h)
  p.lineCap=p.lineJoin='round'
  draw(p)
  const map=new CanvasTexture(canvas)
  map.anisotropy=6
  map.colorSpace=SRGBColorSpace
  return new MeshStandardMaterial({map,roughness:.946})
}

function dot(p:Pen,color:string,x:number,y:number,r:number,h=r){
  p.fillStyle=color
  p.beginPath()
  p.ellipse(x,y,r,h,0,0,2*Math.PI)
  p.fill()
}
function poly(p:Pen,color:string,...xy:number[]){
  p.fillStyle=color
  p.beginPath()
  for(let j=0;j<xy.length;j+=2)p.lineTo(xy[j],xy[j+1])
  p.closePath()
  p.fill()
}
function line(p:Pen,color:string,width:number,...xy:number[]){
  p.beginPath()
  p.strokeStyle=color
  p.lineWidth=width
  for(let i=0;i<xy.length;i+=2)p.lineTo(xy[i],xy[i+1])
  p.stroke()
}
function block(p:Pen,x:number,y:number,s:number,tone=gold){
  p.save()
  p.translate(x,y)
  p.scale(s,s)
  poly(p,tone,0,0,-1,.48,-1,-.56,0,-1.04)
  poly(p,blue,0,0,1,.48,1,-.56,0,-1.04)
  poly(p,'#5681ae',0,0,1,.48,0,1,-1,.48)
  p.restore()
}
function blossom(p:Pen,x:number,y:number,s:number,hue:string){
  p.save()
  p.translate(x,y)
  p.scale(s,s)
  line(p,teal,.09,0,3,.09,1.64,0,0)
  poly(p,sage,.03,2.34,-.61,2.05,-.82,1.33,-.23,1.69)
  poly(p,'#95ae54',.06,2.71,.29,1.98,.89,1.65,.67,2.27)
  for(let j=0;j<7;j++){
    dot(p,hue,0,-.397,.188,.387)
    p.rotate(2*Math.PI/7)
  }
  dot(p,ink,0,0,.239)
  dot(p,gold,.03,-.041,.169)
  p.restore()
}

function towers(p:Pen){
  p.save()
  p.translate(95,286)
  p.fillStyle=paper
  p.fillRect(-74,-131,148,131)
  poly(p,teal,-76,-131,0,-201,76,-131)
  poly(p,paper,-64,-130,0,-192,64,-130)
  line(p,teal,3,0,-211,0,-189)
  line(p,teal,3,-6,-204,6,-204)
  dot(p,teal,0,-132,32)
  dot(p,cloud,0,-132,27)
  dot(p,teal,0,-132,25)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    dot(p,paper,19*Math.cos(a),-132+19*Math.sin(a),2.64)
  }
  for(const s of [-1,1]){
    p.save()
    p.translate(s*56,0)
    p.fillStyle=teal;p.fillRect(-19,-183,38,183)
    p.fillStyle=paper;p.fillRect(-13,-180,26,180)
    poly(p,cloud,-19,-181,0,-265,19,-181)
    poly(p,paper,0,-181,0,-265,19,-181)
    for(let i=-1;i<=1;i++)line(p,teal,5,i*8,-175,i*8,-151)
    line(p,teal,6,-18,-142,18,-142)
    line(p,teal,4,0,-128,0,-28)
    p.restore()
  }
  poly(p,teal,-34,0,-34,-61,0,-97,34,-61,34,0)
  dot(p,paper,0,-40,25)
  dot(p,teal,0,-40,19)
  line(p,teal,35,0,-40,0,-17)
  for(let i=-1;i<=1;i++)line(p,paper,2,i*15,-44,i*15,-1)
  p.restore()
}

function smile(p:Pen,x:number,y:number,s:number,hat:boolean,skin:string){
  p.save()
  p.translate(x,y)
  p.scale(s,s)
  p.rotate(hat?.148:-.157)
  const coat=hat?blue:coral
  dot(p,coat,0,98,48,79)
  poly(p,cloud,-21,44,0,121,22,44)
  dot(p,'#bcc7d0',0,2,49,51)
  if(!hat)for(const u of [-1,1])for(let j=0;j<4;j++){
    dot(p,cloud,39*u,-3+j*15,16)
    dot(p,'#c5d0d4',43*u,3+j*15,11)
  }
  dot(p,skin,0,4,43,51)
  if(hat){
    dot(p,cloud,0,32,35,32)
    dot(p,skin,0,17,33,23)
    dot(p,gold,0,-37,41)
    line(p,blue,7,-38,-46,39,-46)
    dot(p,'#fadd85',0,-35,57,10)
  }else{
    for(let j=-2;j<=2;j++)dot(p,cloud,15*j,-37+Math.abs(j)*4,16,15)
    dot(p,cloud,0,-60,22,15)
  }
  line(p,ink,3,-7,0,7,0)
  for(const u of [-1,1]){
    dot(p,ink,u*20,0,16)
    dot(p,'#fff0c9',u*20,0,13.6)
    line(p,ink,2.7,u*20-6,2,u*20,-3,u*20+5,2)
    dot(p,'#f59680',u*28,21,8,5)
  }
  dot(p,ink,0,29,15,11)
  dot(p,cloud,0,25,13,6)
  dot(p,skin,0,19,16,6)
  p.restore()
}

function ride(p:Pen){
  for(const x of [1151,1234]){
    dot(p,ink,x,271,31)
    dot(p,sky,x,271,26)
    for(let i=0;i<6;i++){
      const a=i*Math.PI/6,dx=26*Math.cos(a),dy=26*Math.sin(a)
      line(p,cloud,1,x+dx,271+dy,x-dx,271-dy)
    }
  }
  line(p,teal,5,1151,271,1188,271,1219,226,1165,226,1151,271)
  line(p,ink,4,1234,271,1212,210,1228,207)
  line(p,blue,16,1172,219,1202,238,1196,275)
  line(p,ink,8,1194,274,1204,277)
  line(p,'#3551a1',28,1185,161,1168,212)
  line(p,blue,17,1180,166,1182,199,1215,208)
  smile(p,1188,142,.477,false,'#d59974')
}

const flowers=[cloud,coral,gold,'#bd6086','#344e9d']

export function paintWall(){
  return paint(1296,720,p=>{
    towers(p)
    ride(p)
    for(const [i,x] of [474,829].entries()){
      block(p,x,127,24)
      smile(p,x,227,.556,false,i?'#996344':'#efc28e')
    }
    for(const [x,y,s] of [[1142,102,16],[1205,57,32],[1255,117,19],[725,358,23],
      [821,369,26],[962,349,32],[1012,384,22],[1111,326,25],
      [58,442,19],[121,402,25],[178,463,15],[205,396,22],[87,525,21]])block(p,x,y,s,s%2?cloud:gold)
    dot(p,paper,274,556,147,153)
    dot(p,coral,274,556,135,145)
    smile(p,211,492,1.224,false,'#d99b70')
    smile(p,332,487,1.182,true,'#edbf98')
    for(const x of [243,367]){
      poly(p,'#b67844',x-17,584,x+16,584,x,638)
      dot(p,'#dd8c56',x,584,18,16)
      dot(p,x>300?gold:cloud,x-3,569,13)
      dot(p,'#f29a91',x+3,562,9)
    }
    for(let i=0;i<18;i++)blossom(p,552+i*41,678+(i%3)*8,36+i%6,flowers[i%flowers.length])
    blossom(p,807,485,50,cloud)
    blossom(p,854,594,43,coral)
    blossom(p,579,582,32,coral)
  })
}

export function paintFlowerbed(){
  return paint(1536,96,p=>{
    for(let i=0;i<62;i++)blossom(p,12+24.84*i,23+13*Math.sin(i*8.147),19+7*Math.cos(i*7.138),flowers[i%flowers.length])
  })
}
