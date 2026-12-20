import * as T from 'three'
import {Batch,clamp,Walls} from './kit'
import {frontageBays,outline,profile,trades,type Building,type Front,type Trade} from './footprints'
import {bayCount,paneCount,shopByRoof,type Store} from './placement'
import type {Ground} from './landmarks'

const walls=[0xebb784,0xffedce,0xe6ebdc,0xf0d18e,0x8bb5ad,0xd9a48b,0xa4b8bd,0xfff5de]
const trims=[0x445d51,0x744437,0x354f5a,0x447886,0x926343,0x9e5639]
const cream=0xf2e8d1

// Each hipped roof ends on the actual four wall corners. Keep the ridge
// parallel to the long sides, including where the block is slightly skewed.
export class Roofs {
  vertices:number[]=[]
  uv:number[]=[]
  triangle(a:T.Vector2,b:T.Vector2,c:T.Vector2,y:number,rise=0) {
    this.vertices.push(a.x,y,a.y,b.x,y,b.y,c.x,y+rise,c.y)
    this.uv.push(a.x,-a.y,b.x,-b.y,c.x,-c.y)
  }
  cover(points:T.Vector2[],top:number,maxRise:number) {
    if(maxRise>0&&points.length===4){
      let [a,b,c,d]=points
      if(a.distanceTo(b)>b.distanceTo(c))[a,b,c,d]=[b,c,d,a]
      const width=(a.distanceTo(b)+c.distanceTo(d))*.5
      const u=a.clone().lerp(b,.5),v=c.clone().lerp(d,.5)
      const inset=Math.min(.48,width*.42/u.distanceTo(v))
      const p=u.clone().lerp(v,inset),q=v.clone().lerp(u,inset)
      // A folded or deeply concave quadrilateral needs the full triangulator.
      if([p,q].every(r=>points.every((s,i)=>{
        const end=points[(i+1)%4]
        return (end.x-s.x)*(r.y-s.y)<(end.y-s.y)*(r.x-s.x)
      }))){
        const rise=Math.min(1.5,width*.15,maxRise),y=top-rise
        this.triangle(a,b,p,y,rise);this.triangle(b,c,q,y,rise)
        this.triangle(q,p,b,top,-rise);this.triangle(c,d,q,y,rise)
        this.triangle(d,a,p,y,rise);this.triangle(p,q,d,top,-rise)
        return rise
      }
    }
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(points,[]))
      this.triangle(points[c],points[b],points[a],top)
    return 0
  }
  mesh(material:T.Material) {
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(this.vertices,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,material)
    mesh.castShadow=mesh.receiveShadow=true
    return mesh
  }
}

function windowBay(side:Batch,x:number,y:number,w:number,h:number,trim:number,detail:boolean) {
  side.add('window',0x739198,x,y,.066,w,h,.12)
  if(!detail)return
  for(const k of [-1,1])side.box(cream,x+k*(w*.5+.046),y,.1,.103,h,.19)
  side.box(cream,x,y-h/2,.16,w+.28,.13,.42)
  side.box(0x928276,x,y-h/2-.093,.14,w+.19,.043,.3)
  side.box(trim,x,y,.14,.075,h,.07)
  side.box(trim,x,y+h*.24,.14,w,.06,.07)
  side.box(cream,x,y+h/2+.07,.13,w+.22,.17,.35)
}

function shutter(side:Batch,span:number,h:number,trim:number){
  const tall=Math.min(h,4.1)
  side.box(0x384142,0,tall/2,.09,span-.36,tall,.18)
  const rows=Math.floor(tall/.18)
  for(let k=0;k<rows;k++){
    side.box(trim,0,tall*(k+.5)/rows,.2,span-.52,tall/rows-.014,.059)
    side.box(0x94958d,0,tall*k/rows,.235,span-.52,.018,.022)
  }
  for(const k of [-1,1])side.box(cream,k*(span-.38)/2,tall/2,.145,.15,tall,.29)
}

