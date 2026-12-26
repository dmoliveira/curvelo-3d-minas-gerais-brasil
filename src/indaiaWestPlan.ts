import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {upper} from './diamantePlan.ts'
import {roof} from './survey.ts'

const line=(p:Pair[])=>p.map(upper)
// Two parallel blocks of Indaiá meet different points on Diamante.
// The west leg is a dead end. The new junction stays open across both
// walking strips, including the tight turn under the stop sign.
export const westRoofs=[
  // The chamfered balconies project towards Diamante. The eastern
  // columns sit well back from the pedestrian gate.
  roof(15760,23,'a',[0,1,4],line([[-30.61,171.63],[-30.61,163.25],[-38.451,163.25],
    [-38.451,161.623],[-39.316,160.758],[-47.656,160.758],[-48.521,161.623],
    [-48.521,163.25],[-55.03,163.25],[-55.03,171.63]])),
  roof(6804,9,'h',[0],line([[-46.63,134.84],[-58.438,134.84],[-58.145,155.008],[-45.752,154.047]])),
  roof(17687,11,'h',[0,1],line([[-30.321,154.141],[-30.321,135.113],[-42.334,135.113],
    [-42.334,154.141]])),
  roof(17026,10,'h',[],line([[-12.673,150.169],[-11.93,163.937],[2.43,162.92],[1.005,149.148]])),
  // Retain the long rear wing from the second survey (-10126).
  roof(12267,15,'h',[0],line([[-11.524,179.627],[-11.524,193.296],[24.72,194.809],
    [24.72,187.241],[17.482,187.241],[17.482,179.13]]))
]
export const eastSide:Pair[]=[[-15.2,125.839],[-15.842,126.372],[-16.235,127.24],
  [-16.366,128.397],[-16.349,159.37],[-16.251,179.483],[-16.278,194.032]]
export const westSide:Pair[]=[[-58.657,126.316],[-27.43,126.031],[-26.376,126.254],
  [-25.451,126.732],[-24.779,127.46],[-24.531,128.796],[-24.491,158.565],
  [-24.438,173.574],[-24.512,189.434],[-24.623,194.032]]
export const greySide:Pair[]=[[-58.657,117.956],[-29.962,117.747],[-15.2,117.598]]
// The first verge gives way to a narrow paved run, then the asphalt
// pinches out in the trees. There is no intersection at this end.
export const brushEdge:Pair[]=[eastSide.at(-1)!,[-16.585,212.07],[-16.793,223.055],[-16.15,234.42]]
export const panelEdge:Pair[]=[westSide.at(-1)!,[-24.982,205.403],[-25.519,218.382],[-25.66,223.84]]
export const vergeTip:Pair[]=[[-24.11,230.93],[-20.63,232.73],brushEdge.at(-1)!]
export const westStreet=line([...greySide,...eastSide,...brushEdge.slice(1,3),...vergeTip.slice().reverse(),
  ...panelEdge.slice(1).reverse(),...westSide.slice().reverse()])
