import * as T from 'three'
import {hallFrame} from './placement'

// Original postcard silhouettes, drawn for the four leaves of the entrance.
// The reference has historic views of the town at these positions. None
// of the photographs on the door are used as textures.
function postcards(){
  const sheet=document.createElement('canvas')
  sheet.width=1024;sheet.height=576
  const c=sheet.getContext('2d')!
  const umber='#604e40',ink='#352e2b',paper='#e6ddca',roof='#775844',white='#fff8e8'
  function rect(color:string,x:number,y:number,w:number,h:number){
    c.fillStyle=color;c.fillRect(x,y,w,h)
  }
  function outline(color:string,...values:number[]){
    c.beginPath()
    for(let i=0;i<values.length;i+=2)c.lineTo(values[i],values[i+1])
    c.closePath();c.fillStyle=color;c.fill()
  }
  function arch(x:number,y:number,w:number,h:number,color:string){
    c.beginPath();c.moveTo(x,y+h);c.arc(x+w/2,y+w/2,w/2,Math.PI,0)
    c.lineTo(x+w,y+h);c.closePath();c.fillStyle=color;c.fill()
  }
  function tile(x:number,y:number,w:number,h:number,above:string,below:string){
    c.save();c.translate(x,y)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    const wash=c.createLinearGradient(0,0,0,h)
    wash.addColorStop(0,above);wash.addColorStop(.84,below);wash.addColorStop(1,'#998273')
    c.fillStyle=wash;c.fillRect(0,0,w,h)
  }
  function house(x:number,y:number,w:number,h:number,n:number){
    rect(paper,x,y,w,h)
    outline('#ae9580',x,y,x+w,y,x+w-18,y+13,x,y+6)
    rect(umber,x,y+h-9,w,9)
    outline(roof,x-11,y,x+w+11,y,x+w-20,y-27,x+20,y-27)
    for(let i=0;i<n;i++){
      const u=x+w*(i+.5)/n,d=w/n*.52
      rect(white,u-d*.56,y+16,d*1.12,h-29)
      arch(u-d/2,y+19,d,h-(i===1?20:38),umber)
      rect(paper,u-1,y+23,2,h-40)
      rect(paper,u-d/2,y+36,d,3)
    }
  }
  function palm(x:number,y:number,h:number){
    c.save();c.translate(x,y);c.scale(h/126,h/126)
    outline(umber,-6,0,6,0,3,-122,-2,-122)
    c.translate(0,-120)
    for(let j=0;j<11;j++){
      c.rotate(.517);c.beginPath()
      c.moveTo(0,0);c.quadraticCurveTo(41,-29,72-j*2,9)
      for(let k=0;k<8;k++)c.lineTo((72-j*2)*(1-k/8),7-k%2*9)
      c.fillStyle=j%2?ink:umber;c.fill()
    }
    c.restore()
  }
  // Upper strip. Townhouses and the twin towers at dusk.
  tile(0,0,270,294,'#7c7d76','#f5e9d9')
  house(-19,80,255,191,4)
  outline('#d7cab8',10,80,122,15,237,80)
  outline(ink,-4,80,122,8,251,80,232,80,122,22,12,80)
  arch(111,43,22,28,umber)
  rect(ink,0,269,270,4);c.restore()
  tile(270,0,439,294,'#404464','#e99758')
  house(-30,183,193,82,4)
  rect('#d5a458',146,105,192,160)
  outline('#f6cf7d',156,124,244,54,329,124)
  for(const x of [141,298]){
    rect('#eeb569',x,74,53,194)
    rect(white,x-5,74,63,8)
    outline('#69504d',x-7,74,x+25,8,x+59,74)
    arch(x+11,93,31,56,ink)
    for(let j=0;j<3;j++)rect('#c3a06e',x+12,115+7*j,27,2)
    for(const y of [159,168,238])rect(white,x-3,y,59,5)
  }
  for(const x of [157,225,313])arch(x,195,x===225?41:23,72,ink)
  arch(227,129,37,37,white);arch(232,134,27,27,ink)
  palm(61,266,165);c.restore()
  tile(709,0,315,294,'#978f86','#fff0cc')
  house(-91,144,214,111,5)
  house(90,51,274,114,6);house(90,165,274,106,6)
  rect(white,72,155,277,12)
  c.restore()
  // The station platform and its trees fill the lower band.
  tile(0,294,712,282,'#c2beba',white)
  house(173,137,547,98,12)
  for(let i=0;i<3;i++){
    const x=275+i*157
    outline(paper,x-65,133,x,70,x+65,133)
    outline(umber,x-76,133,x,58,x+76,133,x+65,133,x,75,x-65,133)
    arch(x-9,92,18,23,ink)
  }
  for(let i=0;i<13;i++){
    rect(ink,170+i*44,134,5,113)
    outline(umber,171+i*44,134,199+i*44,134,171+i*44,165)
  }
  rect(umber,140,245,599,7)
  palm(162,238,139);palm(75,259,192)
  c.restore()
  tile(712,294,312,282,'#b5b4ac',paper)
  house(14,124,284,107,5)
  palm(238,256,198);c.restore()
  // Faded ink and three slim dividers.
  let seed=487
  for(let i=0;i<14061;i++){
    seed=Math.imul(48271,seed)
    const x=(seed>>>0)%1024
    seed=Math.imul(1664525,seed)+1013904223
    const y=(seed>>>0)%576
    rect(i%2?'#fffae923':'#5c46331a',x,y,i%5+1,i%3+1)
  }
  for(const x of [269,708])rect(paper,x,0,3,576)
  rect(paper,0,292,1024,4)
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  return new T.MeshStandardMaterial({map,roughness:.72,side:T.DoubleSide})
}