function business(side:Batch,width:number,h:number,trim:number,seed:number,shop?:Store,trade?:Trade) {
  if(trade==='garage'||trade==='tyres'){
    shutter(side,width,h*.75,0x717771)
    side.box(trim,0,h*.875,.19,width,h*.25,.45)
  }else{
    const n=paneCount(width),bay=width/n
    const glass=h*.75
    const counter=trade&&['bar','bakery','dining','food','ice','pizza'].includes(trade)
    const sill=counter?.94:!shop&&seed%3===0?.54:0
    const door=shop?0:seed%n
    side.box(0x252c2f,0,glass/2,.055,width-.22,glass,.13)
    for(let j=0;j<n;j++) {
      const x=(j+.5)*bay-width/2
      const base=door===j?0:sill
      const tint=[0x789b9f,0x75665b,0x536774,0x68716a][seed%4]
      side.add('window',j===door?0x495251:tint,x,(glass+base)/2,.15,bay-.12,glass-base-.14,.065)
      if(base){
        side.add('brick',trim,x,base/2,.155,bay-.064,base,.17)
        side.box(cream,x,base,.23,bay-.04,.097,counter?.51:.22)
        if(counter)for(let k=-1;k<=1;k++){
          const dx=x+k*bay*.23
          if(trade==='bakery'){
            side.add('ball',k?0xe2a353:0xbd7333,dx,base+.157,.293,.259,.192,.178)
          }else{
            side.add('post',0x417056,dx,base+.17,.26,.084,.226,.084)
            side.add('post',0x384b36,dx,base+.31,.26,.046,.087,.046)
            side.add('post',cream,dx,base+.155,.26,.088,.075,.088)
          }
        }
      }
      side.box(0xc6c9c0,x-bay/2,glass/2,.212,.055,glass,.086)
    }
    side.box(cream,0,glass*.83,.218,width-.17,.061,.063)
    side.box(0xdab576,-width/2+(door+1)*bay-.24,1.21,.265,.048,.59,.077)
    side.box(trim,0,h*.875,.19,width,h*.25,.45)
    if(shop){
      side.add(`shop${shop.node}`,0xffffff,0,h*.878,.429,Math.min(width-.09,7.3),h*.225,1)
      if(shop.roof===13606){
        // Keep the produce display in the window and off the pavement.
        for(let row=0;row<2;row++)for(let i=0;i<4;i++){
          const dx=(i-1)*width*.18,y=.38+row*.53
          side.box(0x8f5938,dx,y,.24,width*.17,.29,.16)
          for(let j=0;j<5;j++)side.add('ball',[0xe8af29,0x70973a,0xd24626][(i+row)%3],
            dx+(j-2)*width*.03,y+.17,.24,.247,.218,.23)
        }
      }
    }else if(!trade)side.box(cream,0,h-.14,.43,width,.057,.04)
  }
  if(trade){
    const w=Math.min(width-.18,6.5)
    side.add(`trade${trade}`,0xffffff,0,h*.896,.433,w,Math.min(h*.194,w*.21),1)
    if(trade==='pharmacy'&&width>4){
      side.box(cream,width*.43,h*.61,.55,.59,.59,.14)
      for(const k of [-1,1])side.box(0x1d8562,width*.43,h*.61,.63,k>0?.44:.145,k<0?.44:.145,.036)
    }
  }
  const y=h*.75
  side.box(cream,0,y,.68,width+.04,.14,1.43)
  if(!shop&&(seed%5===1||trade==='fruit'||trade==='bakery'||trade==='bar')){
    const n=2*Math.floor(width/.79)+1
    for(let i=0;i<n;i++){
      const x=(i+.5)*width/n-width/2,color=i%2?cream:trim
      side.box(color,x,y+.086,.79,width/n+.003,.068,1.63,0,0,.21)
      side.box(color,x,y-.086,1.565,width/n,.25,.065)
    }
  }
  if(shop){
    for(let i=0;i<11;i++)side.box(i%2?cream:trim,(i-5)*width/11,y-.094,1.44,width/11,.23,.079)
  }
  side.box(trim,0,y-.09,1.375,width,.2,.09)
  if(seed%3===0)for(const k of [-1,1])
    side.add('light',0xffedbf,k*width*.3,y-.085,.85,.58,.036,.21)
}

