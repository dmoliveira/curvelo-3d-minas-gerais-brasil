import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Site} from './venues'

const white=0xfff9e8,green=0x63817a,blue=0x255c94,amber=0xefa632
const finishes={
  school:[0xffecd2,0x32666c],hall:[0xf3e8d3,0x74695e],office:[0xeee7d3,green],
  clinic:[0xf6e5cb,0x9aa975],hospital:[0xf8f5e5,0x9cb9a2],
  supermarket:[0xf6e8ce,blue],workshop:[0xd8d4c4,0x697578]
}

function glazing(b:Batch,x:number,y:number,width:number,height:number,sill:number,trim:number,close:boolean){
  b.box(white,x,y,.096,width+.2,height+.2,.19)
  b.add('window',0x6b8e95,x,y,.208,width,height,.081)
  if(!close)return
  const count=Math.ceil(width/1.03)
  for(let j=1;j<count;j++)b.box(trim,x+width*(j/count-.5),y,.26,.046,height,.061)
  if(height>1.1)b.box(trim,x,y+height*.24,.259,width,.05,.053)
  b.box(white,x,sill,.17,width+.34,.122,.47)
}

function supermarket(b:Batch,barriers:Walls,width:number,h:number,door:number,id:number,ground:Ground,angle:number){
  const m=b.transform.elements
  const level=(u:number,v=0)=>ground(m[12]+u*m[0]+v*m[8],m[14]+u*m[2]+v*m[10])-m[13]-.06
  const w=Math.min(width-1,28),mid=Math.max((w-width)/2,door)
  const low=level(door),head=Math.min(4.7,h*.53)
  b.box(amber,0,(head+h)/2,.14,width,h-head,.33)
  b.box(0xb27632,0,h-.14,.25,width,.21,.35)
  for(let k=1;k<width/.52;k++)b.box(0xdf8f22,k*.52-width/2,h*.81,.314,.038,h*.36,.04)
  b.box(blue,0,head+.12,.45,width,.57,.63)
  glazing(b,mid,head*.46+low/2,w,head*.92-low,low,blue,true)
  b.box(blue,door,head/2+low/2,.42,6.1,head-low,.38)
  glazing(b.at(0,0,.41),door,low+1.79,5.64,3.58,low,white,true)
  b.add(`venue${id}`,white,door,head+(h-head)*.54,.35,Math.min(13,width+2*door-.8),1.55,1)
  b.box(white,mid,head-.14,1.27,w+1,.26,2.84)
  // Keep the service lanes and the two different entrance aisles clear.
  const jk=id===3058
  for(const x of jk?[-14.6,0,7.2,14.4]:[-16.1,-5,2,14.5,28]){
    const z=19.8,y=level(x,z),span=6.98
    for(const dir of [-1,1]){
      b.box(jk?blue:white,x+dir*span/4,y+3.52,z,span/2+.04,.117,5.6,0,-dir*.137)
      b.box(amber,x,y+3.21,z+dir*2.56,span,.113,.122)
      b.box(0x767879,x,y+1.64,z+dir*2.56,.17,3.46,.17)
      barriers.add(m[12]+x*m[0]+(z+dir*2.56)*m[8],m[14]+x*m[2]+(z+dir*2.56)*m[10],.17,.17,angle)
    }
  }
  if(!jk)return
  b.add('post',0xdddeda,width/2-1.9,7.3,-2.4,2.72,14.6,2.72)
  for(const y of [14.7,15.65])for(let i=0;i<12;i++){
    const t=i*Math.PI/6
    b.box(0x878d8a,width/2-1.9+1.24*Math.sin(t),y,-2.4+1.24*Math.cos(t),.69,.046,.046,t)
    if(y===14.7)b.box(0x878d8a,width/2-1.9+1.24*Math.sin(t),15.14,-2.4+1.24*Math.cos(t),.046,1.04,.046)
  }
}

