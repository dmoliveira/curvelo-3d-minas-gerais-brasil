import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {frontage,roof} from './survey.ts'
import {brickFence} from './indaiaPlan.ts'

// Descending Davi, the odd side faces east in the same plane
// for over 50 m. Positive depth is out towards the row of trees.
export const largo=frontage(davi.world(0,12.552),davi.world(-100,12.552),0,0)
const xy=([x,z]:number[])=>largo.world(x,z)
const corner=largo.local(...brickFence[0])
export const frontTree:Pair=[22.321,1.937]
export const bin:Pair=[21.708,1.886]
export const stopPole:Pair=[15.482,2.218]
export const shopPole:Pair=[43.531,1.943]
export const artPole:Pair=[75.472,1.936]
export const endTrees:Pair[]=[[70.923,1.683],[74.348,2.442]]
export const palmWall:Pair[]=[corner,[16.817,0],[29.947,0],[33.885,0]]
export const wallTurn:Pair[]=[[45.435,0],[48.97,0],[56.148,0],[71.431,0],[75.856,.06],[76.116,-9.338]]
export const orangeGate:Pair[]=[[38.148,0],[38.148,-4.573],[40.316,-4.573],[40.316,0]]
export const oddKerb:Pair[]=[[13.77,2.64],[15.82,2.434],[20.66,2.372],[25.648,2.328],
  [29.72,2.312],[33.907,2.279],[41.674,2.29],[45.69,2.38],[49.11,2.47],
  [56.476,2.443],[70.693,2.4],[74.093,2.38],[75.788,2.324],[76.839,2.093],
  [77.942,1.547],[78.74,.808],[79.11,-.122],[79.31,-1.331],[79.32,-4.531]]
export const oddWalk=[...oddKerb.slice().reverse(),...palmWall,...orangeGate,...wallTurn.slice(0,4),[76.108,-4.531] as Pair].map(xy)
export const plateLot:Pair[]=[[29.947,0],[33.885,0],[33.885,-12.348],[30.187,-12.348]]
export const autoLot:Pair[]=[...wallTurn,[76.116,-14.325],[45.435,-14.325]]
export const oddLots=[
  {ring:[...palmWall.slice(0,3),[29.947,-14.002] as Pair,[13.218,-14.002] as Pair].map(xy),safe:largo.world(24.734,1.141)},
  {ring:plateLot.map(xy),safe:largo.world(31.814,1.014)},
  {ring:autoLot.map(xy),safe:largo.world(55.883,1.228)}
]
export const oddRoofs=[
  // 137 and 149 share one upper floor. The right roller at 137 was
  // raised in one pass. Model just the visible shallow bay beneath it.
  roof(11440,17,'b',[0,4,5],[[33.885,0],...orangeGate,[45.435,0],[45.435,-12.35],
    [40.628,-12.35],[40.628,-20.492],[35.175,-20.492],[35.175,-12.35],[33.885,-12.35]].map(xy)),
  // Two distinct canopy ridges and an unroofed apron behind the
  // sliding gate. The cream building to the rear belongs to the next lot.
  roof(8695,7,'w',[0],[[48.816,-2.167],[55.674,-2.167],[55.674,-12.393],[48.816,-12.393]].map(xy)),
  roof(2227,7,'w',[0],[[56.574,-.383],[66.997,-.383],[66.997,-6.529],[56.574,-6.529]].map(xy))
]

export function oddSolids(solid:Solid){
  for(const line of [palmWall,wallTurn]){
    for(let i=1;i<line.length;i++){
      const [x,z]=xy(line[i-1]),[u,v]=xy(line[i])
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.158)
    }
  }
  for(const at of [shopPole,artPole,stopPole,frontTree,...endTrees])solid(...xy(at),largo.yaw,.312,.312)
  solid(...xy(bin),largo.yaw,.49,.342)
  solid(...largo.world(39.232,-4.062),largo.yaw,2.066,.954)
}

const cap=(x:number)=>Math.max(0,Math.min(1,x))
export function oddRise(s:number,d:number){
  if(s<12.962||s>80.011||d< -6||d>3.059)return 0
  if(d<=.019&&s>=38.142&&s<=40.32)return .293
  const top=cap((2.725-d)/.599)*cap((s-13.124)/1.143)*cap((79.47-s)/2.851)
  const drive=Math.max(cap((2.522-Math.abs(s-31.935))/.601),cap((5.579-Math.abs(s-50.86))/.861))
  const shop=cap((s-33.616)/.583)*cap((46.811-s)/1.669)
  return top*(.13+.048*cap((2.363-d)/2.353)-drive*.103+shop*(.101+.11*cap((s-41.879)/1.759)))
}
export function onOddWalk(s:number,d:number){
  if(s>=38.59&&s<=39.85&&d> -3.117&&d<1.833)return true
  return s>14.383&&s<77.013&&d>.351&&d<2.263
}
