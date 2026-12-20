import {snackRoom,grillRoom} from './jkRestaurants'
import {secretariaRoom,shopSide} from './secretaria'
import {petCounter} from './agroPet'
import {clinicLobby} from './nucleo'
import {safetyFloor} from './protege'
import {craftApron,craftRoom} from './artesanato'
import {inDiniz,onPassage,passageHeight,passage} from './dinizPassage'
import {idealRoom} from './idealRooms'
import {felicioRoom} from './felicioRooms'
import {dinizShop} from './dinizShops'
import {accountingRoom} from './caldeira'
import {branchRoom,departmentRoom} from './domPedroStores'
import {showroomPoint,showroomFloor,dentalSteps,dentalStairs,stairsRise} from './showroom'
import {imagingRoom} from './sicaTiles'
import {clinicRoom} from './sicaPio'
import {retailRoom} from './americanas'
import {receptionHall} from './fazenda'
import {helenaRoom} from './santaHelena'
import {santoRoom} from './santoAntonio'
import {carvalhoRoom} from './carvalho'
import {galleryRoom} from './graoMogol'
import {reception} from './tiradentes541'
import {instruments,repair} from './raimunda'
import {empadas,fashion} from './tok'
import {diningThreshold} from './tradicao'
import {stationOffice} from './posto'
import {drivingDesk} from './autoescola'
import {officeFloor,officeSteps,propertyDesk,lunchBar} from './sete'
import {departmentStore} from './department'
import {clothing,petShop} from './bras'
import {shopfront} from './hortifruti'
import {packingCounter} from './embala'
import {checkout,coffeeCounter} from './superminas'
import {frontage,sharedShops,squareShops,streetFrame} from './placement'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'

// A doorway may occupy only part of a roof edge. The counter, room,
// return point and map checks all use its own local coordinates.
function entry(id:number,edge:number,depth:number,level:number,clearance:number,bay?:[number,number]){
  const {width:span,frame:base}=streetFrame(id,edge)
  const [offset,width]=bay??[0,span]
  const frame=frontage(base.world(offset-width/2,0),base.world(offset+width/2,0),0)
  const counter=-depth+(id===-6325?.477:1.081)
  return {id,edge,depth,level,clearance,counter,width,frame,offset,span,origin:0,name:''}
}
type Entry=ReturnType<typeof entry>&{door?:[number,number],aisles?:[number,number]}
export const openShops:Entry[]=[
  ...squareShops.map(({roof,edge,depth,floor,clearance,offset,width,name,door,aisles})=>({
    ...entry(roof,edge,depth,floor,clearance,[offset,width]),name,door,aisles
  })),
  ...sharedShops.map(({roof:id,edge,width,frame,origin,name})=>({
    id,edge,frame,origin,name,width,span:width,offset:0,depth:4.078,counter:-2.997,level:.096,clearance:3.02
  })),
  entry(-22175,0,4.933,.117,3.529,[-1.757,7.122]),
  entry(-8342,0,5.224,.135,3.17,[-.79,9.18]),
  entry(11169,3,4.47,.146,3.02,[.824,3.604]),
  entry(-27771,3,4.074,.124,3.143,[2.051,6.17]),
  entry(-19907,0,4.111,.111,3.023),
  entry(-13142,0,3.713,.099,3.082),
  entry(-6325,0,2.641,.237,2.867)
]
export const shopsByRoof=new Map<number,Entry[]>()
for(const shop of openShops){
  if(!shopsByRoof.has(shop.id))shopsByRoof.set(shop.id,[])
  shopsByRoof.get(shop.id)!.push(shop)
}

