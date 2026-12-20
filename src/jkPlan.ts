import type {Pair} from './places'

// Church coordinates. The north kerb follows the last leg of w144977701.
// The garden wall turns into the west side of w261097129 at the T.
const upper=(x:number)=>22.306+(x-21.47)*.0068
export const northCurb=(x:number)=>24.193+(x-95)*.042
export const jkKerb=(x:number)=>x<81?upper(x):x<95?upper(81)+(x-81)*(northCurb(95)-upper(81))/14:northCurb(x)
export const wallEdge=(x:number)=>jkKerb(x)-2.276
export const jkGate=[33.067,37.383] as const
export const shelter={x:44.102,z:21.19,w:2.813}
export const jkPoles:Pair[]=[17.517,49.925,70.349,94.995,114.274,149.44].map((x):Pair=>[x,jkKerb(x)-.316])
export const jkStop:Pair=[81.125,20.232]
export const shrineSign:Pair=[-12.187,24.37]
export const jkGarden=(x:number,z:number)=>x>14&&x<82&&z> -35&&z<24
export const jkTrees=[
  [23.642,13.994,13.325,7.942],[29.817,14.918,10.723,4.278],
  [41.27,15.118,16.931,11.221],[42.544,9.131,10.767,9.242],
  [48.618,14.471,9.325,5.792],[56.355,12.89,15.787,13.647],
  [59.83,17.632,7.825,5.674],[64.674,17.74,9.058,6.833],
  [69.671,14.634,10.108,9.167],[75.668,15.848,7.287,6.398],
  [71.903,6.284,9.667,7.65],[65.048,-3.334,8.34,7.082],
  [61.216,-23.077,8.394,6.764],[49.187,-18.214,13.83,12.429],
  [35.092,-33.523,7.93,6.484]
]

// The avenue falls from the foot of the steps. Give both pavements the
// same grade and blend into the 20 m grid away from the two frontages.
export function jkFall(x:number,z:number,h:number,base:number){
  const mix=(level:number,edge:number)=>{
    if(edge>=1)return h
    const t=edge>0?edge*edge*(3-2*edge):0
    return level*(1-t)+h*t
  }
  if(x>15&&z>3){
    const edge=Math.max((x-165)/32,(17-z)/14,(z-37)/23)
    h=mix(base-(x-15)*.0573+Math.max(0,x-113)*.014,edge)
  }
  // To the south the pavement climbs gently past the two barred windows.
  // A short blend into the 20 m grid had put opposite ends of number
  // 346 three quarters of a metre apart. Carry the grade past the door.
  if(x>92&&x<152&&z>37){
    const edge=Math.max((110-x)/18,(x-135)/17,(z-55)/33)
    const cross=Math.min(1,(z-37)/12)
    const run=(x-15)*.0573-Math.max(0,x-113)*.014-(x-119)*.027*cross
    h=mix(base-run+(z-37)*.026,edge)
  }
  // The side street falls again on its way to Uberaba, alongside
  // the retaining wall. Leave the house and the nave level.
  const across=x-.226*z
  const edge=Math.max((78-across)/33,(across-89)/26,(z-9)/12,(-51-z)/28)
  return mix(base-3.816-(across-80)*.071+(z-21)*.048,edge)
}

type Span={x:number,z:number,w:number,yaw:number,kind:'high'|'low'|'gate'|'brick'|'curve'|'side'}
export const jkWall:Span[]=[]
function link(a:Pair,b:Pair,n:number,kind:Span['kind']){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,w=Math.hypot(dx,dz)/n,yaw=Math.atan2(-dz,dx)
  for(let i=0;i<n;i++)jkWall.push({x:x+dx*(i+.5)/n,z:z+dz*(i+.5)/n,w,yaw,kind})
}
const at=(x:number):Pair=>[x,wallEdge(x)]
link(at(14.213),at(23.641),3,'high')
link(at(23.641),at(jkGate[0]),3,'low')
link(at(jkGate[0]),at(jkGate[1]),1,'gate')
link(at(jkGate[1]),at(77.718),14,'brick')
const bend:Pair=[79.808,17.941]
let last=at(77.718)
for(const p of [[78.502,20.281],[79.218,19.841],[79.709,19.167],[79.866,18.523],bend] as Pair[]){
  link(last,p,1,'curve')
  last=p
}
link(bend,[67.88,-34.48],17,'side')

// Corner of JK and Praça Voluntários. One continuous beam follows the
// two sides of the house. The pavement drops away under it on JK.
export const lotCorner:Pair=[22.946,36.117]
export const jkParapet=47.265
export const jkGarage=54.032
export const frontPath=37.388
export const jkSouth=(x:number)=>upper(x)+10.914+Math.max(0,x-74)*.0068
export const jkHouseSign:Pair=[24.08,33.644]
export const stumpAt:Pair=[6.71,6.122]
export const gateTrees=[
  [14.026,6.267,6.127,7.552],[21.767,6.231,6.599,8.275],[39.192,6.284,6.256,7.287]
]
export const gatePoles:Pair[]=[[10.189,7.385],[37.567,7.385]]
export const benchStop:Pair=[30.964,6.648]
export const gateCurb=7.761

