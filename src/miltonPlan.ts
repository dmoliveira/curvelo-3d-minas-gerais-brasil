import {fieldLevel} from './fieldLevels.ts'
import type {Pair} from './places'
import type {Use} from './footprints'
import {frontage,roof} from './survey.ts'

// The common node with Rua Davi and the junction with Policena on
// w128365359. Station increases uphill toward JK. The even side is at
// negative offsets. These metres describe the street, not parcel titles.
export const milton=frontage([507.9,-886.45],[480.25,-836.89],0,0)
export const towardField=-56.75
export const hump=75.89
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
const side=(u:number,c=0):Pair=>milton.local(...davi.world(u,c))
export const miltonRoofs=[
  site(5256,4.45,[edge(-50.86),edge(-39.15),[-39.94,-37.58],[-45.28,-37.4],[-45.18,-33.48],[-51.13,-33.13]]),
  site(-5861,4.1,[edge(-39.15),edge(-27.32),[-27.52,-14.67],[-39.31,-14.03]]),
  site(-4232,3.5,[[-39.31,-14.05],[-27.57,-14.73],[-28.3,-29.9],[-34.72,-29.54],[-34.64,-27.47],[-38.8,-27.24]],[]),
  site(15544,3.14,[edge(-27.32),edge(-23.59),[-23.79,-14.9],[-27.51,-14.6]]),
  site(-19941,3.43,[edge(-22.03),edge(wall130.left),[-15.75,-14.58],[-22.14,-14.13]]),
  site(10024,5.19,[edge(wall130.left),edge(wall130.right),[-3.63,-36.91],[-8.92,-36.54],[-9.12,-39.7],[-14.41,-39.1],
    [-13.64,-33.55],[-13.29,-21.82],[-14.96,-21.73]]),
  site(13118,5.92,[edge(wall130.right),edge(.8),bend,[21.06,-14.42],[15.21,-31.56],[6.91,-30.9],[6.7,-32.99],[-1.93,-32.21]],[0,1,2]),
  site(6179,6.691,[[21.06,-14.42],side(34.07),side(34.07,-17.583),side(13.8,-17.587),side(13.8,-7.691),side(14.82,-7.691),side(14.82,-1.381)]),
  // The two high openings at 56 sit under the same parapet. Next is
  // the low tiled overhang at 44, an open forecourt, then the balcony at 18.
  site(14371,13.637,[side(34.07),side(45.89),side(45.89,-4.14),side(45.89,-34.88),side(40.47,-34.79),
    side(40.47,-29.83),side(34.07,-29.83),side(34.07,-17.583)]),
  site(484,5.1,[side(45.89),side(59.42),side(59.42,-18.75),side(59.42,-21.15),side(47.72,-20.58),
    side(47.72,-4.14),side(45.89,-4.14)]),
  site(9661,4.46,[side(59.42),side(63.34),side(63.34,-3.85),side(70.09,-3.85),
    side(70.09,-12.22),side(70.09,-14.22),side(65.32,-14.22),side(65.32,-18.75),side(59.42,-18.75)],[0,2]),
  site(5876,6.47,[side(70.09),side(77.734),side(77.734,-12.22),side(70.09,-12.22),side(70.09,-3.85)]),
]

