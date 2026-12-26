import type {Pair} from './places'
import type {Use} from './footprints'
import {frontage,roof} from './survey.ts'

// The common node with Rua Davi and the junction with Policena on
// w128365359. Station increases uphill toward JK. The even side is at
// negative offsets. These metres describe the street, not parcel titles.
export const milton=frontage([507.9,-886.45],[480.25,-836.89],0,0)
export const towardField=-56.75
export const wallLine=(u:number)=>-9.69-u*.04
export const homes=frontage(milton.world(0,wallLine(0)),milton.world(1,wallLine(1)),0,0)
const bend:Pair=[10.95,-10.22]
export const davi=frontage(milton.world(...bend),milton.world(21.06,-14.42),0,0)
export const bendLength=10.95
export const wall130={left:-15.17,door:-10.04,garage:-4.95,right:-3.16}

function site(id:number,h:number,ring:Pair[],faces=[0],use:Use='h'){
  return roof(id,Math.round(h*2),use,faces,ring.map(p=>milton.world(...p)))
}

// Recover the missing low roofs from the second survey. The 5256 outline
// spanned two houses on different levels and part of the wall on Policena.
// The slim door of 130 precedes its own garage. At 94 a second entrance
// rounds the bend. The next tiled veranda belongs to the side street.
const edge=(u:number):Pair=>[u,wallLine(u)]
export const miltonRoofs=[
  site(5256,4.45,[edge(-50.86),edge(-39.15),[-39.94,-37.58],[-45.28,-37.4],[-45.18,-33.48],[-51.13,-33.13]]),
  site(-5861,4.1,[edge(-39.15),edge(-27.32),[-27.52,-14.67],[-39.31,-14.03]]),
  site(-4232,3.5,[[-39.31,-14.05],[-27.57,-14.73],[-28.3,-29.9],[-34.72,-29.54],[-34.64,-27.47],[-38.8,-27.24]],[]),
  site(15544,3.14,[edge(-27.32),edge(-23.59),[-23.79,-14.9],[-27.51,-14.6]]),
  site(-19941,3.43,[edge(-22.03),edge(wall130.left),[-15.75,-14.58],[-22.14,-14.13]]),
  site(10024,5.19,[edge(wall130.left),edge(wall130.right),[-3.63,-36.91],[-8.92,-36.54],[-9.12,-39.7],[-14.41,-39.1],
    [-13.64,-33.55],[-13.29,-21.82],[-14.96,-21.73]]),
  site(13118,5.92,[edge(wall130.right),edge(.8),bend,[21.06,-14.42],[15.21,-31.56],[6.91,-30.9],[6.7,-32.99],[-1.93,-32.21]],[0,1,2]),
  site(6179,5.25,[[21.06,-14.42],[41.28,-22.82],[35.74,-39.45],[18.89,-32.7],[23.2,-22.4]]),
]

// The coarse elevation grid tilts the whole fork across the road.
// Keep the crossfall small between the kerbs and the run of gates.
// Relative heights in metres, tied to the grid at the OSM junction.
export function miltonGrade(x:number,z:number,raw:number,level:number){
  if(x<339||x>680||z< -1081||z> -738)return raw
  const [u,v]=milton.local(x,z)
  const fade=Math.max(0,(-60-u)/36,(u-43)/48,(v-13)/36,(-24-v)/36)
  if(fade>=1)return raw
  const slope=u< -37?-2.64+.049*(u+37):u< -6?-.284+.076*(u+6):
    u<5?.027*u-.122:.013+.06*(u-5)
  const rise=slope+.009*v+Math.max(0,v-5)*.043+Math.max(0,u-21)*Math.max(-18,v)*.00093
  const t=fade*fade*(3-2*fade)
  return (level+rise)*(1-t)+raw*t
}

// Both arrivals are on the public side. The entrance marker is offset
// from the wall so it can also be used as a walking destination.
export const forkName='Santa Cruz · Esquina das três árvores'
export const redRoofName='Milton Joaquim Diniz, 130'
export const miltonViews=[
  {name:forkName,labelRadius:15,square:'Avenida Milton Joaquim Diniz, 94',translateLabel:true,
    at:davi.world(2.425,0),entry:davi.world(2.425,.866),spawn:milton.world(14.425,3.172),
    look:davi.world(1.947,0),pitch:.064},
  {name:redRoofName,labelRadius:15,square:'Santa Cruz',at:homes.world(wall130.door,0),
    entry:homes.world(wall130.door,1.34),spawn:milton.world(-15.341,3.41),
    look:homes.world(-9.265,0),pitch:.066}
]
