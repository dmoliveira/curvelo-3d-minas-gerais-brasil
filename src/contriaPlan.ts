import type {Pair} from './places'
import {frontage,roof} from './survey.ts'
import {largo,wallTurn,oddKerb} from './largoPlan.ts'

// The side of number 102 rises behind the workshop. Its pale return
// follows the Open Buildings outline more closely than the MS eaves.
// The two garage doors and green balcony face uphill on Rua Contria.
export const along=([s,d]:Pair)=>largo.world(s,d)
export const left102:Pair=[77.97,-17.283],right102:Pair=[77.764,-24.096]
export const front102=frontage(along(left102),along(right102),0,0)
export const depth102=18.617,width102=Math.hypot(.206,6.813)
const end=wallTurn[wallTurn.length-1]
export const highGate:Pair[]=[end,[76.31,-14.45],left102]
export const nextBay:Pair=[78.008,-34.358]
export const yardStart:Pair=[78.244,-37.852]
export const greyFrame=frontage(along(right102),along(nextBay),0,0)
export const porchLeft=6.969,porchRight=8.902,porchDepth=1.437
const porch=[greyFrame.world(porchLeft,0),greyFrame.world(porchLeft,-porchDepth),
  greyFrame.world(porchRight,-porchDepth),greyFrame.world(porchRight,0)]
export const contriaRoofs=[
  roof(1654,23,'h',[0],[along(left102),along(right102),
    front102.world(width102,-depth102),front102.world(0,-depth102)]),
  roof(6181,8,'h',[0],[along(right102),...porch,along(nextBay),
    ...([[42.09,-34.27],[42.222,-23.585],[53.521,-24.229],[53.587,-27.564],[59.062,-28.161]] as Pair[]).map(along),
    front102.world(width102,-depth102)])
]
export const upperKerb:Pair[]=[...oddKerb.slice(-2),[79.621,-9.562],[79.772,-14.496],
  [79.89,-17.209],[80.15,-24.154],[80.272,-29.51],[80.448,-37.852]]
export const contriaWalk=[...upperKerb.slice(1).map(along),along(yardStart),along(nextBay),
  ...porch.slice().reverse(),...[right102,left102,highGate[1],end,[75.939,-4.531] as Pair].map(along)]
export const contriaRoad=[...upperKerb.slice().reverse(),[78.359,2.675] as Pair,[78.74,4.912] as Pair,
  [90.848,4.912] as Pair,[88.073,-5.218] as Pair,[87.81,-37.912] as Pair].map(along).reverse()
export const contriaLot={ring:[...highGate,[59.737,-16.363] as Pair,[59.72,-14.325] as Pair].map(along),safe:largo.world(78.498,-13.393)}

const cap=(v:number)=>Math.min(1,Math.max(0,v))
export function contriaRise(s:number,d:number){
  if(d>-.117||d< -38||s<75.937||s>80.87)return 0
  const k=cap((-d-12.979)/4.267)
  const x=79.291-.032*d
  // Both leaves meet a level sill. The apron gets progressively
  // steeper downhill and unwinds before the next driveway.
  const apron=cap((x-s+.017)/(x-77.816-.03*(d+22.346)))
  const rise=.059+cap((d+27.312)/3.246)*(.379+.134*Math.max(0,Math.min(6.829,d+24.104)))
  const seam=cap((-d-1.157)/2.954)
  const entry=cap((-d-27.32)/2.271)
  const step=.156-.042*cap((2.157-Math.abs(d+31.978))/.752)
  return cap((x+.266-s)/.469)*seam*
    ((1-k)*.136+k*((1-entry)*(.062+apron*rise)+entry*step))
}
