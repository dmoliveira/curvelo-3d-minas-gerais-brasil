import {axis,bridgeKerb,rail,southEnd} from './bridgePlan.ts'
import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {milton} from './miltonPlan.ts'
import {frontage} from './survey.ts'
import {halfway,midfield,halfLength,halfWidth,pitchTurn} from './fieldLevels.ts'

const toWorld=([s,d]:Pair)=>milton.world(s,d)
const line=(u:number)=>milton.world(halfway+Math.cos(pitchTurn)*u,midfield-Math.sin(pitchTurn)*u)
export const pitch=frontage(line(-halfLength),line(halfLength),0)
export const goalHalf=3.66
export const crosswalk=-141.377,speedBump=-95.873

// Even side of Milton. The small opening at the south end and the
// closed double gate opposite the zebra crossing are different entries.
export const pitchGate:Pair=[-104.854,-103.086]
export const fenceAt=(s:number)=>s>=-105? -7.775-.008*(s+105):-7.775-.0248*(s+105)
export const gateAt=(s:number):Pair=>[s,fenceAt(s)]
export const wireLine:Pair[]=[-207.284,-144.298,-138.914,pitchGate[0],pitchGate[1],-94.724].map(gateAt)
export const fieldEdge:Pair[]=[...wireLine,[-94.341,-37.016],[-97.219,-43.914],
  [-98.845,-86.599],[-162.411,-85.188],[-199.592,-78.529],[-207.737,-45.24]]
export const pitchOutline=fieldEdge.map(toWorld)
export const pitchLines:Pair[][]=[]
const strip=(p:Pair[])=>pitchLines.push(p.map(pt=>pitch.world(...pt)))
const end=halfLength,w=halfWidth
strip([[-end,w],[end,w],[end,-w],[-end,-w],[-end,w]])
strip([[0,-w],[0,w]])
for(const side of [-1,1]){
  const at=side*end
  for(const [depth,width] of [[16.5,20.16],[5.5,9.16]]){
    const front=at-side*depth
    strip([[at,-width],[front,-width],[front,width],[at,width]])
  }
}

export const fieldCurb:Pair[]=[
  [-60.821,-10.861],[-60.94,-8.013],[-61.096,-6.769],[-61.416,-5.939],[-62.142,-5.337],
  [-63.021,-5.003],[-64.188,-4.807],[-84.142,-4.481],[-91.642,-4.573],
  [-104.77,-4.306],[-112.263,-4.316],[-126.143,-4.267],[-134.886,-4.096],
  [-137.979,-4.053],[-143.016,-3.876],[-153.62,-3.412],[-160.639,-3.194],
  [-174.278,-2.729],[-184.617,-2.583],[-196.881,-2.22],[-206.884,-2.128],[-211.134,-1.49],[southEnd,bridgeKerb(southEnd,-1)]
]
const worldRing=(points:Pair[])=>points.map(toWorld)
export const fieldWalk=worldRing([...fieldCurb,rail(southEnd,-1),[-213.754,-5.737],...wireLine,
  [-92.237,-7.82],[-89.318,-7.88],[-62.953,-7.818]])
export const fieldRoad=worldRing([[-169.25,curbAt(-169.25)],...fieldCurb.slice(17),
  [southEnd,bridgeKerb(southEnd,1)],[-208.223,7.625],[-185.016,8.101],[-169.25,8.334]])
