import {lowerPavement} from './jkBlock'
import {jkCafe} from './jkRestaurants'
import {courtyard} from './jkCourtyard'
import {northFurniture} from './jkPlan'
import {verandaStreet} from './jkVerandas'
import {steelWorkshop} from './jkShed'
import {jkPavement} from './jkPavement'
import {jkStreet} from './jkStreet'
import {jkFall,jkGarden,benchStop,gateTrees,jkFrontage} from './jkPlan'
import {clippedTree} from './aerialRoots'
import {eastCorner} from './eastCorner'
import {gardenWall} from './placement'
import {altarPark,altarRise,deck,stageFall} from './plazaPlan'
import {altarFrame} from './placement'
import {openAltar} from './openAltar'
import {squareStreet} from './plazaStreet'
import {inGrove,inSquare,northWalk} from './plazaRows'
import {volunteerPark} from './volunteerPark'
import {cornerGate} from './voluntarios'
import {terrace} from './terrace'
import {canopyIds,forecourts,pumps} from './forecourts'
import {basin,shoreline,grassyBanks} from './water'
import {schoolWall} from './rocha'
import {beco,travessa} from './avenueRoads'
import {roadProfile} from './roads'
import {skyline} from './skyline'
import {Meadow} from './meadow'
import {campo} from './field'
import {channelDepth} from './bridgePlan'
import {miltonStreet} from './miltonStreet'
import {homeRise,onMilton} from './miltonWalk'
import {milton,miltonGrade} from './miltonPlan'
import {Horizon,streetRange,skylineRange} from './horizon'
import {fazendaCourt} from './fazenda'
import {santoRoof} from './santoAntonio'
import {building} from './buildings'
import {bandstandGarden} from './bandstandGarden'
import {isTiradentes,parkBeds,parkTrees,inPark} from './tiradentes'
import {parishGrade,parishWalk} from './churchGrade'
import {gardenSteps,parkRise} from './parkRise'
import {giveWay,shelter} from './pedro'
import {porchWalls} from './embala'
import {officeGardens} from './conselho'
import {chaletGrounds} from './chale'
import {houseGardens} from './quintais'
import {travessia} from './travessia'
import {travessaCrossing} from './travessa'
import {crossingHeight} from './raised'
import {busLane,hotelCurb} from './busStop'
import {arcadeGarden} from './arcade'
import {bankDoors} from './domPedroStores'
import {idealTrees,idealWalk,lot} from './idealPlan'
import {idealStreet} from './idealStreet'
import {felicioStreet,felicioTrees,felicioWalk} from './felicioStreet'
import {dinizStreet,dinizTrees,dinizWalk} from './dinizStreet'
import {centenaryGarden} from './centenary'
import {inGarden} from './centenaryPlan'
import {domPedroStreet,retailWalk,retailKerb,retailTrees} from './domPedroStreet'
import {sicaStreet,clinicTree,sicaFootway} from './sicaStreet'
import {squareLane,storefrontTrees} from './squareLane'
import {palm,streetTree} from './streetTree'
import {churchPaving,churchCurb,forecourtTrees} from './churchPaving'
import {parishRank} from './matrizRank'
import {matrizGarden,parishTrees,gardenCorner} from './matrizGarden'
import {civicGarden} from './civicGarden'
import {westLane,westPark} from './westPark'
import {salesRamp} from './department'
import {villaGarden} from './villa'
import {hotelCars} from './bandeirante'
import {marketLane,marketStreet,parkCurb} from './marketStreet'
import {fleuryCrossing} from './fleuryCrossing'
import {drive} from './canabrava'
import {forecourtGate,galleryLane,galleryParking,galleryPassage,northStreets} from './pedroStreet'
import {Roofs} from './roofs'
import * as T from 'three'
import {Batch,clamp,pi,random,Walls,type Materials} from './kit'
import {type Pair,type Streets,type Blocks,places,prefs} from './places'
import {inBooth,approaches,chapels,chimneyCentre,amalia,multiuso,districtHalls,parishes,basilicaFrame,matrizFrame,stationFrame,stationEnds,facades,modelRoofs,busBays,coretoFrame,coretoCentre,gymCentre,localSights,stores,neighbours,parkingSpots,rowTrees,sportsCentre,stadiums} from './placement'
import {palmeiras} from './palmeiras'
import {streetFrame,palmsFrame,palmsGate,palmsRow,cashews} from './placement'
import {coach,car} from './motor'
import {centroTraffic} from './traffic'
import {fitness,pitch,playground,sportsHalls,stadium} from './sports'
import type {Ground} from './landmarks'

const foundations=[
  [-21,1248,12,21],
  ...[...districtHalls,...chapels].map(({frame,width,depth})=>[...frame.world(0,-depth/2),width*.55,depth*.75]),
  ...parishes.map(({frame,depth})=>[...frame.world(0,-depth/2),25,25]),
  // Level the sanctuary through the roundabout. Let the avenue regain
  // the measured grade south of it instead of lifting the whole junction.
  [117,-745,40,45],[-24,421,48,84],[90,-16,73,53],[157,-270,53,56,85],
  [-17,-627,34,32],[142,-440,14,11],[133,-387,27,12],[116,404,36,37],[277,632,41,34],[132,630,69,61],
  [218,1318,55,63],[950,987,65,53],[-1049,333,76,70],
]
const reservedLots=[
  [...chimneyCentre,7,12],[164,1192,13,14],
  ...facades.map(({frame})=>[frame.east,frame.south,7,12]),
  [116,-745,17,26],[-25,405,9,49],[136,-6,26,16],[172,-288,11,23],[132,-273,15,17],[137,-249,10,11],
  [...coretoCentre,5,5],[121,-710,35,21],[55,-25,33,33],[-6,397,16,47],[170,-320,7,21],[175,-340,13,3],
  [5,479,17,23],[...gymCentre,26,22],[...sportsCentre,40,42],...neighbours.map(n=>n.bounds)
]
export function elevation(grid:number[][]):Ground {
  const sample=(x:number,z:number)=>{
    const u=clamp((x+1680)/20,0,183.999), v=clamp((z+2200)/20,0,192.999)
    const i=Math.floor(u), j=Math.floor(v), a=u-i,b=v-j
    return ((1-b)*((1-a)*grid[j][i]+a*grid[j][i+1])+b*((1-a)*grid[j+1][i]+a*grid[j+1][i+1]))*.01
  }
  // Match the level of City Hall at the foot of the longer steps.
  const hallBase=sample(157,-270)
  const flats=foundations.map(([x,z,w,d,north=d])=>[x,z,w,d,sample(x,z),north])
  const grade:Ground=(x,z)=>{
    let h=sample(x,z)
    for(const [u,v,w,d,target,north] of flats) {
      const dist=Math.max(Math.abs(x-u)-w,z-v-d,v-z-north)
      if(dist<56)h=T.MathUtils.lerp(target,h,T.MathUtils.smoothstep(dist,0,56))
    }
    return parishGrade(x,z,h,hallBase)
  }
  // A neighbouring building's blend reaches into the garden. Keep the
  // step foundations and deck level without flattening the whole park.
  const altar=grade(...altarFrame.world(0,deck.start))
  const sanctuaryBase=grade(basilicaFrame.east,basilicaFrame.south)
  const felicio=grade(140,-189),forkLevel=grade(milton.east,milton.south)
  const bandstand=grade(...coretoCentre),gate=grade(165.827,-340.682)
  return (x,z)=>{
    let h=miltonGrade(x,z,grade(x,z),forkLevel)
    if(x>124&&x<323&&z> -852&&z< -682)
      h=jkFall(...basilicaFrame.local(x,z),h,sanctuaryBase)
    // The blend south of the Matriz used to put one door of Passo
    // Certo 40 cm below the other. Keep a small fall toward the corner
    // through both shops. Ease back to the surveyed grid beyond the row.
    if(x>107&&x<188&&z> -204&&z< -126){
      const end=Math.max((126-x)/19,(x-163)/25,(-192-z)/12,(z+171)/45)
      return T.MathUtils.lerp(felicio+(z+189)*.011-(x-140)*.006,h,T.MathUtils.smoothstep(end,0,1))
    }
    // Keep the two ramps level across their width. The paving slopes
    // down to Rua Uberaba behind the platform.
    if(x>41&&x<91&&z> -801&&z< -760){
      const [a,c]=altarFrame.local(x,z)
      const outside=Math.max(Math.abs(a)-deck.outer-.22,c-deck.start-.22,deck.back-c-.22)
      return T.MathUtils.lerp(altar+stageFall(c),h,T.MathUtils.smoothstep(outside,0,8.12))
    }
    if(x<161||x>205||z< -370||z> -319)return h
    const [u,v]=coretoFrame.local(x,z)
    const stairs=Math.max(Math.abs(v-21.2)-.89,Math.abs(u+.629)-2.485)
    h=T.MathUtils.lerp(gate,h,T.MathUtils.smoothstep(stairs,0,2.28))
    const platform=Math.max(-v-3,v-6.28,Math.abs(u)-3)
    h=T.MathUtils.lerp(bandstand,h,T.MathUtils.smoothstep(platform,0,4.12))
    return h+parkRise(x,z)
  }
}
const sides=[-1,1]
// Height is the top of the crown. Keep trunks, forks and the layered
// foliage on the same axes at both levels of detail.
function tree(b:Batch,h:number,flower:boolean,seed:number,d=h*1.03,near=true,clearance=0){
  const rng=random(seed)
  const bark=0x59402e
  const hue=new T.Color(flower?0xffc565:[0x779555,0x90aa64,0x88aa51,0xa4ad59,0x659863,0x649057][Math.abs(seed)%6])
  const width=clamp(d*.055,.18,.67),base=Math.max(h*(.23+.1*rng()),clearance*.782)
  // Short, pruned street trees leave a light gap above parked cars.
  const lift=clearance?Math.max(0,(clearance-h*.25)/.75):0,crown=h-lift
  b.add('trunk',bark,0,h*.289,0,width,h*.62,width)
  if(near)b.add('shade',0x302d1f,0,.018,0,d*.67,1,d*.66)
  for(let i=0;i<(near?8:4);i++){
    const fork=b.at(0,0,0,i*2.4+seed%5)
    const r=i===0?0:d*(.16+.135*rng())
    const y=lift+crown*(i===0?.77:.52+.21*rng())
    if(near&&i){
      const dy=y-base-crown*.102
      fork.add('trunk',bark,r*.5,base+dy*.5,0,width*.47,Math.hypot(dy,r)+.04,width*.47,0,-Math.atan2(r,dy))
    }
    const color=hue.clone().multiplyScalar(i===0?1.19:.62+.45*rng())
    const w=near?d*(.54+rng()*.16):d*.91
    const height=crown*(near?(i===0?.51:.43+.16*rng()):.67)
    const cluster=fork.at(r,y,0)
    for(let j=0;j<(near?3:2);j++)
      cluster.add(flower?'ipe':'leaf',color,0,0,0,w,height,1,j*pi/3+.47*rng(),rng()*.5-.32,rng()-.5)
  }
}
function lamp(b:Batch) {
  const iron=0x25332e
  b.add('post',iron,0,1.92,0,.113,3.84,.113)
  for(const [d,y,h] of [[.43,.12,.25],[.27,.5,.86],[.31,.91,.15],[.19,1.17,.24],[.23,3.57,.3],[.5,3.81,.14]])
    b.add('post',iron,0,y,0,d,h,d)
  b.add('light',0xffebac,0,4.19,0,.4,.7,.4)
  for(const s of sides) for(const k of sides)b.box(iron,s*.205,4.19,k*.205,.048,.72,.048)
  b.add('spire',iron,0,4.75,0,.92,.46,.92)
  b.add('ball',iron,0,5.01,0,.11,.18,.11)
}
function hedge(b:Batch,length:number,height:number,seed:number){
  const rng=random(seed)
  b.box(0x57623c,0,height*.41,0,length,height*.65,.38)
  for(let j=0;j<length*4;j++){
    const x=(j+.5)*.25-length/2
    for(const s of sides)b.add('leaf',rng()<.5?0x8aaa53:0x658942,x,height*.54,s*.21,.83,height*(.92+rng()*.29),1,rng()-.5,rng()-.5,-s*.43)
  }
}

