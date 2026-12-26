import {onGarden,gardenSolids,gardenRise,gardenLot,shedLot,yardLot,loadingLot,gardenWalk,shedWalk} from './contriaGardenPlan.ts'
import {onCrest,crestSolids,crestRise,crestLot,crestWalk} from './diamanteCrestPlan.ts'
import {onMarcio,marcioSolids,marcioRise,marcioLots,marcioWalks} from './marcioPlan.ts'
import {onSteps,stepSolids,stepRise,stepLots,lowerPaths} from './diamanteRowPlan.ts'
import {onSchool,schoolLot,schoolRise,schoolSolids,northPaths} from './crechePlan.ts'
import {westLots,westSolids,westRise,onWest,westPaths} from './indaiaWestPlan.ts'
import {upperLots,upperSolids,upperRise,onUpper,upperPaths} from './diamantePlan.ts'
import {playRise,playSolids} from './playPlan.ts'
import {apronSolids,rimRise} from './largoApron.ts'
import {bridgeRise,bridgeSolids,onBridge,southEnd} from './bridgePlan.ts'
import {lastLots} from './policenaLots.ts'
import {policenaRise,policenaSolids,walledYard} from './policenaPlan.ts'
import {curbAt,fieldRise,fieldSolids,fenceAt,inField} from './fieldPlan.ts'
import {milton,davi,homes,wall130} from './miltonPlan.ts'
import {arenaBarriers,inArena,onClubWalk,frontGap,arena} from './arenaPlan.ts'
import {endBarriers,endRise,onDaviEnd} from './daviEndPlan.ts'
import {chapelRise,churchPath,churchBarriers,gasLot,serviceLots} from './somPlan.ts'
import {contriaLot,contriaRise,contriaWalk} from './contriaPlan.ts'
import {nearLargo,parkingRise,parkingSolids} from './largoParking.ts'
import {largo,oddSolids,oddRise,onOddWalk,oddLots} from './largoPlan.ts'
import {indaiaLots,indaiaRise,indaiaSolids,onIndaiaWalk} from './indaiaPlan.ts'
import {avenueEdge,side,sideEdge,washSolids} from './washPlan.ts'
import type {Pair} from './places'

export const toWorld=(p:Pair)=>milton.world(...p)
export const centimetres=([x,z]:Pair):Pair=>[x*100,z*100]
export const homeTrees:[number,number,number,number][]=[
  // Positions are the trunks. Height and spread are independent.
  [-35.94,-6.29,9.39,6.84],[-31.61,-6.095,8.32,5.14],
  [-21.834,-6.318,3.864,5.284],[-12.517,-6.412,5.021,3.919],[-8.278,-6.58,6.981,4.196],
  [3.44,-6.73,3.999,4.443],[9.02,-7.918,4.396,4.689],[18.11,-11.731,4.556,4.858],
  [...milton.local(...davi.world(68.704,1.372)),4.294,2.277]
]
export const homePoles:Pair[]=[[-33.76,-5.96],[1.32,-6.48]]
export const homeCars:[number,number,number,number][]=[
  // Park the hatch one bay farther down. Both entrances stay visible
  // and a player can cross straight from either public arrival.
  [-15.918,-4.374,.042,0xf1f3f0],[4.267,-5.015,.062,0xb1b8bb],
  [...milton.local(...davi.world(39.283,2.967)),davi.yaw-milton.yaw,0xa7acb0]
]
export const homeSigns:Pair[]=[[10.96,-8.61],[20.78,-12.39]]
export const lowerKerb:Pair[]=[
  [32.778,1.899],[41.94,1.852],[58.949,1.719],[70.093,1.635],
  [77.77,1.596],[83.551,1.539],[85.454,1.491],[86.176,1.334],
  [87.228,.769],[87.823,-.064],[87.905,-1.09],[87.66,-2.253]
]
export const daviKerb=(a:number)=>1.897-.007*(a-32.77)
export const homeKerb:Pair[]=[
  [-52.76,-9.447],[-52.626,-8.385],[-52.28,-7.42],[-51.78,-6.49],[-50.987,-5.81],[-50.11,-5.436],[-48.91,-5.208],
  [-38.92,-5.392],[-27.52,-5.622],[-14.93,-5.866],[-7.155,-6.023],[-1.559,-6.114],[3.77,-6.274],
  [5.31,-6.462],[7.71,-7.022],[10.83,-8.193],[15.36,-10.041],[21.84,-12.714],...lowerKerb.map((p)=>milton.local(...davi.world(...p)))
]

