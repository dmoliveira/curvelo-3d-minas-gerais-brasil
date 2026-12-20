import {seteCurb,lowerCurb,inCourtyard,northCurb,northPath,shelter,lotCorner,jkGarage,frontPath,jkSouth,gateCurb,jobSite,inVerandas} from './jkPlan.ts'
import {halfNave,incline,rampDoor,rampName,stairDoor,stair,stairName} from './basilicaPlan.ts'
import {arcade,oldTree,deck,lane,squareJunction,platformName,rampName as plazaRamp} from './plazaPlan.ts'
import {gardenViews} from './centenaryPlan.ts'
import {stairsAtMatriz} from './matrizPlan.ts'
import {visits} from './venues.ts'
import {avenueRoofs} from './avenuePlan.ts'
import {outline} from './footprints.ts'
import type {Pair,Streets,Viewpoint} from './places'

// Ground control in local metres from the supplied ways.geojson. Two points
// on the front edge, left to right as seen from the street, fix the heading.
// Depth is the distance from that edge to the model's local origin.
export function frontage([x,z]:Pair,[u,v]:Pair,depth:number,center=.5){
  const yaw=Math.atan2(z-v,u-x),c=Math.cos(yaw),s=Math.sin(yaw)
  const east=x+(u-x)*center-depth*s,south=z+(v-z)*center-depth*c
  return {
    east,south,yaw,
    world:(a:number,b:number):Pair=>[east+a*c+b*s,south-a*s+b*c],
    local:(a:number,b:number):Pair=>[(a-east)*c-(b-south)*s,(a-east)*s+(b-south)*c]
  }
}
// East side of Praça Voluntários da Pátria. A present-day gate encloses
// the two front gardens. Map pins and arrivals must stay on the public side.
export const basilicaFrame=frontage([109.63,-722.44],[131.7,-727.19],21) // w550186474
export const gardenWall=frontage(basilicaFrame.world(...lotCorner),basilicaFrame.world(22.385,73.503),0,0)
export function outsideGate(x:number,z:number){
  const [u,v]=gardenWall.local(x,z)
  if(u>=-.48&&u<=frontPath+.48&&v<.52&&v>=-6.258)
    return gardenWall.world(Math.max(.2,Math.min(frontPath-.4,u)),3.145)
  const [a,c]=basilicaFrame.local(x,z)
  if(c>=44.11&&c<46.482&&a>=124.418&&a<129.01)return basilicaFrame.world(123.721,c)
  if(c>=52.182&&c<62.71&&a>124.01-(c-52.18)*.088&&a<131.495)return basilicaFrame.world(123.36-(c-52.18)*.081,c)
  if(c>36.713&&c<51.837&&a>=139.299&&a<162.457)return basilicaFrame.world(a,36.38)
  if(inCourtyard(a,c))return basilicaFrame.world(Math.max(95.7,a),northPath(a))
  if(inVerandas(a,c))return a>107&&c>40?basilicaFrame.world(113.887,c):basilicaFrame.world(a,35.584)
  if(jobSite(a,c)||a>lotCorner[0]&&a<jkGarage+.48&&c>lotCorner[1]-.48&&c<48.75)
    return basilicaFrame.world(a,jkSouth(a)+1.476)
}
export function eastPavement(x:number,z:number){
  const [u,v]=gardenWall.local(x,z)
  // Include the rounded landing at the turn between the two paths.
  if(u>=-.51&&u<=frontPath+.12&&v>=.52&&v<gateCurb)return true
  const [a,c]=basilicaFrame.local(x,z)
  if(a>123.556&&a<164.2&&c>lowerCurb(a)&&c<36.716)return true
  if(c>36.27&&c<62.47&&a>seteCurb(c)&&a<124.462-(c-38)*.056)return true
  if(a>94.93&&a<166.8&&c>22.424+Math.max(0,(a-112)*.041)&&c<northCurb(a))return true
  if(a>113.59&&a<114.27&&c>=36.8&&c<55)return true
  if(a>=74.34&&a<113.59&&c>=jkSouth(a)&&c<=36.262)return true
  return a>=lotCorner[0]-2.517&&a<113.59&&c>=jkSouth(a)&&c<=lotCorner[1]-.51
}