// A distance-driven slide stays clear at all three walking speeds,
// including when a saved camera returns in the middle of the doorway.
export function civicDoor(parent:T.Group){
  const leaf=1.278,material=postcards()
  const frame=new T.MeshStandardMaterial({color:0x493e37,metalness:.54,roughness:.55})
  const moving:T.Group[]=[]
  const door=new T.Group()
  door.name='prefeitura-487'
  door.position.set(-2.55,1.58,.362)
  parent.add(door)
  for(let i=0;i<4;i++){
    const side=i<2?-1:1,center=i===1||i===2
    const pane=new T.Group()
    const geometry=new T.PlaneGeometry(leaf-.009,2.891)
    const uv=geometry.getAttribute('uv')
    for(let j=0;j<uv.count;j++)uv.setX(j,(i+uv.getX(j))/4)
    const art=new T.Mesh(geometry,material)
    art.receiveShadow=true
    pane.add(art)
    pane.name=center?'móvel':'fixa'
    pane.position.set((i-1.5)*leaf,0,center?.061:0)
    door.add(pane)
    if(!center)continue
    for(const end of [-1,1]){
      const edge=new T.Mesh(new T.BoxGeometry(.023,2.918,.044),frame)
      edge.position.x=end*leaf/2
      pane.add(edge)
    }
    const handle=new T.Mesh(new T.BoxGeometry(.047,.571,.108),frame)
    handle.position.set(-side*.519,-.257,.044)
    pane.add(handle)
    moving.push(pane)
  }
  let slide=0
  return (x:number,z:number)=>{
    // Far away the closed doors need no per-frame matrix work.
    if(slide===0&&Math.abs(x-hallFrame.east)+Math.abs(z-hallFrame.south)>10)return
    const [u,v]=hallFrame.local(x,z)
    const distance=Math.hypot(Math.max(0,Math.abs(u+2.55)-1.532),v-.395)
    const next=1-T.MathUtils.smoothstep(distance,1.687,4.641)
    if(next===slide)return
    slide=next
    const offset=leaf*(.5+slide)
    moving[0].position.x=-offset
    moving[1].position.x=offset
  }
}
