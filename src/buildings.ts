import {stripedHouse,silverHouse} from './policenaEven'
import {whiteHouse,department,greenRow,paleEnd,brickLoft} from './policenaOdd'
import {firstCanopy,secondCanopy} from './largoYards'
import {somId} from './somPlan'
import {openShed} from './daviEnd'
import {somChurch} from './somChurch'
import {gasShop,backShed} from './somStreet'
import {greenBalcony,greyGate} from './contria'
import {platesShop} from './largoShops'
import {indaiaFlats} from './indaiaFlats'
import {redReturn,fanHouse,steppedHouse,hibiscusHouse} from './indaiaGardens'
import {palmPavilion,terracottaGarage,terracottaHouse,blockHouse} from './diamanteHouses'
import {clayAnnex} from './indaiaHill'
import {palmHouse} from './indaiaHouse'
import {indaiaCorner} from './indaiaCorner'
import {stoneGarden} from './contriaGarden'
import {house41,house55,house44,house50,house68} from './marcioHouses'
import {flats59,flats65,ochre73,house91,veranda90} from './marcioFlats'
import {oliveYard,warehouse79} from './contriaMiddle'
import {paleGate,slateGate,towerGate,awningSide} from './diamanteCrestHouses'
import {gate210,shed210,contriaReturn} from './diamanteSteps'
import {balconyHouse,balconyReturn} from './diamanteBalcony'
import {curvedHouse} from './diamanteLouvers'
import {schoolId} from './crechePlan'
import {creche} from './creche'
import {brickId} from './indaiaPlan'
import {arenaPitch} from './arenaPitch'
import {arenaId} from './arenaPlan'
import {clubhouse} from './arenaClub'
import {workshop,goldenGarage,roseVeranda,blueBalcony} from './daviHouses'
import {cementHouse,endHouse,ochreHouse,gardenHouse} from './miltonHouses'
import {avenue130,forkHouse} from './miltonCorner'
import {jkBlock} from './jkBlock'
import {jkHome} from './jkCourtyard'
import {verandaHouse} from './jkVerandas'
import {twenty} from './jkTwenty'
import {carport,greyTile} from './squareHomes'
import {dinizTower} from './dinizTower'
import {diningRoom} from './tradicao'
import {serviceGate} from './santaHelena'
import {workBay} from './posto'
import {showroom} from './showroom'
import {sideEntrance} from './secretaria'
import {entryShell,shopsByRoof} from './entries'
import {venueWall} from './institutions'
import type {HipPlan,Roofs} from './roofs'
import {Batch,clamp,Walls} from './kit'
import {pedroFront,streetColors} from './pedro'
import {aguaBoa,garageSlab,frontageBays,outline,profile,trades,type Building,type HomeFront,type Front,type Trade} from './footprints'
import {hoardingDepth,bayCount,paneCount,shopByRoof,type Store} from './placement'
import {houseFront} from './houses'
import type {Ground} from './landmarks'

const walls=[0xebb784,0xffedce,0xe6ebdc,0xf0d18e,0x8bb5ad,0xd9a48b,0xa4b8bd,0xfff5de]
const trims=[0x445d51,0x744437,0x354f5a,0x447886,0x926343,0x9e5639]
const cream=0xf2e8d1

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

// On a bend the perpendicular from the wall midpoint may miss the road.
// Use only the central portion cleared by the offline visibility check.
// Keep these secondary walls free of speculative doors and business signs.
function sideLights(b:Batch,width:number,h:number,floors:number,trim:number,seed:number,close:boolean){
  const n=clamp(Math.round(width/5.1),1,5),span=width*.68/n,step=h/floors
  const lattice=seed%5===0
  const w=Math.min(lattice?1.46:1.78,span*.65)
  for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*span
    for(let j=0;j<floors;j++){
      const high=j===0&&(seed%3===0||lattice)
      const height=Math.min(high?.69:1.45,step*.48)
      const y=step*j+Math.min(high?2.21:1.78,step*.64)
      windowBay(b,x,y,w,height,trim,close)
      if(!close)continue
      if(high&&lattice)b.add('cobogo',0xc27652,x,y,.26,w,height,.14)
      else if(high){
        for(const s of [-1,1])b.add('glass',0x82999b,x,y+s*height*.24,.204,w-.08,height*.49,.049,0,0,-.42)
      }else{
        for(let k=-2;k<=2;k++)b.box(trim,x+w*k*.163,y,.225,.03,height,.04)
        b.box(trim,x,y-.15,.225,w,.038,.041)
      }
    }
  }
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