// Use the same swept edge on the map and under the player's feet.
export const forkApron:Pair[]=[
  [-60,-10],[-53.17,-9.5],...homeKerb,
  side(94.28,-2.511),side(98.826,13.775),...sideEdge.map(p=>side(...p)),...avenueEdge,
  [120.889,-13.43],[130.13,-4.287],[120.762,3.365],[85,3.323],[37.64,3.087],
  [32.12,3.511],[12,3.886],[1,3.1],[-14,7.54],[-17,3.137],[-56,4.353]
]
export const forkWalk=[homes.world(-51.093,-2.01),homes.world(-50.97,-.187),homes.world(.9,-.187),
  davi.world(0,-.171),davi.world(83.206,-.171),davi.world(83.377,-2.587),...homeKerb.map(toWorld).reverse()]
export const fencedLots=[...indaiaLots,...upperLots,...westLots,schoolLot,...stepLots,crestLot,...marcioLots,gardenLot,shedLot,yardLot,loadingLot,...oddLots,contriaLot,gasLot,walledYard,...lastLots,...serviceLots]

function insideRing(ring:Pair[],x:number,z:number){
  let inside=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [a,b]=ring[i],[c,d]=ring[j]
    if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
  }
  return inside
}

// When switching back from 1963 a private lot may have appeared
// around the player. Return to the pavement on that very frontage.
export function escapeNewLot(point:Pair):Pair{
  for(const {ring,safe} of fencedLots)if(insideRing(ring,...point))return [...safe]
  return point
}

export const onMilton=(x:number,z:number)=>{
  if(x<260||x>709||z< -1126||z> -774)return false
  const [u,v]=milton.local(x,z)
  if(u< -142&&u> -216&&v>7&&v<Math.min(95,(-u-145)*4+79))return true
  if(u< -208&&u> -253&&v> -22&&v<28)return true
  if(u< -48&&u> -96&&v< -4&&v> -96)return true
  if(u< -60&&u> -217&&v<9&&v>(u< -92?-88:-14))return true
  if(u>37&&u<82&&v>4&&v<55&&inArena(x,z))return true
  if(u>=-59&&u<44&&v>=-25&&v<15||u>=35&&u<124&&v>=-22&&v<11)return true
  const [a,c]=davi.local(x,z)
  if(a< -12&&a> -81&&c>1&&c<26.81)return true
  if(a< -74&&a> -92&&c>10&&c<50.405||a< -87&&a> -119&&c>8&&c<40)return true
  if(nearLargo(u,v,-a,12.552-c)||a< -116&&a> -203&&c<72&&c> -53)return true
  if(onGarden(a,c)||onCrest(a,c)||onMarcio(a,c)||onSteps(a,c)||onSchool(a,c)||onWest(a,c)||onUpper(a,c)||a>2.76&&a<20&&c>17&&c<74.71)return true
  return a>=23&&a<99.61&&c>=-5&&c<37.55&&v<=-6
}