// The coarse elevation grid tilts the whole fork across the road.
// Keep the crossfall small between the kerbs and the run of gates.
// Relative heights in metres, tied to the grid at the OSM junction.
export function miltonGrade(x:number,z:number,raw:number,level:number){
  let main=forkGrade(x,z,raw,level)
  if(x>336&&x<531&&z< -953&&z> -1121){
    const [a,c]=davi.local(x,z)
    // The truck apron is nearly level along the woods. Carry that
    // grade past the new walls before starting up Diamante. Keep
    // most of the change in level on the rising side of the street.
    const across=a+152.52-.231*(c-116.73)
    const reach=Math.max(0,(26-c)/15,(c-134)/34,(-192-.207*(116-c)-a)/21,(a+120)/23)
    if(reach<1){
      const climb=Math.max(0,a+151.131),turn=Math.max(0,Math.min(1,(c-103)/12))
      const base=level-2.872+.0023*(c-32)+.005*across
      const target=base+.044*climb*turn+.029*Math.max(0,climb-14)*turn
      const edge=Math.max(reach,Math.min(1,(across-5)/23)*Math.max(0,Math.min(1,(103-c)/25)))
      main=target+(main-target)*edge*edge*(3-2*edge)
    }
  }
  if(x>334&&x<449&&z> -1058&&z< -909){
    const [a,c]=davi.local(x,z)
    // Tree line, gate thresholds and utility poles seen from opposite
    // ends of Diamante. The steepest part lies between 210 and 229.
    const edge=Math.max(0,(-138-a)/24,(a+66)/25,(111-c)/26,(c-133)/26)
    if(edge<1){
      const hill=level-1.948+.073*(a+138)+.017*Math.max(0,a+129)
        +.025*Math.max(0,a+119)-.018*Math.max(0,a+96)-.051*Math.max(0,a+78)
      const camber=.008*(c-122)-.013*Math.abs(c-122)
      const slope=hill+camber+Math.max(0,c-128)*.039
      main=slope+(main-slope)*edge*edge*(3-2*edge)
    }
  }
  // Rua Contria climbs between the high garden and the warehouse.
  // Carry the shallow crossfall behind both walks, then join the
  // steeper slope on Diamante above the stop sign.
  if(x>373&&x<503&&z> -1001&&z< -923){
    const [a,c]=davi.local(x,z)
    const edge=Math.max(0,(52-c)/14,(c-111)/8,(-92-a)/14,(a+76)/13)
    if(edge<1){
      const grade=level+.084+.031*(c-52)+.048*Math.min(0,c-46)+.044*Math.max(0,c-67)-.052*Math.max(0,c-99)
      const cross=.006+.081*Math.max(0,Math.min(1,(c-107)/11))
      const target=grade+cross*(a+84.4)
      main=target+(main-target)*edge*edge*(3-2*edge)
    }
  }
  // The signed dead end above 229 has a slight crest between the
  // garage doors. Carry the carriageway grade through the tree line.
  if(x>263&&x<391&&z> -1024&&z< -964){
    const [a,c]=davi.local(x,z)
    const edge=Math.max(0,(158-c)/12,(c-237)/14,(-109-a)/15,(a+88)/15)
    if(edge<1){
      const slope=.014*Math.min(0,c-163)-.013*Math.min(41,Math.max(0,c-163))+.007*Math.max(0,c-207)
      const target=level+3.247+slope+.009*(a+98.482)
      main=target+(main-target)*edge*edge*(3-2*edge)
    }
  }
  if(x<230||x>435||z> -826||z< -985)return main
  const [a,c]=davi.local(x,z)
  // Through the second T the fall along Diamante gives way to a
  // much gentler crown. A crest near the gates separates the two
  // short gradients of the dead end. Level off under the carport.
  // Past the last gate the hillside opens up. Ease out over the
  // garden behind it so the coarse distant terrain cannot poke
  // through the walk when its 20 m cell spans both slopes.
  const garden=Math.min(1,Math.max(0,(c-129)/44))
  const edge=Math.max(0,(105-c)/9,(c-235)/38,(-58-a)/18,(a+12-23*garden)/(9+26*garden))
  if(edge>=1)return main
  const turn=Math.max(0,Math.min(1,(c-126)/12))
  const along=.007*Math.min(7.31,c-121.69)+.034*Math.min(32.01,Math.max(0,c-129))-.021*Math.max(0,c-161.01)+.005*Math.max(0,c-192)
  const across=(a+20.4)*(.044-.037*turn)
  const h=level+7.283+along+across
  return h+(main-h)*edge*edge*(3-2*edge)
}

