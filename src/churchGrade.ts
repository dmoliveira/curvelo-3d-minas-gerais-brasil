import {matrizFrame} from './placement'
import type {Ground} from './landmarks'

// The two pairs of portals share sightlines through the nave. Local x is
// positive west, z positive north. Heights and runs are inferred from the
// visible risers, using the surveyed front edge for scale.
export const towerDoor={v:14.211,gap:2.334,lintel:4.051}
export const chapelDoor={v:-5.861,gap:1.858,lintel:3.574}
export const sideDoors=[towerDoor,chapelDoor]
export const churchFloor=.105,riser=.153
export const eastRamp={run:5.67,width:1.482}
export const stairsAtMatriz=[
  {door:towerDoor,side:1,count:9,tread:.327,landing:.672,width:2.918},
  {door:towerDoor,side:-1,count:3,tread:.357,landing:eastRamp.width,width:3.113},
  {door:chapelDoor,side:1,count:12,tread:.311,landing:.462,width:2.368},
  {door:chapelDoor,side:-1,count:5,tread:.329,landing:.394,width:2.089}
]

export type MatrizStair=typeof stairsAtMatriz[number]
export function treadEnd(stair:MatrizStair,index:number){
  const {landing,tread,count}=stair
  // Top tread includes the landing. On the longer western stair the
  // bottom tread is almost double the depth of its neighbours.
  return landing+index*tread+(index===count-1&&count===12?.264:0)
}

const unit=(t:number)=>Math.min(1,Math.max(0,t))
const ease=(t:number)=>{t=unit(t);return t*t*(3-2*t)}

// Keep the floor level across both thresholds. The park on the north
// is higher than the rear street. Dom Pedro II drops more sharply than
// the sunlit eastern pavement. Blend back into the elevation grid on
// the far sides of the surrounding blocks.
export function parishGrade(x:number,z:number,h:number,base:number){
  if(x<=84||x>=260||z<=-403||z>=-232)return h
  const [u,v]=matrizFrame.local(x,z)
  const join=ease((x-84)/49)*ease((260-x)/49)*ease((z+403)/37)*ease((-232-z)/31)
  const west=u>0
  const along=ease((6.79-v)/10.31)
  const steps=west?9+3*along:3+2*along
  // Along the line of shops spread the fall over most of the block.
  // Keep the crossing itself level in front of the middle doorway.
  const start=west?30.97+21.28*ease((165-x)/7.93):25.42
  const drop=(riser*steps-churchFloor)*ease((start-v)/(start-15.84))
  // Anchor the model at its centre. Keep the terrace on the east
  // distinct from the sloping approach behind the chancel.
  const side=ease((Math.abs(u)-1.67)/6.638)
  const behind=ease((-v-16.4)/11.894)
  const target=base+12*riser-churchFloor-drop*side*(1-behind)
    -behind*((12-7*ease((7.22-u)/15.66))*riser-churchFloor)
  return h+(target-h)*join
}

export function flightEdges(stair:MatrizStair,index:number):[number,number]{
  const {count,width}=stair
  const half=width/2
  if(count===9)return [-half,half+.288*Math.max(0,index-4)]
  if(count===3)return [-half,half]
  const grow=(count===5?.365:.172)*Math.max(0,index-(count===5?1:3))
  return [-half-grow,half+grow]
}

// The same dimensions drive the displayed steps and the continuous
// walking surface. A level nave meets each landing at the same height.
export function parishWalk(x:number,z:number,ground:Ground){
  if(x<155||x>188||z< -312||z> -265)return
  const [u,v]=matrizFrame.local(x,z)
  const r=Math.abs(u)-9
  if(v< -21||v>21.3)return
  const datum=()=>ground(matrizFrame.east,matrizFrame.south)
  if(r<0)return datum()
  const south=towerDoor.v-v
  if(u<0&&r<eastRamp.width&&south>1.5565&&south<=1.5565+eastRamp.run){
    const f=(south-1.5565)/eastRamp.run
    return datum()+churchFloor-f*3*riser
  }
  for(const stair of stairsAtMatriz){
    if(u*stair.side<0)continue
    const {door,landing,count,tread}=stair
    const to=treadEnd(stair,count-1)
    if(r>to)continue
    const i=Math.min(count-1,Math.ceil(Math.max(0,r-landing)/tread))
    const [lo,hi]=flightEdges(stair,i)
    if(v-door.v<lo||v-door.v>hi)continue
    const down=Math.min(count-1,Math.max(0,(r-landing+tread*.51)/tread))
    const bottom=treadEnd(stair,count-2)+tread*.49
    const f=unit((r-bottom)/(to-bottom))
    return datum()+churchFloor-riser*(down+f)
  }
}
