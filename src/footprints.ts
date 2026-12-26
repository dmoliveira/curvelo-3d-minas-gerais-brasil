import {sitesByRoof} from './venues.ts'
import * as T from 'three'

// scripts/buildings.py writes clockwise rings in centimetres relative to the
// centroid. Negative IDs are rows of the local Open Buildings extract.
export type Use=''|'h'|'a'|'w'|'p'|'b'|'bakery'|'market'|'pharmacy'
export type Building=[x:number,z:number,id:number,halfMetres:number,use:Use,fronts:number[],...offsets:number[]]

export function outline(row:Building) {
  const points:T.Vector2[]=[]
  const [x,z,,,,,...offsets]=row
  for(let i=0;i<offsets.length;i+=2)points.push(new T.Vector2((x+offsets[i])/100,(z+offsets[i+1])/100))
  return points
}

// Floor counts visible from the public street. Preserve every raw height
// for the atlas checks and leave the historic scene alone.
export const reviewedHeights=new Map([
  [7966,5.849],[16734,3.38],[16063,4.186],[18264,3.76],[18066,3.886],[8909,3.721],
  [3824,6.627], // exposed upper brickwork visible beyond the wall on Milton
  [15254,7.586], // two tile pitches and the stone pier at the top of Contria
  [569,5.928],[1000003,5.012],[9015,9.127],[1125,5.217], // three façades at 201, 187 and 177 and the side awnings
  [17680,7.324],[14779,7.963],[13310,6.486], // 239 and the adjacent stepped roof at 229
  [17857,4.126],[1298,4.458],[4632,4.697], // grey gate at 210 and low return to Contria
  [-11570,4.812],[5071,4.239],[-24989,13.721],[2130,10.358],[-20962,4.708],[16388,4.069],
  [16468,5.119],[839,6.268],[4535,4.172],[12021,8.277], // houses and balconies on Dr. Márcio
  [1000002,4.5], // wings of the municipal creche above the worksite fence
  [13393,7.043], // open metal canopy behind the blue gate
  [10458,4.753],[17217,3.548],[5062,6.347],[1121,4.21], // Central Gás and Som do Céu
  [1654,11.786],[6181,4.146], // high return above Contria and adjoining grey gate
  [6893,6.868],[10751,3.671], // loading bay and low roof behind the green wall
  [11440,8.42],[8695,3.483],[2227,3.454], // two façades over 137–149 and the shop canopies
  [6804,4.321],[15760,11.497],[17687,5.378],[17026,4.765],[12267,7.353], // parking, low gable, red eaves and fan palm house on Indaiá
  [4025,4.78],[17681,5.03], // tiled gable after the court and the hip behind number 80
  [17685,4.633],[5437,3.797],[14473,7.727], // Diamante 65, the garage and 115's taller stair enclosure
  [1000001,11.75],[630,6.9], // exposed brick above the corner shop and the stepped roof on Indaiá
  [10024,5.19],[13118,5.92],[6179,6.691], // single-storey tile roofs at the Santa Cruz fork
  [15544,3.14],[-19941,3.43],[-5861,4.1],[-4232,3.5],[5256,4.45],
  [14371,13.637],[484,5.1],[9661,4.46],[5876,6.47],[399,8.15],[17394,10.17],
  [1214,5.086],[-9118,3.479],
  [214,6.978],[11836,7.22],[5619,7.847],
  [740,3.574], // one tiled storey below the brick party wall on Rua Uberaba
  [14683,12.417],[-5249,4.478],[10040,10.796],[14017,7.598],[-12339,5.893],[-10189,5.778],
  [-28042,18.897], // Geraldo Diniz, four balcony slabs and a separate rooftop storey
  [-11100,10.316],[13400,9.916],[-3684,9.688],[-19931,13.093],
  [-22658,5.585],[-22504,8.122],[-19436,8.061], // south end of the square
  [17403,5.879],[-6634,15.613],[-24407,14.26],[944,12.242], // shop roof below the glazed Sica Pio corner
  [10381,10.734], // state office, sign band and recessed upper windows
  [-28431,11.72], // two rows of windows over the agency and arched gate
  [-28526,12.956],[9388,4.419],[9390,4.263], // balcony roof, then a sharp drop to the café
  [16932,11.971],[-19102,11.709],[-15806,11.423], // Tradição, paired balconies and tiled wing
  [-26621,10.972], // Casa Luciano, two tall floors plus a moulded parapet
  [15262,8.628], // gallery with a tall blind parapet and a single upper floor
  [17789,7.842], // continuous tiled parapet at 541
  [-4475,7.883], // low tiled house over Rota do Corpo
  [3636,4.618],[10212,6.729], // veranda on the street, upper window at the back
  [-12769,7.116], // car wash, oil change and station office
  [8358,8.264], // two floors, lower grille and balcony on the corner
  [845,4.47], // shared low roof around the corner to Rua Sete de Setembro
  [7353,13.917], // upper glazing, deep fascia and two wing walls
  [13406,8.384], // two floors behind the tiled veranda beside the hotel
  [16928,6.38], // The 3.9 m ridge above the eaves is built separately
  [11921,11.863], // Shops, mezzanine and two floors with balconies
  [2802,5.6],[1209,5.78], // One floor behind each garden opposite the Liceu
  [-7344,4.79],[-1441,4.54],[-29379,4.15],
  [12278,19.62],[12858,4.82],[-9285,4.53],[10220,4.35], // Ágata, workshop and Beco Manuel Rocha
  [13928,3.91], // single-storey gatehouse south of the Liceu courtyard
  [15894,4.65],[-22175,7.543],[3738,5.83],[-17528,5.191],[-4215,4.821],[5889,6.12],
  [-8342,13.214], // Super Minas and its screened top terrace
  [-27771,11.58],[949,3.61],[11169,4.39],[15470,4.37], // balcony stack, service wing, OAB and clinic
  [-13142,5.27],[13404,5.18], // adjoining clay roofs at the bar
  [9487,7.14],[-19907,10.11], // white corner and two green-glass balconies over the grocer
  [-14169,5.12],[-6325,5.08],[16472,5.69],[16298,4.34], // Canabrava corner and the motorcycle rank
  [9211,4.69],[10853,4.98],[14387,10.81], // veranda, tiled frontage and two balcony levels
  [3381,5.45],[9291,5.1],[-25867,5.25], // shops flanking the gallery and the tiled house
  [2239,4.42],[4309,9.44],[1397,4.78], // terrace, stepped parapet and low stone base
  [-472,4.416],[495,11.893],[3091,4.136], // 117, 123 and the low roof behind the steel fence
  [10379,3.147],[16927,5.214],[11256,3.466],[4731,3.914], // Number 89, the snack bar and Churrasquinho JK
  [6722,6.66],[14987,6.207],[9570,5.113], // the verandas and terrace on JK
  [7810,9.878], // terrace roof behind the taller tiled parapet on JK
  [6452,6.685],[8174,5.296], // low tiled houses by the bus shelter
  [18081,7.35],[1308,8.2], // projecting flat-roofed wings on Dom Pedro II
  [1108,6.8],[12609,7.1], // two-storey homes, including tiled eaves
  [6635,4.95],[12293,4.6] // shopfronts below parapets
])

