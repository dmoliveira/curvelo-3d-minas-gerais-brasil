import * as T from 'three'
import {roadProfile} from './roads.ts'
import type {Streets} from './places'

// A leg follows a handoff way between two node indices (inclusive).
// Reversed legs are only used on two-way streets.
type Leg=[id:number,first?:number,last?:number,offset?:number]
export function centroTraffic(atlas:Streets){
  const roads=new Map(atlas.roads.map(r=>[r[3],r]))
  const managed=new Set<string>()
  function circuit(speed:number,cars:number,phase:number,...legs:Leg[]){
    const points:T.Vector3[]=[]
    for(const [id,from=0,until,offset] of legs){
      const road=roads.get(`w${id}`)!,line=road[1]
      const {w:width,direction}=roadProfile(road)
      const last=until??line.length-1,step=Math.sign(last-from)
      if(direction&&step<0)throw new Error(`Wrong-way traffic on w${id}`)
      const shift=offset??(direction?0:width*.2)
      for(let i=from;i!==last;i+=step){
        managed.add(`w${id}:${Math.max(i,i+step)}`)
        const [ax,az]=line[i],[bx,bz]=line[i+step]
        const dx=(bx-ax)/100,dz=(bz-az)/100,length=Math.hypot(dx,dz)
        if(length<.1)continue
        // Leave a short space on each side of a junction for the turn.
        // Extra samples prevent a spline from bowing into a long sidewalk.
        const inset=Math.min(3.6,length*.23),n=Math.ceil(length/10)
        for(let k=0;k<=n;k++){
          const d=inset+(length-2*inset)*k/n
          points.push(new T.Vector3(ax/100+(dx*d-dz*shift)/length,0,az/100+(dz*d+dx*shift)/length))
        }
      }
    }
    const curve=new T.CatmullRomCurve3(points,true)
    curve.arcLengthDivisions=Math.max(200,points.length*6)
    return {curve,speed,cars,phase,length:curve.getLength()}
  }
  // One complete loop. Southbound cars leave São Geraldo on the west
  // side, circle the Matriz, then return past the east sidewalk. Use the
  // real roundabout exits instead of reversing at the end of each block.
  const avenue=circuit(6.1,10,.024,[261080651],[261098016],[123296203],
    [123296198,1],[261098019],[261080651,5,0],[123296194,0,1,1.329],[261080654,4,18],[509884213])
  // A car entering from the diagonal can follow the one-way pair by
  // the basilica or take the next exit and pass the bus stop. The little
  // loop on Juvenal Gonzaga connects the two carriageways to the north.
  const returnToSquare:Leg[]=[[509884206,0,2],[558564717],[901864754],[261081388,3],
    [509884210],[261081386,1,0,1.443],[261080652],[261080654,17],[261080654,0,11]]
  const church=circuit(4.6,3,0,[261080653,0,1],[261080668,0,1,-.437],[901878811,0,1,.418],...returnToSquare)
  const diagonal=circuit(4.2,2,14/75,[261080653],[261081386,0,1,1.487],[261081387],...returnToSquare)
  // Space out the two streams on the shared leg. Without a common
  // period the faster car eventually goes through the slower one.
  const period=avenue.length/(avenue.speed*2)
  for(const loop of [church,diagonal])loop.speed=loop.length/period
  // Leave the roundabout past the church steps, then turn north at
  // Santo Antônio da Estrada. Return on Uberaba, which runs west only.
  const outbound=circuit(5,1,.624,[261080655],[144977701,8,7],[261097129,8,7,.914],[261080669,0,1,-.245],
    [901878811],...returnToSquare.slice(0,-1),[261080654,0,5])
  // The reverse flow arrives from Sete de Setembro. Continue over
  // the zebra into the roundabout, never reverse across the crossing.
  const inbound=circuit(5,2,.313,[144977701,6,8,1.13],[509884218],[261080654,10,18],[509884213],
    [261080651,0,4],[403563623,1,0,1.081],[509884205,2,3,.953],[261098011])
  for(const loop of [outbound,inbound])loop.speed=loop.length/period
  const routes=[
    avenue,church,diagonal,outbound,inbound,
    circuit(5,1,.19,[261591173]), // Praça Central do Brasil
    circuit(5.8,3,.03,[509922107],[509922109],[261425408],[123296162,6,5]), // Leque and cinema
    circuit(5.5,4,.08,[261591176],[261409558,2,1],[509939667],[261592759,3],
      [261592761],[261591180],[509939660,1],[261591173,9],[261591173,0,5]),
    // From Antônio Olinto past the courts, along both sides of Des. Elias
    // Pinto and back to the centre via Visconde de Ouro Preto.
    circuit(7.2,14,.042,[261409558,0,6],[341330802,0,3],[159181420,13],[491354229,0,12],
      [341330802,2,0],[261409558,6,0],[261412058,8,9],[889148757],[261425407,2,0],
      [261425408],[123296162,6,7],[509884217]),
    // The two carriageways of Integração pass either side of the Pista de
    // Cooper. Join them via the mapped roundabouts at Jacuí and Othon.
    circuit(7.5,6,.09,[341326649],[341326691,24],[341326691,0,10],[834651969]),
    circuit(7.5,7,.03,[834651968],[123296190,28],[328014464,9],[328014464,0,2],
      [341326702],[341326691,10,24]),
    // Keep clear of the motorcycle rank on Joaquim Felício. Return via
    // General Osório and the one-way street behind Geraldo Diniz.
    circuit(5.3,5,.138,[261098609,0,1,.838],[159181431,4,1],[375222692,1,2],
      [509922117,0,1],[509922117,1,2,-.65],[509922117,2,4],[261098016,5,7,.719]),
    circuit(5.6,4,.562,[261098609,1,0,1.587],[261098610],[123296162,0,2],
      [1417281206,1,0],[159181431,5,4])
  ]
  return {routes,managed,avenue}
}