// This frontage is missing from both roof layers. The rear edge is approximate.
// Keep its ramp and doors on the same plan as the present-day map.
export const workshop={x:68.241,z:36.618,width:11.536,depth:15.118,apron:1.012}
export const jkSign:Pair=[64.544,33.881]
export const jkBin:Pair=[65.178,33.925]
export const workshopTree=[76.586,33.972,8.627,7.703] as const
export const jobSite=(x:number,z:number)=>Math.abs(x-workshop.x)<workshop.width/2+.32&&z>workshop.z-workshop.apron-.32&&z<workshop.z+workshop.depth+.32
export const jkFrontage=(x:number,z:number)=>x>17&&x<116&&z>24&&z<48||x>91&&x<168&&z>18&&z<28||
  x>119&&z>31&&(x<166&&z<40||x<127&&z<62.46)

// The raised verandas terminate just before Rua Sete de Setembro.
// Use the same public side of the wall for map pins and era transitions.
export const verandaWall:Pair[]=[[74.004,36.618],[74.914,37.028],[87.226,36.7],
  [91.773,36.693],[98.213,36.693],[112.09,36.925],[113.264,38.395],[113.022,54.47],[110.931,54.47]]
export const upperStump:Pair=[93.147,34.218]
export const concretePole:Pair=[97.702,34.329]
export const shadeTree:Pair=[103.458,34.41]
export const lowerSign:Pair=[110.406,34.37]
export const jkObjects:[Pair,number,number][]=[
  [upperStump,.625,.566],[concretePole,.244,.244],[shadeTree,.966,.875],[lowerSign,.078,.078]
]
export const inVerandas=(x:number,z:number)=>x>73.93&&x<113.567&&z>36.322&&z<54.61

// The corner gate on Santo Antônio da Estrada turns into a lower
// boundary two metres back from the kerb. Both end at the garage.
export const courtWallJK:Pair[]=[[93.035,13.663],[93.493,15.137],[94.034,16.739],[95.061,20.791],
  [96.674,21.876],[97.038,21.876],[98.736,21.91],[99.819,21.924]]
export const streetTreeJK:Pair=[108.42,24.089]
export const cartJK:Pair=[119.552,23.01]
export const boardJK:Pair=[120.122,24.793]
export const pavementPosts=[115.879,117.408,118.894,120.379]
export const ivyGate:Pair=[133.29,22.903]
export const fenceJK:Pair=[161.24,24.047]
export const northHump:Pair=[145.71,25.63]
export const rackAt123:Pair=[150.076,26.094]
export const treesAt123=[
  [142.17,25.304,8.482,7.915],[159.871,25.95,7.325,6.837],[166.22,26.434,6.956,5.719]
] as const
export const northFurniture:[Pair,number,number][]=[
  [ivyGate,6.052,.214],[fenceJK,6.711,.447],[northHump,.092,.092],[rackAt123,.808,.414],
  ...treesAt123.map(([x,z]):[Pair,number,number]=>[[x,z],.716,.719]),
  [streetTreeJK,.912,.896],[cartJK,1.08,.89],[boardJK,.46,.333],
  [[115.918,22.697],1.336,.781],[[118.736,22.627],.679,.606],
  ...pavementPosts.map((x):[Pair,number,number]=>[[x,northCurb(x)-.153],.132,.132])
]
export const northPath=(x:number)=>x<112.32?22.912+(x-95)*.007:23.039+(x-112.32)*.057
export const inCourtyard=(x:number,z:number)=>z>13.443&&x>92.83+(z-13.443)*.284&&x<104.17&&z<Math.min(22.325,20.921+(x-94.787)*.716)

// East side of Rua Sete de Setembro, wrapping the south-east corner.
// Preserve the recessed doors at 346, the elbow in the concrete walk
// and the slight change of direction between the house and office.
export const seteCurb=(z:number)=>122.977-(z-36.261)*.048
export const lowerCurb=(x:number)=>34.408+Math.max(0,x-124.38)*.0318
export const seteStop:Pair=[123.467,36.562]
export const setePole:Pair=[123.197,40.237]
export const cornerSign:Pair=[127.455,34.696]
export const southHump:Pair=[138.422,35.152]
export const seteTrees=[
  [122.949,46.336,7.894,5.742],[122.336,60.292,6.935,4.711],[162.154,36.126,5.867,4.111]
] as const
export const seteObjects:[Pair,number,number][]=[
  [seteStop,.083,.083],[cornerSign,.074,.074],[southHump,.092,.092],
  ...seteTrees.map(([x,z]):[Pair,number,number]=>[[x,z],.618,.63])
]
export const seteWalls:Pair[][]=[
  [[124.678,44.172],[124.481,46.347]],
  [[124.049,52.154],[123.813,55.184],[123.507,58.93],[123.245,62.371],[128.867,62.49]],
  [[140.377,36.918],[144.653,36.89]],
  [[154.366,37.019],[155.717,37.143],[161.97,37.326],[162.368,39.735]]
]
export const seteBikes=[47.234,48.542,51.723,53.137].map((z,i)=>({
  x:seteCurb(z)-1.224,z,yaw:-1.094+.047*Math.sin(i*9),width:.73,depth:1.927
}))