// Fit a door and one or two framed openings into a measured street bay.
// These are local architectural motifs, with no invented address or shop sign.
function residence(b:Batch,span:number,h:number,seed:number,trim:number,close:boolean,ground:Ground){
  const design=Math.floor(seed/3)%5
  const centred=span>6.35&&(design===0||design===3)
  const side=seed%2?1:-1
  const dx=centred?0:side*(span*.5-1.14)
  // Sample the slope again at the door jamb, away from the bay midpoint.
  const m=b.transform.elements
  const bottom=ground(m[12]+dx*m[0],m[14]+dx*m[2])-m[13]-.08
  const door=b.at(0,bottom,0)
  const tall=Math.min(h-.26-bottom,2.42),width=centred?1.37:1.12
  const wood=design===0||design===2
  door.box(trim,dx,tall/2,.14,width+.27,tall,.19)
  door.add(wood?'wood':'box',wood?0xa37051:cream,dx,tall*.45,.239,width,tall*.9,.081)
  door.add('window',0x758987,dx,tall*.944,.24,width,tall*.08,.055)
  if(close){
    for(const s of [-1,1]){
      const x=dx+s*width*.25
      for(const y of [.244,.67]){
        door.box(wood?0x623e2f:trim,x,tall*y,.283,width*.41,tall*.371,.038)
        door.box(wood?0x8d5435:cream,x,tall*y,.301,width*.34,tall*.319,.036)
      }
      door.box(trim,x,tall*.943,.294,.032,tall*.098,.054)
    }
    door.add('brass',0xeac189,dx-side*width*.36,1.07,.353,.059,.277,.097)
    door.box(0xd6b996,dx,tall+.08,.28,width+.51,.131,.78)
    door.box(0x857663,dx,.082,.26,width+.28,.165,.58)
  }
  const area=centred?span*.5-.88:span-2.14
  const count=centred?2:clamp(Math.floor(area/2.62),1,4)
  const run=centred?area:area/count
  const head=Math.min(2.42,h-.26),height=head*.557,y=head*.666
  for(let j=0;j<count;j++){
    const x=centred?(j===0?-1:1)*(.87+area*.5):-side*1.04+(j+.5-count/2)*run
    const shutters=wood&&run>2.17
    const w=Math.min(shutters?1.52:2.29,run*(shutters?.56:.76))
    windowBay(b,x,y,w,height,trim,true)
    if(design===1&&j===0){
      b.add('cobogo',seed%2?0xc5714c:cream,x,y,.245,w,height,.148)
    }else if(shutters){
      const leaf=Math.min(.47,run*.17)
      for(const s of [-1,1]){
        const u=x+s*(w*.5+.102+leaf*.5)
        b.box(trim,u,y,.15,leaf,height,.118)
        if(close)for(let k=0;k<10;k++){
          b.box(trim,u,y+height*(k-4.5)*.088,.222,leaf*.78,height*.078,.056,0,0,.49)
        }
      }
    }else if(close){
      for(let k=1;k<Math.ceil(w/.18);k++)
        b.box(0x394441,x+w*(k/Math.ceil(w/.18)-.5),y,.238,.023,height,.024)
      for(const t of [-.29,.29])b.box(0x394441,x,y+t*height,.238,w,.034,.03)
    }
    if(close&&design===3){
      const sill=y-height*.5
      b.box(0xad563e,x,sill+.089,.369,w*.86,.223,.286)
      for(let i=0;i<7;i++){
        const u=x+(i-3)*w*.106
        b.add('leaf',0x83a253,u,sill+.27,.36,.33,.34,1,i*.7)
        b.add('blade',i%2?0xfe6c57:0xffbf80,u,sill+.371,.46,.14,.14,.146)
      }
    }
  }
  b.box(trim,0,h-.08,.16,span,.157,.42)
  if(design===4){
    b.add('roof',0xcd7b54,0,Math.max(head,tall+bottom)+.19,.46,span-.08,.13,1.04,0,0,.218)
    b.box(0x763e32,0,Math.max(head,tall+bottom)+.05,.935,span,.081,.087)
  }
}