function bench(b:Batch) {
  b.add('shade',0x453b30,0,.011,0,3.44,1,1.4)
  for(const s of sides){
    b.box(0x263833,s*.82,.25,0,.082,.5,.55)
    b.box(0x263833,s*.82,.68,-.29,.069,.82,.08,0,0,-.17)
  }
  for(let i=0;i<4;i++) {
    b.add('wood',0xb88866,0,.5,i*.15-.24,2.18,.068,.138)
    b.add('wood',0xb88866,0,.635+i*.13,-.235-i*.022,2.18,.108,.069,0,0,-.17)
  }
}

type Link={x:number,z:number,u:number,v:number,w:number,l:number,name:string|null,dirt:boolean,divided:boolean,works:boolean,oneway:boolean,localTraffic:boolean,crossing?:number,parking?:boolean}
// Interpreted crossing locations projected onto the centre lines at the
// cinema and the main entrance to the station. The frontage at 487
// has a row of parking bays. The Matriz crossing is on the Travessa.
const crossings:Record<string,Pair>={
  w123296162:[97,-9],w1018658463:[-12,397.4]
}
function distanceTo(link:Link,x:number,z:number) {
  const {x:a,z:b,u,v,l}=link
  const t=clamp(((x-a)*u+(z-b)*v)/(l*l),0,1)
  return Math.hypot(x-a-u*t,z-b-v*t)
}

// Short curb sections follow sloping streets. Leave gaps at intersections,
// where continuing a curb through another road would create a raised barrier.
function kerbs(b:Batch,link:Link,ground:Ground,links:Link[],x:number,z:number){
  const {x:a,z:c,u,v,w,l,crossing,parking}=link
  const yaw=Math.atan2(u,v)
  const neighbours=links.filter(r=>r!==link&&distanceTo(r,a+u/2,c+v/2)<l/2+w+8)
  const count=Math.ceil(l/2.6),step=l/count
  for(const s of sides)for(let i=0;i<count;i++){
    const at=step*(i+.5)
    if(crossing!==undefined&&Math.abs(at-crossing)<2.6)continue
    const along=c+v*at/l
    const lane=link.name==='Avenida Dom Pedro II'&&(along>=galleryLane.start&&along<=galleryLane.finish?galleryLane:
      along>=marketLane.start&&along<=marketLane.finish?marketLane:undefined)
    const curb=lane?(s>0?lane.east:lane.west):w/2
    const side=s*(curb+.07+(parking&&s>0&&Math.abs(at-crossing!)<18?2.15:0))
    const px=a+(u*step*(i+.5)+v*side)/l,pz=c+(v*step*(i+.5)-u*side)/l
    if(Math.hypot(x-px,z-pz)>110||neighbours.some(r=>distanceTo(r,px,pz)<r.w/2+.75))continue
    if(onMilton(px,pz)||northWalk(px,pz)||inSquare(px,pz)||retailKerb(px,pz)||idealWalk(px,pz)||felicioWalk(px,pz)||dinizWalk(px,pz)||inGarden(px,pz))continue
    // The angled motorcycle bays have a recessed curb.
    if(link.name==='Avenida Dom Pedro II'&&px>149&&pz> -646.8&&pz< -637.7)continue
    if(px>161.5&&px<169.35&&pz> -418.1&&pz< -402.37)continue
    if(link.name==='Rua Sica Pio Fernandes'&&px>176.32&&px<184.11&&pz> -241.301&&pz< -228.771)continue
    // Individual curb cuts meet the four raised crossings by the hotel.
    if(px>151&&px<167.54&&pz> -418.15&&pz< -378.63)continue
    if(px>146.21&&px<152.5&&pz> -378.63&&pz< -368.84)continue
    if(px>164.22&&px<176.46&&pz> -397.86&&pz< -386.6)continue
    if(px>145.03&&px<152.7&&pz> -369.7&&pz< -233.17)continue
    if(px>159.3&&px<160.69&&pz> -369.1&&pz< -365.33)continue
    // Four crossings, the small station island and the wider bus bay.
    if(px>179.45&&px<239.954&&pz> -390.029&&pz< -358.877)continue
    if(px>=239.954&&px<264.075&&pz> -375&&pz< -368)continue
    if(pz>=-313.8&&pz< -265&&Math.abs(px-churchCurb(pz))<4.097)continue
    if(px>154&&px<184.4&&pz>=-265&&pz< -251.84)continue
    // Praça Tiradentes already has edging on the surveyed garden polygons.
    if(pz> -249&&pz< -208&&px>150&&px<157-.43*(pz+208))continue
    const [east,south]=basilicaFrame.local(px,pz)
    if(link.name==='Avenida Juscelino Kubitschek'&&(east<116&&south>29||east>90.5&&east<167&&south<28.86))continue
    if(link.name==='Rua Sete de Setembro'&&east<117&&south<55.38&&south>30)continue
    if(px>129&&px<149&&pz> -707&&pz< -666&&gardenWall.local(px,pz)[1]<18)continue
    if(east> -34&&east<25.134&&south>22&&south<48)continue
    const height=ground(px,pz),dx=u*step/(2*l),dz=v*step/(2*l)
    const tilt=Math.atan2(ground(px-dx,pz-dz)-ground(px+dx,pz+dz),step)
    b.box(i%3?0xbab29f:0xcac1ac,px,height,pz,.18,.205,step/Math.cos(tilt)-.012,yaw,0,tilt)
    const edge=b.at(px,height,pz,yaw)
    edge.box(0x78746a,-s*.235,.012,0,.305,.023,step-.019,0,0,tilt)
    edge.box(0x464039,-s*.092,.028,0,.035,.026,step,0,0,tilt)
    if(i%9===3&&Math.hypot(x-px,z-pz)<77){
      edge.box(0x494746,-s*.29,.031,0,.396,.021,.92,0,0,tilt)
      for(let j=-5;j<=5;j++)
        edge.box(0x232322,-s*.29,.045-j*.074*Math.sin(tilt),j*.074,.314,.012,.042,0,0,tilt)
    }
  }
}

// Overhead services follow long, straight street edges. Spans terminate before
// intersections, clear mapped approaches and share a sag profile in metres.
function services(b:Batch,link:Link,ground:Ground,walls:Walls,clear:(x:number,z:number)=>boolean){
  const {x,z,u,v,l,w}=link
  const angle=Math.atan2(u,v)
  const line=b.at(x,0,z,angle)
  const side=(Math.floor(x+z)%2?1:-1)*(w/2+.53)
  let prev=0,level=0
  const spans=Math.ceil((l-12)/34)
  for(let i=0;i<=spans;i++){
    const t=6+i*(l-12)/spans
    const px=x+(u*t+v*side)/l,pz=z+(v*t-u*side)/l
    if(!clear(px,pz)){prev=0;continue}
    const y=ground(px,pz),pole=line.at(side,y,t)
    pole.add('post',0xa59f93,0,4.31,0,.219,8.91,.219)
    pole.add('post',0x767069,0,.67,0,.26,1.54,.26)
    pole.box(0x604b37,0,8.52,0,2.03,.106,.11)
    pole.box(0x514f49,0,6.91,0,.63,.083,.12)
    for(const k of [-1,0,1])pole.add('post',0x4f4941,k*.82,8.68,0,.105,.24,.105)
    if(i%3===1){
      pole.add('post',0x767977,0,7.59,.32,.51,.81,.51)
      for(const h of [7.21,7.28,7.98])pole.add('post',0x4c534e,0,h,.32,.55,.035,.55)
    }
    walls.add(px,pz,.23,.23)
    if(prev){
      const segment=(t-prev)/9
      for(const [dx,h,sag] of [[-.82,8.79,.4],[0,8.79,.42],[.82,8.79,.4],[-.26,6.94,.79],[.24,6.94,.69]]){
        const height=(a:number)=>level+h+(y-level)*a-4*sag*a*(1-a)
        for(let j=0;j<9;j++){
          const from=height(j/9),to=height((j+1)/9)
          const diameter=h<8?.045:.028
          line.box(0x353331,side+dx,(from+to)/2,prev+(j+.5)*segment,
            diameter,diameter,Math.hypot(segment,from-to)+.01,0,0,Math.atan2(from-to,segment))
        }
      }
    }
    prev=t;level=y
  }
}

function crosswalk(b:Batch,link:Link,ground:Ground,road:Surface){
  const {x,z,u,v,l,w,crossing,parking}=link
  if(crossing===undefined)return
  const yaw=Math.atan2(u,v)
  const mx=x+u*crossing/l,mz=z+v*crossing/l
  const at=b.at(mx,ground(mx,mz),mz,yaw)
  if(parking){
    // The curbside row is east of the moving lane on Av. Dom Pedro II.
    const edge=w/2+1.05
    for(const s of sides){
      road.grid(mx+(v*edge+s*10.5*u)/l,mz+(-u*edge+s*10.5*v)/l,2.18,15,yaw,.011,ground)
      for(let j=0;j<4;j++)at.box(0xe6dfc9,edge,.029,s*(3+5*j),2,.012,.087)
    }
  }
  const count=Math.round(w/.83)
  for(let i=0;i<count;i++)at.box(0xe6dfce,((i+.5)/count-.5)*w,.027,0,.418,.008,3.34)
}

function directionArrow(b:Batch,link:Link,ground:Ground){
  const {x,z,u,v,l,crossing}=link
  let at=l-13
  if(crossing!==undefined&&Math.abs(at-crossing)<6)at=12
  const a=x+u*at/l,c=z+v*at/l
  if(link.name==='Avenida Dom Pedro II'&&c> -281&&c< -253)return
  const tilt=Math.atan2(ground(a-u/l,c-v/l)-ground(a+u/l,c+v/l),2)
  const stripe=b.at(a,ground(a,c)+.03,c,Math.atan2(u,v))
  stripe.box(0xf5edd6,0,0,0,.2,.012,3.1,0,0,tilt)
  for(const s of sides)stripe.box(0xf5edd6,s*.35,-.99*Math.sin(tilt),.99,.19,.012,1.38,-s*.53,0,tilt)
}