// Street walls often obscure the classroom wings behind them. Keep the
// doors on their surveyed axes and step the panels with the pavement.
function schoolGate(b:Batch,id:number,w:number,h:number,base:number,door:number,level:(x:number)=>number){
  const red=0xb86441,sage=0x648d74,sky=0x739fd0,cream=0xffebc4
  const brick=id===18582,panels=id===16744
  const cap=brick?white:panels?cream:sky,top=brick?3.35:panels?3.02:3.63
  const g=b.at(door,level(door),.26)
  b.box(brick?0x90a696:panels?cream:white,0,(h+base)/2,.135,w,h-base,.11)
  if(brick){
    const x=(door+1.94+w/2)/2,d=w/2-door-1.94
    b.box(red,x,(h+base)/2,.255,d,h-base,.24)
    for(let i=1;i<h/.19;i++)b.box(0xcf815d,x,.19*i,.38,d,.012,.02)
    b.box(white,x,h-.03,.42,d+.44,.25,1.3)
    for(const dir of [-1,1])b.box(white,x+dir*(d/2-.12),(h+base)/2,.39,.24,h-base,.38)
    for(let j=0;j<6;j++)for(let i=0;i<3;i++)b.box(0x465f58,-w/2+.21+.28*i,1.22+j*.27,.2,.185,.16,.044)
  }else if(panels){
    const count=12,d=w/count
    for(let i=0;i<count;i++){
      const x=d*(i+.5)-w/2
      if(Math.abs(x-door)<d*.5+1.86)continue
      const p=b.at(x,level(x),.21)
      for(const k of [0,1]){
        const color=k?sage:red,span=d-.26-.32*k,y=2.05-k*.15
        p.box(color,0,(y+.32+k*.14)/2,.055*k,span,y-.32-k*.14,.089)
        p.add('gable',color,0,y+.36,.055*k,span,.73,.089)
      }
      p.box(red,d*.5,2.74,.04,.42,.42,.084,0,Math.PI/4)
    }
  }else{
    b.box(sky,0,(.99+base)/2,.21,w,.99-base,.085)
    for(let i=0;i<=12;i++){
      const x=w*(i/12-.5)
      if(Math.abs(x-door)>2.4)b.box(sky,x,(h+base)/2,.27,.31,h-base,.25)
    }
    b.box(sky,0,h-.095,.22,w+.18,.23,.58)
  }
  for(const dir of [-1,1]){
    g.box(panels?cream:0x747e7e,dir*.85,top*.5,.09,1.69,top,.23)
    for(let i=0;i<10;i++)g.box(panels?0xd7c5a0:0x576663,dir*(i*.17+.054),top*.5,.226,.043,top,.051)
    g.box(cap,dir*1.86,top*.5,.17,.32,top+.34,.49)
  }
  g.box(cap,0,top,.27,4.21,.49,1.06)
  g.add(`venue${id}`,white,0,top+.12,.817,4.08,.56,1)
}