export function insideEntry(x:number,z:number){
  for(const shop of openShops){
    const {frame,width,counter}=shop
    // A wide sales floor may continue diagonally beyond the old 12 m
    // Manhattan cutoff. Bound the entire rectangle, including each corner.
    const dx=frame.east-x,dz=frame.south-z
    if(dx*dx+dz*dz>(shop.id===16932||shop.id===-11100||inDiniz(shop.id,shop.edge)?441:Math.max(144,width*width/4+counter*counter)))continue
    if(shop.id===-11100&&shop.edge===2){
      if(showroomPoint(x,z))return shop
      continue
    }
    if(shop.id===16932&&shop.edge===1){
      if(diningThreshold(x,z)<.846)return shop
      continue
    }
    const [u,v]=frame.local(x,z)
    if(inDiniz(shop.id,shop.edge)){
      if(onPassage(shop.edge,u,v))return shop
      continue
    }
    if(shop.name==='Habitar Imóveis'&&officeSteps(u,v))return shop
    if(shop.id===16663&&u>=2.84&&u<shopSide.face+shopSide.apron&&-v>shopSide.near&&-v<shopSide.far)return shop
    const lip=shop.id===-6325?1.214:shop.id===740?craftApron:.397
    if(shop.id===740&&v>0&&Math.abs(u-.702)>1.038)continue
    if(Math.abs(u)<width/2-.15&&v>=counter&&v<lip)return shop
  }
}

export function entryFloor({id,edge,name,level,frame}:Entry,x:number,z:number,ground:Ground){
  const [u,v]=frame.local(x,z)
  if(inDiniz(id,edge))return passageHeight(edge,x,z,ground)
  if(id===16663&&u>=shopSide.face){
    const top=ground(frame.east,frame.south)+level
    return top+(ground(x,z)-top)*Math.min(1,(u-shopSide.face)/shopSide.apron)
  }
  if(id===740&&v>=0){
    const top=ground(frame.east,frame.south)+level
    const taper=Math.max(0,Math.min(1,(1.038-Math.abs(u-.702))/.226))
    const t=Math.min(1,Math.max(0,1-v/craftApron))*taper
    return ground(x,z)*(1-t)+top*t
  }
  if(name==='Habitar Imóveis'&&v>=0)
    return officeFloor(u,v,ground(frame.east,frame.south)+level,ground(x,z))
  if(id===-11100){
    if(edge===2)return showroomFloor(x,z,ground)
    if(v<=0)return ground(frame.east,frame.south)+level+dentalSteps(v)
  }
  const t=id===16932&&name==='Restaurante Tradição'
    ?Math.max(0,Math.min(1,diningThreshold(x,z)/.846))
    :Math.max(0,Math.min(1,v/(id===-6325?1.214:.397)))
  return (ground(frame.east,frame.south)+level)*(1-t)+ground(x,z)*t
}