function forkGrade(x:number,z:number,raw:number,level:number){
  if(x<339||x>718||z< -1138||z> -738)return raw
  const [u,v]=milton.local(x,z)
  const fade=Math.max(0,(-60-u)/36,(u-43)/48,(v-13)/36,(-24-v)/36)
  const onPolicena=u> -77&&u< -39&&v< -6&&v> -107
  if(fade>=1&&!onPolicena&&u<18&&(v<15||v>115||u< -137))return fieldLevel(u,v,raw,level)
  const slope=u< -37?-2.64+.049*(u+37):u< -6?-.284+.076*(u+6):
    u<5?.027*u-.122:.013+.06*(u-5)
  const rise=slope+.009*v+Math.max(0,v-5)*.043+Math.max(0,u-21)*Math.max(-18,v)*.00093
  let main=fade>=1?raw:level+rise+(raw-level-rise)*fade*fade*(3-2*fade)
  if(u<18){
    // Both branches descend at different rates. The x-axis in this
    // frame runs uphill on Davi. Keep the long shop sills level.
    if(u<4&&v>2){
      const [a,c]=davi.local(x,z)
      // Contria gains nearly three metres by the green balcony. Keep
      // both sides of its mouth at the lower level of the parking lanes.
      if(a< -58&&a> -144&&c> -8&&c<76){
        const s=-a,d=12.552-c
        const fall=Math.max(0,(70-s)/12,(s-117)/27,(d-9.539)/10.731,(-31-d)/32)
        if(fall<1){
          const along=level-3.848+.029*Math.max(0,78-s)-.0049*(s-78)
          const slope=Math.max(0,-d-1.56)
          const hill=(Math.min(24,slope)*.128+Math.max(0,slope-24)*.083)*
            Math.min(1,Math.max(0,(114-s)/26))
          const corner=along+hill+.006*(3.631-d)
          main=corner+(main-corner)*fall*fall*(3-2*fall)
          const wing=Math.max(0,(104.51-s)/8,(s-119.11)/7,(d-.251)/7,(-d-26.22)/7)
          if(wing<1)main=level-3.961+(main-level+3.961)*wing*wing*(3-2*wing)
        }
      }
      const blend=Math.max(0,(a+25)/11,(-a-74)/19,(4-c)/7,(c-13)/15,(3-v)/1.4)
      if(blend<1){
        const h=level-.343+.074*(a+20)+.012*(c-6)-Math.min(0,a+62)*.043
        main=h+(main-h)*blend*blend*(3-2*blend)
        if(a< -36&&a> -42&&c>10.854&&c<19){
          const fade=Math.max(0,(a+38.12)/2.12,(-40.37-a)/1.63,(12.41-c)/1.556,(c-17.13)/1.87)
          const floor=level-1.69
          main=floor+(main-floor)*fade*fade*(3-2*fade)
        }
      }
    }
    // Policena has a crown and level side entrances. Avoid carrying
    // the 5 percent slope of Milton across its entire width.
    if(onPolicena){
      const fall=Math.max(0,(-64-u)/13,(u+50)/11,(v+12)/6,(-v-88)/19)
      const road=level-3.556+.0094*Math.min(33,Math.max(0,-v-22))-.0138*Math.max(0,-v-55)+.012*(u+57)-.008*Math.abs(u+57)
      main=road+(main-road)*fall*fall*(3-2*fall)
    }
    return fieldLevel(u,v,main,level)
  }
  // Uphill to JK. Door sills stay level across the short driveways.
  // The yard on the far side rises separately toward the avenue.
  const [a,c]=davi.local(x,z)
  // The lane and the avenue diverge. The coarse grid otherwise gives
  // the car wash a 13% crossfall and buries the far end of the court.
  const edge=Math.max(0,(40-u)/14,(u-119)/25,(-14-v)/17,(v-13)/32)
  if(edge<1){
    const uphill=level+1.949+(u-38)*.0745-.027*Math.max(0,u-85)+.013*v
    main=uphill+(main-uphill)*edge*edge*(3-2*edge)
    if(u>hump-1.99&&u<hump+1.99&&v> -8.45&&v<3.39)
      main+=.059*(1+Math.cos((u-hump)*Math.PI/1.99))*Math.min(1,(v+8.45)*1.26,(3.39-v)*1.26)
  }
  // The climb flattens past 20. Lines of sight back from Diamante
  // place the foot of the stop sign about half a metre below the T.
  // Blend the two gradients through the corner instead of dropping
  // an entire side of the road to the level of the indoor court.
  if(c>21&&c<154&&a> -42&&a<67){
    const wide=Math.max(0,Math.min(1,(c-78)/30))
    // Extend the street gradient behind the retaining wall. Without
    // this shoulder a 4 m terrain face crosses the last pitch portal
    // and rises through the pavement below the tiled annex.
    const shoulder=4.642*Math.max(0,Math.min(1,(c-38)/20))*(1-wide)
    const blend=Math.max(0,(3-26*wide-a)/(11+8*wide),(a-17.85-30.15*wide-shoulder)/(6.2+12.8*wide),
      (32-c)/11,(c-129)/25)
    if(blend<1){
      const cross=Math.max(0,Math.min(1,(c-99)/20))
      const street=level+1.768+(c-21)*.091-Math.max(0,c-52)*.015-Math.max(0,c-71)*.014
        -Math.max(0,c-94)*.015-Math.max(0,c-121)*.011+(.011+.033*cross)*(a-13)
      main=street+(main-street)*blend*blend*(3-2*blend)
    }
  }
  if(c>25.5&&a>15&&a<53){
    const gateFade=Math.max(0,(19.77-a)/(4.1-Math.min(3.824,Math.max(0,c-43)*.163)),(a-40.53)/11.3,(35.55-c)/Math.max(3.118,9.54-(a-20)*.334),(c-74.616)/2.784)
    if(gateFade<1){
      const pitch=level+4.369
      main=pitch+(main-pitch)*gateFade*gateFade*(3-2*gateFade)
    }
  }
  const f=Math.max(0,(31-a)/14,(a-91)/25,(c-12)/24,(-4-c)/19)
  if(f>=1)return main
  const side=level+.448+a*.0416+Math.max(0,a-47)*.017+Math.max(0,a-73)*.018+
    c*.012+Math.max(0,c-11)*.049
  return side+(main-side)*f*f*(3-2*f)
}

// Both arrivals are on the public side. The entrance marker is offset
// from the wall so it can also be used as a walking destination.
export const forkName='Santa Cruz · Esquina das três árvores'
export const redRoofName='Milton Joaquim Diniz, 130'
export const miltonViews=[
  {name:forkName,labelRadius:15,square:'Avenida Milton Joaquim Diniz, 94',translateLabel:true,
    at:davi.world(2.425,0),entry:davi.world(2.425,.866),spawn:milton.world(14.425,4.204),
    look:davi.world(1.947,0),pitch:.064},
  {name:redRoofName,labelRadius:15,square:'Santa Cruz',at:homes.world(wall130.door,0),
    entry:homes.world(wall130.door,1.34),spawn:milton.world(-15.341,3.41),
    look:homes.world(-9.861,0),pitch:.073}
]