export function venueWall(b:Batch,barriers:Walls,ground:Ground,site:Site,id:number,index:number,
                          width:number,h:number,base:number,floors:number,front:boolean,angle:number,distance:number){
  const {kind,entrance}=site
  const [wall,trim]=finishes[kind],m=b.transform.elements
  const face=entrance?.edge===index
  const level=(x:number)=>ground(m[12]+m[0]*x,m[14]+m[2]*x)-m[13]-.065
  const school=kind==='school',clinic=kind==='clinic',store=kind==='supermarket'
  const low=level(0),step=h/floors
  b.add('wall',wall,0,(h+base)/2,-.079,width+.13,h-base,.22)
  b.box(store?amber:white,0,h-.077,.021,width+.16,.2,.53)
  if(width<1.6)return
  const cut=store?Math.min(h*.46,4.5):low+(school?1.12:.8)
  b.box(store?amber:trim,0,(cut+base)/2,.049,width,cut-base,.082)
  if(distance>145&&!store)return
  const door=face?(entrance.fraction-.5)*width:0
  if(face&&school)return schoolGate(b,id,width,h,base,door,level)
  if(store){
    if(face)supermarket(b,barriers,width,h,door,id,ground,angle)
    else if(width>5){
      for(let k=1;k<width/4;k++)b.box(0xc4bca8,k*4-width/2,h*.45,.084,.21,h*1.1,.25)
      if(front)b.box(0x65645d,0,h*.72,.11,width-.76,.72,.16)
    }
    return
  }
  if(!front&&width<6)return
  const close=distance<78
  const n=Math.max(1,Math.round(width/(school?3.65:2.91))),span=width/n
  const height=kind==='workshop'?.68:clinic?.73:school?1.38:1.58
  for(let j=0;j<floors;j++){
    if(j)b.box(white,0,step*j,.11,width,.185,.49)
    for(let i=0;i<n;i++){
      const x=(i+.5)*span-width/2
      if(!j&&face&&Math.abs(x-door)<span/2+1.87)continue
      const sill=step*j+(j?1:level(x)+(clinic?1.55:kind==='workshop'?h*.61:1.06))
      const tall=Math.min(height,step*(j+1)-sill-.24)
      if(tall<.5)continue
      const w=span*(school?.79:clinic?.63:.51)
      glazing(b,x,sill+tall*.5,w,tall,sill,trim,front&&close)
      if(school&&front&&close)for(let k=-4;k<=4;k++)b.box(trim,x+k*w*.1,sill+tall/2,.287,.028,tall,.042)
    }
  }
  if(id===8150&&index===12){
    // Tiled pavilion and the secondary covered approach on the avenue.
    const x=width*.29,l=level(x)
    b.add('gable',0xd1e1cb,x,l+3.43,1.58,5.1,.99,3.71)
    b.box(white,x,l+4.88,1.62,.125,1.86,.127)
    b.box(white,x,l+5.27,1.62,1.15,.12,.127)
    for(const dir of [-1,1]){
      b.box(white,x+dir*1.88,l+1.52,3.09,.21,3.19,.21)
      b.add('roof',0xc9825d,x+dir*1.35,l+3.46,1.58,2.97,.14,4.06,0,-dir*.36)
      barriers.add(m[12]+(x+dir*1.88)*m[0]+3.09*m[8],m[14]+(x+dir*1.88)*m[2]+3.09*m[10],.23,.23,angle)
    }
  }
  if(!face)return
  const portal=b.at(door,level(door),0)
  const cap=clinic?0xd4bf9d:white
  const depth=clinic?1.49:id===14456?4.97:id===8150?2.69:1.16
  function obstacle(x:number,w:number,d:number){
    barriers.add(m[12]+(door+x)*m[0]+depth*m[8],m[14]+(door+x)*m[2]+depth*m[10],w,d,angle)
  }
  const top=Math.min(3.08,step-level(door)-.12)
  portal.box(0x424841,0,top*.46,.125,3.03,top*.92,.31)
  for(const dir of [-1,1]){
    portal.add('window',0x516b75,dir*.706,top*.43,.286,1.344,top*.86,.125)
    portal.box(cap,dir*1.66,top*.46,depth,.38,top,clinic?.52:.33)
    portal.add('brass',0xe6dcc5,dir*.118,1.13,.41,.048,.59,.059)
    obstacle(dir*1.66,.38,clinic?.52:.33)
  }
  portal.box(cap,0,top-.16,depth/2+.1,3.76,.39,depth+.42)
  if(id===13533){
    portal.add('gable',white,0,top+.59,.76,4.49,1.14,1.76)
    for(const dir of [-1,1])portal.box(blue,dir*1.16,top+.59,.82,2.69,.1,2.19,0,-dir*.46)
  }
  if(entrance.sign){
    const size=Math.min(6.9,width-2*Math.abs(door)-.3,clinic?4.63:7)
    portal.add(`venue${id}`,white,0,top+.11,id===13533?2.02:depth+.33,size,Math.min(.74,size*.146),1)
  }
  if(clinic){
    for(const dir of [-1,1]){
      const run=width/2-dir*door-1.85,x=dir*(1.85+run/2)
      obstacle(x,run,.26)
      portal.add('wall',trim,x,.43,depth,run,1.26,.26)
      portal.add('glass',0x9aa9a0,x,1.45,depth,run,.78,.051)
      for(let k=0;k<=Math.floor(run/1.3);k++)portal.box(white,dir*(1.85+k*1.3),1.47,depth,.036,.84,.061)
    }
  }
}