// Clip the tiled lean-to from the concrete slab at 522. Keep the outer
// ring for the map and for collisions, including the short side gate.
export function garageSlab(points:T.Vector2[]){
  const corners=points.slice()
  corners[4]=points[3].clone().add(points[5]).sub(points[4])
  return corners
}

const sections=new WeakMap<Building,Building[]>()
// One 37 m outline spans two blocks on Água Boa and the projecting
// service wing. Cut the front and back edges at the same local station.
// The union still matches the original map polygon.
export function aguaBoa(row:Building){
  const cached=sections.get(row)
  if(cached)return cached
  const [x,z,id]=row,p=outline(row)
  const a=p[14],axis=p[0].clone().sub(a).normalize()
  const station=(v:T.Vector2)=>v.clone().sub(a).dot(axis)
  const split=19.5
  const front=a.clone().addScaledVector(axis,split)
  const back=p[2].clone().lerp(p[1],(split-station(p[2]))/(station(p[1])-station(p[2])))
  const make=(height:number,use:Use,faces:number[],vertices:T.Vector2[]):Building=>
    [x,z,id,height*2,use,faces,...vertices.flatMap(v=>[Math.round(v.x*100)-x,Math.round(v.y*100)-z])]
  const parts=[
    make(13.5,'a',[0],[a,front,back,...p.slice(2,6)]),
    make(16.5,'a',[0],[front,p[0],p[1],back]),
    make(3.5,'w',[7],p.slice(5))
  ]
  sections.set(row,parts)
  return parts
}