export const westPaths=[
  line([...greySide,[-15.2,114.58],[-58.657,114.58]]),
  line([...eastSide,[-13.68,194.032],[-13.68,128.48],[-15.2,128.48]]),
  line([...westSide,[-27.08,194.032],[-27.08,129.237],[-27.853,128.48],[-58.657,128.48]]),
  line([brushEdge[1],brushEdge[2],[-16.432,229.44],[-13.68,229.44],[-13.68,212.07]])
]
export const westLots=[
  {ring:line([[-13.68,148.71],[-13.68,193.348],[-.544,193.348],[-.544,148.71]]),safe:davi.world(-14.907,162.275)},
  {ring:line([[-56.72,128.48],[-27.853,128.48],[-27.08,129.237],[-27.08,187.913],[-47.467,187.913],[-47.467,154.471],[-56.72,154.471]]),safe:davi.world(-25.879,163.11)},
  {ring:line([[-15.17,114.58],[-55.652,114.58],[-55.652,85.481],[-15.17,85.481]]),safe:davi.world(-28.449,116.568)}
]
export const westPoles:Pair[]=[[-15.597,129.38],[-15.63,173.426],[-48.554,126.595]]
export const westTrees:Pair[]=[[-25.188,168.688],[-35.623,116.866],[-46.651,117.135],[-52.56,117.15]]
export const lastLamp:Pair=[-16.069,219.49]
// Stem, height and crown spread. Keep the end of the road legible on
// the map in between these patches. Positions in the wood are estimates.
export const brushTrees:[number,number,number,number][]=[
  [-25.671,199.267,3.94,3.05],[-9.422,212.756,8.837,10.702],[-9.41,217.827,9.651,11.388],
  [-12.325,222.65,8.646,10.746],[-11.79,229.713,6.852,7.987],[-8.594,234.67,10.643,12.849],
  [-15.806,235.987,6.956,8.793],[-19.523,235.467,11.951,13.291],[-20.771,239.729,16.963,5.149],
  [-26.373,229.862,7.359,9.79],[-28.922,225.317,8.113,9.801],[-31.77,216.519,7.94,8.25],
  [-32.576,205.126,6.258,7.544],[-38.84,224.763,9.498,9.413],[-33.885,234.856,11.063,12.78],
  [-25.238,240.314,10.373,13.972],[-5.267,247.523,12.178,15.49],[-14.708,244.83,9.068,10.451]
]
export const redBin:Pair=[-46.057,126.547]
export const raisedBin:Pair=[-15.755,178.52]
export function westSolids(solid:Solid){
  for(const pt of westPoles)solid(...upper(pt),0,.312,.312)
  for(const [i,pt] of westTrees.entries())solid(...upper(pt),0,i?.354:.138,i?.352:.138)
  solid(...upper(redBin),davi.yaw,.862,.401)
  solid(...davi.world(-55.714,128.241),davi.yaw,1.031,.47)
  solid(...upper(raisedBin),davi.yaw,.434,.873)
  solid(...upper(lastLamp),0,.272,.272)
  for(const [a,c] of brushTrees)solid(...davi.world(a,c),0,.236,.236)
  solid(...davi.world(-7.531,193.237),davi.yaw,12.367,.226)
  for(const [a,l,r] of [[-27.08,187.913,218.382],[-13.68,212.07,229.55],[-13.68,233.32,239.54]])
    solid(...davi.world(a,(l+r)/2),davi.yaw,.18,r-l)
  for(const [i,count] of [1,3,1].entries()){
    const ring=westLots[i].ring
    for(let j=1;j<=count;j++){
      const [x,z]=ring[j-1],[u,v]=ring[j]
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.167)
    }
  }
  solid(...davi.world(-13.68,138.595),davi.yaw,.163,20.23)
  solid(...davi.world(-39.62,128.227),davi.yaw,2.014,.531)
  solid(...davi.world(-13.866,152.84),davi.yaw,.412,.639)
}
export const onWest=(a:number,c:number)=>a> -58.783&&a< -12.991&&c>113.76&&c<130.21||
  a> -28.21&&a< -12.566&&c>128&&c<194.33||
  a> -41&&a< -4&&c>193.3&&c<246
const cap=(n:number)=>Math.max(0,Math.min(1,n))
export function westRise(a:number,c:number){
  if(a< -59.413||a> -12.64||c<113.51||c>235.23)return 0
  const edge=cap((a+59.413)/.784)*cap((235.23-c)/3.184)
  if(c>=194.032){
    const south=a> -20.43
    const lip=south?cap((a+16.642+.017*Math.min(29,c-194)-.056*Math.max(0,c-223))/.724):
      cap((-a-24.168-.034*(c-194))/.683)
    const ramp=south?cap((a+16.368)/2.44):cap((-a-24.418)/2.561)
    return edge*lip*(south?cap((-a-12.64)/.941)*(.158+.092*ramp):
      cap((a+28.14)/.742)*cap((224.448-c)/6)*(.078+.069*ramp))
  }
  if(c<124)return edge*.144*cap((c-113.51)/1.054)*cap((117.907-.008*(a+15)-c)/.618)
  if(a> -20.43){
    const lip=cap((a+16.642)/.724),corner=cap((c-125.366+.017*(a+15))/.711)
    const garage=cap((3.241-Math.abs(c-190.312))/.92)
    const ramp=cap((a+16.368)/2.44)
    return edge*lip*corner*cap((-a-12.64)/.941)*(.158+(.092+.19*garage)*ramp-.102*garage)
  }
  // Distance from the rounded street corner. Fade into the lot
  // behind BOTH walls, including their small chamfer.
  const corner=Math.hypot(Math.max(0,a+27.264),Math.max(0,128.436-c))
  const lip=cap((2.936-corner+.008*Math.min(0,a+27.264))/.719)*
    cap(Math.max((a+28.14)/.742,(129.48-c)/.996))
  const lower=cap((c-172.474)/1.446)
  const ramp=cap((c-126)/2.48)
  const drive=cap((1.746-Math.abs(c-160.786))/.587)
  const slot=cap((2.137-Math.abs(a+33.546))/.801)
  const entrance=cap((-a-24.418)/2.561)
  return edge*lip*(.135-.057*lower-.09*drive*(1-entrance)+.069*entrance
    +cap((-a-27)/2.492)*(.089*ramp-.077*slot*(1-ramp)))
}
