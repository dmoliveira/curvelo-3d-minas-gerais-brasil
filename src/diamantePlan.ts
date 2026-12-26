import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {frontage,roof} from './survey.ts'

// Continuation of w342203744 to the T on w342203783. In Davi's frame
// the second coordinate increases up Indaiá. The first increases along
// Diamante towards JK. Keep the two corners quite different.
export const upper=([a,c]:Pair)=>davi.world(a,c)
const line=(points:Pair[])=>points.map(upper)
const block=(id:number,h:number,pts:Pair[],front:number[]=[])=>roof(id,Math.round(2*h),'h',front,line(pts))
export const diamanteRoofs=[
  // Narrow outbuilding beyond the last portal of the covered pitch.
  block(4025,4.78,[[19.752,80.121],[19.752,90.956],[25.109,90.691],[24.321,79.96],
    [29.217,79.446],[28.645,74.864],[19.752,74.864]],[0,6]),
  // OB 12911 preserves a longer return than MS 17681 on this side.
  block(17681,5.03,[[22.44,113.398],[46.773,112.554],[46.311,93.498],[40.942,93.616],
    [40.813,90.269],[34.67,90.452],[34.883,99.883],[22.151,100.16]],[0]),
  // The garage is underneath a separate short roof, visible in OB
  // 20671. Its neighbour and the tall stair tower sit further back.
  block(17685,4.633,[[28.699,134.503],[18.347,134.503],[19.326,154.71],[29.726,154.063]],[0]),
  block(5437,3.797,[[16.89,128.48],[11.046,128.48],[11.046,132.927],[11.56,151.077],
    [17.724,150.877],[17.304,136.25],[16.89,136.25]],[0]),
  block(14473,7.727,[[11.046,132.927],[3.178,132.927],[3.85,149.413],[10.941,149.413]],[0])
]

export const claySide=frontage(davi.world(19.752,74.616),davi.world(19.752,90),0,0)
export const gate90=frontage(davi.world(2.071,114.58),davi.world(6.45,109.215),0,0)
export const front115=frontage(davi.world(16.89,128.48),davi.world(2.19,128.48),0,0)
export const rightLip:Pair[]=[[8.989,65.38],[8.814,81.77],[8.554,97.43],[8.294,109.846],
  [8.063,113.395],[7.838,114.592],[7.333,115.706],[6.445,116.604],[5.251,117.18],[4.197,117.393],[-15.2,117.598]]
export const leftLip:Pair[]=[[17.835,74.511],[17.649,89.112],[17.38,102.861],[17.252,111.11],
  [17.422,114.353],[17.776,115.403],[18.482,116.335],[19.587,116.95],[20.696,117.136],[48,117.08]]
export const oppositeLip:Pair[]=[[-15.2,125.839],[2.19,125.752],[16.89,125.684],[30,125.53],[48,125.461]]
export const diamanteRoad=line([...rightLip,...oppositeLip,[48,117.08],...leftLip.slice(0,-1).reverse(),[10.533,74.511]])
export const upperPaths=[
  line([...rightLip,[-15.2,114.58],[2.071,114.58],[6.45,109.215],[6.45,65.38]]),
  line([...leftLip,[48,114.442],[25.007,114.442],[24.732,113.73],[23.039,113.73],
    [22.771,114.442],[19.752,114.442],[19.752,74.511]]),
  line([...oppositeLip,[48,128.48],[2.19,128.48],[-15.2,128.48]])
]
export const upperLots=[
  {ring:line([[6.45,65.38],[6.45,109.215],[2.071,114.58],[-15.17,114.58],[-15.17,65.38]]),safe:davi.world(7.169,91.478)},
  {ring:line([[19.752,74.616],[19.752,114.442],[22.771,114.442],[23.039,113.73],
    [24.732,113.73],[25.007,114.442],[47.306,114.442],[47.306,74.616]]),safe:davi.world(23.883,115.278)},
  {ring:line([[29.088,128.48],[-15.115,128.48],[-15.115,148.71],[29.088,148.71]]),safe:davi.world(8.114,127.364)}
]
export const upperPoles:Pair[]=[[18.194,57.293],[17.714,89.635],[15.101,126.465],[-14.025,126.256]]
export const upperStop:Pair=[7.936,109.586]
export const smallPalms:Pair[]=[[21.536,116.662],[27.304,116.641],[33.678,116.626],[39.076,116.548],[45.35,116.492]]
export const upperTrees:Pair[]=[[1.765,78.166],[.039,110.124],[20.822,111.686],[21.436,106.271],[21.105,101.331],[21.207,95.813]]
export const bin65:Pair=[24.776,126.201]
export function upperSolids(solid:Solid){
  for(const [i,lot] of upperLots.entries()){
    // Only the visible masonry. Enclosing the interior also protects
    // saved locations inside a garden when switching eras.
    for(let j=1;j<(i===0?4:i===1?7:2);j++){
      const [x,z]=lot.ring[j-1],[u,v]=lot.ring[j]
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v),.117)
    }
  }
  for(const p of upperPoles)solid(...upper(p),0,.309,.309)
  for(const p of smallPalms)solid(...upper(p),0,.174,.174)
  solid(...upper(upperStop),0,.078,.078)
  solid(...upper(bin65),davi.yaw,.967,.424)
  solid(...davi.world(19.935,115.253),davi.yaw,.386,1.692)
  for(const a of [19.557,23.881,24.893])solid(...davi.world(a,126.282),davi.yaw,1.178,.67)
}

// The outer concrete is a continuous walk by January 2026. On the
// other side the lip ends at the last palm and resumes around the bend.
const cap=(n:number)=>Math.max(0,Math.min(1,n))
export function onUpper(a:number,c:number){
  return c>65.16&&c<118&&a> -3&&a<21.88||c>111.4&&c<132.24&&a> -15.263&&a<48.261
}
export function upperRise(a:number,c:number){
  if(a< -15.72||a>48.36||c>=129.66)return 0
  const edge=Math.min(1,a+15.72,48.36-a)
  if(c>123){
    const lip=cap((c-125.21+.005*a)/.645)
    const ramp=cap((c-125.57)/2.981)
    const drive=Math.max(cap((1.972-Math.abs(a-13.236))/.617),cap((2.31-Math.abs(a-27.163))/.723))
    return edge*cap((129.66-c)/1.112)*lip*(.123+.18*ramp-.089*drive*(1-ramp))
  }
  if(c>118.339)return 0
  if(a<13&&a> -15.72){
    const side=cap((9.303-.016*(c-65.38)-a)/.64)*cap((a-5.91)/.674)
    const end=cap((117.835-.009*a-c)/.697)*cap((c-113.71)/.754)
    const curve=cap((Math.hypot(a-4.71,c-113.498)-3.487)/.712)
    const join=a>4.71&&c>113.498?1-curve:Math.max(side,end)
    const drive=cap((3.161-Math.abs(c-109.32+.923*(a-7.48)))/1.238)
    return edge*.14*join*(1-.649*drive)
  }
  if(c<74.51||a>48.36)return 0
  const side=cap((a-17.445+.014*(c-74.51))/.716)*cap((20.211-a)/.52)
  const end=cap((117.548-.005*a-c)/.695)*cap((c-113.74)/.625)
  const corner=a<20.34&&c>114.19?cap((3.534-Math.hypot(a-20.34,c-114.19))/.817):Math.max(side,end)
  const cut=cap((Math.abs(c-114.213)-1.368)/2.73)+cap((a-18.39)/3.572)
  return .136*edge*corner*Math.min(1,.28+.72*cut)
}
