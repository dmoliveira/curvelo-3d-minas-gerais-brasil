import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {milton} from './miltonPlan.ts'

// The mapped bridge way is just the length over the stream. The masonry
// piers and the two raised walks continue well past both ends of that way.
const clamp=(a:number)=>Math.min(1,Math.max(0,a))
const world=([u,v]:Pair)=>milton.world(u,v)
export const southEnd=-213.86,northEnd=-230.986
export const axis=(u:number)=>3.146-.0196*(u-southEnd)
export const rail=(u:number,side:number):Pair=>[u,axis(u)+5.724*side]
export const bridgeKerb=(u:number,side:number)=>axis(u)+4.217*side
// The inside kerb continues straight for another metre beyond the
// pier before bending. The leading edge of the opposing kerb is flush.
const flare=-232.02
export const returnAt=(u:number)=>bridgeKerb(northEnd,1)+1.021*Math.max(0,flare-u)
export const turn:Pair=[flare,returnAt(flare)]
export const bridgeRoad:Pair[]=[
  [southEnd,bridgeKerb(southEnd,-1)],[northEnd,bridgeKerb(northEnd,-1)],[-245.52,-.831],
  [-248.233,-.367],[-250.16,.518],[-258.46,.361],[-263.921,1.871],[-263.921,8.316],
  [-256.117,8.14],[-244.681,17.046],[-241.544,17.493],turn,[northEnd,bridgeKerb(northEnd,1)],
  [southEnd,bridgeKerb(southEnd,1)]
].map(([u,v])=>milton.world(u,v))
export const bridgeWalks=[-1,1].map(side=>{
  const ring:Pair[]=[[southEnd,bridgeKerb(southEnd,side)],[northEnd,bridgeKerb(northEnd,side)]]
  if(side<0)ring.push([-245.52,-.831],[-248.233,-.367],[-248.229,-3.164],[-232.019,-3.056])
  else ring.push(turn,[-241.544,17.493],[-240.361,18.614])
  ring.push(rail(northEnd,side),rail(southEnd,side))
  return (side>0?ring.reverse():ring).map(world)
})
export const bankWire:Pair[][]=[
  [rail(northEnd,-1),[-232.019,-3.056],[-245.386,-3.124]],
  [rail(northEnd,1),[-240.361,18.614]]
].map(line=>line.map(([u,v])=>milton.world(u,v)))
export const warning:Pair=[-234.415,-1.167],bridgePole:Pair=[-242.111,-1.526]
export const bankSigns:Pair[]=[warning,[-232.543,9.788],[-240.576,16.776]]
export const seats:Pair[]=[-209.178,-207.763,-206.348,-204.012,-202.597,-201.182].map(u=>[u,-3.906])
export const palms:[number,number,number,number][]=[
  [-212.63,-7.736,2.743,4.62],[-205.197,-4.94,1.896,3.76],[-200.017,-4.746,1.821,3.45]
]
export const streamTrees:[number,number,number,number][]=[
  [-210.105,-5.316,6.889,5.528],[-215.72,11.261,12.344,10.117],[-217.158,16.852,9.226,7.631],
  [-219.585,-9.395,8.047,6.015],[-222.42,-12.869,10.438,10.397],[-231.814,-7.822,6.962,5.78],
  [-242.362,-4.398,5.452,5.494],[-247.327,-1.936,7.182,7.227],[-231.007,14.046,6.687,5.394],
  [-225.71,-19.926,9.216,10.719],[-229.264,18.136,8.669,7.374],[-225.114,24.391,8.381,8.669],
  [-219.463,26.574,8.754,6.894],[-240.049,23.739,8.272,6.516]
]

// The walk and the bed need different elevations at the same x,z.
// Use the exact mapped stream line, with a short blend to the normal
// terrain on either bank. The depth is an estimate, not a water survey.
export const channelAt=(v:number)=>-224.43+.11899*v
export function drop(u:number,v:number){
  const fade=Math.max(0,(Math.abs(v-1)-15)/11,(Math.abs(u-channelAt(v))-1.22)/5.39)
  return fade>=1?0:2.658*(1-fade*fade*(3-2*fade))
}
export function channelDepth(x:number,z:number){
  if(x<580||x>650||z< -1112||z> -1055)return 0
  return drop(...milton.local(x,z))
}

export function bridgeRise(u:number,v:number){
  const side=v<3?-1:1
  const d=side*(v-axis(u))
  if(u<=southEnd&&u>=northEnd&&d<5.93)
    return .218*clamp((d-3.979)/.447)
  if(u<northEnd){
    const rise=.136+.082*clamp((u-northEnd+2.27)/2.27)
    if(side<0&&u> -248.23&&v> -3.649)
      return rise*clamp((.238+bridgeKerb(northEnd,-1)+.005*(u-northEnd)-v)/.447)*clamp((u+248.23)/1.52)
    if(side>0&&v<returnAt(u)+2.641&&u> -241.63)
      return rise*clamp((v-returnAt(u)+.238)/.447)*clamp((u+241.63)/1.142)
  }
  return -drop(u,v)
}
export function onBridge(u:number,v:number){
  if(u>southEnd||u< -246.21)return false
  if(u>=northEnd){
    const d=Math.abs(v-axis(u))
    return d>=4.176&&d<=5.744
  }
  if(v<0)return v>=-2.691&&v<=-.701
  const d=v-returnAt(u)
  return u> -241.721&&d>-.087&&d<2.153
}
export function bridgeSolids(solid:Solid){
  for(const side of [-1,1]){
    const a=world(rail(southEnd,side)),b=world(rail(northEnd,side))
    const [x,z]=a,[u,v]=b
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.107)
    for(const end of [a,b])solid(...end,milton.yaw,.488,.498)
    // The reeds follow the skew of the stream. Leave the full deck open.
    const d=side<0?-11.827:16.465
    solid(...milton.world(channelAt(d),d),milton.yaw+Math.atan(.11899),3.635,side<0?17.614:13.432)
  }
  for(const line of bankWire)for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[u,v]=line[i]
    solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.115)
  }
  for(const p of seats)solid(...world(p),milton.yaw,1.383,.546)
  for(const [u,v] of [...palms,...streamTrees])solid(...milton.world(u,v),0,.304,.304)
  for(const p of bankSigns)solid(...world(p),0,.075,.075)
  solid(...world(bridgePole),0,.31,.31)
}