function facade(side:Batch,width:number,top:number,ground:Ground,seed:number,modern:boolean,
                {floors,shop,shed,use}:ReturnType<typeof profile>,primary:boolean,store:Store|undefined,fronts:Front[]){
  const trim=trims[seed%trims.length],m=side.transform.elements
  const step=top/floors
  const bays=frontageBays(width,bayCount(width,shed),fronts)
  for(const [i,{x,span,kind}] of bays.entries()){
    const level=ground(m[12]+x*m[0],m[14]+x*m[2])-m[13]-.08
    const h=Math.min(step-level-.14,4.25)
    const bay=side.at(x,level,0)
    if(store?.bay===i)business(bay,span,h,store.trim,seed+i,store)
    else if(kind==='shutter')shutter(bay,span,h,0x737b79)
    else if(kind&&kind!=='shop')business(bay,span,h,trades[kind][1],seed+i,undefined,kind)
    else if(!kind&&shop&&fronts.length&&span>3.5)shutter(bay,span,h,0x737673)
    else if(kind==='shop'||shop){
      const colour=trims[(seed+i*5)%trims.length]
      business(bay,span,h,colour,seed+i)
    }else if(shed)shutter(bay,span,h,0x686b67)
    else if(primary&&modern&&span>5&&floors<3&&use==='h'&&(seed+i)%3===0){
      // Painted sliding gates and a separate pedestrian door.
      const w=span-1.54,height=Math.min(h-.23,2.53)
      bay.box(trim,-.71,height/2,.13,w,height,.22)
      bay.box(trim,w/2,height/2,.13,1.19,height,.23)
      const bars=Math.floor(w/.161)
      for(let j=1;j<bars;j++)bay.box(0x303332,-.71+w*(j/bars-.5),height/2,.25,.022,height-.12,.025)
      for(const y of [.17,height-.14])bay.box(trim,-.71,y,.26,w,.103,.072)
      bay.box(cream,0,height+.09,.23,span,.16,.64)
      bay.box(0xd3a977,w/2-.43,1.14,.33,.044,.34,.08)
    }else if(primary&&modern&&span>4.4&&use!=='p'&&use!=='a'&&floors<4&&(seed+i)%3===1){
      // The two other panels contain fictitious street numbers.
      bay.add((seed+i)%2?'house1':'house3',0xffffff,0,h/2,.123,span,h,1)
      bay.box(cream,0,h,.16,span+.07,.17,.48)
    }else{
      const door=i===0&&primary
      const n=Math.max(1,Math.floor(span/2.4)),w=span/n
      for(let j=0;j<n;j++){
        const dx=(j+.5)*w-span/2
        if(door&&j===0){
          const height=Math.min(h-.15,2.65)
          bay.box(trim,dx,height/2,.11,1.58,height,.24)
          for(const k of [-1,1]){
            bay.box(modern?0x355363:0x71412a,dx+k*.33,height/2,.25,.59,height-.18,.08)
            bay.box(0xdabc79,dx+k*.09,1.16,.34,.045,.28,.077)
          }
          bay.box(cream,dx,height+.08,.26,1.84,.16,.61)
        }else windowBay(bay,dx,h*.54,Math.min(1.58,w-.45),Math.min(h*.56,1.83),trim,true)
      }
    }
    bay.box(cream,-span/2+.066,h/2,.14,.14,h,.33)
  }
}