// The ways meet at the roundabout, but the asphalt also continues straight
// across the nave. Lay markings on the level sanctuary foundation in metres.
function saoGeraldo(b:Batch,road:Surface,ground:Ground,modern:boolean){
  const f=basilicaFrame
  const edges:Pair[]=[[-36,20],[-29,20.8],[-22,21.77],[-17,22],[-11,23],[11,23],[20,22.3],[26,22.3],
    [26,30.3],[21,30.3],[14,34],[6,44],[-1,40],[-9,34],[-19,39],[-24,42],[-36,27]]
  road.patch(edges.map(([x,z]):Pair=>{
    const [u,v]=f.world(x,z)
    return [u*100,v*100]
  }),ground,.017,1.55)
  road.grid(...f.world(-8.3,42.5),14.2,14.2,f.yaw,.012,ground)
  if(!modern)return
  const paint=b.at(f.east,ground(f.east,f.south),f.south,f.yaw)
  const white=0xfff5da,yellow=0xffbf32
  function stripe(ax:number,az:number,bx:number,bz:number,color=white,w=.13){
    paint.box(color,(ax+bx)/2,.032,(az+bz)/2,w,.009,Math.hypot(bx-ax,bz-az),Math.atan2(bx-ax,bz-az))
  }

  // Leave the crossing and the east approach to the sloping street.
  stripe(-11,23.56,14,23.56,yellow)
  stripe(-11,23.56,-14,22.37,yellow)
  // Inner edge line around the mapped bed.
  for(let i=0;i<32;i++){
    const a=i*pi/16,c=(i+1)*pi/16
    stripe(-6.52+4.33*Math.sin(a),39.52+5.49*Math.cos(a),-6.52+4.33*Math.sin(c),39.52+5.49*Math.cos(c))
  }
  stripe(-2.6,29.22,12.3,29.22)
  stripe(12.3,29.22,3,38.25)
  stripe(3,38.25,-2.6,29.22)
  // Two triangular painted exclusion zones flank the pedestrian island.
  for(const [x,z,w,d,s] of [[12.75,29.25,7,4.51,-1],[-22,22.96,7.19,7.73,1]]){
    stripe(x,z,x+s*w,z,yellow)
    stripe(x,z,x,z+d,yellow)
    stripe(x,z+d,x+s*w,z,yellow)
    for(let i=1;i<=6;i++){
      const t=i/7
      stripe(x+s*w*t,z,x,z+d*t,yellow,.29)
    }
  }
  for(const s of sides)stripe(-21.4,27.36+s*.104,-11.2,34.8+s*.104,yellow,.096)
}

// Small triangular traffic island between the two one-way approaches.
function palmIsland(b:Batch,walls:Walls,ring:Pair[],ground:Ground,modern:boolean){
  for(let i=1;i<ring.length;i++){
    const [a,c]=ring[i-1],[u,v]=ring[i]
    const x=(u+a)/200,z=(v+c)/200
    const rise=ground(u/100,v/100)-ground(a/100,c/100),span=Math.hypot(a-u,c-v)/100
    b.box(0xfff9df,x,ground(x,z)+.068,z,span+.1,.24,.215,Math.atan2(c-v,u-a),Math.atan2(rise,span))
    if(!modern)continue
    const n=Math.round(Math.hypot(a-u,c-v)/53)
    for(let j=0;j<n;j++){
      const t=(j+.5)/n
      const px=(a+t*(u-a))*.0077+127.3*.23,pz=(c+t*(v-c))*.0077-689.56*.23
      const bush=b.at(px,ground(px,pz)+.267,pz,j)
      for(let k=0;k<9;k++){
        const stem=bush.at(0,0,0,k*2.4)
        stem.add('blade',k<6?0x748939:j%3?0xc94323:0xff9433,0,k<6?.031:.12,k<6?.22:.09,.167,.08,.58,0,0,k<6?-.31:-1.13)
      }
    }
  }
  for(const [u,v,h] of [[125.86,-690.51,2.81],[128.1,-691.36,3.59],[128.37,-687.96,2.42]]){
    palm(b.at(u,ground(u,v)+.12,v),h)
    walls.add(u,v,.36,.36)
  }
  if(modern){
    giveWay(b.at(129.15,ground(129.15,-685.28),-685.28,.28))
    walls.add(129.15,-685.28,.13,.13)
  }
}

function avenue(b:Batch,walls:Walls,walk:Surface,road:Surface,ground:Ground,concrete:Surface){
  walk.grid(135.41,-649.2,13.17,27,0,-.009,ground,1.4)
  road.patch([[12770,-66640],[13271,-66871],[14080,-66720],[14529,-66019],[14115,-65812],[13146,-66199]],ground,.017)
  road.patch([[14428,-66661],[15411,-66221],[15954,-66016],[15644,-65266],[14583,-65627]],ground,.017)
  road.grid(151.42,-642.25,2.94,8.77,.058,.014,ground,1.5)
  walk.grid(154.14,-642.65,6.34,11.81,.011,-.017,ground)
  walk.grid(151.29,-671.3,5.75,13.6,.106,-.024,ground)
  walk.grid(157.36,-597.16,10.22,71.39,.018,-.028,ground)
  walk.grid(141.21,-580.36,3.19,39.16,.018,-.026,ground,1.95)
  walk.grid(140.27,-617.54,4.41,38.19,.018,-.028,ground,1.8)
  walk.grid(134.85,-617.23,10.18,3.86,.116,-.021,ground,1.64)
  const {start,finish,west,east,x:axis,yaw:grade}=galleryLane
  const mid=(start+finish)/2
  road.grid(axis(mid)+(east-west)/2,mid,west+east,finish-start,grade,.013,ground,1.91)
  walk.grid(135,-562.23,15.47,3.29,-.031,-.021,ground,1.5)
  walk.grid(137.46,-552.46,14.34,4.64,-.031,-.021,ground,1.5)
  road.grid(148.025,-561.41,11.907,3.95,.018,.014,ground,1.35)
  walk.grid(157.25,-560.77,5.87,4.86,-.084,-.019,ground,1.63)
  fleuryCrossing(b,walls,ground)
  for(const v of [-574.68,-571.93]){
    const u=140.96
    bench(b.at(u,ground(u,v),v,1.55))
    walls.add(u,v,2.155,.474,1.55)
  }
  galleryParking(b,walls,ground)
  galleryPassage(b,walls,ground)
  walk.grid(162.968,-569.13,7.134,3.791,.027,-.014,ground,1.27)
  drive(b,walls,ground)
  walk.grid(155.63,-628.6,6.89,15.31,.016,-.02,ground,1.71)
  terrace(b,walls,ground)
  walk.grid(153.7,-660,7.13,41,-.076,-.028,ground,2)
  const {world:at,yaw}=gardenWall
  const [x,z]=at(...benchStop)
  shelter(b.at(x,ground(x,z),z,yaw))
  const [u,v]=benchStop
  walls.add(...at(u,v-.369),3.61,.738,yaw)
  walls.add(...at(u+2.41,v+.47),.123,.123)
  cornerGate(b,walls,ground)
  eastCorner(b,walls,ground,concrete,road)
  for(const [a,c,h,d] of gateTrees){
    const [x,z]=at(a,c)
    clippedTree(b.at(x,ground(x,z),z),h,d,a)
    walls.add(x,z,.59,.59,yaw)
  }
  for(let j=0;j<4;j++){
    const [x,z]=at(25.581+j*3.32,-.507)
    hedge(b.at(x,ground(x,z),z,yaw),3.386,1.391,j+584)
  }
  northStreets(b,walls,ground)
  tree(b.at(153.91,ground(153.91,-647.62)+.4,-647.62),5.61,false,9751,6.44)
}

