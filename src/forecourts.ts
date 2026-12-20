import {petrolCanopy} from './posto'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'

// Local +X follows the long edge of the canopy. Coordinates are in metres.
// Keep canopy dimensions, pump islands and the map footprint in one frame.
function canopy(roof:number,x:number,z:number,yaw:number,length:number,width:number,
                count:number,accent:number,stripe:number){
  const world=(a:number,b:number):Pair=>[x+a*Math.cos(yaw)+b*Math.sin(yaw),z-a*Math.sin(yaw)+b*Math.cos(yaw)]
  const corners=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>world(u*length/2,v*width/2))
  return {roof,x,z,yaw,length,width,accent,stripe,world,corners,
    islands:Array.from({length:count},(_,i)=>(i-(count-1)/2)*length*.7/(count-1))}
}
const green=0x137457,gold=0xffb62b,paper=0xfff9e9
export const forecourts=[
  canopy(14610,-633.58,42.43,1.54,16.3,9.75,2,0xbf352b,0x274483), // B3, Rua Afonso Pena
  canopy(14382,241.38,-366.68,-.05,19.1,8.85,3,green,gold), // C3, Praça Tiradentes
  canopy(13027,390.72,-278.14,.817,23.1,7.55,3,green,gold), // C3, Rua João Pinheiro
  canopy(15143,1294.33,-325.87,-.032,24.67,9.6,3,green,gold) // E3, Av. Bias Fortes
]
export const canopyIds=new Set(forecourts.map(site=>site.roof))

export function pumps(batch:Batch,walls:Walls,ground:Ground,site:typeof forecourts[number],close:boolean){
  const {x,z,yaw,length,width,accent,stripe,world,islands}=site
  if(site.roof===14382)return petrolCanopy(batch,walls,ground,site,close)
  const b=batch.at(x,0,z,yaw)
  const top=Math.max(...site.corners.map(([u,v])=>ground(u,v)))+5.47
  b.box(paper,0,top-.24,0,length,.48,width)
  b.box(0x87857c,0,top+.01,0,length-.16,.065,width-.18)
  for(const dir of [-1,1]){
    const side=b.at(0,top-.21,0,dir>0?0:Math.PI)
    const band=(edge:Batch,len:number)=>{
      edge.box(accent,-len*.25,0,.014,len*.5,.41,.06)
      edge.box(stripe,len*.125,0,.014,len*.25,.41,.06)
      if(close)for(let j=-3;j<4;j++)edge.box(paper,j*.197,0,.059,.065,.414,.038)
    }
    band(side.at(0,0,width/2),length)
    band(side.at(length/2,0,0,Math.PI/2),width)
  }
  for(const u of islands){
    const [px,pz]=world(u,0),level=ground(px,pz)
    const island=b.at(u,level,0)
    walls.add(px,pz,3.26,1.14,yaw)
    island.box(0x5a5b58,0,-.075,0,3.26,.412,1.14)
    island.box(paper,0,(top-level)/2,0,.49,top-level-.19,.56)
    island.box(accent,0,.57,0,.518,.99,.59)
    for(const dir of [-1,1]){
      const unit=island.at(dir*.9,0,0,dir<0?Math.PI:0)
      unit.box(accent,0,.56,0,.92,.86,.58)
      unit.box(paper,0,1.37,0,.96,.84,.62)
      unit.box(stripe,0,1.8,0,1.05,.087,.71)
      unit.add('light',paper,0,top-level-.505,width*.29,.73,.062,.42)
      if(!close)continue
      for(const angle of [0,Math.PI]){
        const panel=unit.at(0,0,0,angle)
        panel.box(0x252e32,0,1.45,.324,.696,.35,.04)
        panel.box(0x94c9ae,0,1.51,.348,.52,.132,.026)
        for(let j=0;j<3;j++)panel.box(j===1?stripe:paper,(j-1)*.12,1.34,.35,.065,.045,.025)
      }
      unit.box(0x263133,.568,.98,0,.047,1.19,.062)
      unit.box(0x263133,.49,.37,0,.2,.065,.062)
      unit.box(0x263133,.512,1.58,0,.16,.073,.062)
      unit.box(stripe,.721,.49,0,.093,.96,.09)
    }
  }
}