// Public gardens and pavements, aligned with the entrance sides.
export const approaches={
  imaculada:frontage([804.51,269.97],[773.14,309.08],0),
  chapel:frontage([773.14,309.08],[742.81,325.27],0),
  pronto:frontage([894.09,208.72],[882.75,217.53],0),
  ubs:frontage([-879.46,1622.23],[-894.92,1607.63],0),
  bolivar:frontage([7.97,194.70],[7.15,204.75],0),
  celso:frontage([280.56,897.59],[287.46,943.22],0)
}
export function atDoor(frame:ReturnType<typeof frontage>,x:number,z:number){
  return frontage(frame.world(x-1,z),frame.world(x+1,z),0)
}
const laneX=-halfNave-incline.width/2,flightZ=stairDoor+stair.offset
export const basilicaEntries=[
  {name:rampName,translateLabel:true,square:'Rua Uberaba · Praça do Santuário',
    at:basilicaFrame.world(laneX,16.637),entry:basilicaFrame.world(laneX,rampDoor),
    spawn:basilicaFrame.world(laneX,23.847),pitch:.091},
  {name:stairName,translateLabel:true,square:'Rua Uberaba · Praça do Santuário',
    at:basilicaFrame.world(-12.886,stairDoor),entry:basilicaFrame.world(-11.6,flightZ),
    spawn:basilicaFrame.world(-17.934,flightZ),pitch:.143}
]
// The diagonal and eastern approaches start at their northern ends.
export const squareEdges={
  park:frontage([40.35,-768.73],[squareJunction[0]/100,squareJunction[1]/100],0,0),
  nave:frontage([88.73,-796.3],[104.3,-715.47],0,0),
  rear:frontage([23.74,-788.68],[88.73,-796.3],0,0)
}
// The open roof in IBGE sector 187 sits in front of Rua Uberaba.
export const altarFrame=frontage([56.738,-773.383],[77.027,-775.777],6.021)
export const plazaViews=[
  {name:platformName,square:'Praça São Geraldo',translateLabel:true,
    at:altarFrame.world(0,-4.533),entry:altarFrame.world(0,deck.lip+.857),
    spawn:altarFrame.world(-2.105,24.557),look:altarFrame.world(0,-3.74),pitch:.177},
  {name:plazaRamp,square:'Praça São Geraldo',translateLabel:true,
    at:altarFrame.world(lane,deck.start),entry:altarFrame.world(lane,-4.246),
    spawn:altarFrame.world(lane,deck.start+3.523),pitch:.079},
  {name:'Pergolado da praça',square:'Praça Voluntários da Pátria',translateLabel:true,
    at:squareEdges.park.world(arcade.x,arcade.front),entry:squareEdges.park.world(arcade.x,arcade.front+1.59),
    spawn:squareEdges.park.world(arcade.x,10.113),pitch:.067},
  {name:'Árvore de raízes aéreas',square:'Praça Voluntários da Pátria',translateLabel:true,
    at:squareEdges.park.world(oldTree.x,oldTree.z),look:squareEdges.park.world(oldTree.x,oldTree.z),
    entry:squareEdges.park.world(oldTree.x+2.72,oldTree.z),spawn:squareEdges.park.world(35.386,11.36),pitch:.248},
  {name:'Esquina da JK',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(22.946,36.117),entry:basilicaFrame.world(19.84,34.946),
    spawn:basilicaFrame.world(42.147,34.946),pitch:.041},
  {name:'Número 20 da JK',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(58.214,36.117),entry:basilicaFrame.world(58.214,35.126),
    spawn:basilicaFrame.world(58.214,21.89),pitch:.239},
  {name:'Abrigo da Praça Voluntários',square:'Praça Voluntários da Pátria',translateLabel:true,
    at:gardenWall.world(30.964,6.648),entry:gardenWall.world(30.964,3.145),
    spawn:gardenWall.world(1.548,3.145),pitch:.034},
  {name:'Varandas da JK',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(94.995,36.693),entry:basilicaFrame.world(95.922,35.51),
    spawn:basilicaFrame.world(95.922,22.953),pitch:.147},
  {name:'Jardim da Sete de Setembro',square:'Rua Sete de Setembro',translateLabel:true,
    at:basilicaFrame.world(113.264,38.395),entry:basilicaFrame.world(113.887,44.873),
    spawn:basilicaFrame.world(122.857,37.874),pitch:.105},
  {name:'Casa das grades da JK',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(105.28,22.031),entry:basilicaFrame.world(105.28,22.951),
    spawn:basilicaFrame.world(105.28,35.46),pitch:.121},
  {name:'Sacadas do 123',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(151.846,23.444),entry:basilicaFrame.world(151.846,24.542),
    spawn:basilicaFrame.world(151.846,36.166),pitch:.343},
  {name:'Travessia da Avenida JK',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(22.315,27.547),entry:basilicaFrame.world(22.315,21.29),
    spawn:basilicaFrame.world(22.315,34.194),pitch:.244},
  {name:'Ponto de ônibus da Basílica',square:'Avenida Juscelino Kubitschek',translateLabel:true,
    at:basilicaFrame.world(shelter.x,shelter.z),entry:basilicaFrame.world(shelter.x,22.146),
    spawn:basilicaFrame.world(49.058,34.386),look:basilicaFrame.world(24.058,10.885),pitch:.209},
  {name:'Jardim da Basílica',square:'Praça São Geraldo',translateLabel:true,
    at:squareEdges.nave.world(35.115,-5.436),entry:squareEdges.nave.world(35.115,-3.985),
    spawn:squareEdges.nave.world(34.961,1.243),pitch:.307},
  {name:'Pátio da Secretaria',square:'Praça São Geraldo',translateLabel:true,
    at:squareEdges.nave.world(15.687,-7.401),entry:squareEdges.nave.world(15.687,-7.401),
    spawn:squareEdges.nave.world(15.687,1.418),pitch:.136},
  {name:'Casa dos Idosos',square:'Rua Uberaba, 39 · Praça São Geraldo',
    at:squareEdges.rear.world(39.27,-6.382),entry:squareEdges.rear.world(39.27,-3.47),
    spawn:squareEdges.rear.world(39.27,1.147),look:squareEdges.rear.world(40.177,-6.382),pitch:.238}
]
// Each wing is [centre x, centre z, width, depth, eaves, yaw] in church
// coordinates. The attached eastern house follows Open Buildings row 9251.
// Outer projection of OSM w550186474, retained at ground level.
export const eastBay:Pair=[12.94,-12.23]
export const conventWings=[
  [1.5,-24.71,17.86,7.36,8.86,.019],
  [14.62,-25.08,9.46,7.62,7.82,-.052],
  [24.93,-13.25,12.23,31.38,8.03,-.052],
  [24.23,-33.25,7.78,9.22,7.84,-.052],
  [17.48,-15.02,3.86,12.18,7.82,-.052]
]
// Kiosk behind the sacristy. The small white door opens onto the
// Travessa. Preserve a straight walk from the gap in the taxi rank.
export const taxiBooth=frontage([164.114,-258.02],[165.936,-258.116],.839)
export const taxiView={
  name:'Ponto de Táxi da Matriz',square:'Travessa da Praça Tiradentes',
  entry:taxiBooth.world(0,.216),at:taxiBooth.world(0,0),spawn:taxiBooth.world(0,7.615),pitch:.061
}
export function inBooth(x:number,z:number){
  if(x<163.85||x>166.16||z< -259.732||z> -257.91)return false
  const [u,v]=taxiBooth.local(x,z)
  return Math.abs(u)<.792&&Math.abs(v)<.844
}
// The twin towers are on the north edge of w261098605. Left to right
// from the square is east to west, with the chancel toward City Hall.
export const matrizFrame=frontage([180.13,-310.69],[161.38,-309.67],21)
// Put the pin on the flight and the visitor on the pavement in front.
export const matrizEntries=stairsAtMatriz.map(({name,door:{v},side,count})=>({
  name,translateLabel:true,square:side>0?'Avenida Dom Pedro II · Praça Tiradentes':'Praça Tiradentes',
  at:matrizFrame.world(side*10.62,v),entry:matrizFrame.world(side*9.07,v),
  look:matrizFrame.world(0,v),spawn:matrizFrame.world(side*(side>0?14.507:13.447),v),pitch:count*.018
}))
// OSM w550312351 includes the open southern end of the plot. Microsoft
// roof 14884 (projected centimetres) locates the six corners of the offices.
export const hallRoof:Pair[]=[
  [11970,-26262],[12109,-28230],[13646,-28123],[13659,-28309],[14346,-28261],[14194,-26107]
]
const corner=(i:number):Pair=>[hallRoof[i][0]/100,hallRoof[i][1]/100]
export const hallFrame=frontage(corner(5),corner(4),0)
export const hallEntrance=hallFrame.world(-2.55,.98)
export const cinemaFrame=frontage([113.54,-22.74],[110.69,7.53],0) // w558565161
// Fit the supplied 26.4 m study between the two mapped frontage corners.
export const cinemaScale=Math.hypot(113.54-110.69,7.53+22.74)/26.4
// Museum + adjoining library; align the public passage with handoff stop 0.
export const stationFrame=frontage([-16.61,452.83],[-17.47,387.84],7.4,(452.83-397.39)/(452.83-387.84))
export const stationEnds=[-55.5,40.5]
// Open Buildings row 28416, in park w261098117. From the avenue the
// stairs face the viewer. Align them with the cross path, looking west.
export const coretoCentre:Pair=[186.97,-339.06]
export const coretoName='Coreto da Praça Tiradentes'
const [cx,cz]=coretoCentre
export const coretoFrame=frontage([cx+.05,cz-1],[cx-.05,cz+1],0)
// Clear deck to its moulded edge. Dimensions are visual estimates,
// independent of the larger cantilever visible in plan.
export const coretoDeck={apothem:2.45,rise:2.04,run:3.48,steps:12}
export const waterTower:Pair=[85.23,564.045] // w758752202
export const tibiraTank:Pair=[164.505,1200.97] // w758756091
export const tibiraTower:Pair=[166.32,1183.54]
export const pumpHouse:Pair=[164.86,1190.94]
export const reservoirRoofs=new Set([9754,17404,12273])
export const reservoirs=[
  {name:'Caixa d’Água da Copasa',square:'Avenida Antônio Olinto, 297',at:waterTower,look:waterTower,entry:[71,557.4],spawn:[55.3,548.2],pitch:.27},
  {name:'Reservatórios do Tibira',square:'Rua Lino de Oliveira',at:tibiraTank,look:[165,1192],entry:[153.77,1195.9],spawn:[141.8,1205.1],pitch:.382}
] satisfies (Viewpoint & {at:Pair,square:string})[]
// C4, OSM w261412063. The João Evangelista frontage is the north edge.
export const palmsFrame=frontage([218.73,704.49],[110.68,719.47],0)
export const palmsRoofs=new Set([2406,4545,8612,13603])
export const palmsGate=-21
export const palmsStop={name:'Cemitério das Palmeiras',square:'Rua João Evangelista, 120',
  at:palmsFrame.world(palmsGate,0),spawn:palmsFrame.world(palmsGate,22),
  entry:palmsFrame.world(palmsGate,-3),pitch:.158}