export const roadCentre=(u:number)=>u>=-167.06?-.079-.033*(u+54):u>=-197?3.652-.0047*(u+167.06):u>=southEnd?3.793+.03839*(u+197):axis(u)
export const cornerPost:Pair=[-63.633,-5.435]
export const fieldPoles:Pair[]=[[-96.076,-5.091],[-125.998,-4.811],[-156.193,-4.194],[-184.579,-3.329],[-212.363,-2.386]]
export const fieldTrees:[number,number,number,number][]=[
  [-99.282,-5.487,2.947,1.623],[-105.864,-6.491,6.623,6.293],[-113.676,-6.826,6.772,5.686],
  [-120.844,-6.611,5.601,4.775],[-124.761,-6.729,5.538,3.261],[-128.81,-6.613,5.459,4.754],
  [-131.154,-6.67,5.834,4.774],[-134.452,-6.541,5.635,5.048],[-137.088,-6.483,5.98,5.218],
  [-146.155,-6.122,5.722,5.186],[-148.314,-6.111,3.379,2.556],[-151.491,-6.079,5.482,4.628],
  [-155.576,-5.712,2.242,1.776],[-160.537,-4.117,6.451,5.613],[-166.586,-5.351,4.956,4.214],
  [-172.076,-5.241,4.583,4.184],[-176.868,-5.039,5.164,4.237],[-181.775,-5.188,7.521,5.377],
  [-187.421,-4.963,5.469,4.663],[-192.557,-4.872,5.48,4.328],[-195.812,-4.813,3.684,2.794],
  [-196.913,-4.677,6.864,4.489]
]
export const fieldBack:[number,number,number,number][]=[
  [-104.876,-76.731,10.862,10.981],[-113.173,-84.117,9.61,9.652],[-121.537,-83.063,8.364,8.231],
  [-142.371,-82.493,7.372,7.791],[-154.972,-84.501,5.847,5.271],[-182.673,-78.578,8.296,8.514],
  [-192.178,-76.044,9.863,8.265],[-195.986,-73.7,10.338,9.015],[-202.641,-61.322,9.127,7.683],
  [-204.087,-22.441,7.711,7.436],[-206.165,-14.177,10.547,9.341]
]
export const fieldName='Campo Santa Cruz'
export const fieldView={
  name:fieldName,square:'Avenida Milton Joaquim Diniz',labelRadius:24,
  at:toWorld(gateAt(pitchGate[1])),entry:milton.world(-103.972,-6.411),
  spawn:milton.world(-102.634,-.547),look:milton.world(-104.218,-8.123),pitch:.041
}
export function inField(u:number,v:number){
  if(u> -94.34||u< -207.74||v>fenceAt(u)||v< -86.61)return false
  let inside=false
  for(let j=0,i=fieldEdge.length-1;j<fieldEdge.length;i=j++){
    const [x,z]=fieldEdge[i],[s,d]=fieldEdge[j]
    if((z>v)!==(d>v)&&u<x+(s-x)*(v-z)/(d-z))inside=!inside
  }
  return inside
}

export const bump=(u:number,v:number)=>{
  const delta=u-speedBump
  if(Math.abs(delta)>=1.917||v<=-4.32||v>=5.782)return 0
  return .058*(1+Math.cos(delta*Math.PI/1.917))*Math.min(1,(v+4.32)*1.211,(5.782-v)*1.211)
}
function cap(a:number){return Math.min(1,Math.max(0,a))}
export function curbAt(s:number){
  for(let j=1;j<fieldCurb.length;j++){
    const [a,b]=fieldCurb[j-1],[c,d]=fieldCurb[j]
    if(s>=c)return b+(d-b)*cap((s-a)/(c-a))
  }
  return bridgeKerb(s,-1)
}
// At the Policena return the kerb is almost perpendicular to Milton.
// Measure the approach across the kerb rather than along the avenue.
function cornerRise(u:number,v:number){
  let distance=Infinity
  for(let j=1;j<=6;j++){
    const [x,z]=fieldCurb[j-1],[s,d]=fieldCurb[j]
    const a=s-x,b=d-z,t=cap(((u-x)*a+(v-z)*b)/(a*a+b*b))
    distance=Math.min(distance,Math.hypot(u-x-t*a,v-z-t*b))
  }
  return .136*cap((.267+(v<curbAt(u)?distance:-distance))/.462)
}
export function fieldRise(u:number,v:number){
  if(u< -217||u> -60.294||v< -11.791||v>5.787)return 0
  if(v>-.773)return bump(u,v)
  const kerb=curbAt(u),gate=cap((4.295-Math.abs(u-crosswalk))/1.584)
  const south=cap((6.684-Math.abs(u+99.831))/1.638)+cap((2.661-Math.abs(u+90.782))/.873)
  const side=cap((u+217)/1.56)*cap((-60.294-u)/.716)
  if(u> -64.188)return cornerRise(u,v)*side*cap((v-fenceAt(u)+1.557)/1.156)
  return bump(u,v)+(.136+.082*cap((-208-u)/5.86))*cap((kerb+.279-v)/.461)*cap((v-fenceAt(u)+1.557)/1.156)*side*
    (1-.77*Math.max(gate,south)*cap((v-kerb+3.31)/2.484))
}

export function fieldSolids(solid:Solid){
  for(const [s,d] of [cornerPost,...fieldPoles,...fieldTrees,...fieldBack])
    solid(...milton.world(s,d),0,.279,.279)
  for(let i=0;i<pitchOutline.length;i++){
    if(i===3)continue
    const [x,z]=pitchOutline[i],[u,v]=pitchOutline[(i+1)%pitchOutline.length]
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.036,.131)
  }
  for(const s of [-1,1])for(const side of [-1,1])
    solid(...pitch.world(s*halfLength,side*goalHalf),pitch.yaw,.119,.119)
}