function flowerBed(b:Batch,ring:Pair[],ground:Ground){
  const rng=random(558564711)
  for(let i=1;i<ring.length;i++){
    const [x,z]=ring[i-1],[u,v]=ring[i]
    const length=Math.hypot(x-u,z-v)/100
    const px=(x+u)/200,pz=(z+v)/200
    b.box(0xe7dcc5,px,ground(px,pz)+.035,pz,length+.06,.25,.23,Math.atan2(z-v,u-x))
    const count=Math.ceil(length/.7)
    for(let j=0;j<count;j++){
      const t=(j+.5)/count
      const a=(x+t*(u-x))*.0086+118*.14,c=(z+t*(v-z))*.0086-705.5*.14
      const shrub=b.at(a,ground(a,c)+.38,c,rng()*pi)
      for(let n=0;n<3;n++)shrub.add('leaf',0xacb775,0,0,0,1.47,.74,1,n*pi/3)
      for(let n=0;n<5;n++)shrub.add('blade',n%2?0xe15860:0xffb755,rng()-.5,rng()*.22+.18,rng()-.5,.15,.18,.16)
    }
  }
}
function tiradentes(b:Batch,walls:Walls,walk:Surface,ground:Ground,lights:Pair[],modern:boolean){
  bandstandGarden(b,walls,ground,lights,modern)
  for(const [x,z,h] of [[163.649,-323.64,3.286],[164.057,-327.62,3.241],[178.17,-355.32,3.214]]){
    palm(b.at(x,ground(x,z),z),h)
    walls.add(x,z,.38,.38)
  }
  if(!modern){
    walk.grid(158.6,-228.1,11.8,4.6,.05,.064,ground)
    walk.grid(157.1,-238.58,2.62,17.33,-.13,.061,ground)
    walk.grid(155.22,-218.88,2.85,12.86,-.19,.062,ground)
    walk.grid(161.66,-244.58,16.68,2.45,0,.063,ground)
    const old:Pair[]=[[179.83,-333.46],[181.1,-344.24],[193.78,-333.38],[194.14,-344.97],[165.84,-350.72],[196.69,-357.26]]
    for(const [x,z] of [...old,[154.34,-233.12],[161.46,-222.97],[154.26,-241.69],[166.62,-243.36]]){
      const lamp=b.at(x,ground(x,z),z)
      lamp.add('post',0x32332e,0,2,0,.098,4,.098)
      lamp.add('post',0x302d25,0,.44,0,.28,.84,.28)
      lamp.add('post',0x4a3e31,0,3.99,0,.26,.14,.26)
      lamp.add('globe',0xfff1cf,0,4.31,0,.62,.62,.62)
      walls.add(x,z,.31,.31)
      lights.push([x,z])
    }
    for(const [x,z] of [[156.26,-224.11],[158.9,-223.62],[161.12,-224.09],[162.35,-241.66]]){
      const plant=b.at(x,ground(x,z),z)
      plant.add('post',0x635139,0,.08,0,1.39,.036,1.39)
      plant.add('trunk',0x816149,0,1.23,0,.22,2.55,.22)
      for(let i=0;i<18;i++){
        const frond=plant.at(0,2.48,0,i*2.4)
        const color=[0x41702e,0x748637,0x7fa348][i%3]
        const pitch=i*.07-.33
        frond.add('blade',color,.33,.39-pitch*.44,0,1.21,.074,.32,0,.77-pitch)
        frond.add('blade',color,.82,.45-pitch*.86,0,.88,.067,.21,0,-.22-pitch)
      }
      walls.add(x,z,.26,.26)
    }
  }
  const rng=random(169)
  for(const [x,z] of [[184.061,-322.165],[190.12,-322.772],[177.093,-357.28],[164.34,-331.52],[201.23,-330.46],[153.3,-217.3],[159.22,-220.2],[154.38,-235.76],[154.82,-238.35],[160.06,-241.75],[168.57,-241.92]]){
    if(modern&&z> -250)continue
    const shrub=b.at(x,ground(x,z),z)
    for(let i=0;i<6;i++)shrub.add('leaf',0x77933d,0,.6,0,2.11,1.38,1,i*pi/6)
    for(let i=0;i<64;i++){
      const a=i*2.4,r=Math.sqrt(rng())*.94
      shrub.add('blade',i%3?0xde4976:0xffaca1,r*Math.sin(a),1.3-.63*r*r+rng()*.15,r*Math.cos(a),.16,.138,.175,a)
    }
    walls.add(x,z,1.3,1.3)
  }
}
export class Surface {
  vertices:number[]=[]
  uv:number[]=[]
  indices:number[]=[]
  // Sample inside the actual park/lake boundary. Split long triangular faces
  // until their interiors follow the same terrain grid as the nearby streets.
  patch(points:Pair[],ground:Ground,offset:number,step=8) {
    const ring=points.map(([x,z])=>new T.Vector2(x/100,z/100))
    const tri=(a:T.Vector2,b:T.Vector2,c:T.Vector2)=>{
      const ab=a.distanceToSquared(b),ac=a.distanceToSquared(c),bc=b.distanceToSquared(c)
      if(Math.max(ab,ac,bc)>step*step) {
        if(bc>ab&&bc>=ac)return tri(b,c,a)
        if(ac>ab)return tri(c,a,b)
        const m=a.clone().lerp(b,.5)
        tri(a,m,c);tri(m,b,c)
      }else{
        const index=this.vertices.length/3
        for(const p of [a,b,c]){
          this.vertices.push(p.x,ground(p.x,p.y)+offset,p.y)
          this.uv.push(p.x,-p.y)
        }
        this.indices.push(index+2,index+1,index)
      }
    }
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring,[]))tri(ring[a],ring[b],ring[c])
  }
  // All slabs sample the same height field, including at tile boundaries.
  grid(x:number,z:number,w:number,d:number,angle:number,offset:number,ground:Ground,step=4) {
    const n=Math.ceil(w/step),m=Math.ceil(d/step)
    const cos=Math.cos(angle),sin=Math.sin(angle)
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++) {
      const a=w*(i/n-.5),b=d*(j/m-.5)
      const px=x+cos*a+sin*b,pz=z-sin*a+cos*b
      const k=this.vertices.length/3
      this.vertices.push(px,ground(px,pz)+offset,pz)
      this.uv.push(px,-pz)
      if(i&&j)this.indices.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
    }
  }
  mesh(mat:T.Material) {
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.vertices,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    geo.setIndex(this.indices);geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,mat)
    mesh.receiveShadow=true
    return mesh
  }
}
export class City {
  links:Link[]=[]
  near:Link[]=[]
  scenery=new T.Group()
  private horizon=new Horizon()
  private doorMotion?: (x:number,z:number)=>void
  private meadow:Meadow
  walls=new Walls()
  last:Pair=[Infinity,Infinity]
  era=''
  lights:Pair[]=[]
  bloom:number[][]=[]
  clearViews:Pair[]
  trees:Pair[]
  fields:ReturnType<typeof stadiums>
  traffic:ReturnType<typeof centroTraffic>
  ground:Ground
  lakes:ReturnType<typeof basin>[]
  constructor(public scene:T.Scene,public m:Materials,public blocks:Blocks,public atlas:Streets,sample:Ground) {
    grassyBanks(m.cover,atlas)
    this.meadow=new Meadow(m.land,m.waterTime)
    this.lakes=atlas.parks.filter(([wet])=>wet).map(([,ring])=>basin(ring,sample))
    this.ground=(x,z)=>{
      for(const lake of this.lakes){
        const distance=lake.bank(x,z)
        if(distance<52)return T.MathUtils.lerp(lake.level,sample(x,z),T.MathUtils.smoothstep(distance,7,52))
      }
      return sample(x,z)
    }
    // Keep generated poles and trees clear of the visits and shop signs.
    this.clearViews=[...places,...localSights(atlas,true)].map(p=>p.spawn).concat(stores.map(s=>s.at))
    this.trees=rowTrees(atlas)
    this.fields=stadiums(atlas)
    this.traffic=centroTraffic(atlas)
    for(const road of atlas.roads)for(let i=1;i<road[1].length;i++){
      const [,pts,name,id,surface]=road
      const {w,divided,works,direction}=roadProfile(road)
      const x=pts[i-1][0]/100,z=pts[i-1][1]/100,u=pts[i][0]/100-x,v=pts[i][1]/100-z,l=Math.hypot(u,v)
      if(l<=.1)continue
      const localTraffic=!direction&&!works&&!this.traffic.managed.has(`${id}:${i}`)
      const link:Link={x,z,u,v,w,l,name,divided,works,oneway:!!direction,localTraffic,dirt:works||['unpaved','dirt','ground','sand'].includes(surface??'')}
      const target=crossings[id]
      if(target&&distanceTo(link,...target)<1.3){
        link.crossing=((target[0]-x)*u+(target[1]-z)*v)/l
        link.parking=id==='w123296162'
      }
      this.links.push(link)
    }
  }
  streetLevel(x:number,z:number){
    if(this.era==='Hoje'&&x>52&&x<80&&z> -789&&z< -772){
      const [a,c]=altarFrame.local(x,z),height=altarRise(a,c)
      if(height>0)return this.ground(x,z)-stageFall(c)+height
    }
    if(this.era==='Hoje'&&inBooth(x,z))return this.ground(x,z)+.117
    return parishWalk(x,z,this.ground)??(this.ground(x,z)+(this.era==='Hoje'?crossingHeight(x,z)+homeRise(x,z):0))
  }
  street(x:number,z:number) {
    let name='Curvelo',best=60
    for(const link of this.near){
      if(!link.name)continue
      const d=distanceTo(link,x,z)
      if(d<best){name=link.name;best=d}
    }
    return name
  }
  update(x:number,z:number) {
    this.doorMotion?.(x,z)
    if(Math.hypot(x-this.last[0],z-this.last[1])<48&&this.era===prefs.era)return
    this.last=[x,z]
    this.era=prefs.era
    this.scene.remove(this.scenery)
    this.scenery.traverse(obj=>{
      if(obj instanceof T.InstancedMesh)obj.dispose()
      else if(obj instanceof T.Mesh)obj.geometry.dispose()
    })
    const group=this.scenery=new T.Group(), ground=this.ground
    this.scene.add(group)
    const b=new Batch(), walls=this.walls=new Walls()
    const near=(u:number,v:number,r=155)=>Math.hypot(x-u,z-v)<r
    const hex=new Surface(),blocksRoad=new Surface(),road=new Surface(),floor=new Surface(),walk=new Surface(),sidewalk=new Surface()
    const cement=new Surface()
    const table=new Surface(),plaza=new Surface(),lawn=new Surface(),water=new Surface(),earth=new Surface(),parking=new Surface(),pool=new Surface()
    this.lights=[]
    this.bloom=[]
    this.doorMotion=this.era==='Hoje'&&near(167,-204,114)?bankDoors(group,this.m,ground):undefined
    this.doorMotion?.(x,z)
    if(this.era==='Hoje'){
      const {imaculada,chapel,pronto,ubs,bolivar,celso}=approaches
      type Frame=typeof imaculada
      function shade(f:Frame,u:number,v:number,h:number,seed:number){
        const [x,z]=f.world(u,v)
        tree(b.at(x,ground(x,z),z),h,false,seed,h*.93)
        walls.add(x,z,.33,.33)
      }
      function garden(f:Frame,u:number,w:number,depth:number){
        lawn.grid(...f.world(u,depth/2+.7),w,depth,f.yaw,-.027,ground)
        for(let i=0;i<Math.floor(w/3);i++){
          const [a,c]=f.world(u-w/2+1.53+i*3,depth+.54)
          hedge(b.at(a,ground(a,c),c,f.yaw),2.96,.75,87+i)
        }
      }
      if(near(imaculada.east,imaculada.south,225)){
        garden(imaculada,-4.2,37.8,7.5)
        garden(chapel,-5.5,20,6.1)
        for(const u of [-19,-9,3,12])shade(imaculada,u,6.5,8.6+u*.059,512+u)
        for(const u of [-13,-3,4])shade(chapel,u,5.6,8.1,380+u)
        walk.grid(...imaculada.world(19,6.2),4.96,12.6,imaculada.yaw,-.013,ground)
        walk.grid(...chapel.world(10,6),4.45,12,chapel.yaw,-.013,ground)
      }
      if(near(pronto.east,pronto.south,205)){
        walk.grid(...pronto.world(-2.6,6.6),4.34,13.4,pronto.yaw,-.013,ground)
        garden(pronto,3.7,6.15,8.2)
        shade(pronto,4.8,6.4,7.35,110)
      }
      if(near(ubs.east,ubs.south,185))shade(ubs,4.6,3.24,8.63,448)
      if(near(bolivar.east,bolivar.south,185))shade(bolivar,3.2,1.7,7.4,441)
      if(near(celso.east,celso.south,205)){
        walk.grid(...celso.world(3.69,4.32),4.1,8.71,celso.yaw,-.013,ground)
        for(const u of [-16,-8,-1,16])shade(celso,u,5.3,9.7+u*.1,22+u)
        const [a,c]=celso.world(10.3,4.83)
        const stop=b.at(a,ground(a,c),c,celso.yaw)
        for(const dir of sides)stop.box(0x7f8380,dir*1.8,1.36,-.42,.094,2.84,.09)
        for(let i=-11;i<=11;i++)stop.box(i%2?0xb8bdbb:0x9da3a4,i*.18,2.79,0,.18,.081,1.69,0,0,.098)
        bench(stop)
        walls.add(a,c,3.78,1.06,celso.yaw)
      }
    }
    for(const site of forecourts){
      if(!near(site.x,site.z,streetRange))continue
      if(site.roof===14382&&this.era==='Hoje'){
        // One continuous apron across the service bays. The pale strip
        // at the west end joins the dropped curb along the park side.
        parking.patch([[22587,-36271],[22911,-37318],[23641,-37364],[25512,-37124],
          [26421,-37028],[26409,-36695],[25812,-36067],[25131,-35953],[24453,-35846],[23219,-35879]],ground,.019)
      }else parking.grid(site.x,site.z,site.length+.6,site.width+.6,site.yaw,-.045,ground)
      if(this.era==='Hoje')pumps(b,walls,ground,site,near(site.x,site.z,92))
    }
    if(near(176,792,276)){
      const f=palmsFrame
      palmeiras(b,walls,ground,x,z)
      lawn.grid(...f.world(0,-81.3),109.08,162.6,f.yaw,-.072,ground)
      for(const [u,w] of [[palmsGate,3.8],[28.5,3]]){
        walk.grid(...f.world(u,-80),w,154,f.yaw,-.044,ground)
      }
      for(const v of [-43,-79,-117])walk.grid(...f.world(0,v),102,2.5,f.yaw,-.032,ground)
      lawn.grid(...f.world(0,2.5),109,5,f.yaw,-.032,ground)
      parking.grid(...f.world(0,8.42),109,6.8,f.yaw,-.043,ground)
      walk.grid(...f.world(palmsGate,4.9),3.8,16.8,f.yaw,-.017,ground)
      if(near(164,712,180)){
        for(const [i,[u,v]] of palmsRow.entries()){
          palm(b.at(u,ground(u,v),v),12+Math.sin(i*7)*1.4)
          walls.add(u,v,.44,.44)
        }
        for(let j=-20;j<=20;j++){
          const u=j*2.57
          if(Math.abs(u-palmsGate)<3)continue
          const [a,c]=f.world(u,8)
          if(this.era==='Hoje')b.box(0xeadcb9,a,ground(a,c)-.015,c,.085,.026,4.89,f.yaw)
        }
      }
    }
    if(near(311,1080,178)){
      for(const [i,[u,v]] of cashews.entries()){
        tree(b.at(u,ground(u,v),v),7.5+i*.35,false,680+i,10.6)
        walls.add(u,v,.55,.55)
        bench(b.at(u+1.27,ground(u+1.27,v),v,-1.39))
        walls.add(u+1.27,v,2.18,.61,-1.39)
      }
      if(this.era==='Hoje'){
        fitness(b,walls,ground,'w491352723')
        for(const [i,v] of [1064,1073,1078,1086,1091,1101].entries()){
          const u=303.76+(v-1080)*.172
          car(b.at(u,ground(u,v),v,.172),[0xf9edda,0x16394c,0x7b8280,0x2e3936][i%4],false)
          walls.add(u,v,1.82,4.11,.172)
        }
      }
    }
    if(near(...chimneyCentre,193)){
      walk.grid(-18.34,1247.61,3.34,32.8,-.54,-.02,ground)
      for(const [u,v,h] of [[-19.51,1252.97,4.1],[-24.84,1263.09,5.42]]){
        const bed=b.at(u,ground(u,v),v)
        bed.add('post',0xb66743,0,.13,0,1.79,.34,1.79)
        bed.add('post',0x745937,0,.31,0,1.6,.04,1.6)
        palm(bed,h)
        walls.add(u,v,1.61,1.61)
      }
    }
    if(near(amalia.frame.east,amalia.frame.south,162)){
      const f=amalia.frame
      walk.grid(...f.world(0,2.06),40.1,4.26,f.yaw,-.013,ground)
      for(const s of sides)for(const a of [5.74,15.57]){
        const [u,v]=f.world(s*a,1.92)
        const base=b.at(u,ground(u,v),v)
        base.add('post',0xb89979,0,.09,0,1.21,.2,1.21)
        palm(base,a>10?6.81:6.1)
        walls.add(u,v,.58,.58)
      }
    }
    if(near(multiuso.frame.east,multiuso.frame.south,250)){
      const f=multiuso.frame
      lawn.grid(...f.world(0,29),13.8,57,f.yaw,-.066,ground)
      walk.grid(...f.world(0,32),3.26,65,f.yaw,-.021,ground)
      for(const s of sides)for(const z of [6,16,29,45]){
        const [u,v]=f.world(s*4.23,z)
        const border=b.at(u,ground(u,v),v,f.yaw)
        if(z===6)hedge(border,3.39,.86,127+s)
        else tree(border,6.6+z*.09,z===29,Math.round(z*73+s))
        walls.add(u,v,z===6?3.39:.45,.53,f.yaw)
      }
    }
    // Extend the 20 m elevation grid beneath the low-detail skyline.
    const stream=this.era==='Hoje'&&near(...milton.world(-224,3),379)
    const bed:Ground=stream?(a,c)=>ground(a,c)-channelDepth(a,c):ground
    // A 4 m cell can span both banks of a narrow stream. Sink the two
    // coarse layers and sample the bed locally below the bridge deck.
    const low:Ground=stream?(a,c)=>ground(a,c)-(Math.abs(a-614)<41&&Math.abs(c+1083)<41?3:0):ground
    floor.grid(Math.round(x/20)*20,Math.round(z/20)*20,1520,1520,0,-.77,low,20)
    floor.grid(Math.round(x/4)*4,Math.round(z/4)*4,640,640,0,-.105,(a,c)=>{
      const h=ground(a,c)-parkRise(a,c)
      if(!stream||Math.abs(a-614)>34||Math.abs(c+1083)>32)return h
      const [u,v]=milton.local(a,c)
      return h-(Math.abs(u+224)<15&&Math.abs(v-1)<30?3:0)
    })
    if(stream)floor.grid(...milton.world(-224,1),44,74,milton.yaw,-.084,bed,.762)
    this.near=this.links.filter(p=>distanceTo(p,x,z)<268)
    const onStreet=(u:number,v:number,pad=0)=>this.near.some(p=>distanceTo(p,u,v)<p.w/2+pad)
    for(const lake of this.lakes){
      if(lake.bank(x,z)===Infinity&&!lake.points.some(p=>near(p.x,p.y,315)))continue
      water.patch(lake.ring,ground,-.041)
      // Leave a narrow belt of damp soil above the waterline.
      for(let i=1;i<lake.points.length;i++){
        const a=lake.points[i-1],p=lake.points[i],yaw=Math.atan2(a.y-p.y,p.x-a.x)
        earth.grid((a.x+p.x)/2,(a.y+p.y)/2,a.distanceTo(p)+.78,1.32,yaw,-.062,ground)
      }
      if(lake.bank(x,z)<Infinity||lake.points.some(p=>near(p.x,p.y,184)))
        shoreline(lake,b,walls,(a,c)=>!onStreet(a,c,1.44))
    }
    // Streams use a narrow ribbon under all road and sidewalk surfaces.
    for(const line of this.atlas.waterways)for(let i=1;i<line.length;i++){
      const [u,v]=line[i-1],[a,c]=line[i]
      const length=Math.hypot(u-a,v-c)/100
      const mx=(u+a)/200,mz=(v+c)/200
      if(length===0||!near(mx,mz,248+length/2))continue
      const angle=Math.atan2(a-u,c-v)
      water.grid(mx,mz,1.89,length+.86,angle,-.061,bed,stream?1.3:2)
    }
    for(const [wet,ring] of this.atlas.parks) {
      if(wet)continue
      if(!ring.some(([u,v])=>Math.hypot(x-u/100,z-v/100)<305))continue
      // A park outline includes paved forecourts, especially around the depot.
      if(ring.some(([u,v])=>u<0&&v>34000&&v<52000))continue
      if(altarPark(ring)&&this.era==='Hoje'){
        plaza.patch(ring,ground,-.023,1.589)
        if(near(altarFrame.east,altarFrame.south,225))
          openAltar(b,walls,ground,near(altarFrame.east,altarFrame.south,115))
      }else if(isTiradentes(ring)){
        plaza.patch(ring,ground,-.022,1.69)
        for(const bed of parkBeds){
          lawn.patch(bed,ground,.041,1.695)
          if(!near(187,-342,162))continue
          for(let i=1;i<bed.length;i++){
            const [u,v]=bed[i-1],[a,c]=bed[i],length=Math.hypot(a-u,c-v)/100
            const pieces=Math.ceil(length/2.5)
            for(let j=0;j<pieces;j++){
              const t=(j+.5)/pieces,px=(u+t*(a-u))/100,pz=(v+t*(c-v))/100
              const rise=(ground(a/100,c/100)-ground(u/100,v/100))/length
              b.box(0xf0dab6,px,ground(px,pz)+.026,pz,length/pieces+.035,.128,.132,Math.atan2(v-c,a-u),Math.atan(rise))
            }
          }
        }
      }else lawn.patch(ring,ground,-.069)
    }
    for(const [id,kind,ring,surface] of this.atlas.plots){
      if(kind==='fountain'||!ring.some(([u,v])=>near(u/100,v/100,kind==='wood'?510:276)))continue
      if(id==='w558563774'){
        lawn.patch(ring,ground,.123)
        if(near(127,-689,166)){
          if(this.era==='Hoje'){
            const apron=ring.map(([x,z]):Pair=>[12730+(x-12730)*1.23,-68956+(z+68956)*1.23])
            sidewalk.patch(apron,ground,.067)
          }
          palmIsland(b,walls,ring,ground,this.era==='Hoje')
        }
      }else if(id==='w558564710'&&this.era==='Hoje'){
        sidewalk.patch(ring,ground,.097)
      }else if(id==='w558564711'){
        // The São Geraldo island is off-centre within the traffic loop.
        lawn.patch(ring,ground,.13)
        flowerBed(b,ring,ground)
      }else if(id==='w558565159'||id==='w558565160'){
        if(this.era==='Hoje')continue
        // Keep the southern islands above the estimated carriageways.
        lawn.patch(ring,ground,.043)
        for(let i=1;i<ring.length;i++){
          const [u,v]=ring[i-1],[a,c]=ring[i],length=Math.hypot(u-a,v-c)/100
          const px=(u+a)/200,pz=(v+c)/200
          const rim=b.at(px,ground(px,pz),pz,Math.atan2(v-c,a-u))
          rim.box(0xead9b4,0,.049,0,length,.145,.18)
        }
      }else if(kind==='swimming_pool'){
        pool.patch(ring,ground,-.024)
        for(let j=1;j<ring.length;j++){
          const [a,c]=ring[j-1],[u,v]=ring[j]
          const px=(a+u)/200,pz=(c+v)/200,width=Math.hypot(a-u,c-v)/100,angle=Math.atan2(c-v,u-a)
          b.box(0xd8dbcd,px,ground(px,pz)+.025,pz,width+.29,.16,.36,angle)
          walls.add(px,pz,width,.36,angle)
        }
      }else if(kind==='stadium'){
        const lot=this.fields.find(f=>f.id===id)!
        const {frame,w,d}=lot
        lawn.patch(ring,ground,-.071)
        lawn.grid(frame.east,frame.south,w+8,d+6,frame.yaw,-.051,ground)
        stadium(b,walls,ground,lot,ring)
      }else if(kind==='pitch'){
        if(this.fields.some(f=>f.field===id))continue
        const court=surface==='sand'||surface==='ground'?earth:surface==='concrete'?walk:lawn
        court.patch(ring,ground,-.058)
        if(Math.hypot(x-ring[0][0]/100,z-ring[0][1]/100)<185)pitch(b,ring,ground)
      }else if(kind==='parking')parking.patch(ring,ground,-.057)
      else if(kind==='fitness_station'||kind==='playground'){
        if(this.era==='Hoje'){
          earth.patch(ring,ground,-.048)
          if(kind==='playground')playground(b,walls,ground)
          else fitness(b,walls,ground,id)
        }
      }else if(kind==='wood'){
        lawn.patch(ring,ground,-.064)
      }else lawn.patch(ring,ground,-.062)
    }
    if(Math.hypot(x-sportsCentre[0],z-sportsCentre[1])<265)sportsHalls(b,walls,ground)
    // Paved paths through Praça Benedito Valadares and its stage.
    if(Math.hypot(x-53,z+21)<222) {
      walk.grid(55,-20,80,5,-.08,-.04,ground)
      walk.grid(53,-21,19,18,-.08,-.032,ground)
      walk.grid(70,-9,49,6,.006,-.03,ground)
      walk.grid(69,-24,4,52,-.09,-.036,ground)
      walk.grid(54,-17,4,91,-.08,-.041,ground)
      walk.grid(38,-8,22,22,0,-.036,ground)
      walk.grid(29,-8,25,4,0,-.035,ground)
    }
    if(Math.hypot(x+24,z-399)<200){
      for(const end of stationEnds){
        const k=Math.sign(end),x=end+3.07*k
        // Leave the southern bend in the mapped service lane open.
        const [u,v]=stationFrame.world(x,k<0?-1.31:0)
        const length=k<0?14.48:17.1
        const border=b.at(u,ground(u,v),v,stationFrame.yaw+k*pi/2)
        hedge(border,length,.72,1925)
        walls.add(u,v,length,.52,stationFrame.yaw+k*pi/2)
        for(const side of sides){
          if(k<0&&side>0)continue
          const [a,c]=stationFrame.world(end+1.51*k,8.36*side)
          hedge(b.at(a,ground(a,c),c,stationFrame.yaw),3.13,.72,1905)
          walls.add(a,c,3.13,.52,stationFrame.yaw)
        }
      }
      walk.grid(...stationFrame.world(-7.5,9.1),97,2.59,stationFrame.yaw,-.022,ground)
      walk.grid(...stationFrame.world(-7.5,-8.49),97,2.13,stationFrame.yaw,-.022,ground)
      walk.grid(-5,397.4,25,5.8,.013,-.032,ground)
      walk.grid(-24,397.4,23,3.1,.013,-.028,ground)
      walk.grid(-8,463,3,42,.02,-.03,ground)
      walk.grid(-3.8,481.2,11.9,2.7,0,-.03,ground)
    }
    if(Math.hypot(x-256,z-667)<175){
      walk.grid(252,667,3.1,33,-.07,-.036,ground)
      walk.grid(255,666,37,2.6,.072,-.034,ground)
      parking.grid(276,605,33,16,-.29,-.057,ground)
      for(const [i,{at,yaw}] of busBays.entries()){
        coach(b.at(at[0],ground(...at),at[1],yaw),this.era==='1963',[0x15637b,0x9e4633,0x456b4a][i])
        walls.add(...at,2.56,10.96,yaw)
      }
    }
    if(near(115,-440,159))schoolWall(b,walls,ground)
    if(near(141,-650,216)){
      forecourtGate(b,walls,ground)
      if(this.era==='Hoje')avenue(b,walls,walk,road,ground,sidewalk)
    }
    if(this.era==='Hoje'&&near(154,-484,218)){
      const {start,finish,west,east,x:axis,yaw}=marketLane
      const mid=(start+finish)/2
      road.grid(axis(mid)+(east-west)/2,mid,west+east,finish-start,yaw,.013,ground,1.91)
      walk.grid(axis(mid)+8.778,mid,7.791,finish-start,yaw,-.026,ground,1.84)
      walk.grid(axis(mid)-6.331,mid,4.631,finish-start,yaw,-.026,ground,1.85)
      road.patch([[16000,-41944],[16519,-41848],[16809,-40249],[16196,-40277],[15788,-41005]],ground,.014)
      walk.patch([[16458,-41910],[17056,-41911],[17206,-40107],[16602,-40137]],ground,-.024)
      for(let i=0;i<7;i++){
        const z=finish+1.114+2.228*i,u=parkCurb.x(z)
        const slope=Math.atan2(ground(parkCurb.x(z-1.114),z-1.114)-ground(parkCurb.x(z+1.114),z+1.114),2.268)
        b.box(0xbbb59f,u,ground(u,z),z,.184,.171,2.252,parkCurb.yaw,0,slope)
      }
      officeGardens(b,walls,walk,lawn,ground)
      // Low wall and stair gap of the house opposite Bom Paladar.
      const {frame}=streetFrame(5889,0)
      for(const [offset,width] of porchWalls)walls.add(...frame.world(offset,3.206),width,.193,frame.yaw)
      walls.add(...frame.world(1.16,1.328),1.489,1.021,frame.yaw)
      houseGardens(b,walls,walk,lawn,ground,near(170,-451,107))
      chaletGrounds(b,walls,walk,lawn,ground,near(174,-411,91))
      marketStreet(b,walls,ground,this.lights)
      hotelCars(b,walls,ground)
      villaGarden(b,walls,ground,walk,lawn,near(151,-406,96))
      busLane(b,walls,walk,ground,this.lights)
    }
    if(this.era==='Hoje'&&near(185,-244,171)){
      sicaStreet(b,walls,ground,walk,this.lights)
      const [u,v]=clinicTree
      tree(b.at(u,ground(u,v),v),8.276,false,470,7.961,near(u,v,99),3.412)
      walls.add(u,v,.491,.491)
    }
    if(this.era==='Hoje'&&near(163,-172,197)){
      idealStreet(b,walls,ground,road,walk)
      for(const [u,v,h,d] of idealTrees){
        tree(b.at(u,ground(u,v),v),h,false,Math.round(u*103),d,near(u,v,97),2.846)
        walls.add(u,v,.417,.417)
      }
      const [u,v]=lot.world(8.293,-8.559)
      palm(b.at(u,ground(u,v),v),9.128)
      walls.add(u,v,.366,.366)
    }
    if(this.era==='Hoje'&&near(112,-193,197)){
      felicioStreet(b,walls,ground,road,walk)
      for(const [u,v,h,d] of felicioTrees){
        tree(b.at(u,ground(u,v),v),h,false,Math.round(u*61),d,near(u,v,107),h<4?1.746:2.798)
        walls.add(u,v,.399,.399)
      }
    }
    if(this.era==='Hoje'&&near(132,-224,195)){
      dinizStreet(b,walls,ground,road,walk)
      for(const [u,v,h,d] of dinizTrees){
        tree(b.at(u,ground(u,v),v),h,false,Math.round(-v*71),d,near(u,v,113),2.761)
        walls.add(u,v,.397,.397)
      }
    }
    if(this.era==='Hoje'&&near(159,-231,216))centenaryGarden(b,walls,ground,walk,plaza,lawn,near(158,-223,96))
    if(this.era==='Hoje'&&near(179,-209,181)){
      domPedroStreet(b,walls,ground,road,walk)
      for(const [u,v,h,d] of retailTrees){
        tree(b.at(u,ground(u,v),v),h,false,Math.round(v*71),d,near(u,v,113),2.578)
        walls.add(u,v,.376,.365)
      }
    }
    if(this.era==='Hoje'&&near(196,-381,213)){
      travessia(b,walls,ground,walk,road)
      squareLane(b,walls,ground,this.lights,walk)
      westPark(b,walls,ground,walk,this.lights)
      civicGarden(b,walls,walk,lawn,ground)
      fazendaCourt(b,walls,ground,walk,lawn)
      for(const [u,v,h,d] of storefrontTrees){
        tree(b.at(u,ground(u,v),v),h,false,Math.abs(Math.round(v*45)),d,near(u,v,85),2.69)
        walls.add(u,v,d*.055,d*.055)
      }
      for(const [x,z,h,d] of [[136.53,-251.741,11.791,12.41],[131.041,-254.413,6.44,5.974]]){
        tree(b.at(x,ground(x,z),z),h,false,6103,d,near(x,z,126))
        walls.add(x,z,h*.054,h*.054)
      }
      for(const [z,h,d] of [[-362.79,4.47,4.44],[-357.746,4.29,4.117],[-347.057,5.36,5.21]]){
        const u=westLane.x(z)-3.421
        tree(b.at(u,ground(u,z),z),h,false,Math.round(-z*8),d,near(u,z,91))
        walls.add(u,z,.257,.257)
      }
      salesRamp(b,walls,ground)
      arcadeGarden(b,walls,walk,lawn,ground,near(225,-355,112))
      const {frame}=streetFrame(7353,2)
      const [u,v]=frame.world(10.67,.727)
      bench(b.at(u,ground(u,v),v,frame.yaw))
      walls.add(u,v,2.193,.671,frame.yaw)
      for(const [x,z,h,d] of [[175.62,-396.426,5.279,4.845],[232.951,-395.769,6.691,7.621]]){
        tree(b.at(x,ground(x,z),z),h,false,Math.round(x*20),d,near(x,z,112))
        walls.add(x,z,.39,.39)
      }
      tree(b.at(222.206,ground(222.206,-352.266),-352.266),6.142,false,3636,5.312,near(222,-352,106))
      walls.add(222.206,-352.266,.313,.313,-.342)
    }
    for(const {at,yaw,id} of parkingSpots)walls.add(...at,1.83,id===1?4.6:4.02,yaw)
    if(near(175,-297,265)){
      churchPaving(b,walls,ground,plaza,lawn,this.lights,this.era==='Hoje')
      for(const [z,h,d] of forecourtTrees){
        const x=churchCurb(z)-.71
        streetTree(b.at(x,ground(x,z)+.061,z),h,d,Math.round(-z*7),z< -301,near(x,z,119))
        walls.add(x,z,.288,.288)
      }
      const bank=matrizGarden(b,walls,ground,walk,lawn,this.lights,this.era==='Hoje')
      parishRank(b,walls,ground,bank,gardenCorner,walk,lawn,parking,this.era==='Hoje')
      for(const [u,v,h,d] of parishTrees){
        const [x,z]=matrizFrame.world(u,v)
        tree(b.at(x,bank(x,z),z),h,false,Math.round(x*41),d,near(x,z,126))
        walls.add(x,z,.419,.419)
      }
      if(this.era==='Hoje')travessaCrossing(b,walls,ground,table)
      gardenSteps(b,walls,plaza,ground)
      tiradentes(b,walls,walk,ground,this.lights,this.era==='Hoje')
    }
    for(const {frame,apron,width} of parishes){
      if(!near(frame.east,frame.south,205))continue
      walk.grid(...frame.world(0,apron/2),width,apron+.2,frame.yaw,-.013,ground)
    }
    if(this.era==='Hoje'&&near(...milton.world(-144,-19),234)){
      const grass=new Surface()
      campo(b,ground,road,cement,grass,near(...milton.world(-144,-19),156))
      group.add(grass.mesh(this.m.pitchGrass))
    }
    if(this.era==='Hoje'&&(near(milton.east,milton.south,252)||near(...milton.world(-142,0),236)))
      miltonStreet(b,walls,ground,road,cement,earth,lawn,this.lights,near)
    if(this.era==='Hoje')skyline(b,walls,ground,x,z)
    for(const link of this.near) {
      const {x:a,z:c,u,v,l,w,dirt}=link
      const angle=Math.atan2(u,v)
      const args=[a+u/2,c+v/2] as const
      if(!dirt)sidewalk.grid(...args,w+4,l+3.9,angle,-.045,ground,3)
      if(link.name===beco){
        // Paving starts on the footway, leaving both traffic lanes clear.
        hex.grid(a+u*.4835,c+v*.4835,w,l-8.26,angle,-.007,ground,1.36)
        continue
      }
      const surface=dirt?earth:w<=2?walk:link.name==='Avenida Othon Bezerra de Mello'?blocksRoad:road
      if(link.divided&&l>15){
        // Left shoulder of the one-way carriageway, clear of junctions.
        const count=Math.ceil(l/3),step=l/count
        for(let j=1;j<count-1;j++){
          const t=(j+.5)/count,side=w/2+1.02
          const px=a+u*t+v*side/l,pz=c+v*t-u*side/l
          if(!near(px,pz,149)||onStreet(px,pz,.39))continue
          lawn.grid(px,pz,2.09,step+.03,angle,.027,ground)
          if(v>0&&j%6===3&&!walls.blocked(px,pz)&&near(px,pz,108)){
            const seed=Math.round(px*11+pz)
            tree(b.at(px,ground(px,pz)+.025,pz),3.05+Math.abs(seed%5)*.19,false,seed,2.65,false)
            walls.add(px,pz,.17,.17)
          }
        }
      }
      surface.grid(...args,w,l+1.35,angle,w<=2?-.018:.009,ground,2.5)
      if(link.name===travessa&&c< -300)continue
      if(link.crossing!==undefined&&this.era==='Hoje')crosswalk(b,link,ground,road)
      if(!dirt&&w>=5&&l>=8&&this.era==='Hoje'&&distanceTo(link,x,z)<110)
        kerbs(b,link,ground,this.near,x,z)
      // Double yellow stripes follow the grade up from João Camilo.
      if(link.name==='Avenida Dom Pedro II'&&c< -411&&c+v< -411&&this.era==='Hoje'&&distanceTo(link,x,z)<135){
        const n=Math.ceil(l/1.7),step=l/n
        for(let i=0;i<n;i++){
          const t=(i+.5)/n,px=a+u*t,pz=c+v*t
          if(pz< -656.8||pz> -560.39&&pz< -549.21||pz>marketLane.finish)continue
          const slope=ground(px+u/n/2,pz+v/n/2)-ground(px-u/n/2,pz-v/n/2)
          const y=ground(px,pz)+.033
          for(const s of sides)b.box(0xf6bc34,px+s*.127*v/l,y,pz-s*.127*u/l,.095,.012,Math.hypot(step,slope)+.02,angle,0,-Math.atan2(slope,step))
          if(i%4===1)b.box(0xffed9a,px,y+.019,pz,.081,.054,.14,angle)
        }
        continue
      }
      if(!dirt&&w>=5&&l>38&&this.era==='Hoje'&&distanceTo(link,x,z)<135) {
        if(link.name==='Praça São Geraldo'&&!link.oneway)continue
        if(link.name==='Avenida Juscelino Kubitschek'&&a<241)continue
        if(link.oneway){directionArrow(b,link,ground);continue}
        for(let n=6;n<l-6;n+=7) {
          if(link.crossing!==undefined&&Math.abs(link.crossing-n)<4)continue
          const px=a+u*n/l,pz=c+v*n/l
          if(onMilton(px,pz))continue
          if(link.name==='Avenida Juscelino Kubitschek'&&px<284)continue
          if(link.name==='Rua Joaquim Felício'&&px>77.309&&px<148)continue
          const rise=ground(px+u/l,pz+v/l)-ground(px-u/l,pz-v/l)
          b.box(0xe5cc87,px,ground(px,pz)+.028,pz,.112,.011,2.61,angle,0,-Math.atan(rise*.5))
        }
      }
    }
    if(near(116,-720,230)){
      saoGeraldo(b,road,ground,this.era==='Hoje')
      if(this.era==='Hoje'){
        jkPavement(b,ground,walk)
        verandaStreet(b,walls,ground)
        courtyard(b,walls,ground)
        jkCafe(b,ground)
        lowerPavement(b,ground)
        for(const [p,w,d] of northFurniture)walls.add(...basilicaFrame.world(...p),w,d,basilicaFrame.yaw)
        steelWorkshop(b,walls,ground,near(190,-723,89))
        jkStreet(b,walls,ground,this.lights,tree,near(150,-740,121))
      }
      if(this.era==='Hoje'&&near(71,-750,205))
        squareStreet(b,walls,ground,road,walk,plaza,this.lights,tree,near(71,-750,118))
      if(this.era==='Hoje'&&near(54,-731,208))
        volunteerPark(b,walls,ground,walk,sidewalk,plaza,this.lights,tree,near(54,-731,121))
      // Tree-covered part of the lot inside the Uberaba and Santo
      // Antônio da Estrada edges, clear of the rear roof detections.
      const garden:Pair[]=[[32,-32],[61,-31],[68,-24],[77,18],[32,18],[32,-32]]
      const ring=garden.map(([a,c]):Pair=>{
        const [u,v]=basilicaFrame.world(a,c)
        return [u*100,v*100]
      })
      lawn.patch(ring,ground,-.046,2.33)
    }
    for(const [geom,mat] of [[cement,this.m.cement],[table,this.m.table],[plaza,this.m.plaza],[hex,this.m.hex],[blocksRoad,this.m.stone],[lawn,this.m.grass],[water,this.m.water],[pool,this.m.pool],[earth,this.m.soil],[parking,this.era==='Hoje'?this.m.tar:this.m.stone]] as const)
      if(geom.indices.length)group.add(geom.mesh(mat))
    group.add(floor.mesh(this.m.yards),walk.mesh(this.m.pavers),sidewalk.mesh(this.m.paving),road.mesh(this.era==='Hoje'?this.m.tar:this.m.stone))
    const reserved=(u:number,v:number,r:number)=>
      chapels.some(({frame,width,depth})=>{
        const [a,c]=frame.local(u,v)
        return Math.abs(a)<width/2+r&&c> -depth-r&&c<3+r
      })||districtHalls.some(({frame,width,depth})=>{
        const [a,c]=frame.local(u,v)
        return Math.abs(a)<width/2+1+r&&c> -depth-r&&c<(frame===multiuso.frame?64:5)+r
      })||parishes.some(({frame,width,depth,apron})=>{
        const [a,c]=frame.local(u,v)
        return Math.abs(a)<width/2+1+r&&c> -depth-r&&c<apron+r
      })||reservedLots.some(([cx,cz,w,d])=>Math.abs(u-cx)<w+r&&Math.abs(v-cz)<d+r)||
      this.fields.some(({frame,w,d})=>{
        const [a,c]=frame.local(u,v)
        return Math.abs(a)<w/2+12+r&&Math.abs(c)<d/2+5+r
      })
    const cx=Math.floor(x/128),cz=Math.floor(z/128)
    const tiles=new Roofs(true),slabs=new Roofs()
    for(let i=cx-2;i<=cx+2;i++) for(let j=cz-2;j<=cz+2;j++) {
      for(const record of this.blocks.cells[`${i}:${j}`]??[]) {
        const [px,pz,id]=record
        const distance=Math.hypot(px/100-x,pz/100-z)
        if(distance>=streetRange||modelRoofs.has(id)||canopyIds.has(id))continue
        building(b,walls,tiles,slabs,record,ground,this.era==='Hoje',distance,this.blocks.fronts?.[id],this.blocks.hips?.[id],this.blocks.exposed?.[id],this.blocks.homes?.[id])
      }
    }
    if(this.era==='Hoje'&&near(220,-317,skylineRange))santoRoof(b,ground,Math.hypot(220-x,-317-z))
    group.add(this.horizon.mesh(this.blocks,ground,x,z,this.era==='Hoje'))
    if(tiles.vertices.length)group.add(tiles.mesh(this.m.roof))
    if(slabs.vertices.length)group.add(slabs.mesh(this.m.concrete))
    if(this.era==='Hoje')for(const link of this.near){
      if(link.l<35||link.w<6||link.dirt||distanceTo(link,x,z)>135)continue
      if(link.name==='Avenida Juscelino Kubitschek'&&link.x<241)continue
      services(b,link,ground,walls,(u,v)=>
        near(u,v,148)&&!onMilton(u,v)&&!jkFrontage(...basilicaFrame.local(u,v))&&!northWalk(u,v)&&!inSquare(u,v)&&!inGrove(u,v)&&!idealWalk(u,v)&&!felicioWalk(u,v)&&!dinizWalk(u,v)&&!inGarden(u,v)&&!sicaFootway(u,v)&&!retailWalk(u,v)&&!(u>133&&u<170&&v< -370&&v> -701)
        &&!(u>108&&u<223&&v>= -370&&v< -308)
        &&!(u>=170&&u<257&&v< -331&&v> -410)&&!onStreet(u,v,.38)&&!reserved(u,v,1.5)&&!walls.blocked(u,v)
        &&!this.clearViews.some(([a,c])=>Math.hypot(u-a,v-c)<7))
    }
    const nearNave=(u:number,v:number)=>{
      if(this.era==='Hoje'&&(inSquare(u,v)||inGrove(u,v)))return true
      const [px,pz]=palmsFrame.local(u,v)
      if(Math.abs(px)<55&&pz> -163&&pz<5)return true
      for(const frame of [basilicaFrame,matrizFrame]){
        const [a,c]=frame.local(u,v)
        if(Math.abs(a)<(frame===basilicaFrame?15:12)&&Math.abs(c)<24)return true
        if(frame===basilicaFrame&&this.era==='Hoje'&&(jkGarden(a,c)||jkFrontage(a,c)))return true
        if(frame===basilicaFrame&&a> -12&&a<33&&c> -39&&c<4)return true
      }
      return false
    }
    const addTree=(u:number,v:number,h:number,flower=false)=>{
      if(!near(u,v)||nearNave(u,v)||onStreet(u,v,.37)||this.era==='Hoje'&&(idealWalk(u,v)||felicioWalk(u,v)||dinizWalk(u,v)||inGarden(u,v)))return
      if(flower)this.bloom.push([u,ground(u,v),v,h,h*1.03])
      tree(b.at(u,ground(u,v),v),h,flower,Math.floor(u*419+v*39))
      walls.add(u,v,.51,.51)
    }
    // Clipped crowns along the avenue. Keep the corner crossing, the
    // service forecourt and the shop entrances open between trunks.
    if(this.era==='Hoje'&&near(143,-632,246)){
      const east=[-600.52,-589.84,-582.49]
      const west=[-599.51,-590.43,-578.86]
      const trees:Pair[]=[[150,-666.5],[154.02,-639.6],
        [143.204,-547.852],[143.543,-543.623],
        ...[-524.091,-517.92,-506.029,-500.458,-490.169,-485.467,-479.779,-473.597].map((z):Pair=>[marketLane.x(z)-5.641,z]),
        ...[-550.941,-545.438,-538.925,-533.69,-527.182,-522.811,-515.209,-506.854,-499.36,
          -493.834,-486.252,-475.374,-469.878].map((z):Pair=>[marketLane.x(z)+6.889,z]),
        [142.3,-562.43],[137.263,-562.612],[132.142,-562.878],[142.285,-574.265],[142.284,-570.59],
        ...[-635.81,-623.44,-615.96,-606.23].map((z):Pair=>[galleryLane.x(z)+7.02,z]),
        ...[-634.1,-627.2,-613.03,-605.17].map((z):Pair=>[galleryLane.x(z)-5.447,z]),
        ...east.map((z):Pair=>[galleryLane.x(z)+7.1,z]),
        ...west.map((z):Pair=>[galleryLane.x(z)-5.55,z])]
      for(const [u,v] of trees){
        if(!near(u,v,171)||walls.blocked(u,v))continue
        const seed=Math.round(-v*11)
        tree(b.at(u,ground(u,v),v),5.62+(seed%9)*.164,false,seed,6.92,near(u,v,101))
        walls.add(u,v,.44,.44)
      }
    }
    if(this.era==='Hoje'&&near(164,-445,172)){
      // Clipped crowns along the two gardens. The aerial centres
      // fall over the private lots, but the trunks stand at the curb.
      for(const [z,h,d] of [[-462.207,5.86,6.393],[-455.383,6.611,7.012],[-446.664,6.232,6.744],
        [-440.135,5.484,6.202],[-434.119,6.241,6.564],[-421.631,5.616,5.811],[-415.095,5.473,6.148],
        [-409.636,6.521,5.848],[-403.851,5.194,5.166]]){
        const x=z>marketLane.finish?parkCurb.x(z)+.557:marketLane.x(z)+6.864
        tree(b.at(x,ground(x,z),z),h,false,Math.round(-z*7),d,near(x,z,105))
        walls.add(x,z,.476,.476)
      }
    }
    if(this.era==='Hoje'&&near(152,-406,161)){
      for(const [z,h,d] of [[-411.893,5.811,5.433],[-405.821,5.277,5.866],[-399.196,5.742,6.132]]){
        const x=hotelCurb(z)-.461
        tree(b.at(x,ground(x,z),z),h,false,Math.round(-z*8),d,near(x,z,91))
        walls.add(x,z,.416,.416)
      }
    }
    // The crown map misses the pruned canopies in front of the Liceu.
    // Leave the entrance at 651 between the last two trunks.
    if(this.era==='Hoje'&&near(150,-438,180)){
      for(const [z,h,d] of [[-444.52,5.72,6.36],[-436.52,5.4,6.07],[-426.31,5.84,6.51]]){
        const u=marketLane.x(z)-5.676
        if(walls.blocked(u,z))continue
        tree(b.at(u,ground(u,z),z),h,false,Math.round(-z*9),d,near(u,z,105))
        walls.add(u,z,.41,.41)
      }
    }
    if(near(187,-345,335)){
      for(const [u,v,height,diameter] of parkTrees){
        const seed=Math.round(u*101+v)
        tree(b.at(u,ground(u,v),v),height,false,seed,diameter,near(u,v,231))
        walls.add(u,v,.58,.58)
      }
    }
    // Compact plantings flank the paved approaches, clear of the aisles.
    for(const {kind,frame,width,apron} of parishes){
      if(!near(frame.east,frame.south,150))continue
      for(const s of sides){
        if(kind==='isa')continue
        const [x,z]=frame.world((width*.5-1.7)*s,apron*.59)
        if(onStreet(x,z,1.4)||walls.blocked(x,z))continue
        const border=b.at(x,ground(x,z),z,frame.yaw)
        border.box(0xae937a,0,.103,0,2.64,.31,2.65)
        hedge(border,2.57,.91,162+3*s)
        if(kind!=='sagrada')tree(border,3.34+s*.17,false,Math.round(x*100+z))
        walls.add(x,z,2.61,2.64,frame.yaw)
      }
    }
    for(const [u,v] of this.trees){
      if(walls.blocked(u,v))continue
      addTree(u,v,6.9+Math.cos(u*5+v)*1.7)
    }
    for(const [u,v,h,fl] of [
      [109,-680,9,0],[102,-682,8,0],[94,-690,9.7,0],[86,-684,8,0],[78,-678,8.61,0],[114,-676,7.23,0],
      [96,-696,14,0],[136,-736,8,0],
      [100,-728,8,1],[84,-735,12,0],[80,-704,11,0],[95,-675,8,1],
      [-2,385,9,1],[1,414,12,0],[-3,427,11,1],[15,396,10,0],[-7,379,7,0],[105,-17,4.7,0],[104,-2,4.7,0],
      [89,-28,9,0],[86,5,9,1],[35,-20,9,0],[66,-34,8,1],[156,-243,8,0],
      [32,-38,9,0],[39,-45,8,1],[49,-44,7,0],[57,-48,9,0],[75,-55,8,0],[80,-41,11,0],
      [35,9,7,1],[61,11,9,0],[76,13,8,0],[31,-24,10,0],[42,-30,8,0],
      [154,-218,8,0],[97,-755,8,0],
      [-5,454,8,0],[6,461,7,0],[-6,495,9,1],[6,495,7,0],[245,661,7,0],[262,660,6,1],[270,672,8,0],
      [35,-57,8,0],[55,-56,9,0],[78,-53,8,0],[30,19,9,0],[53,18,8,0],[81,18,9,0]
    ])addTree(u,v,h,!!fl)
    for(const x of [-51,-39,-26,-12,9,22,34,44]){
      const [u,v]=stationFrame.world(x,-15.88)
      if(!near(u,v,107)||walls.blocked(u,v)||onStreet(u,v,1))continue
      palm(b.at(u,ground(u,v),v),7.47+Math.sin(x)*.47)
      walls.add(u,v,.38,.38)
    }
    for(const [u,v,h] of [[-6,370,7],[-6,386,6.5],[-6,412,7.6],[-6,425,7.3],[73,-42,6.8],[90,-36,6.7],[245,674,6.5],[264,674,7],[76,644,6.4],[84,644,6.3],[92,644,6.7]]) {
      if(!near(u,v,95)||nearNave(u,v)||onStreet(u,v,.32))continue
      palm(b.at(u,ground(u,v),v),h);walls.add(u,v,.36,.36)
    }
    for(const [u,v] of [[90,-726],[-4,390],[-4,408],[-6,420],[80,-23],[66,-31]]) {
      if(!near(u,v))continue
      if(u===90&&v===-726&&this.era==='Hoje')continue
      const planter=b.at(u,ground(u,v),v)
      planter.add('post',0xa8896a,0,.22,0,2.96,.58,2.96)
      planter.add('post',0xeacda1,0,.56,0,3.12,.16,3.12)
      const r=random(u*32+v)
      for(let i=0;i<14;i++){
        const a=i*pi/7,c=planter.at(Math.sin(a),.73,Math.cos(a),a)
        c.add('leaf',0x9ba75a,0,0,0,1.36,1.16,1)
        for(let n=0;n<5;n++) c.add('blade',r()<.5?0xda3751:0xff9177,r()*.37-.2,r()*.45,.13,.164,.128,.156)
      }
      walls.add(u,v,2.66,2.66)
    }
    for(const [u,v] of [[-7,388],[-7,407],[104,4],[106,-22],[64,-11],[27,-13],[47,2],[248,664],[261,668],[-10,478],[68,640],[97,644]]) {
      if(!near(u,v))continue
      lamp(b.at(u,ground(u,v),v));walls.add(u,v,.24,.24);this.lights.push([u,v])
    }
    for(const [u,v,angle] of [[97,-699,1.23],[105,-691,1.67],[101,-681,.72],[90,-688,2.74],[-3,387,-1.57],[87,3,pi],[58,-11,pi]]) {
      if(!near(u,v))continue
      bench(b.at(u,ground(u,v),v,angle));walls.add(u,v,2.13,.56,angle)
    }
    for(const link of this.near) {
      const {x:a,z:c,u,v,l,w}=link
      if(w<5||link.dirt||link.divided)continue
      if(this.era==='Hoje'&&link.name==='Avenida Juscelino Kubitschek'&&a<241)continue
      const rng=random(Math.round(449*a+c))
      for(let n=10;n<l-7;n+=14.5){
        const side=rng()<.5?1:-1
        const px=a+(u*n+v*side*(w/2+1.18))/l,pz=c+(v*n-u*side*(w/2+1.18))/l
        if(!near(px,pz,118)||walls.blocked(px,pz)||reserved(px,pz,1)||onStreet(px,pz,.48))continue
        if(link.name==='Avenida Dom Pedro II'&&pz> -701&&pz< -370)continue
        if(this.era==='Hoje'&&(onMilton(px,pz)||jkFrontage(...basilicaFrame.local(px,pz))||inSquare(px,pz)||inGrove(px,pz)||northWalk(px,pz)||sicaFootway(px,pz)||retailWalk(px,pz)||idealWalk(px,pz)||felicioWalk(px,pz)||dinizWalk(px,pz)||inGarden(px,pz)))continue
        if(px>125&&px<154&&pz> -388&&pz< -374)continue
        if(px>108&&px<223&&pz> -370&&pz< -308)continue
        if(px>120&&px<149&&pz> -308&&pz< -233)continue
        if(px>170&&px<264.1&&pz> -408&&pz< -355)continue
        if(link.crossing!==undefined&&Math.abs(n-link.crossing)<(link.parking?22:4))continue
        if(px>69&&px<90&&v>0&&(Math.abs(pz-425)<6||Math.abs(pz-382)<6))continue
        if(this.clearViews.some(([x,z])=>Math.hypot(px-x,pz-z)<7))continue
        if(n%3<1){lamp(b.at(px,ground(px,pz),pz));this.lights.push([px,pz])}
      }
    }
    // OSM rows and hand-placed garden details take precedence. The canopy
    // product locates crowns, so reserve additional space at every entrance.
    for(let i=cx-2;i<=cx+2;i++)for(let j=cz-2;j<=cz+2;j++){
      for(const [a,c,h,d] of this.blocks.canopy[`${i}:${j}`]??[]){
        const u=a+.5,v=c+.5,dist=Math.hypot(x-u,z-v)
        if(dist>234||this.era==='Hoje'&&(onMilton(u,v)||idealWalk(u,v)||felicioWalk(u,v)||dinizWalk(u,v)||inGarden(u,v))||nearNave(u,v)||reserved(u,v,1.35)||this.lakes.some(lake=>lake.bank(u,v)<1))continue
        if(this.clearViews.some(([px,pz])=>Math.hypot(px-u,pz-v)<6))continue
        if(dist<155&&walls.blocked(u,v))continue
        const seed=a*419+c*39
        if(seed%29===0)this.bloom.push([u,ground(u,v),v,h*.1,d*.1])
        tree(b.at(u,ground(u,v),v),h*.1,seed%29===0,seed,d*.1,dist<80)
        if(dist<155)walls.add(u,v,.48,.48)
      }
    }
    if(prefs.quality==='Alta')this.meadow.add(group,x,z,ground,(u,v)=>
      !(this.era==='Hoje'&&onMilton(u,v))&&!inPark(u,v)&&!onStreet(u,v,2.7)&&!reserved(u,v,.9)&&!walls.blocked(u,v)&&!this.lakes.some(lake=>lake.bank(u,v)<2))
    group.add(b.build(this.m))
  }
}