export const palmsRow=[-49,-39,-29,-14,-4,6,16,26,36,46].map(x=>palmsFrame.world(x,3.35))
// OSM nodes 5315163990–92 by the exercise area on the east carriageway.
export const cashews:Pair[]=[[309.72,1093.28],[307.45,1080.63],[304.34,1067.7]]
export const fountainCentre:Pair=[38.1,-7.8] // basin w550181555
// The OSM archive polygon includes the garden. Locate the gabled house and
// the annex separately using building records 11838, 5525 and 8084.
export const archiveCentre:Pair=[.37,473.82]
export const archiveFrame=frontage([-4.23,477.52],[4.97,477.52],0)
export const archiveName='Acervo Municipal Newton Corrêa'
export const sportsCentre:Pair=[139.86,626.14]
export const gymCentre:Pair=[93,665.5]

// Front edge in local metres. The school and hotel corners follow the
// clipped roof. The club edge spans the recessed court of its shared roof.
// The avenue runs along the east wall. The open veranda and teaching
// room are reached through the gate, on edge 5 overlooking the south yard.
export const liceuFrame=frontage([137.28,-433.11],[149.15,-433.39],0)
export const liceuDoor=3.1
// Corner of roof 2408. The covered walk and its columns run parallel
// to the long edge on Rua Raimunda Souza Marques. The avenue face is
// oblique by just over six degrees, at (18.26, 2) in this frame.
export const hotelFrame=frontage([151.35,-378.67],[150,-416.06],0,0)
export const hotelAisle=7.18,hotelDepth=24.84
export const facades=[
  {id:13816,name:'Curvelo Clube',square:'Praça Benedito Valadares, 235',
   frame:frontage([10.41,-19.27],[10.88,-34.18],0),spawn:[29,-24.35],door:[-2.21,3.91],pitch:.074},
  {id:8272,name:'Escola Municipal Dr. Viriato Diniz Mascarenhas',square:'Praça Cesário Alvim, 271',
   frame:frontage([-8.68,-614.25],[-1.45,-632.10],0),spawn:[16,-616],door:[11.15,1.05],pitch:.10},
  {id:2329,name:'Antigo Liceu Mineiro',square:'Avenida Dom Pedro II, 651',
   frame:liceuFrame,spawn:liceuFrame.world(2.44,9.55),door:[liceuDoor,3.12],pitch:.322},
  {id:2408,name:'Hotel Bandeirante',square:'Avenida Dom Pedro II, 615',
   frame:hotelFrame,spawn:hotelFrame.world(hotelAisle,10.8),door:[hotelAisle,-hotelDepth+.41],pitch:.192},
] satisfies {id:number,name:string,square:string,frame:ReturnType<typeof frontage>,spawn:Pair,door:Pair,pitch:number}[]

// Microsoft edge endpoints in the same order as blocks.json, seen from
// the public street. The larger OSM rings sometimes include the forecourt.
export const parishes=[
  {kind:'imaculada',roof:5269,edge:1,way:'w550185771',name:'Igreja Imaculada Conceição',
   square:'Avenida dos Timbiras',frame:frontage([305.94,695.55],[291.46,706.34],0),
   width:18,depth:37.1,eaves:8.1,rise:2.55,setback:31.7,pitch:.247,apron:19.4},
  {kind:'sagrada',roof:3675,edge:3,way:'w758756080',name:'Matriz Sagrada Família',
   square:'Avenida Deputado Renato Azeredo, 360',frame:frontage([-834.59,1319.71],[-851.96,1318.98],0),
   width:17.38,depth:35.35,eaves:6.5,rise:1.65,setback:24.3,pitch:.287,apron:15.3},
  {kind:'isa',roof:4984,edge:4,way:'w758756083',name:'Capela do ISA',
   square:'Rua Coronel Canabrava',frame:frontage([426.98,-507.23],[412.27,-507.37],0),
   width:14.71,depth:38.41,eaves:9.46,rise:4.23,setback:20.6,pitch:.243,apron:6.8},
  {kind:'rosario',roof:17282,edge:4,way:'w550292264',name:'Capela Nossa Senhora do Rosário',
   square:'Rua Fênix · Reconstrução aproximada',frame:frontage([737.39,1602.64],[726.4,1611.6],0),
   width:14.16,depth:25.6,eaves:7.7,rise:3.12,setback:19.35,pitch:.24,apron:7.8}
] as const
export type Parish=typeof parishes[number]