const cap=(s:number)=>Math.min(1,Math.max(0,s))
// Read the changing pavement width from the same polyline as the
// visible kerb. The last half stride eases the eye down to the road.
const widths=homeKerb.map(p=>homes.local(...toWorld(p)))
function kerbWidth(u:number){
  for(let i=1;i<widths.length;i++){
    const [x,z]=widths[i]
    if(u>x)continue
    const [a,c]=widths[i-1]
    return c+(z-c)*cap((u-a)/(x-a))
  }
  return widths[widths.length-1][1]
}
const offKerb=(gap:number)=>cap(1-gap/.43)
export function homeRise(x:number,z:number){
  if(x<260||x>671||z< -1126||z> -774)return 0
  const [s,t]=milton.local(x,z)
  if(x<496&&z< -910){
    const [a,c]=davi.local(x,z)
    if(onGarden(a,c))return c<34.51?Math.max(gardenRise(a,c),chapelRise(-a,12.552-c)):gardenRise(a,c)
    if(onCrest(a,c)&&c>125.42)return crestRise(a,c)
  }
  if(x<427&&z< -955){
    const [a,c]=davi.local(x,z)
    if(onMarcio(a,c)&&(a< -99||c>159.72)){
      const join=cap((c-150.421)/1.113)
      return (1-join)*stepRise(a,c)+join*marcioRise(a,c)
    }
    if(onSteps(a,c)&&(a>=-118.963||c>125.01)){
      const join=c<121&&a< -117.96?schoolRise(a,c):0
      return stepRise(a,c)+join
    }
  }
  if(x<524&&z< -963){
    const [a,c]=davi.local(x,z)
    if(onSchool(a,c)){
      const rise=schoolRise(a,c)
      if(c>31.5||rise>.001)return rise
    }
  }
  if(x<431&&z< -891&&t>92){
    const [a,c]=davi.local(x,z)
    if(a< -14.306||c>127.214&&a< -12.64){
      const t=cap(Math.max((-14.306-a)/1.302,(c-127.214)/1.311))
      return t*westRise(a,c)+(1-t)*upperRise(a,c)
    }
  }
  if(s< -162&&t>46.78)return rimRise(s,t)
  if(s<=southEnd&&t<29&&t> -28)return bridgeRise(s,t)
  if(s< -178.22&&s>southEnd&&t>6&&t<27.8)return playRise(x,z,s,t)
  if(s> -65&&s< -49.641&&t< -8.076&&t> -93){
    if(s>=-60.294||t< -10.776)return policenaRise(s,t)
    const k=cap((-8.141-t)/2.635)
    return k*policenaRise(s,t)+(1-k)*fieldRise(s,t)
  }
  if(s< -60.294&&t<5.787)return fieldRise(s,t)
  if(s>35&&s<120&&t>2.91&&(t<8.51||s>=37.6&&inArena(x,z)||s>52&&s<62&&t<11.51)){
    if(s<81&&t>4.71&&inArena(x,z))return .07
    const ramp=cap((4.833-Math.abs(s-57.126))/1.137)*cap((t-3.853)/2.076)
    return cap((t-2.956)/.552)*cap((s-35)/1.744)*cap((119.56-s)/2.733)*
      cap((s>52&&s<62?11.5-t:6.493-t)/1.107)*(.142-.074*ramp)
  }
  if(s<3&&t>3){
    const [a,c]=largo.local(x,z)
    if(a>87.67&&a<119.001&&c<2.32)return chapelRise(a,c)
    if(a>=119&&a<178&&c<2.32)return endRise(a,c)
    if(a>75.934&&a<81&&c<-.113)return Math.max(contriaRise(a,c),oddRise(a,c))
    if(a>13&&a<81&&c<3.54)return oddRise(a,c)
    if(a>27)return parkingRise(a,c,s,t)
  }
  if(s>2&&t>3){
    const [a,c]=davi.local(x,z)
    if(c>=(a<13?65.38:74.511))return upperRise(a,c)
    return indaiaRise(x,z,s,t)
  }
  const [u,v]=homes.local(x,z)
  if(u< -52.73||v< -37||v>4.08)return 0
  if(u<=10.95&&v>=-.45){
    const drive=Math.max(cap((1.96-Math.abs(u-wall130.garage))/.58),cap((2.31-Math.abs(u+.77))/.712))
    const ramp=cap((3.443-v)/3.331),lip=cap((3.23-v)/.613)
    return offKerb(v-kerbWidth(u))*(.102+cap((2.7-v)/2.79)*.058+drive*(.224*ramp-.052*(1-lip)))
  }
  const [a,c]=davi.local(x,z)
  if(a< -4.14||a>88.13||c< -2.47||c>2.51)return 0
  if(a>32.778){
    const drive=Math.max(cap((1.848-Math.abs(a-35.864))/.58),cap((2.999-Math.abs(a-43.107))/.46),
      cap((1.98-Math.abs(a-57.53))/.497),cap((2.439-Math.abs(a-61.581))/.587))
    return offKerb(c-daviKerb(a))*(.106+cap(1-c/daviKerb(a))*.073-drive*cap((c-.445)/1.058)*.081)*cap((88.25-a)/3.687)
  }
  if(c< -.34)return 0
  const door=cap((2.66-Math.abs(a-2.78))/1.3)
  return offKerb(c-1.891)*(.113+cap((1.91-c)/1.779)*(.053+.174*door))
}