const white=0xfaf0dc,grey=0x706f69
export function entryShell(wall:Batch,walls:Walls,shop:Entry,h:number,color:number,ground:Ground){
  const {frame,depth:d,width:w,level:y,clearance:top,id,offset,span}=shop
  const rise=ground(frame.east,frame.south)-wall.transform.elements[13]
  const b=wall.at(offset+shop.origin,rise,0)
  h-=rise
  if(inDiniz(id,shop.edge))return passage(b,walls,ground,shop.edge,h)
  const barrier=(x:number,z:number,width:number,depth:number)=>walls.add(...frame.world(x,z),width,depth,frame.yaw)
  const grocery=id===-19907,party=id===-6325,office=id===11169,cafe=id===-27771
  for(const s of [-1,1]){
    const sideWidth=(span-w)/2-s*offset
    if(sideWidth<.01)continue
    const x=s*(w+sideWidth)/2
    b.add('wall',color,x,top/2-.41,-.079,sideWidth+.111,top+.82,.228)
    barrier(x,0,sideWidth,.21)
  }
  // A shop in the foreground can have an open ground floor without
  // discarding its upper storeys or cutting an opening in the far wall.
  b.add('wall',color,-offset,(h+top)/2,-.079,span+.122,h-top,.228)
  b.box(white,-offset,h-.069,-.033,span+.109,.144,.31)
  b.add('marble',0xc2b69d,0,y-.184,-d/2,w,.368,d+.156)
  b.box(white,0,top,-d/2,w,.123,d+.27)
  b.add('wall',party?0x8e3460:0xe4dac0,0,top/2-.106,-d,w,top+.379,.176)
  barrier(0,-d,w,.18)
  // The narrow display entrance at Tok Final uses a thinner partition.
  const panel=w<2.4?.162:.192
  for(const s of [-1,1]){
    const xSide=s*(w/2-panel/2-.018)
    if(id!==16663||s<0){
      b.add('wall',0xd9cbb5,xSide,top/2-.19,-d/2,panel,top+.439,d+.247)
      barrier(xSide,-d/2,panel,d+.247)
    }
    b.add('light',0xfff1d6,s*w*.225,top-.081,-d*.45,.172,.053,d*.51)
    const jamb=shop.name?.205:office?.965:cafe?.213:party?w/2-1.182:grocery?.374:.777
    const x=s*(w/2-jamb/2)
    if(id!==740)b.add('wall',color,x,top/2-.135,.073,jamb,top+.361,.29)
    barrier(x,.053,jamb,.32)
    if(shop.door){
      const [at,gap]=shop.door
      const inside=at+s*gap/2,outside=s*(w/2-jamb),pane=Math.abs(outside-inside)
      const center=(inside+outside)/2
      barrier(center,.041,pane,.155)
      if(id===740)continue // solid jambs and real open sashes at the craft shop
      b.add('balcony',0x65808b,center,(top+y)/2,.041,pane,top-y,.039)
      b.box(0x565961,inside+s*.028,(top+y)/2,.054,.056,top-y,.109)
      for(const edge of [top-.052,y+.032])b.box(0x8b9493,center,edge,.059,pane,.069,.123)
    }
    if(shop.name==='Hortifruti Central')barrier(s*(w/2-.71),-1.081,1.043,.671)
    if(grocery)barrier(s*w*.299,.585,1.962,.936)
    if(id===-22175&&s>0)barrier(2.602,1.393,2.831,.788)
    if(cafe&&s>0)barrier(2.178,-1.118,1.491,.831)
  }
  if(!party&&!office&&!cafe&&!shop.name){
    const post=grocery?.239:.863
    b.add('wall',color,0,top/2,.088,post,top,.412)
    barrier(0,.088,post,.412)
  }
  // The shop floor ends at a counter. No private rooms are accessible.
  if(shop.name==='Galeria Grão Mogol'){
    const end=shop.counter+.272
    barrier(0,end,w,.228)
    return galleryRoom(b,shop.edge,w,end,y,barrier)
  }
  const table=b.at(0,y+(id===-11100?stairsRise:0),shop.counter)
  table.add('wood',party?0x7a2151:0x654834,0,.49,0,w-.376,.984,.594)
  table.box(white,0,1.003,0,w-.332,.086,.665)
  // Fill exactly from the back wall to the lip of the counter. Symmetric
  // padding on the rear wall used to intrude into the shop around the corner.
  const back=-d-.088,front=shop.counter+.3325
  barrier(0,(front+back)/2,w,front-back)
  if(id===11256)return snackRoom(b,table,y,barrier)
  if(id===4731)return grillRoom(b,table,y,barrier)
  if(id===16663)return secretariaRoom(b,table,y,barrier)
  if(id===1214)return petCounter(b,table,y,barrier)
  if(id===214)return clinicLobby(b,table,y,barrier)
  if(id===5619)return safetyFloor(b,table,y,w,barrier)
  if(id===740)return craftRoom(b,table,y,w,barrier)
  if(id===-19436)return idealRoom(b,table,shop.edge,barrier,y,w)
  if(id===14683||id===10040||id===-10189||id===-12339||id===14017)
    return felicioRoom(b,table,id,shop.edge,w,y,barrier)
  if(id===-28042)return dinizShop(b,table,shop.edge,w,y,shop.counter,barrier)
  if(id===10381)return receptionHall(b,table)
  if(id===-3684)return accountingRoom(table)
  if(id===-22658)return departmentRoom(b,table,barrier,y)
  if(id===-22504)return branchRoom(b,table,barrier,y,shop.edge)
  if(id===-11100)return dentalStairs(b,table,y)
  if(id===944)return imagingRoom(b,table)
  if(id===-6634)return clinicRoom(b,table,barrier,y,shop.edge)
  if(id===17403)return retailRoom(b,table,barrier,y,shop.edge)
  if(id===9388||id===9390)return helenaRoom(b,table,id,shop.edge,barrier,y)
  if(id===-28526)return santoRoom(b,table,barrier,y,shop.edge)
  if(id===-28431)return carvalhoRoom(b,table,barrier,y,shop.edge===0)
  if(id===15262)return galleryRoom(b,shop.edge,w,shop.counter,y,barrier)
  if(id===17789)return reception(b,table,shop.edge===1)
  if(shop.name==='Musilar')return instruments(b,table,barrier)
  if(shop.name==='Eletrônica Curvelo')return repair(b,table,barrier)
  if(shop.name==='Delícias da Empada')return empadas(b,table,barrier)
  if(id===-4475||id===-19102)return fashion(b,table,barrier,id===-4475)
  if(id===-12769){
    for(const s of [-1,1])barrier(1.01*s,.086,.696,.109)
    return stationOffice(b,table)
  }
  if(id===8358)return drivingDesk(b,table)
  if(shop.name==='Habitar Imóveis')return propertyDesk(b,table,barrier,y,ground)
  if(shop.name==='Nelliu’s Lanches')return lunchBar(b,table,barrier,ground)
  if(id===7353)return departmentStore(b,table,barrier,w)
  if(id===11921){
    if(shop.name==='Sítios e Quintais'){
      barrier(-w/2+.926,.144,1.914,.284)
      for(const s of [-1,1])barrier(s*(w/2-.414),-1.526,.571,2.741)
      return petShop(b,table,w)
    }
    barrier(-1.449,1.006,1.231,.576)
    barrier(1.387,-.717,.584,1.221)
    return clothing(b,table,w)
  }
  if(shop.name)return shopfront(b,table,shop.name,w,h,color)
  if(office){
    b.add('wood',0x604438,0,1.974,-d+.14,2.83,1.225,.108)
    b.letters('OAB',0xf5eddf,0,2.001,-d+.211,1.364,.687)
    table.box(0x2c312d,-.761,1.109,0,.32,.062,.229)
    table.box(0x2c312d,-.761,1.211,0,.057,.236,.07)
    table.box(0x33373a,-.761,1.443,0,.601,.393,.078)
    for(let i=0;i<4;i++)table.box(i%2?0xded9c3:0xa45736,.963,1.097+i*.046,.033,.253,.039,.33,0,.015)
    for(const s of [-1,1]){
      const notice=b.at((w*.5-.218)*s,1.79,-1.811,-s*Math.PI/2)
      notice.box(0x813c32,0,0,0,1.176,.794,.044)
      for(let i=-1;i<=1;i++)notice.box(white,i*.344,.046,.047,.278,.391,.025,0,i*.051)
    }
    return
  }
  if(id===-22175)return packingCounter(table,w)
  if(cafe)return coffeeCounter(table)
  if(id===-8342)return checkout(table,w)
  const palette=party?[0xee6298,0xd39539,0x944cb8,0x45869c]:[0x31583d,0x924732,0xd99c3c,0x466080]
  for(let i=0;i<3;i++){
    const v=1.129+i*.406
    b.add('wood',0x7b5c39,0,v,-d+.324,w-.458,.053,.464)
    for(let j=0;j<13;j++){
      const x=(j-6)*(w-.932)/13
      b.add(party?'box':'post',palette[(j*3+i)%4],x,v+.19,-d+.309,party?.322:.139,.312,.187)
      if(!party)b.add('post',white,x,v+.223,-d+.308,.143,.094,.193)
    }
  }
}