// Rectangular worship halls on measured roof edges. Their street signs
// and map destinations belong only to today's town.
export const chapels=[
  {roof:1467,edge:0,name:'Igreja Pentecostal Casa de Deus',square:'Avenida Milton Joaquim Diniz, 511',
   frame:frontage([754.32,-1369.92],[757.91,-1379.72],0),width:10.44,depth:23.53,
   door:0,height:6.52,setback:11.6,pitch:.223},
  {roof:9757,edge:1,name:'Igreja El Shadday',square:'Avenida Integração',
   frame:frontage([-10.48,732],[-10.93,740.13],0),width:8.14,depth:23.4,
   door:-.56,height:4.38,setback:10.5,pitch:.123},
  {roof:2720,edge:1,name:'Assembleia de Deus',square:'Avenida Integração',
   frame:frontage([-5.79,903.42],[-6.34,921.51],0),width:18.1,depth:20.92,
   door:-2.5,height:4.72,setback:12.7,pitch:.108}
] as const
export type Chapel=typeof chapels[number]
export const chapelViews=chapels.map(({frame,depth,door,setback,pitch,name,square})=>({
  name,square,at:frame.world(0,-depth*.45),spawn:frame.world(door,setback),
  look:frame.world(door,0),entry:frame.world(door,.47),pitch
}))

export const market={name:'Mercado Municipal',square:'Rua Barão do Rio Branco',roof:17523,
  frame:frontage([-303.63,-125.84],[-366.05,-128.41],0),width:62.47,depth:22.91,setback:16.4,pitch:.126}
export const multiuso={name:'Antigo Matadouro · Espaço Multiuso',square:'Rua Santo Antônio da Estrada, 310 · Reconstrução aproximada',
  roof:17792,frame:frontage([52.83,-1070.68],[62.61,-1067.62],0),width:10.25,depth:14.23,setback:14.5,pitch:.137}
export const amalia={name:'Escola Municipal Maria Amália',square:'Av. Dr. Dalton Moreira Canabrava, 268',
  roof:15410,frame:frontage([-1042.95,235.99],[-1007.48,217.89],0),width:39.82,depth:16.2,setback:17.65,pitch:.099}
export const lakeName='Lago Sanitária'
export const chimneyCentre:Pair=[-26.51,1259.14] // OSM n5315212080
export const chimneyName='Chaminé da Antiga Fábrica de Óleo'
export const districtHalls=[market,multiuso,amalia]

export const modelRoofs=new Set([...reservoirRoofs,...palmsRoofs,...districtHalls.map(h=>h.roof),11838,5525,8084,13714,5992,...parishes.map(p=>p.roof),...chapels.map(p=>p.roof),...facades.map(p=>p.id)])

// Protected modelling space for the mapped buildings near the south end
// of the walk. Bounds are centre and half-extents, not the rendered outlines.
export const neighbours=[
  {id:'w1535960596',bounds:[118,384,32,15],floors:1,front:2,trim:0x1a5a7d,spawn:[59,374] as Pair,pitch:.065},
  {id:'w1535960597',bounds:[108,426,26,14],floors:4,front:2,trim:0x497271,spawn:[62.8,421] as Pair,pitch:.19},
  {id:'w491352729',bounds:[277,637,41,25],floors:1,front:14,trim:0x386b71,spawn:[252,676] as Pair,pitch:.069}
]

export function lotFront(atlas:Streets,lot:typeof neighbours[number]){
  const [,name,ring]=atlas.sites.find(([id])=>id===lot.id)!
  const point=(i:number):Pair=>[ring[i][0]/100,ring[i][1]/100]
  const frame=frontage(point(lot.front+1),point(lot.front),0)
  return {name,ring,frame,entry:frame.world(0,1.4)}
}

export const sportsName='Centro Esportivo Municipal Prefeito Paulo Dayrell'
// The two club pitches have mapped corners inside the grounds. At the
// municipal stadium only the perimeter is available, so we fit a playing
// surface to its long axis. Keep that estimate out of the published atlas.
export function stadiums(atlas:Streets){
  return [
    {id:'w509884215',field:'w341330789',name:'Estádio Paulo Salvo Filho',square:'Praça Antônio Gabriel Diniz Júnior',side:1,trim:0xb32728},
    {id:'w509884216',field:'w130159493',name:'Estádio Amin Tanure',square:'Jardim América',side:-1,trim:0x323635},
    {id:'w510224877',field:null,name:'Estádio Municipal Othon Lynch Bezerra de Mello',square:'Curvelo · Minas Gerais',side:1,trim:0x285877}
  ].map(lot=>{
    const corners=atlas.plots.find(([id])=>id===(lot.field??lot.id))![2].slice(0,4)
    const span=(i:number)=>Math.hypot(corners[i][0]-corners[i+1][0],corners[i][1]-corners[i+1][1])/100
    if(span(0)>span(1))corners.push(corners.shift()!)
    const [[x,z],[u,v]]=corners
    const frame=frontage([x/100,z/100],[u/100,v/100],-span(1)/2)
    const w=Math.min(70,span(0)-2),d=Math.min(105,span(1)-3)
    const edge=-lot.side*w/2
    const view={
      name:lot.name,square:lot.square,at:frame.world(0,0),entry:frame.world(edge,0),
      spawn:frame.world(edge-lot.side*4,18),look:frame.world(0,-12),pitch:.032
    }
    const stand=frame.world(lot.side*(w/2+8.7),0)
    return {...lot,frame,w,d,view,stand}
  })
}

// Sample the mapped rows at regular intervals, independent of streamed
// terrain cells. The source line does not locate individual trunks.
export function rowTrees(atlas:Streets){
  const trees:Pair[]=[]
  for(const line of atlas.treeRows){
    let at=.5
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[u,v]=line[i]
      const len=Math.hypot(u-x,v-z)/100
      for(;at<len;at+=9)trees.push([(x+(u-x)*at/len)/100,(z+(v-z)*at/len)/100])
      at-=len
    }
  }
  return trees
}