export function onMiltonPath(x:number,z:number){
  if(!onMilton(x,z))return false
  const [s,t]=milton.local(x,z)
  if(s<=southEnd)return onBridge(s,t)
  if(t< -6.447&&(s> -54.66&&s< -50.856&&t> -77.64||s> -63.337&&s< -60.781&&t> -91.68))return true
  if(s< -61.114&&s> -216.16&&(t<curbAt(s)+.171&&t>fenceAt(s)-.181||inField(s,t)))return true
  if(onClubWalk(s,t)||onIndaiaWalk(x,z,s,t)||onOddWalk(...largo.local(x,z)))return true
  if(s< -21&&t>16){
    const [p,q]=largo.local(x,z)
    if(churchPath(p,q)||onDaviEnd(p,q))return true
    if(p>76.556&&p<79.02&&q<1.297&&q> -16.761)return true
    if(p>76.176&&p<80.468&&q<= -16.76&&q>= -37.853&&insideRing(contriaWalk,x,z))return true
  }
  const [l,r]=arena.local(x,z)
  if(inArena(x,z)||l>frontGap[0]-1&&l<frontGap[1]+2.2&&r>19&&r<24.3)return true
  const [u,v]=homes.local(x,z)
  if(u> -51.98&&u<=10.95&&v>.435&&v<kerbWidth(u))return true
  const [a,c]=davi.local(x,z)
  if(onGarden(a,c)&&(insideRing(gardenWalk,x,z)||insideRing(shedWalk,x,z)))return true
  if(onCrest(a,c)&&insideRing(crestWalk,x,z))return true
  if(onMarcio(a,c)&&marcioWalks.some(ring=>insideRing(ring,x,z)))return true
  if(onSteps(a,c)&&lowerPaths.some(ring=>insideRing(ring,x,z)))return true
  if(onSchool(a,c)&&northPaths.some(ring=>insideRing(ring,x,z)))return true
  if(onWest(a,c))return westPaths.some(ring=>insideRing(ring,x,z))||onUpper(a,c)&&upperPaths.some(ring=>insideRing(ring,x,z))
  return onUpper(a,c)&&upperPaths.some(ring=>insideRing(ring,x,z))||a> -4&&a<86.18&&c>.442&&c<(a<32.81?1.92:daviKerb(a))
}

// Keep the pedestrian strip open behind the trees. These dimensions
// also drive map hit testing, camera arrivals and the parked car bounds.
export function homeSolids(solid:(x:number,z:number,yaw:number,w:number,d:number)=>void){
  washSolids(solid)
  arenaBarriers(solid)
  indaiaSolids(solid)
  upperSolids(solid)
  westSolids(solid)
  schoolSolids(solid)
  stepSolids(solid)
  marcioSolids(solid)
  crestSolids(solid)
  gardenSolids(solid)
  oddSolids(solid)
  parkingSolids(solid)
  churchBarriers(solid)
  endBarriers(solid)
  fieldSolids(solid)
  bridgeSolids(solid)
  apronSolids(solid)
  playSolids(solid)
  policenaSolids(solid)
  solid(...homes.world(-22.81,-.103),homes.yaw,1.721,.218)
  solid(...davi.world(66.705,-.069),davi.yaw,6.798,.122)
  solid(...davi.world(80.857,-.079),davi.yaw,6.332,.193)
  for(const [u,v,,span] of homeTrees){
    const trunk=Math.min(.374,span*.084)
    solid(...milton.world(u,v),u<11?homes.yaw:davi.yaw,trunk,trunk)
  }
  for(const p of homePoles)solid(...toWorld(p),0,.294,.294)
  for(const p of homeSigns)solid(...toWorld(p),0,.071,.071)
  for(const [u,v,r] of homeCars)solid(...milton.world(u,v),milton.yaw+r,4.196,1.78)
}