function facade(side:Batch,width:number,top:number,ground:Ground,seed:number,modern:boolean,
                {floors,shop,shed,use}:ReturnType<typeof profile>,primary:boolean,store:Store|undefined,fronts:Front[],close:boolean){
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
      residence(bay,span,h,seed+i,trim,close,ground)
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

// Two parts of the ochre facade have separate roof IDs. Render the
// front wall once and add the second collision ring at its own centroid.
const sideHouses=new Map([
  [7966,stripedHouse],[16734,silverHouse],[16063,whiteHouse],[18264,department],
  [18066,greenRow],[8909,paleEnd],[3824,brickLoft],
  [-11570,house41],[5071,house55],[16468,house44],[839,house50],[4535,house68],
  [-24989,flats59],[2130,flats65],[-20962,ochre73],[16388,house91],[12021,veranda90],
  [15254,stoneGarden],[10751,oliveYard],[6893,warehouse79],
  [569,paleGate],[1000003,slateGate],[9015,towerGate],[1125,awningSide],
  [17857,gate210],[1298,shed210],[4632,contriaReturn],
  [17680,curvedHouse],[14779,balconyHouse],[13310,balconyReturn],
  [schoolId,creche],[13393,openShed],[10458,gasShop],[17217,backShed],
  [1654,greenBalcony],[6181,greyGate],
  [6804,hibiscusHouse],[15760,indaiaFlats],[17687,steppedHouse],[17026,redReturn],[12267,fanHouse],
  [4025,clayAnnex],[17681,palmPavilion],[5437,terracottaGarage],[14473,terracottaHouse],[17685,blockHouse],
  [11440,platesShop],[8695,firstCanopy],[2227,secondCanopy],[brickId,indaiaCorner],[630,palmHouse],
  [10024,avenue130],[13118,forkHouse],[6179,gardenHouse],[-19941,ochreHouse],
  [-5861,cementHouse],[5256,endHouse],
  [14371,workshop],[484,goldenGarage],[9661,roseVeranda],[5876,blueBalcony],[399,clubhouse]
])

// Use one shell for the map, collision edges, pitched eaves and street bays.
// Side walls may have upper windows. Only a clear street edge gets an entrance.
export function building(batch:Batch,barriers:Walls,tiles:Roofs,slabs:Roofs,record:Building,
                         ground:Ground,modern:boolean,distance:number,frontsByUse?:Front[],plan?:HipPlan,exposed?:number[],homes?:HomeFront[]) {
  if(!modern&&(record[2]===brickId||record[2]===schoolId))return
  if(modern&&record[2]===12411&&record[5].includes(14)){
    for(const part of aguaBoa(record))building(batch,barriers,tiles,slabs,part,ground,true,distance)
    return
  }
  const [x,z,id,,,fronts]=record
  const points=outline(record),seed=Math.abs(id)
  // The pitch is open. Its fence and goals have their own barriers.
  if(modern&&id===somId){
    somChurch(batch,ground,distance<91)
    return
  }
  if(modern&&id===arenaId){
    arenaPitch(batch,ground,distance<105)
    return
  }
  const house=sideHouses.get(id)
  if(modern&&(house||id===15544||id===6722||id===14987||id===9570||id===10379||id===16927||id===-472||id===495)){
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length]
      barriers.add((a.x+b.x)/2,(a.y+b.y)/2,a.distanceTo(b),.21,Math.atan2(a.y-b.y,b.x-a.x))
    }
    if(id===15544)return
    if(house)house(batch,ground,distance<108)
    else if(id===-472||id===495)jkBlock(batch,ground,id,distance<86)
    else if(id===10379||id===16927)jkHome(batch,ground,id,distance<91)
    else verandaHouse(batch,ground,id,distance<91)
    return
  }
  const bySquare=modern&&id===6452
  if(bySquare){
    // The imported west strip is covered by the lower driveway roof.
    // Retain the hips over the main house and keep the car outside it.
    points[4].lerp(points[3],.198)
    points[5].lerp(points[0],.172)
  }
  const style=profile(record,modern),store=modern?shopByRoof.get(id):undefined
  const {height,floors,shop,shed}=style
  const groundLevels=points.map(p=>ground(p.x,p.y))
  const high=Math.max(...groundLevels),low=Math.min(...groundLevels)
  const tiled=!shop&&!shed&&floors<=2
  const roof=tiled?tiles:slabs
  // Fit an estimated ridge over the centre, keeping the uphill eave clear.
  const top=Math.max(ground(x/100,z/100)+height,high+3.4)
  const garage=modern&&id===9390
  const available=tiled?top-high-2.77*floors:0
  const rise=roof.cover(garage?garageSlab(points):points,top,bySquare?Math.min(available,.987):available,
    x,z,id,distance<82,plan,bySquare?greyTile:undefined)
  if(bySquare)carport(batch,barriers,tiles,ground,distance<83,points)
  const h=top-rise-high,base=low-high-.72
  const color=(modern&&id===12411&&(floors===5?0xf5e7d4:0xfffcf2))||
    (modern&&(id===1108||id===12609)&&0xeee7d9)||(modern&&streetColors[id])||(floors>3?0xe8e2d4:walls[seed%walls.length]),trim=trims[seed%trims.length]
  const detail=distance<125
  if(id===-28042&&modern&&detail)dinizTower(batch,ground,high+h,distance<80)
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length]
    const u=(a.x+b.x)/2,v=(a.y+b.y)/2,width=a.distanceTo(b)
    const angle=Math.atan2(a.y-b.y,b.x-a.x)
    const side=batch.at(u,high,v,angle)
    if(modern&&detail&&id===-11100&&i<3){
      if(i===0)showroom(batch,barriers,ground,high+h)
      continue
    }
    if(modern&&detail&&id===16932&&i<2){
      // One clipped dining room links the two doorways.
      if(i===0)diningRoom(batch,barriers,ground,high+h,distance<80)
      continue
    }
    if(modern&&detail&&id===16663&&i===0){
      sideEntrance(side,barriers,width,h,base,angle)
      pedroFront(side,id,i,width,h,distance<80,ground)
      continue
    }
    const entries=modern&&detail?shopsByRoof.get(id)?.filter(shop=>shop.edge===i):undefined
    if(entries?.length){
      const foot=ground(u,v)-high
      const door=side.at(0,foot,0)
      for(const entry of entries)entryShell(door,barriers,entry,h-foot,color,ground)
      pedroFront(door,id,i,width,h-foot,distance<80,ground)
      continue
    }
    barriers.add(u,v,width,.21,angle)
    if(modern&&id===7810){
      const level=ground(u,v)-high
      if(i===2)twenty(side.at(0,level,0),width,h-level,distance<82)
      else{
        side.add('wall',0xfffafa,0,(h+base)/2,-.097,width+.022,h-base,.206)
        if(i===3){
          side.box(0x615857,-1.867,h-4.192,.033,.922,1.147,.079)
          side.add('window',0x344440,-1.867,h-4.192,.085,.779,1.041,.046)
          side.add('balcony',0x92acb8,-1.867,h-3.558,.213,1.019,.036,.464,0,0,.142)
        }
      }
      continue
    }
    if(garage&&(i===3||i===4)){
      if(i===3){
        const foot=ground(u,v)-high
        serviceGate(side.at(0,foot,0),width,h-foot,points[4].distanceTo(points[5]),distance)
      }
      continue
    }
    if(modern&&detail&&id===-12769&&(i===0||i===2)){
      const foot=ground(u,v)-high
      workBay(side.at(0,foot,0),width,h-foot,i===0,distance<80,barriers,angle)
      continue
    }
    if(style.site){
      venueWall(side,barriers,ground,style.site,id,i,width,h,base,floors,fronts.includes(i),angle,distance)
      continue
    }
    side.add('wall',id===6460?0xfff5e4:color,0,(h+base)/2,-.079,width+.13,h-base,.22)
    side.box(bySquare?0x624938:tiled?0xa75839:cream,0,h-.055,-.04,width+.22,.19,tiled?.48:.38)
    if(bySquare&&i===3&&!detail)continue
    if(detail&&modern&&streetColors[id]){
      if(id===-26621&&i===0){
        const site=side.at(0,0,hoardingDepth/2).transform.elements
        barriers.add(site[12],site[14],width,hoardingDepth+.086,angle)
      }
      if(id===-19102&&i===0){
        const front=side.at(0,0,.407).transform.elements
        barriers.add(front[12],front[14],width-.22,.482,angle)
      }
      if(id===10853&&i===2){
        const fence=side.at(0,0,2.739).transform.elements
        barriers.add(fence[12],fence[14],width,.18,angle)
      }
      const foot=ground(u,v)-high
      if(pedroFront(side.at(0,foot,0),id,i,width,h-foot,distance<80,ground))continue
    }
    if(width<2.4)continue
    const front=fronts.includes(i)
    const matched=modern&&homes?.length
    const primary=i===(matched?homes[0][0]:fronts[0])
    // The former oil works has a service court with clerestory vents
    // around the stack (EAU 14).
    if(id===6460&&i>=5&&i<=9){
      if(detail){
        side.add('brick',0xb68963,0,(base+.84)/2,.04,width,.84-base,.12)
        side.box(0x6c5240,0,h*.79,.04,width-.51,.073*h,.065)
        for(let j=-1;j<=1;j++)side.box(cream,0,h*(.79+.024*j),.115,width-.4,.073,.14)
        for(let j=1;j<width/5;j++)side.box(cream,j*5-width/2,h*.5,.095,.25,h,.26)
      }
      continue
    }
    if(detail&&front){
      // Skirting, eaves and downpipes follow the measured edge, including slopes.
      if(!matched)side.add('brick',tiled?0xc9a78d:0xa2a29d,0,(base+.38)/2,.058,width,.38-base,.12)
      if(tiled&&width>4){
        const pipe=width*.5-.16
        side.add('post',0xc6ba9f,pipe,h*.5,.27,.104,h,.104)
        for(let j=1;j<h;j+=1.72)side.add('post',0x655c54,pipe,j,.27,.132,.054,.132)
        side.add('post',0x895746,0,h-.14,.23,.17,width,.17,0,Math.PI/2)
        for(let dx=.09;dx<width;dx+=.42)
          side.box(0x6e3d29,dx-width*.5,h-.168,.097,.081,.133,.387)
      }
    }
    if(modern&&front&&id===12411){
      apartmentFront(side,width,h,base,floors,ground,detail)
      continue
    }
    if(modern&&detail&&front&&id===6635){
      hardware(side,width,h,base)
      continue
    }
    if(modern&&detail&&front&&id===12293){
      // Orange veterinary shopfront under a dark fascia on Joaquim Felício.
      const panel=side.at(0,ground(u,v)-high,0)
      panel.box(0x404745,0,1.97,.116,width,4.06,.276)
      panel.box(0xcf6634,.99,1.6,.27,width-2.52,3.19,.111)
      panel.add('window',0x374648,-width/2+1.31,1.57,.308,2.02,3.15,.154)
      panel.add('veterinaria',cream,.99,2.16,.337,6.63,.84,1)
      for(const s of [-1,1])panel.box(0x7b4536,.99+s*3.55,1.64,.339,.082,3.32,.064)
      panel.box(0x4c5554,0,3.98,.43,width,.103,1.06)
      continue
    }
    if(detail&&front&&matched){
      const home=homes.find(([edge])=>edge===i)
      if(home&&(id===12609||id===1108)){
        const door=home[1]-width/2,dir=door>0?-1:1
        const g=side.at(0,ground(u,v)-high,0)
        const gate=id===12609?4.08:3.53
        g.box(0xefe4ce,0,1.36,.176,width,2.84,.32)
        g.box(0x998b72,door,1.21,.348,1.12,2.42,.17)
        g.box(cream,0,2.81,.15,width+.08,.137,.66)
        const x=door+dir*(gate/2+1.12)
        g.box(0xd7cdbb,x,1.31,.348,gate,2.62,.172)
        for(let k=0;k<=17;k++)g.box(0xafa693,x+gate*(k/17-.5),1.31,.446,.024,2.62,.046)
      }else if(home)houseFront(side,width,h/floors,ground,home,seed+i,distance<65,style.use==='a')
      else sideLights(side,width,h/floors,1,trim,seed+i,distance<58)
    }else if(detail&&front)facade(side,width,h,ground,seed+i,modern,style,primary,store?.edge===i?store:undefined,
      modern&&frontsByUse?frontsByUse.filter(([edge])=>edge===i):[],distance<65)
    if(detail&&modern&&!front&&floors<=2&&exposed?.includes(i))
      sideLights(side,width,h,floors,trim,seed+i,distance<58)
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
      if(modern&&id===12609&&primary&&j===1){
        side.box(cream,0,y,.52,width,.17,1.09)
        side.add('glass',0x82a1a2,0,y+.52,1.01,width-.3,.99,.064)
        side.add('roof',0xa2583c,0,h+.03,.54,width+.47,.16,1.46,0,0,.19)
        for(let k=-2;k<=2;k++)side.box(cream,k*(width-.22)/4,y+.53,1.019,.103,1.09,.106)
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

// On Pacífico Mascarenhas the street level has a pair of open blue bays,
// a shared lintel and narrower businesses on either side.
function hardware(b:Batch,w:number,h:number,base:number){
  const blue=0x205897
  b.box(0xe4dac6,0,(h+base)/2,.045,w,h-base,.11)
  b.box(blue,0,(h+base)/2,.123,6.73,h-base,.19)
  for(const s of [-1,1]){
    shutter(b.at(s*(w+6.73)/4,0,.08),(w-6.73)/2,3.01,0x85857e)
    b.add('window',0x38484a,s*1.59,1.54,.233,2.66,3.15,.1)
    b.box(0x393834,s*1.59,.75,.29,2.66,1.49,.096)
  }
  b.add('ferragens',cream,0,3.48,.34,6.09,.73,1)
  b.box(cream,0,3.92,.54,7.04,.128,1.32)
  if(h>4.51)b.box(0x6b91aa,0,h-.31,.233,6.8,.12,.14)
}

function apartmentFront(b:Batch,w:number,h:number,base:number,floors:number,ground:Ground,detail:boolean){
  const tan=floors===5,green=0x7a986e,brick=0xb78669,white=0xfffdf0
  const m=b.transform.elements
  const level=(x:number)=>ground(m[12]+m[0]*x,m[14]+m[2]*x)-m[13]-.065
  const step=h/floors
  if(floors===1){
    if(detail)shutter(b,w*.71,Math.min(h,2.78),0x2c6185)
    return
  }
  if(!tan){
    b.box(green,0,h-.54,.065,w,1.14,.1)
    for(const dir of [-1,1])b.box(green,dir*w*.291,h*.49,.066,2.23,h*.972,.118)
  }else{
    for(const dir of [-1,1]){
      b.box(brick,dir*(w/2-.61),h/2,.08,1.21,h,.17)
      b.box(cream,dir*4.26,h/2,.42,.44,h,.83)
    }
  }
  for(let j=1;j<floors;j++){
    const y=step*j
    for(const dir of [-1,1]){
      windowBay(b,dir*w*.291,y+step*.48,2.02,1.26,white,detail)
      windowBay(b,dir*1.18,y+step*.48,tan?1.79:1.03,tan?2.27:1.12,white,detail)
      if(detail&&!tan)for(let i=-3;i<=3;i++)b.box(white,dir*w*.291,y+step*.48+i*.16,.21,2,.148,.057)
    }
    if(!tan)continue
    b.box(brick,0,y+.28,.91,6.98,.86,.22)
    b.box(white,0,y,.52,7.05,.14,1.22)
    b.add('glass',0x7e9392,0,y+.94,.91,6.92,.48,.076)
    for(const i of [-1,0,1])b.box(white,i*3.44,y+.96,.923,.076,.52,.096)
    b.box(white,0,y+1.21,.91,7.02,.065,.086)
  }
  if(!detail)return
  const low=level(0),gate=tan?-w*.383:w/2-1.52
  b.box(white,0,(base+step)/2,.2,w,step-base,.419)
  if(!tan)b.box(green,0,low+1,.419,w,1.09,.119)
  b.box(0x485054,gate,level(gate)+1.24,.485,1.45,2.53,.16)
  b.box(white,gate,level(gate)+2.52,.58,1.97,.17,.62)
  for(const x of tan?[-3.6,1.25,6.08]:[-2.71]){
    const span=tan?4.55:5.46
    b.box(tan?0xede5d7:0x8a908d,x,level(x)+1.31,.48,span,2.68,.2)
    for(let i=1;i<22;i++)b.box(tan?0xc8bfae:0x676e6d,x+span*(i/22-.5),level(x)+1.31,.61,.038,2.67,.062)
  }
}