export function profile(row:Building,modern:boolean) {
  const [,,,halfMetres,kind]=row
  const site=modern?sitesByRoof.get(row[2]):undefined
  const use=site?site.kind==='supermarket'?'market':site.kind==='workshop'?'w':'p':modern?kind:''
  const shop=use==='b'||use==='market'||use==='pharmacy'||use==='bakery'
  const shed=use==='w'||modern&&[11830,18081,1308,1397,6893].includes(row[2])
  // Satellite height describes the whole roof, not an eaves or floor survey.
  // Unknown heights stay low. Do not project modern towers back into 1963.
  const estimate=modern&&halfMetres?Math.max(3.4,halfMetres/2):shed?5.5:shop||use==='p'?4.6:4.2
  const height=site?.height??(modern?reviewedHeights.get(row[2]):undefined)??estimate
  const floors=site?.floors??(modern&&row[2]===-26621?2:shed||modern&&row[2]===6452?1:Math.max(1,Math.floor((height+.65)/3.3)))
  return {height,floors,shop,shed,use,site}
}

// Categories are intentionally generic. No establishment names from CNEFE
// or address coordinates are exported. Colors are illustrative.
export const trades={
  bakery:['PADARIA',0x994424],pharmacy:['FARMÁCIA',0x126966],market:['MERCADO',0x23634b],
  fruit:['SACOLÃO',0x49712e],meat:['AÇOUGUE',0x952d2b],hair:['SALÃO',0x674763],
  fashion:['MODA',0x754353],optics:['ÓTICA',0x175964],garage:['MECÂNICA',0x314967],
  tyres:['BORRACHARIA',0x453731],bar:['BAR',0x95511d],food:['LANCHONETE',0xa53729],
  pizza:['PIZZARIA',0x7d302b],ice:['SORVETERIA',0x96505e],dining:['RESTAURANTE',0x763b2a],
  paper:['PAPELARIA',0x405683],hotel:['HOTEL',0x695339],pet:['PET SHOP',0x306b68],
  hardware:['CONSTRUÇÃO',0x8b4b20]
} as const
export type Trade=keyof typeof trades
export type Front=[edge:number,halfMetres:number,kind:Trade|'shutter'|'shop']
type Bay={x:number,span:number,kind?:Front[2]}

// Bound storefronts by the midpoints between consecutive observations.
// Fill long unobserved gaps separately rather than stretching a sign over
// a block. Input positions increase from the first vertex of this wall.
export function frontageBays(width:number,count:number,points:Front[]):Bay[]{
  const bays:Bay[]=[]
  function fill(a:number,b:number,n=Math.max(1,Math.round((b-a)/8))){
    const span=(b-a)/n
    for(let i=0;i<n;i++)bays.push({x:a+(i+.5)*span-width/2,span})
  }
  if(!points.length)fill(0,width,count)
  else{
    let start=0
    for(let i=0;i<points.length;i++){
      const [,tick,kind]=points[i],pos=tick/2
      const next=points[i+1]
      const end=next?Math.min(width-2.5*(points.length-i-1),Math.max(start+2.5,(tick+next[1])/4)):width
      const a=pos-start>7?pos-4:start,b=end-pos>7?pos+4:end
      if(a>start)fill(start,a)
      bays.push({x:(a+b-width)/2,span:b-a,kind})
      if(b<end)fill(b,end)
      start=end
    }
  }
  return bays
}

// One wall, then approximate entrance offsets from its first corner, in
// metres. Neighbouring doorways share the intervening length equally.
export type HomeFront=[edge:number,...metres:number[]]
export function homeBays(width:number,[,...doors]:HomeFront){
  return doors.map((at,i)=>{
    const start=i?(doors[i-1]+at)/2:0
    const end=i+1<doors.length?(at+doors[i+1])/2:width
    return {x:(start+end-width)/2,span:end-start,door:at-(start+end)/2}
  })
}