// Public OpenStreetMap nodes, matched by street and number to CNEFE.
// Project each point onto its street edge, then select the nearest shop bay.
// See SOURCES.md for the dates, approximate placement and ODbL attribution.
export const bayCount=(width:number,shed=false)=>Math.max(1,Math.min(10,Math.round(width/(shed?6:8))))
export const paneCount=(width:number)=>Math.max(2,Math.round(width/1.42))
function storefront(roof:number,edge:number,a:Pair,b:Pair,point:Pair,setback=12.8){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
  const count=bayCount(len),along=((point[0]-a[0])*dx+(point[1]-a[1])*dz)/(len*len)
  const bay=Math.max(0,Math.min(count-1,Math.floor(along*count)))
  const frame=frontage(a,b,0,(bay+.5)/count)
  const span=len/count,door=span/(2*paneCount(span))-span/2
  const at=frame.world(0,0)
  return {roof,edge,bay,at,look:at,spawn:frame.world(0,setback),entry:frame.world(door,1.3),pitch:.079}
}
// The marker at 835 refers to an entrance between roofs. Treating it as
// a regular bay attached it to the neighbouring police building.
export const gallery=frontage([138.83,-616.31],[139.74,-619.29],0)
export const stores=[
  {node:13755104895,name:'Don Ratón',square:'Avenida Dom Pedro II, 835',trim:0xf8f2e8,
   roof:null,edge:null,bay:null,at:gallery.world(0,0),look:gallery.world(0,0),
   spawn:[149.84,-617.66] as Pair,entry:gallery.world(0,1.24),pitch:.082},
  {node:13993197569,name:'Sacolão ABC',square:'Avenida Dom Pedro II, 14',trim:0x236348,
   ...storefront(13606,3,[100.55,188.91],[99.88,212.51],[100.86,210.24],20.5)},
  {node:13993228956,name:'Mega Lanches',square:'Rua Visconde de Ouro Preto, 55',trim:0x963916,
   ...storefront(18199,3,[-13.26,266.27],[-14.03,251.18],[-13.55,257.96])},
  {node:13993197563,name:'Specially Pizzaria',square:'Avenida Antônio Olinto, 229',trim:0x582636,
   ...storefront(14485,10,[79.18,461.16],[78.48,488.70],[82.34,464.81],17.4)}
] as const
export type Store=typeof stores[number]
export const shopByRoof=new Map<number,Store>(stores.filter(s=>s.roof!==null).map(s=>[s.roof,s]))

// The two door centres fall on the window spacing of their respective wings.
export const stationRooms=[
  {name:'Biblioteca Pública Infantil',x:3+7.5*37.5/11},
  {name:'Museu da Cidade',x:-8.25}
]
export const squareName='Praça Voluntários da Pátria'
export function streetFrame(id:number,edge:number){
  const row=avenueRoofs.find(r=>r[2]===id)!
  const points=outline(row),a=points[edge],b=points[(edge+1)%points.length]
  return {width:a.distanceTo(b),frame:frontage(a.toArray(),b.toArray(),0)}
}

// Keep one polygon for each roof, even where several shops share it.
// Offsets run from the left corner as seen from the street. Reuse them
// for the walls, labels, independent counters and map arrivals.
function shopRow(roof:number,edge:number,bays:[string,number,string?][]){
  const {width,frame}=streetFrame(roof,edge)
  let left=-width/2
  return bays.map(([name,span,number],i)=>{
    const right=i===bays.length-1?width/2:left+span
    const unit={roof,edge,name,square:'Avenida Dom Pedro II'+(number?', '+number:''),
      origin:(left+right)/2,width:right-left,frame:frontage(frame.world(left,0),frame.world(right,0),0)}
    left=right
    return unit
  })
}
export const sharedShops=[
  ...shopRow(-7344,0,[['Hortifruti Central',5.068],['Bom Paladar',0,'689']]),
  ...shopRow(-1441,0,[['Ponto do Açaí',3.842],['Casa de Carnes Rocha',4.87,'675'],['Mais Celular',0]]),
  ...shopRow(11921,0,[['Sítios e Quintais',5.631,'662'],['Atacadão do Brás',0,'650']])
]
// Faces which open onto the square. Measures are in metres, with
// offsets along the actual edge and distances perpendicular to it.
export const tradicao={roof:16932,edge:1,name:'Restaurante Tradição',square:'Avenida Dom Pedro II',
  offset:0,width:1.449,depth:7.201,clearance:3.294,floor:.179,setback:10.552,pitch:.194}
