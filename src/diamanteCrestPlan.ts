import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {upper} from './diamantePlan.ts'
import {lowerBend} from './diamanteRowPlan.ts'
import {greySide,westSide,westRise} from './indaiaWestPlan.ts'
import {davi} from './miltonPlan.ts'
import {roof} from './survey.ts'

const line=(points:Pair[])=>points.map(upper)
export const face201:Pair=[-84.31,127.84]
export const face187:Pair=[-75.82,127.84]
export const face177:Pair=[-60.71,128.08]
export const sideWall:Pair=[-92.85,127.84]

// The street views show two low tiled houses and a taller one, with
// different gates and sill heights. MS 569 merges the first two and
// part of the third. Use the second survey (OB 28463) for the rear
// extent of the taller house, retaining its small MS wing (9015).
export const crestRoofs=[
  roof(569,12,'h',[0,1],line([
    [-84.31,129.14],[-92.61,129.14],[-91.69,145.86],[-84.31,145.32]
  ])),
  roof(1000003,10,'h',[0],line([
    [-75.82,128.94],[-84.31,128.94],[-84.31,129.14],[-84.31,145.32],[-84.31,147.39],
    [-75.82,147.39],[-75.82,132.23]
  ])),
  roof(9015,19,'h',[0],line([
    [-60.71,128.36],[-65.28,128.36],[-65.28,132.23],[-75.82,132.23],
    [-75.82,147.39],[-73.91,147.39],[-73.91,150.24],[-60.71,150.24]
  ])),
  roof(1125,10,'h',[0],line([
    [-92.85,147.82],[-92.85,156.64],[-84.59,156.64],[-84.59,147.82]
  ]))
]

// Diamante meets two offset side streets. Share the ends of the
// adjoining slabs so the road, map and walks agree at each joint.
export const crestLeft:Pair[]=[lowerBend[0],[-82.173,114.779],[-81.794,116.117],
  [-81.069,117.01],[-79.837,117.621],[-78.711,117.736],greySide[0]]
export const crestRight:Pair[]=[westSide[0],[-63.172,126.265],[-75.82,126.115],...lowerBend.slice(1)]
export const crestStreet=line([...crestLeft,...crestRight.slice(0,4)])
const front:Pair[]=[[-56.72,128.48],[-58.657,128.48],[-60.71,128.08],[-67.87,128.08],[-67.87,129.27],
  [-71.31,129.27],[-71.31,128.08],face187,face201,sideWall,[-92.85,159.72]]
export const crestWalk=line([...crestRight,[-95.53,159.72],...front.slice(1).reverse()])
export const crestLot={
  ring:line([...front,[-56.72,159.72]]),
  safe:davi.world(-69.624,127.4)
}
export const diamanteView={
  name:'Rua Diamante · Esquina das palmeiras',square:'Rua Diamante, 177',translateLabel:true,labelRadius:14,
  at:davi.world(-69.616,129.273),entry:davi.world(-69.618,128.439),
  spawn:davi.world(-71.166,120.479),look:davi.world(-69.608,129.187),pitch:.097
}
export const crestPole:Pair=[-80.27,126.44]
export const deadEndSign:Pair=[-93.962,127.618]
export const bin187:Pair=[-81.05,126.542]
export const sideBasket:Pair=[-94.497,153.60]
export const parkedTruck:Pair=[-63.538,124.75]

export function crestSolids(solid:Solid){
  for(let j=1;j<front.length;j++){
    const [x,z]=upper(front[j-1]),[u,v]=upper(front[j])
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.023,.192)
  }
  solid(...upper(crestPole),0,.314,.314)
  solid(...upper(deadEndSign),0,.088,.088)
  solid(...upper(bin187),davi.yaw,.663,.494)
  solid(...upper(sideBasket),davi.yaw,.507,.719)
  solid(...upper(parkedTruck),davi.yaw,4.746,1.918)
}

export const onCrest=(a:number,c:number)=>a> -95.893&&a< -58.657&&c>109.583&&c<130.31||
  a> -96.119&&a< -92.28&&c>128.19&&c<=159.72

const cap=(v:number)=>Math.max(0,Math.min(1,v))
// The stepped kerb below the grey gate separates two driveways.
// A short ramp runs along the footway between the drive and the
// higher walk, while the entrance recess remains level.
export function crestRise(a:number,c:number){
  if(c<125.42||a< -96.112||a> -58.657||c>160.48)return 0
  const blend=cap((a+59.413)/.756)
  const side=cap((a+95.731+.012*(c-150))/.647)*cap((-a-92.21)/.675)
  const turn=Math.hypot(Math.max(0,-93.025-a),Math.max(0,128.981-c))
  const corner=cap((2.611-turn)/.678)
  const lip=cap((c-125.654-.009*(a+84))/.685)
  const skirt=cap((128.843-c)/.821)
  const drive=cap((2.432-Math.abs(a+85.938))/.631)
  const grey=cap((a+84.516)/.721)*cap((-a-75.516)/.746)
  const ramp=cap((c-126.115)/1.709)
  const high=cap((a+76.271)/.912)
  const garage=cap((2.516-Math.abs(a+62.83))/.747)
  const recess=cap((1.837-Math.abs(a+69.594))/.643)*cap((c-127.123)/1.687)
  const apron=.144+drive*(.322*ramp-.088*(1-ramp))
  const sill=.268+.15*ramp-.112*cap((a+80.917)/1.403)*(1-ramp)
  const pavement=apron*(1-grey)+sill*grey
  const entrance=.154+.164*ramp-.122*recess-.071*garage*(1-ramp)
  const face=cap((129.924-c)/.709)*lip*(pavement*(1-high)+entrance*high)
  const flank=side*.136*cap((c-127.822)/1.121)
  const west=Math.max(face*corner*cap((a+95.751)/.49),flank)
  const raised=west*skirt+Math.max(flank,face*cap((a+93.926)/1.084))*(1-skirt)
  return raised*(1-blend)+westRise(a,c)*blend
}
