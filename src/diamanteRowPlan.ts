import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {upper} from './diamantePlan.ts'
import {davi} from './miltonPlan.ts'
import {roof} from './survey.ts'

const line=(p:Pair[])=>p.map(upper)
export const westFace=127.534
export const eastFace=114.945
// Four distinct returns are visible above the two west gates. The front
// garage at 239 has a lower roof and the long rear wing at 229 sits under
// a different pitch. Keep the two MS outlines on that second property.
export const stepRoofs=[
  roof(17680,15,'h',[0,2,4],line([
    [-122.638,130.86],[-126.528,130.86],[-126.528,131.317],[-128.753,131.317],
    [-128.753,133.373],[-132.293,133.373],[-132.293,129.312],[-136.704,129.312],
    [-137.35,129.964],[-137.35,144.401],[-129.04,144.401],[-129.04,147.387],
    [-122.638,147.387]
  ])),
  roof(14779,16,'h',[0],line([
    [-111.994,132.339],[-120.756,132.339],[-120.756,149.407],[-111.994,149.407]
  ])),
  roof(13310,13,'h',[0],line([
    [-107.837,132.339],[-111.994,132.339],[-111.994,149.407],[-111.994,150.38],
    [-107.837,150.38]
  ])),
  // OB 8579 shows the short extension spanning the gate. Preserve the
  // small offset from its taller neighbour at the top of the steps.
  roof(17857,8,'h',[0],line([
    [-118.791,114.745],[-105.388,114.745],[-105.388,110.715],[-118.791,110.715]
  ])),
  roof(1298,9,'w',[],line([
    [-118.791,110.715],[-105.388,110.715],[-102.672,110.715],[-102.672,104.42],[-118.791,104.42]
  ])),
  roof(4632,10,'w',[2],line([
    [-118.741,84.342],[-118.741,103.892],[-102.24,103.892],[-102.24,114.945],[-89.852,114.945],
    [-89.852,69.973],[-100.867,69.973],[-100.867,84.342]
  ]))
]

// The west entrance is on the diagonal between two straight fences.
// The downhill corner of 239 is a quarter circle of vertical louvres.
export const curve239=(t:number):Pair=>[-137.06-1.797*Math.sin(t),129.331-1.797*Math.cos(t)]
const turn=Array.from({length:9},(_,i)=>curve239(Math.PI*i/16))
export const corner229:Pair[]=[[-108.656,westFace],[-105.742,130.448]]
export const gardenFront:Pair[]=[[-138.857,150.421],...turn.slice().reverse(),
  [-131.302,westFace],[-131.302,128.39],[-129.21,128.39],[-129.21,westFace],
  ...corner229,[-105.742,150.421]]
export const stepLots=[
  {ring:line(gardenFront),safe:davi.world(-130.17,126.934)},
  {ring:line([[-118.963,eastFace],[-89.852,eastFace],[-89.852,69.973],[-118.963,69.973]]),
    safe:davi.world(-115.6,115.999)}
]
export const lowerLeft:Pair[]=[[-118.712,116.734],[-112.971,116.831],[-104.019,116.924],
  [-90.077,117.062],[-89.193,116.982],[-88.496,116.615],[-88.04,115.884],[-87.891,114.856],[-87.8,109.696]]
export const lowerRight:Pair[]=[[-140.318,150.421],[-140.608,132.283],[-140.407,128.483],[-139.987,127.054],
  [-139.039,126.175],[-137.342,125.874],[-128.798,126.037],[-118.712,126.366],
  [-105.777,126.426],[-104.736,126.758],[-103.881,127.568],[-103.577,128.654],[-103.498,150.421]]
export const lowerBend:Pair[]=[[-82.328,109.696],[-82.352,126.098],
  [-93.025,126.096],[-94.148,126.681],[-94.984,127.677],[-95.29,128.981],[-95.4,150.421]]
export const lowerStreet=line([...lowerLeft,...lowerBend,...lowerRight.slice(7).reverse()])
export const lowerPaths=[
  line([...lowerLeft,[-89.852,109.696],[-89.852,eastFace],[-118.963,eastFace]]),
  line([...lowerRight,...gardenFront.slice().reverse()])
]
// The wide, bare area alongside 239 runs right up to the old kerb.
// The city map has one narrow line for the unpaved drive.
export const gravel=line([[-177.292,123.721],[-139.772,124.334],...lowerRight.slice(0,7).reverse(),
  [-140.436,170.714],[-149.789,177.417],[-165.764,170.413]])
export const lowerPoles:Pair[]=[[-138.738,126.589],[-105.619,126.914],[-104.361,138.856]]
export const streetBasket:Pair=[-137.857,126.178]
export const contriaStop:Pair=[-88.906,114.642]
export const flowerBed:Pair=[-125.021,127.172]
export const cornerPalms:Pair[]=[[-105.536,130.872],[-105.561,131.421],[-105.595,131.899]]
export function stepSolids(solid:Solid){
  for(const pt of [...lowerPoles,...cornerPalms,contriaStop])solid(...upper(pt),0,.283,.283)
  solid(...upper(streetBasket),davi.yaw,.817,.508)
  solid(...upper(flowerBed),davi.yaw,1.429,.663)
  for(const {ring} of stepLots){
    for(let j=0;j<ring.length;j++){
      const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length]
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.044,.123)
    }
  }
}

export const onSteps=(a:number,c:number)=>a< -81.8&&a> -182.71&&c>109.36&&c<151.55||
  a< -135&&a> -181&&c>133&&c<178.2
const cap=(x:number)=>Math.max(0,Math.min(1,x))
export function stepRise(a:number,c:number){
  if(c<121){
    const edge=cap((a+118.963)/1.057)*cap((-a-87.192)/.83)*cap((c-109.38)/.921)
    const turn=Math.hypot(Math.max(0,a+90.077),Math.max(0,c-114.856))
    const lip=a<=-90.077?cap((117.378+.011*(a+90)-c)/.728):cap((2.536-turn)/.677)
    const stairs=cap((a+113.027)/.528)*cap((-a-108.423)/3.372)*cap((116.669-c)/.467)
    const drive=cap((2.752-Math.abs(a+115.762))/.567)
    const apron=cap((116.875-c)/1.933)*(.732-.111*(a+118.014))
    const strip=cap(Math.max((c-114.178)/.781,(a+90.803)/.839))
    return edge*lip*strip*((.148+.253*stairs)*(1-drive)+drive*(.05+apron))
  }
  const west=c>128.20&&a< -138?cap((140.714+a)/.634):
    cap((c-125.643-.012*(a+137))/.627)*cap((a+140.77)/.574)
  const edge=cap((151.28-c)/1.512)*cap((-a-103.153)/.681)
  const turn=Math.hypot(Math.max(0,a+105.777),Math.max(0,128.65-c))
  const lip=a> -105.777||c>128.65&&a> -111?cap((2.606-turn)/.708):west
  const up=cap((c-126.041)/1.454)
  const drive=cap((2.193-Math.abs(a+117.87))/.482)
  const lower=cap((1.995-Math.abs(a+133.944))/.826)
  return edge*lip*(.145+.054*up-.09*lower+drive*(.382*up-.107-.088*(a+117.87)*up))
}