// In a full-width shop the glass can extend well past the way in.
// Optional door = [centre relative to room, clear opening] in metres.
// A pair of open aisles shares a counter. The first is the map approach.
export const squareShops:(typeof tradicao & {door?:Pair,aisles?:Pair})[]=[
  {roof:11256,edge:0,name:'Sucos & Salgados São Geraldo',square:'Avenida Juscelino Kubitschek, 97',
    offset:.609,width:10.09,depth:4.838,clearance:2.734,floor:.108,setback:13.236,pitch:.117,aisles:[2.621,-1.541]},
  {roof:4731,edge:0,name:'Churrasquinho JK',square:'Avenida Juscelino Kubitschek, 107',
    offset:.818,width:4.006,depth:4.993,clearance:2.264,floor:.132,setback:12.356,pitch:.117,door:[0,1.426]},
  {roof:16663,edge:3,name:'Secretaria e Loja da Basílica',square:'Praça São Geraldo',
    offset:0,width:6.041,depth:5.975,clearance:2.804,floor:0.184,setback:9.239,pitch:0.229,aisles:[1.509,-1.509]},
  {roof:1214,edge:2,name:'RC Agro Pet Center',square:'Rua Uberaba, 1 · Rua Juvenal Gonzaga, 132',
    offset:0,width:8.062,depth:5.391,clearance:2.585,floor:0.097,setback:5.454,pitch:0.065,door:[1.91,1.423]},
  {roof:214,edge:5,name:'Núcleo de Medicina',square:'Rua Uberaba, 21',
    offset:0,width:5.85,depth:5.726,clearance:2.961,floor:0.121,setback:9.41,pitch:0.166,door:[-0.913,1.675]},
  {roof:5619,edge:1,name:'Protege JP',square:'Rua Uberaba, 49',
    offset:-3.271,width:7.411,depth:8.31,clearance:2.994,floor:0.112,setback:7.527,pitch:0.181,aisles:[2.534,-0.967]},
  {roof:740,edge:4,name:'Cooperativa Dedo de Gente',square:'Rua Uberaba, 65',
    offset:0,width:8.42,depth:6.932,clearance:2.771,floor:0.354,setback:5.317,pitch:0.037,door:[0.411,1.212]},
  {roof:-19436,edge:0,name:'A Ideal Modas',square:'Avenida Dom Pedro II, 400',
    offset:0,width:13.342,depth:10.423,clearance:3.124,floor:0.132,setback:10.747,pitch:0.169,aisles:[4.442,-3.111]},
  {roof:-19436,edge:1,name:'Drogaria Cristina',square:'Avenida Dom Pedro II, 394',
    offset:0,width:12.134,depth:11.303,clearance:3.168,floor:0.157,setback:11.141,pitch:0.146,aisles:[1.832,-1.389]},
  {roof:14683,edge:0,name:'Monfarma',square:'Avenida Dom Pedro II, 405',
    offset:0,width:9.12,depth:6.457,clearance:3.045,floor:0.094,setback:8.047,pitch:0.128,door:[-1.69,2.719]},
  {roof:14683,edge:3,name:'Mega Beef Frigorífico',square:'Rua Joaquim Felício, 13',
    offset:0,width:18.624,depth:7.722,clearance:3.311,floor:0.122,setback:10.263,pitch:0.229,aisles:[2.317,-2.317]},
  {roof:10040,edge:0,name:'Hotel Chalé Centro',square:'Rua Joaquim Felício, 35',
    offset:0,width:2.766,depth:8.194,clearance:2.863,floor:0.141,setback:8.329,pitch:0.358},
  {roof:10040,edge:1,name:'Cabocla Modas',square:'Rua Joaquim Felício, 35 A',
    offset:0,width:8.731,depth:7.33,clearance:2.746,floor:0.091,setback:11.603,pitch:0.181},
  {roof:-10189,edge:1,name:'Passo Certo Calçados',square:'Avenida Dom Pedro II, 399',
    offset:0,width:8.48,depth:4.737,clearance:2.824,floor:0.129,setback:8.81,pitch:0.139,aisles:[2.566,-2.566]},
  {roof:14017,edge:1,name:'H Fashion',square:'Rua Joaquim Felício, 35',
    offset:0,width:4.717,depth:6.998,clearance:2.913,floor:0.109,setback:8.883,pitch:0.14,door:[0,1.533]},
  {roof:-12339,edge:0,name:'BSW Calçados',square:'Rua Joaquim Felício, 55',
    offset:0,width:5.212,depth:6.034,clearance:3.047,floor:0.107,setback:8.597,pitch:0.235,door:[-1.228,1.917]},
  {roof:-28042,edge:0,name:'Triska',square:'Rua Joaquim Felício, 18',
    offset:0,width:4.266,depth:5.196,clearance:2.811,floor:0.106,setback:6.841,pitch:0.214,door:[0.83,1.713]},
  {roof:-28042,edge:1,name:'Kase',square:'Rua Joaquim Felício, 18',
    offset:0,width:4.51,depth:5.716,clearance:2.812,floor:0.135,setback:7.981,pitch:0.201},
  {roof:-28042,edge:2,name:'help!',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.911,depth:5.48,clearance:2.641,floor:0.169,setback:7.196,pitch:0.243,door:[0.412,1.698]},
  {roof:-28042,edge:3,name:'Edifício Geraldo Diniz',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.269,depth:6.721,clearance:3.12,floor:0.164,setback:8.653,pitch:0.272},
  {roof:-28042,edge:4,name:'Ellen Modinha',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.632,depth:5.349,clearance:2.819,floor:0.117,setback:6.193,pitch:0.248,door:[0,1.36]},
  {roof:-28042,edge:5,name:'Corlaite',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.702,depth:5.118,clearance:2.797,floor:0.108,setback:6.974,pitch:0.148,door:[0.736,1.497]},
  {roof:-28042,edge:7,name:'Rabello Calçados',square:'Avenida Dom Pedro II, 429',
    offset:0,width:4.302,depth:6.18,clearance:2.827,floor:0.197,setback:9.781,pitch:0.254,door:[0,2.97]},
  {roof:-28042,edge:9,name:'Tecno Loja Outlet',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.399,depth:4.887,clearance:2.61,floor:0.104,setback:6.663,pitch:0.166},
  {roof:-28042,edge:10,name:'Vitrine do Jeans',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.715,depth:5.697,clearance:2.738,floor:0.125,setback:3.184,pitch:0.102,door:[0.215,1.63]},
  {roof:-28042,edge:11,name:'Ed. Geraldo Diniz · Irineu',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.237,depth:6.22,clearance:3.121,floor:0.108,setback:3.81,pitch:0.161},
  {roof:-28042,edge:12,name:'Agibank',square:'Rua Joaquim Felício, 18',
    offset:0,width:3.589,depth:5.473,clearance:2.677,floor:0.112,setback:3.411,pitch:0.136,door:[0,1.736]},
  {roof:-22658,edge:0,name:'Pernambucanas',square:'Avenida Dom Pedro II, 436',
    offset:0,width:10.564,depth:9.757,clearance:2.845,floor:0.129,setback:7.618,pitch:0.209,aisles:[1.236,-2.292]},
  {roof:-22504,edge:0,name:'Santander',square:'Avenida Dom Pedro II, 424',
    offset:0,width:12.292,depth:7.494,clearance:2.744,floor:0.123,setback:8.086,pitch:0.188,door:[4.211,2.82]},
  {roof:-22504,edge:1,name:'Preciosa',square:'Avenida Dom Pedro II, 420',
    offset:0,width:5.881,depth:8.457,clearance:2.697,floor:0.09,setback:7.622,pitch:0.156,aisles:[1.348,-1.263]},
  {roof:-3684,edge:1,name:'Contabilidade Caldeira',square:'Rua Sica Pio Fernandes, 16',
    offset:0,width:1.768,depth:4.843,clearance:2.724,floor:0.102,setback:6.363,pitch:0.257},
  {roof:-11100,edge:2,name:'Casas Bahia',square:'Avenida Dom Pedro II, 446',
    offset:0,width:5.876,depth:14.62,clearance:3.102,floor:0.432,setback:7.321,pitch:0.249},
  {roof:-11100,edge:3,name:'Hospital do Dente',square:'Avenida Dom Pedro II, 446 · andar superior',
    offset:0,width:1.63,depth:8.426,clearance:5.972,floor:0.134,setback:7.761,pitch:0.18},
  {roof:944,edge:0,name:'Central Imagem',square:'Rua Sica Pio Fernandes, 53',
    offset:2.622,width:3.439,depth:5.15,clearance:2.794,floor:0.104,setback:6.412,pitch:0.221,door:[-0.592,1.576]},
  {roof:17403,edge:0,name:'Lojas Americanas',square:'Praça Tiradentes, 484',
    offset:-2.53,width:6.766,depth:8.812,clearance:2.974,floor:0.073,setback:6.596,pitch:0.246,aisles:[1.613,-1.509]},
  {roof:17403,edge:1,name:'TIM',square:'Praça Tiradentes, 478',
    offset:0.168,width:3.2,depth:5.97,clearance:2.701,floor:0.112,setback:6.764,pitch:0.13,door:[0.611,1.328]},
  {roof:-6634,edge:1,name:'Vamos Sorrir',square:'Praça Tiradentes, 470',
    offset:0.025,width:2.67,depth:5.113,clearance:2.52,floor:0.097,setback:7.923,pitch:0.251},
  {roof:-6634,edge:3,name:'Clínica Santo Antônio',square:'Rua Sica Pio Fernandes, 27',
    offset:-1.593,width:1.899,depth:4.697,clearance:2.519,floor:0.105,setback:5.942,pitch:0.216},
  {roof:9388,edge:0,name:'Doce & Cia',square:'Praça Tiradentes, 540',
    offset:0,width:5.361,depth:7.189,clearance:2.774,floor:0.087,setback:6.697,pitch:0.147,door:[0.024,1.996]},
  {roof:9390,edge:0,name:'Auto Escola Santa Helena',square:'Praça Tiradentes, 534',
    offset:0.42,width:2.961,depth:4.633,clearance:2.756,floor:0.125,setback:7.301,pitch:0.119},
  {roof:9390,edge:1,name:'Bela Gula',square:'Praça Tiradentes, 524',
    offset:-0.025,width:2.907,depth:5.607,clearance:2.569,floor:0.157,setback:6.533,pitch:0.123},
  {roof:9390,edge:2,name:'LR Celular & Acessórios',square:'Praça Tiradentes, 522',
    offset:0.211,width:2.532,depth:5.075,clearance:2.631,floor:0.112,setback:6.022,pitch:0.164},
  {roof:10381,edge:0,name:'Secretaria de Estado de Fazenda',square:'Praça Tiradentes, 510',
    offset:-1.27,width:3.38,depth:6.125,clearance:2.951,floor:0.108,setback:10.53,pitch:0.193,door:[0,1.677]},
  {roof:-28526,edge:0,name:'Rede Albatroz',square:'Praça Tiradentes, 548 · Loja 01',
    offset:0,width:7.323,depth:7.712,clearance:3.173,floor:0.082,setback:6.384,pitch:0.269,door:[0.058,2.174]},
  {roof:-28526,edge:1,name:'Sicoob União Central',square:'Praça Tiradentes, 548 · Loja 02',
    offset:0,width:7.303,depth:5.919,clearance:3.128,floor:0.099,setback:6.764,pitch:0.207,door:[-0.902,1.883]},
  {roof:-28526,edge:2,name:'Edifício Santo Antônio',square:'Praça Tiradentes, 546',
    offset:0,width:1.754,depth:5.126,clearance:2.578,floor:0.112,setback:7.43,pitch:0.346},
  {roof:-28431,edge:0,name:'Bradesco',square:'Praça Tiradentes, 568',
    offset:0,width:7.391,depth:5.15,clearance:2.628,floor:0.107,setback:7.395,pitch:0.194,door:[-1.592,1.519]},
  {roof:-28431,edge:2,name:'Lojas Carvalho',square:'Praça Tiradentes, 568',
    offset:0,width:8.038,depth:6.84,clearance:3.043,floor:0.094,setback:6.832,pitch:0.225,door:[1.084,1.798]},
  {roof:15262,edge:1,name:'Pastelaria Oriental',square:'Avenida Dom Pedro II, 525',
    offset:0,width:3.768,depth:6.381,clearance:3.014,floor:0.057,setback:8.015,pitch:0.146},
  {roof:15262,edge:2,name:'Galeria Grão Mogol',square:'Avenida Dom Pedro II, 529',
    offset:0,width:2.284,depth:10.986,clearance:2.516,floor:0.068,setback:7.878,pitch:0.082},
  {roof:15262,edge:3,name:'Loja Yan',square:'Avenida Dom Pedro II, 533',
    offset:0.007,width:3.615,depth:6.86,clearance:3.046,floor:0.074,setback:7.215,pitch:0.134},
  {roof:15262,edge:4,name:'Creditiva',square:'Avenida Dom Pedro II, 535',
    offset:-0.168,width:1.827,depth:4.915,clearance:2.528,floor:0.071,setback:6.968,pitch:0.143},
  {roof:17789,edge:0,name:'Gerência de Recursos Humanos',square:'Praça Tiradentes, 541',
    offset:-2.587,width:1.831,depth:4.216,clearance:2.682,floor:0.114,setback:7.338,pitch:0.164},
  {roof:17789,edge:1,name:'Itaú',square:'Praça Tiradentes, 541',
    offset:-2.867,width:2.642,depth:5.951,clearance:2.634,floor:0.084,setback:6.448,pitch:0.199},
  {roof:16932,edge:2,name:'Musilar',square:'Rua Raimunda Souza Marques, 13',
    offset:2.084,width:4.027,depth:4.97,clearance:2.992,floor:0.13,setback:7.186,pitch:0.118},
  {roof:-15806,edge:0,name:'Eletrônica Curvelo',square:'Rua Raimunda Souza Marques, 27',
    offset:-1.867,width:3.937,depth:4.777,clearance:2.885,floor:0.12,setback:6.816,pitch:0.115},
  {roof:-19102,edge:2,name:'Tok Final',square:'Praça Tiradentes, 577',
    offset:1.431,width:2.03,depth:5.685,clearance:2.989,floor:0.112,setback:8.147,pitch:0.167},
  {roof:-19102,edge:3,name:'Delícias da Empada',square:'Avenida Dom Pedro II',
    offset:0,width:3.984,depth:4.273,clearance:2.983,floor:0.111,setback:7.387,pitch:0.124},
  {roof:-4475,edge:0,name:'Rota do Corpo',square:'Avenida Dom Pedro II, 565',
    offset:0.756,width:5.186,depth:5.849,clearance:2.927,floor:0.109,setback:9.161,pitch:0.189},
  tradicao,
  {roof:7353,edge:2,name:'Magazine Luiza',square:'Praça Tiradentes, 615',
    offset:-.79,width:17.38,depth:6.386,clearance:3.219,floor:.094,setback:14.06,pitch:.279},
  {roof:845,edge:0,name:'Habitar Imóveis',square:'Praça Tiradentes, 614',
    offset:-1.13,width:2.532,depth:4.256,clearance:2.731,floor:.361,setback:8.69,pitch:.073},
  {roof:845,edge:1,name:'Nelliu’s Lanches',square:'Rua Sete de Setembro, 5',
    offset:-2.431,width:6.178,depth:2.957,clearance:2.79,floor:.142,setback:8.61,pitch:.058},
  {roof:8358,edge:1,name:'Auto Escola do Povo',square:'Rua Sete de Setembro, 4',
    offset:0,width:2.419,depth:4.942,clearance:2.509,floor:.099,setback:9.78,pitch:.201},
  {roof:-12769,edge:3,name:'Posto São Geraldo',square:'Rua Desembargador Barata, 10',
    offset:-.01,width:3.038,depth:3.984,clearance:2.643,floor:.09,setback:10.228,pitch:.127}
]
export const luciano=streetFrame(-26621,0)
export const hoardingDepth=2.57
// Street-facing stops on Dom Pedro II. A look target at the
// storefront keeps the saved view useful across changes of field of view.
export const avenueStops=[
  {roof:-26621,name:'Casa Luciano',square:'Praça Tiradentes, 507',at:luciano.frame.world(0,0),
    entry:luciano.frame.world(0,hoardingDepth+.611),spawn:luciano.frame.world(0,11.465),pitch:.373},
  ...squareShops.map(({roof,edge,name,square,offset,setback,pitch,door,aisles})=>{
    const {frame}=streetFrame(roof,edge),u=offset+(door?.[0]??aisles?.[0]??0)
    return {roof,name,square,at:frame.world(u,-.06),entry:frame.world(u,.475),spawn:frame.world(u,setback),pitch}
  }),
  ...sharedShops.map(({frame,name,square,roof})=>({
    roof,name,square,at:frame.world(0,-.053),entry:frame.world(0,.531),spawn:frame.world(0,roof===11921?11.52:8.62),pitch:roof===11921?.224:.101
  })),
  {roof:-6325,name:'Fazendo a Festa',square:'Avenida Dom Pedro II, 794',at:[160.05,-564.03],
    entry:[159.52,-564.13],spawn:[149.5,-572.73],pitch:.177},
  {roof:-13142,name:'Bar do Zalem',square:'Avenida Dom Pedro II',at:[159.58,-548.53],
    entry:[159.05,-547.11],spawn:[150.21,-544.51],pitch:.063},
  {roof:-19907,name:'Sacolão Santo Antônio',square:'Avenida Dom Pedro II',at:[141.72,-539.28],
    entry:[141.88,-539.916],spawn:[150.28,-540.57],pitch:.26},
  {roof:-27771,name:'Lanchonete do toldo verde',square:'Avenida Dom Pedro II',at:[142.449,-529.55],
    entry:[143.097,-529.601],spawn:[151.72,-530.28],pitch:.181},
  {roof:11169,name:'OAB Curvelo',square:'Avenida Dom Pedro II, 729',at:[139.32,-510.176],
    entry:[139.908,-510.223],spawn:[151.282,-511.129],pitch:.071},
  {roof:-8342,name:'Super Minas',square:'Avenida Dom Pedro II, 699',at:[145.929,-477.433],
    entry:[146.637,-477.488],spawn:[154.902,-478.13],pitch:.106},
  {roof:-22175,name:'EmbalaBEM',square:'Avenida Dom Pedro II, 748',at:[161.643,-520.667],
    entry:[161.115,-520.627],spawn:[149.828,-519.758],pitch:.127}
] satisfies (Viewpoint & {at:Pair,square:string,roof:number})[]