// Use one shell for the map, collision edges, pitched eaves and street bays.
// Side walls may have upper windows. Only a clear street edge gets an entrance.
export function building(batch:Batch,barriers:Walls,tiles:Roofs,slabs:Roofs,record:Building,
                         ground:Ground,modern:boolean,distance:number,frontsByUse?:Front[]) {
  const [x,z,id,,,fronts]=record
  const points=outline(record),seed=Math.abs(id)
  const style=profile(record,modern),store=modern?shopByRoof.get(id):undefined
  const {height,floors,shop,shed}=style
  const groundLevels=points.map(p=>ground(p.x,p.y))
  const high=Math.max(...groundLevels),low=Math.min(...groundLevels)
  const tiled=!shop&&!shed&&floors<=2
  const roof=tiled?tiles:slabs
  // Fit an estimated ridge over the centre, keeping the uphill eave clear.
  const top=Math.max(ground(x/100,z/100)+height,high+3.4)
  const rise=roof.cover(points,top,tiled?top-high-2.77*floors:0)
  const h=top-rise-high,base=low-high-.72
  const color=floors>3?0xe8e2d4:walls[seed%walls.length],trim=trims[seed%trims.length]
  const detail=distance<125
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length]
    const u=(a.x+b.x)/2,v=(a.y+b.y)/2,width=a.distanceTo(b)
    const angle=Math.atan2(a.y-b.y,b.x-a.x)
    const side=batch.at(u,high,v,angle)
    barriers.add(u,v,width,.21,angle)
    side.add('wall',color,0,(h+base)/2,-.079,width+.13,h-base,.22)
    side.box(tiled?0xa75839:cream,0,h-.055,-.04,width+.22,.19,tiled?.48:.38)
    if(width<2.4)continue
    const front=fronts.includes(i)
    const primary=i===fronts[0]
    if(detail&&front){
      // Skirting, eaves and downpipes follow the measured edge, including slopes.
      side.add('brick',tiled?0xc9a78d:0xa2a29d,0,(base+.38)/2,.058,width,.38-base,.12)
      if(tiled&&width>4){
        const pipe=width*.5-.16
        side.add('post',0xc6ba9f,pipe,h*.5,.27,.104,h,.104)
        for(let j=1;j<h;j+=1.72)side.add('post',0x655c54,pipe,j,.27,.132,.054,.132)
        side.add('post',0x895746,0,h-.14,.23,.17,width,.17,0,Math.PI/2)
        for(let dx=.09;dx<width;dx+=.42)
          side.box(0x6e3d29,dx-width*.5,h-.168,.097,.081,.133,.387)
      }
    }
    if(detail&&front)facade(side,width,h,ground,seed+i,modern,style,primary,store?.edge===i?store:undefined,
      modern&&frontsByUse?frontsByUse.filter(([edge])=>edge===i):[])
    if(floors===1||(!front&&floors<3))continue
    const count=clamp(Math.floor(width/3),1,14)
    const w=width/count,step=h/floors
    for(let j=detail&&front?1:0;j<floors;j++){
      const y=step*j
      if(!detail){
        side.add('glass',0x577788,0,y+step*.54,.06,width*.78,step*.42,.09)
        continue
      }
      side.box(cream,0,y,.12,width,.16,.46)
      for(let k=0;k<count;k++){
        const dx=(k+.5)*w-width/2
        windowBay(side,dx,y+step*.54,Math.min(2.15,w*.68),step*.47,trim,front)
      }
      if(primary&&floors>=3&&width>=6){
        const balcony=Math.min(width-.3,12)
        side.box(cream,0,y,.59,balcony,.18,1.32)
        side.box(trim,0,y+1.04,1.2,balcony,.079,.09)
        if((seed%3)===1){
          for(let dx=.1;dx<balcony;dx+=.164)
            side.box(trim,dx-balcony/2,y+.54,1.18,.038,.96,.056)
        }else side.add('glass',0x718389,0,y+.54,1.18,balcony,.94,.055)
        if(seed%4===2){
          const pot=side.at(-balcony*.33,y+.1,.89)
          pot.add('post',0xb96e4e,0,.183,0,.46,.365,.46)
          for(let i=0;i<3;i++)pot.add('leaf',0x8fba66,0,.92,0,1.04,1.29,1,i*1.06)
        }
        for(let k=-1;k<=1;k++)side.box(trim,k*(balcony/2-.05),y+.5,1.21,.07,1.02,.077)
      }
    }
  }
}
