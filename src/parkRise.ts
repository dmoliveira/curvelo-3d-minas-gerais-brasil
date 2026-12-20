import {coretoFrame} from './placement'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'

// The low threshold of the park is separate from the stairs to the
// bandstand. The path bends a little north of its axis at the avenue.
export const parkGate={from:21.769,to:20.624,shift:-.629,width:4.47,rise:.453}
const {from,to,shift,width,rise}=parkGate
const unit=(t:number)=>Math.min(1,Math.max(0,t))
function eased(t:number){
  t=unit(t)
  return t*t*(3-2*t)
}
export function parkRise(x:number,z:number){
  if(x<161||x>205||z< -370||z> -319)return 0
  const [u,v]=coretoFrame.local(x,z)
  const lawn=eased((Math.abs(u-shift)-2.4)/2.6)
  const west=unit((from+1.94*lawn-v)/(from-to+5.41*lawn))
  return rise*west*eased((z+370)/14)*eased((-319-z)/12)*eased((205-x)/12)
}

export function gardenSteps(b:Batch,walls:Walls,walk:Surface,ground:Ground){
  const frame=coretoFrame,yaw=frame.yaw
  const [x,z]=frame.world(shift,from)
  const base=ground(x,z),centre=b.at(x,base,z,yaw)
  const tread=(from-to)/3
  for(let j=0;j<3;j++){
    const h=rise*(j+1)/3
    centre.box(0x95816c,0,h/2-.036,-(j+.5)*tread,width,h+.068,tread+.002)
    centre.box(0xb29f88,0,h-.027,-(j+.5)*tread,width,.047,tread+.019)
    centre.box(0xc8b7a1,0,h-.017,-j*tread,width,.031,.037)
  }
  for(const s of [-1,1]){
    const w=s*(width/2+.097)
    const length=Math.hypot(from-to+.43,rise+.13)
    const angle=Math.atan2(rise+.13,from-to+.43)
    centre.box(0xb59d7c,w,.12,-.588,.19,.55,length,0,0,angle)
    centre.box(0xe5d4b1,w,.382,-.524,.207,.057,length,0,0,angle)
    walls.add(...frame.world(shift+w,from-.568),.195,from-to+.466,yaw)
  }
  // Continue the promenade behind the trees to the parked cars.
  walk.grid(...frame.world(shift,24.702),6.02,5.95,yaw,-.018,ground,.88)
}