export function localSights(atlas:Streets,modern:boolean):(Viewpoint & {at:Pair,square:string})[]{
  return [
    ...matrizEntries,...basilicaEntries,
    ...(modern?[taxiView,...gardenViews,...plazaViews]:[]),
    {name:coretoName,square:'Praça Tiradentes',at:coretoCentre,look:coretoCentre,entry:coretoFrame.world(0,6.75),spawn:coretoFrame.world(0,16.7),pitch:.11},
    {name:'Fonte Luminosa · Leque',square:'Praça Benedito Valadares',at:fountainCentre,look:fountainCentre,entry:[48,fountainCentre[1]],spawn:[53,-4.8],pitch:.018},
    ...stationRooms.map(({name,x})=>({
      name,square:'Praça Central do Brasil',at:stationFrame.world(x,0),entry:stationFrame.world(x,9),
      spawn:stationFrame.world(x,26),pitch:.096
    })),
    {name:archiveName,square:'Avenida Integração, 50',at:archiveCentre,entry:archiveFrame.world(0,2.96),spawn:archiveFrame.world(0,14.33),pitch:.067},
    {name:'Praça de Esportes',square:'Centro Esportivo Paulo Dayrell',at:sportsCentre,entry:[64,642],spawn:[39,639],pitch:.075},
    {name:'Ginásio Coberto',square:'Praça de Esportes',at:gymCentre,entry:[68,663.5],spawn:[49,663],pitch:.139},
    ...neighbours.map(lot=>{
      const {name,entry}=lotFront(atlas,lot)
      const square=lot.id==='w491352729'?'Praça Tancredo Neves':'Avenida Antônio Olinto'
      return {name,square,entry,at:[lot.bounds[0],lot.bounds[1]] as Pair,spawn:lot.spawn,pitch:lot.pitch}
    }),
    ...facades.map(({id,name,square,frame,spawn,door,pitch})=>({
      name,square,at:id===2408?frame.world(hotelAisle,-hotelDepth):frame.world(0,-4),look:id===8272?frame.world(13.46,-5.12):frame.world(door[0],0),
      entry:frame.world(...door),spawn,pitch
    })),
    ...stadiums(atlas).map(lot=>lot.view),
    ...[...parishes,...districtHalls].map(({name,square,frame,depth,pitch,setback})=>({
      name,square,at:frame.world(0,-depth*.45),look:frame.world(0,0),entry:frame.world(0,.47),
      spawn:frame.world(0,setback),pitch
    })),
    {name:chimneyName,square:'Avenida Antônio Olinto, 1060',at:chimneyCentre,look:chimneyCentre,entry:[-23.88,1256.2],spawn:[-11.25,1234.7],pitch:.511},
    {name:lakeName,square:'Avenida Sanitária',at:[511.28,-112.68],entry:[519.86,-92.1],spawn:[522.27,-92.1],look:[514,-118],pitch:-.104},
    // A reverse view from the roundabout, looking down the avenue.
    {name:squareName,square:'Avenida Dom Pedro II',at:[131,-700],spawn:[131,-700],entry:[138,-670],pitch:.031},
    ...reservoirs,palmsStop,
    ...(modern?stores:[]),
    ...(modern?avenueStops:[]),
    ...(modern?visits:[]),
    ...(modern?chapelViews:[])
  ]
}

// The forecourt and the cinema parking bays share their visual and
// collision axes. Keep the pedestrian approaches clear at both sites.
export const parkingSpots=[
  ...[-659.62,-650.3,-647.41,-644.51].map((z,i)=>({
    at:[i===0?133.98:135.98,z] as Pair,yaw:i===0?1.37:1.51,id:[4,4,2,0][i]
  })),
  {at:[-8,418] as Pair,yaw:Math.PI,id:1},
  ...[-21.5,-16.5,-1.5,3.5].map((z,i)=>({
    at:[97.09-(z+9)*.0726+5.07,z] as Pair,yaw:Math.PI-.0725,id:[4,0,2,5][i]
  }))
]
export const busBays=[
  {at:[242.75,653.34] as Pair,yaw:1.7025},
  {at:[269,605.9] as Pair,yaw:.14},
  {at:[281,608.4] as Pair,yaw:.34}
]
