import type {Building,Use} from './footprints'
import type {Blocks,Pair} from './places'

// Reconcile the two roof surveys before making the map, collision walls
// and near/distant meshes. Coordinates in this file are east/south metres.
// Keep the original imported records and their source IDs available to QA.
function roof(id:number,halfMetres:number,use:Use,fronts:number[],points:Pair[]):Building{
  const centre=(i:number)=>Math.round(points.reduce((sum,p)=>sum+p[i],0)*100/points.length)
  const x=centre(0),z=centre(1)
  return [x,z,id,halfMetres,use,fronts,...points.flatMap(([u,v])=>[Math.round(100*u)-x,Math.round(100*v)-z])]
}

export const avenueRoofs=[
  // A thin return on 13715 blocked the forecourt. The other roof survey
  // (-5177) also sets the long blank wall farther back from the avenue.
  roof(13715,15,'b',[4,0,1],[[128.46,-635.78],[127.87,-660.79],[117.13,-660.54],
    [118.02,-622.6],[138.7,-623.06],[138.24,-636.27]]),
  // The drive into the gallery lies between -22460 and -22893. Keep
  // the small corner unit on 3381 and the glass shop on the south side.
  roof(3381,10,'b',[0],[[139.74,-619.29],[139.39,-622.75],[135.59,-622.31],[136,-618.88]]),
  roof(9291,12,'b',[1],[[121.72,-609.24],[139.3,-610.82],[138.83,-616.31],[121.89,-614.68]]),
  // Only the forward half of Open Buildings 25867 is missing. The rear
  // detection (2805) should stay separate and the alley must stay open.
  roof(-25867,10,'h',[0],[[140.3,-601.3],[139.34,-610.68],[127.1,-609.57],[127.1,-600.15]]),
  // -1207, -25408 and -5632 preserve the width of the west footway.
  roof(9211,11,'b',[5],[[129.79,-582.71],[121.14,-582.43],[121.4,-574.39],[134.57,-574.81],
    [134.49,-577.52],[140.81,-577.77],[139.3,-599.26],[129.29,-598.16]]),
  roof(16298,13,'b',[3,4],[[124.03,-573.15],[123.91,-570.34],[97.55,-571.4],[97.22,-563.16],
    [140.35,-561.77],[140.64,-576.81],[136.91,-577.03],[136.73,-572.63]]),
  // The sliver assigned to the three-storey block is part of the
  // much lower, tiled porch on -24803, facing the yellow veranda.
  roof(10853,13,'h',[2],[[178.2,-590.45],[177.27,-600.21],[161.11,-599.12],[161.61,-588.09]]),
  roof(14387,24,'b',[2],[[183.83,-576.43],[183.41,-588.68],[159.14,-587.13],[159.53,-575.62]]),
  // White twin windows, then a full-height gap for the arched drive.
  // Only the street end of 6325 is absent from the long Canabrava roof.
  roof(-14169,11,'b',[0],[[159.61,-575.45],[159.75,-570.71],[166.85,-570.94],[166.65,-575.63]]),
  roof(-6325,10,'b',[0],[[159.93,-567.43],[160.18,-560.63],[162.94,-560.39],[163.28,-567.45]])
]

// Discard derived edge annotations only where the polygon has changed.
// Re-index by the new centroids so the streaming boundary is identical
// for the detailed mesh, the skyline and the collision map.
export function avenuePlan(source:Blocks):Blocks{
  const cells={...source.cells},hips={...source.hips},fronts={...source.fronts}
  const homes={...source.homes},exposed={...source.exposed}
  const changed=new Set(avenueRoofs.map(row=>row[2]))
  for(const [key,rows] of Object.entries(cells)){
    if(rows.some(r=>changed.has(r[2])))cells[key]=rows.filter(r=>!changed.has(r[2]))
  }
  for(const row of avenueRoofs){
    const [x,z,id]=row,key=Math.floor(x/12800)+':'+Math.floor(z/12800)
    cells[key]=[...cells[key]??[],row]
    delete hips[id];delete fronts[id];delete homes[id];delete exposed[id]
  }
  // A satellite crown falls across the Canabrava entrance. The street
  // view instead shows a clear drive. Keep both the map and scene clear.
  const canopy={...source.canopy}
  canopy['1:-5']=canopy['1:-5'].filter(([x,z])=>x!==157||z!==-569)
  return {...source,cells,hips,fronts,homes,exposed,canopy}
}
