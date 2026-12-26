import {belfry,halfNave,westEnd} from '../src/basilicaPlan.ts'
import {piercedGable} from '../src/decor.ts'
import {avenueStops,sharedShops,squareShops,streetFrame} from '../src/placement.ts'
import {Mesh,Raycaster,Vector3} from 'three'
import {alley,avenueRoads,barata,levindo,marcio,raimunda,travessa,viriato} from '../src/avenueRoads.ts'
import {avenuePlan,avenueRoofs} from '../src/avenuePlan.ts'
import {sitesByRoof,visits} from '../src/venues.ts'
import assert from 'node:assert/strict'
import {Box2,ShapeUtils} from 'three'
import {waterTower,tibiraTower,tibiraTank,pumpHouse,reservoirRoofs} from '../src/placement.ts'
import {matrizFrame,coretoFrame,coretoCentre,chimneyCentre,districtHalls,eastBay,basilicaFrame,conventWings,parishes,chapels,modelRoofs,stores,facades,hotelAisle,hotelDepth,hallEntrance,hallFrame,hallRoof} from '../src/placement.ts'
import {reviewedHeights,aguaBoa,garageSlab,frontageBays,outline,profile,trades} from '../src/footprints.ts'
import streets from './../public/city/streets.json' with {type:'json'}
import blocks from '../public/city/blocks.json' with {type:'json'}

// The browser downloads no census points, establishment names or raw rasters.
// Test the shipped data directly, without the large offline inputs.
// The Matriz door faces the park across the northern cross street.
const church=streets.sites.find(([way])=>way==='w261098605')[2]
for(const [side,i] of [[-1,0],[1,3]]){
  const [x,z]=matrizFrame.world(side*Math.hypot(18.75,1.02)/2,21)
  assert(Math.hypot(x-church[i][0]/100,z-church[i][1]/100)<.01)
}
const park=streets.parks.find(([wet,ring])=>!wet&&ring.some(([x,z])=>x===21935&&z===-37347))[1]
const [cx,cz]=coretoCentre
assert(park.slice(1).every(([x,z],i)=>{
  const [u,v]=park[i]
  return (x-u)*(cz*100-v)-(z-v)*(cx*100-u)>0
}),'bandstand belongs inside the northern park')
assert(Math.hypot(cx-(-44.42822693+44.43)*105450,cz-(-18.755+18.75193712)*110700)<.02)
const [ex,ez]=matrizFrame.world(0,22)
assert(cz< -316&&ez> -315&&ez<matrizFrame.south&&cx>ex)
assert(coretoFrame.world(0,6)[0]<cx-5.9,'stairs face Dom Pedro II')
const ids=new Set()
const records=Object.values(blocks.cells).flat()
assert.deepEqual(chimneyCentre,streets.points[30][1].map(c=>c/100))
for(const {roof,frame,width} of districtHalls){
  assert(modelRoofs.has(roof))
  const corners=outline(records.find(row=>row[2]===roof))
  for(const end of [-1,1]){
    const [x,z]=frame.world(end*width/2,0)
    assert(corners.some(p=>Math.hypot(x-p.x,z-p.y)<.02),'front edge of '+roof)
  }
}
for(const [id,site] of sitesByRoof){
  const row=records.find(r=>r[2]===id)
  assert(row&&!modelRoofs.has(id)&&!blocks.homes[id])
  assert.equal(profile(row,false).site,undefined)
  assert.equal(profile(row,true).site,site)
  if(!site.entrance)continue
  const {edge,fraction,sign}=site.entrance
  assert(row[5].includes(edge)&&fraction>0&&fraction<1)
  if(sign){
    const points=outline(row)
    const door=points[edge].clone().lerp(points[(edge+1)%points.length],fraction)
    assert(visits.some(v=>Math.hypot(v.at[0]-door.x,v.at[1]-door.y)<.12),'sign and stop diverged '+id)
  }
}
const block=records.find(r=>r[2]===12411)
const parts=aguaBoa(block)
assert.deepEqual(parts.map(p=>profile(p,true).floors),[4,5,1])
const area=record=>ShapeUtils.area(outline(record))
assert(parts.every(r=>area(r)<0))
assert(Math.abs(area(block)-parts.reduce((sum,r)=>sum+area(r),0))<.2)
assert.deepEqual([1108,12609,6635,12293].map(id=>profile(records.find(r=>r[2]===id),true).floors),[2,2,1,1])
const updated=avenueRoads(streets)
assert.equal(updated.roads.length,streets.roads.length+1)
const [west,east,diamante]=['w342203740','w342203744','w342203783']
  .map(id=>updated.roads.find(row=>row[3]===id)[1])
const clearing=updated.roads.find(row=>row[3]==='w403564052')
assert.equal(clearing[4],'unpaved')
assert.deepEqual(clearing[1][0],diamante.at(-2))
assert.deepEqual(east[0],diamante[1])
assert.deepEqual(west.at(-1),diamante[2])
const gardenSide=updated.roads.find(row=>row[3]==='w342203730')
const deadEnd=updated.roads.find(row=>row[3]==='w342203746')
const daviStreet=updated.roads.find(row=>row[3]==='w342203749')
assert.equal(gardenSide[2],'Rua Contria')
assert.equal(deadEnd[2],marcio)
assert.deepEqual(gardenSide[1][0],diamante[3])
assert.deepEqual(deadEnd[1].at(-1),diamante[4])
assert.deepEqual(gardenSide[1].at(-1),daviStreet[1][4])
assert(!updated.roads.some(row=>row[3]==='w901852033'))
assert(streets.roads.some(row=>row[3]==='w901852033'))
const [inbound,outbound,diagonal]=['w261080653','w261080652','w261081386']
  .map(id=>updated.roads.find(row=>row[3]===id))
assert.deepEqual(inbound[1].at(-1),outbound[1][0])
assert.deepEqual(outbound[1][0],diagonal[1][0])
assert(diagonal[0]>10)
const [hotelSide,westSide]=updated.roads.filter(row=>row[3].startsWith('w509922113'))
assert.equal(hotelSide[2],raimunda)
assert.equal(westSide[2],levindo)
assert.deepEqual(hotelSide[1][1],[10141,-37315])
assert.deepEqual(hotelSide[1][1],westSide[1][0])
assert.deepEqual([...hotelSide[1],westSide[1][1]],streets.roads.find(row=>row[3]==='w509922113')[1])
assert(hotelSide[5]==='oneway'&&westSide[5]==='oneway')
const crossStreets=updated.roads.filter(r=>r[2]===travessa)
assert.equal(crossStreets.length,2)
for(const [,,name,id] of crossStreets){
  const source=streets.roads.find(r=>r[3]===id)
  const road=updated.roads.find(r=>r[3]===id)
  assert.deepEqual(road,source.with(2,name))
  const sign=id==='w261098606'?1:-1
  for(const [x,z] of road[1])
    assert(matrizFrame.local(x/100,z/100)[1]*sign>21,'cross streets stay clear of both ends of the nave')
}
const [barataStart,barataEnd]=['w261098679','w159181357'].map(id=>updated.roads.find(r=>r[3]===id))
assert(barataStart[2]===barata&&barataEnd[2]===barata)
assert.deepEqual(barataStart[1][1],[22682,-37815])
assert.deepEqual(barataStart[1][0],barataEnd[1][0])
assert.equal(new Set(updated.roads.map(row=>row[2]).filter(Boolean)).size,493)
assert.equal(updated.roads.filter(row=>row[2]===viriato).length,2)
assert.equal(streets.roads.filter(row=>row[2]==='Rua Silveira Lobo').length,2)
for(const [end,way] of [[0,'w1502712073'],[1,'w261080651']]){
  const [x,z]=alley[1][end]
  const path=updated.roads.find(row=>row[3]===way)[1]
  assert(path.slice(1).some(([u,v],i)=>{
    const [a,b]=path[i],dx=u-a,dz=v-b
    const t=((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)
    return t>=0&&t<=1&&Math.hypot(a+t*dx-x,b+t*dz-z)<2
  }),'alley meets street '+way)
}
const reviewed=avenuePlan(blocks)
const current=Object.values(reviewed.cells).flat()
assert.equal(new Set(current.map(r=>r[2])).size,current.length)
assert.equal(records.find(r=>r[2]===13715).length,34,'raw forecourt ring was mutated')
// Shared lot boundaries are fine. Even a narrow overlap between the
// interiors, however, can put a neighbour's window through the wall.
// Test the separating axes of each pair of triangles on nearby roofs.
const bounds=current.map(row=>new Box2().setFromPoints(outline(row)))
function triangles(points){
  return ShapeUtils.triangulateShape(points,[]).map(indices=>indices.map(i=>points[i]))
}
function separated(a,b){
  return a.some((p,i)=>{
    const v=a[(i+1)%3].clone().sub(p).rotateAround({x:0,y:0},Math.PI/2)
    const left=a.map(q=>q.dot(v)),right=b.map(q=>q.dot(v))
    return Math.max(...left)<=Math.min(...right)+1e-7||Math.max(...right)<=Math.min(...left)+1e-7
  })
}
for(const row of avenueRoofs){
  const [x,z,id,,,faces]=row,p=outline(row)
  const parts=triangles(p),box=new Box2().setFromPoints(p)
  for(const [j,other] of current.entries()){
    if(id===other[2]||!bounds[j].intersectsBox(box))continue
    for(const b of triangles(outline(other)))for(const a of parts)
      assert(separated(a,b)||separated(b,a),'intersecting footprints '+id+' and '+other[2])
  }
  assert(reviewed.cells[Math.floor(x/12800)+':'+Math.floor(z/12800)].includes(row))
  assert(ShapeUtils.isClockWise(p)&&ShapeUtils.triangulateShape(p,[]).length===p.length-2)
  assert(faces.every(i=>i>=0&&i<p.length))
  assert(!reviewed.hips[id]&&!reviewed.homes[id]&&!reviewed.fronts[id]&&!reviewed.exposed[id])
}
assert(blocks.canopy['1:-5'].some(([x,z])=>x===157&&z===-569))
assert(!reviewed.canopy['1:-5'].some(([x,z])=>x===157&&z===-569))
for(const [id,start,end] of [[-14169,-575.45,-570.71],[-6325,-567.43,-560.63]]){
  const roof=current.find(r=>r[2]===id)
  const [a,b]=outline(roof)
  assert.deepEqual(roof[5],[0])
  assert(a.x<161&&b.x<161&&a.y===start&&b.y===end,'west-facing Canabrava storefront')
  assert.equal(profile(roof,true).floors,1)
}
// The long block opposite the Matriz drops twice. Keep the garage
// separate from the narrow lobby and stop both slabs at their party line.
const eastBlock=[-28431,-28526,9388,9390].map(id=>current.find(r=>r[2]===id))
for(const [i,row] of eastBlock.entries()){
  const p=outline(row),fronts=row[5]
  assert.equal(profile(row,true).floors,[3,4,1,1][i])
  assert.equal(profile(row,false).floors,1)
  const lengths=fronts.map(j=>p[j].distanceTo(p[j+1]))
  const expected=[[7.58,3.88,8.24],[7.45,7.45,1.81,3.13],[5.62,6.47],[4.12,3.08,3.21,3.53]][i]
  assert.equal(fronts.length,expected.length)
  assert(lengths.every((n,j)=>Math.abs(n-expected[j])<.04))
  if(i+1<eastBlock.length)assert(p[fronts.length].equals(outline(eastBlock[i+1])[0]))
}
// First two doors before the next cross street. Only the third door
// faces diagonally into the junction. Follow the clinic lobby onto Sica Pio.
const [retail,clinic,tileFront]=[17403,-6634,-24407].map(id=>current.find(r=>r[2]===id))
assert.deepEqual([retail,clinic,tileFront].map(r=>profile(r,true).floors),[1,4,4])
const bevel=outline(clinic)
assert(outline(retail)[2].equals(bevel[0])&&bevel[4].equals(outline(tileFront)[0]))
assert(bevel[5].equals(outline(tileFront)[4])&&bevel[6].equals(outline(retail)[4])&&bevel[7].equals(outline(retail)[3]))
const imageFront=outline(current.find(r=>r[2]===944))
assert(imageFront[0].equals(outline(tileFront)[1])&&imageFront[4].equals(outline(tileFront)[2]))
for(const [roof,i,w] of [[-6634,2,33.26],[-6634,3,5.125],[-24407,0,5.305],[944,0,11.49]]){
  assert(Math.abs(streetFrame(roof,i).width-w)<.017)
}
const officeCorner=streetFrame(-6634,1)
assert(Math.abs(officeCorner.width-3.19)<.01)
assert(officeCorner.frame.yaw<-.92&&officeCorner.frame.yaw>-1.05)
for(const [i,n] of [12.516,3.731].entries())assert(Math.abs(streetFrame(17403,i).width-n)<.015)
assert(Math.abs(streetFrame(-6634,2).frame.yaw-streetFrame(-6634,3).frame.yaw)<.005)
// Seven roofs span 13400's two street walls and courtyard.
// The corner has two nearly perpendicular faces and
// a third, much narrower face for the diagonal TV display.
const retailTurn=[-11100,13400,-3684,-19931,-22658,-22504,-19436].map(id=>current.find(r=>r[2]===id))
assert.deepEqual(retailTurn.map(r=>profile(r,true).floors),[3,3,3,4,1,2,2])
const [bahia,service,office,boutique,clothing,bank,clothes]=retailTurn.map(outline)
for(const [a,b] of [[bahia[0],service[1]],[service[0],office[2]],[office[0],boutique[3]],
  [bahia[4],clothing[0]],[clothing[1],bank[0]],[bank[3],clothes[0]]])assert(a.equals(b))
const [returnWall,display,showroom,stairs]=[0,1,2,3].map(i=>streetFrame(-11100,i))
assert(Math.abs(Math.cos(returnWall.frame.yaw-showroom.frame.yaw))<.002)
assert(display.width>1.9&&display.width<2&&stairs.width>1.6&&stairs.width<1.8)
// Follow the clipped concrete slab and the tiled lean-to to their
// shared edge. The clipped surface must not fill in the raised corner.
const shops522=outline(eastBlock[3]),slab522=garageSlab(shops522)
const leanTo=[shops522[3],shops522[4],shops522[5],slab522[4]]
for(const ring of [leanTo,slab522]){
  assert(ShapeUtils.isClockWise(ring))
  assert.equal(ShapeUtils.triangulateShape(ring,[]).length,ring.length-2)
}
assert(Math.abs(ShapeUtils.area(leanTo)+ShapeUtils.area(slab522)-area(eastBlock[3]))<.0001)
assert(Math.abs(ShapeUtils.area(leanTo)+19.93)<.25)
// Check the whole shop, including where customers turn to look at the
// display. The centre line alone missed a diagonal through the TIM counter.
for(const {roof,edge,name,offset,width,depth} of squareShops){
  const {frame}=streetFrame(roof,edge)
  const corners=outline(current.find(r=>r[2]===roof)).map(({x,y})=>frame.local(x,y))
  for(let i=0;i<corners.length;i++){
    const [a,b]=corners[i],[c,d]=corners[(i+1)%corners.length]
    // Clip each roof edge against the interior rectangle in local metres.
    let min=0,max=1
    for(const [p,v,lo,hi] of [[a,c-a,offset-width/2+.087,offset+width/2-.087],[b,d-b,-depth+.087,-.087]]){
      if(Math.abs(v)<1e-6){
        if(p<lo||p>hi)max=-1
      }else{
        const t=(lo-p)/v,u=(hi-p)/v
        min=Math.max(min,Math.min(t,u))
        max=Math.min(max,Math.max(t,u))
      }
    }
    assert(min>=max,`${name} meets edge ${i}`)
  }
}
for(const {roof,edge,name,offset,width,door} of squareShops){
  if(!door)continue
  const [centre,open]=door,{frame,width:span}=streetFrame(roof,edge)
  assert(open>1.18&&Math.abs(centre)+open/2+.205<width/2,'fixed display panes '+name)
  assert(width/2+Math.abs(offset)<=span/2,'room outside roof '+name)
  const pin=avenueStops.find(s=>s.name===name)
  for(const p of [pin.spawn,pin.at,pin.entry])
    assert(Math.abs(frame.local(...p)[0]-(offset+centre))<1e-6,'missed shop door '+name)
}
// Each street door must use its own bay on the same roof edge. Avoid
// duplicate fronts or unused slivers between neighbouring shop rooms.
for(const id of new Set(sharedShops.map(s=>s.roof))){
  const units=sharedShops.filter(s=>s.roof===id)
  const {width,frame}=streetFrame(id,units[0].edge)
  let left=-width/2
  for(const shop of units){
    assert(shop.width>=2.4)
    const [u,v]=frame.local(shop.frame.east,shop.frame.south)
    assert(Math.abs(v)<1e-8&&Math.abs(u-shop.width/2-left)<1e-8,'misaligned shop '+shop.name)
    left+=shop.width
  }
  assert(Math.abs(left-width/2)<1e-8)
}
const gable=new Mesh(piercedGable())
for(const [x,y,solid] of [[0,1.011,false],[0,.263,true],[.747,1.011,true],[0,1.88,true]]){
  const ray=new Raycaster(new Vector3(x,y,1),new Vector3(0,0,-1))
  assert.equal(ray.intersectObject(gable).length>0,solid,'aperture in the parapet above 650')
}
const corner=current.find(row=>row[2]===13715)
assert.equal(outline(corner).length,6)
assert(ShapeUtils.isClockWise(outline(corner)))
assert.equal(ShapeUtils.triangulateShape(outline(corner),[]).length,4)
assert.deepEqual(outline(corner).slice(4,6).map(p=>p.toArray()),[[138.7,-623.06],[138.24,-636.27]])
let signs=0,openings=0,multiple=0,exposed=0
let additions=0,heights=0,fronts=0,known=0,tall=0
for(const [key,rows] of Object.entries(blocks.cells))for(const row of rows){
  const [x,z,id,h,use,faces]=row
  assert.equal(key,Math.floor(x/12800)+':'+Math.floor(z/12800))
  assert(!ids.has(id))
  ids.add(id)
  assert(Number.isInteger(h)&&h>=0&&h<=200)
  assert(['','a','b','h','p','w','market','bakery','pharmacy'].includes(use))
  const points=outline(row)
  assert(points.length>=3&&ShapeUtils.isClockWise(points),'outward wall normals at '+id)
  assert(points.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))
  assert.equal(new Set(faces).size,faces.length)
  for(const index of faces){
    assert(index>=0&&index<points.length)
    assert(points[index].distanceTo(points[(index+1)%points.length])>=2.49)
  }
  const today=profile(row,true),past=profile(row,false)
  // Street views show an upper gallery at 229 and a stair tower at 177.
  // Every unreviewed roof without a height stays low.
  if(!h&&(id===13310||id===9015)){
    assert.equal(today.floors,2)
    assert.equal(today.height,id===13310?6.486:9.127)
  }else if(!h)assert.equal(today.floors,1,'unmeasured roof '+id)
  if(h>=7)assert.equal(today.height,sitesByRoof.get(id)?.height??reviewedHeights.get(id)??h*.5)
  assert.equal(past.floors,1)
  assert.equal(past.use,'')
  const windows=blocks.exposed[id]??[]
  assert.equal(windows.length,new Set(windows).size)
  for(const edge of windows){
    assert(!faces.includes(edge)&&today.floors<=2&&!today.shed&&!modelRoofs.has(id))
    assert(points[edge].distanceTo(points[(edge+1)%points.length])>=4.5-1e-6)
    exposed++
  }
  const entries=blocks.fronts[id]??[]
  if(entries.length>1)multiple++
  for(const [edge,tick,kind] of entries){
    assert(faces.includes(edge)&&Number.isInteger(tick))
    assert(tick>=0&&tick/2<=points[edge].distanceTo(points[(edge+1)%points.length])+.25)
    assert(['shop','shutter'].includes(kind)||Object.hasOwn(trades,kind))
    if(Object.hasOwn(trades,kind))signs++
    openings++
  }
  for(const edge of new Set(entries.map(entry=>entry[0]))){
    const width=points[edge].distanceTo(points[(edge+1)%points.length])
    const matches=entries.filter(entry=>entry[0]===edge)
    const bays=frontageBays(width,1,matches)
    assert.deepEqual(bays.map(b=>b.kind).filter(Boolean),matches.map(m=>m[2]))
    let x=-width/2
    for(const bay of bays){
      assert(bay.span>=2.5-1e-6&&Math.abs(x+bay.span/2-bay.x)<1e-6,'bay gap or overlap on roof '+id)
      x+=bay.span
    }
    assert(Math.abs(x-width/2)<1e-6)
  }
  if(id<0)additions++
  if(h)heights++
  if(faces.length)fronts++
  if(use)known++
  if(today.floors>=4)tall++
}
// OSM fixes the low projection. The aerial and roundabout views put
// the square tower over the end of the sloping eastern aisle roof.
const basilica=streets.sites.find(([id])=>id==='w550186474')[2]
const towerEdge=basilica.slice(4,8).map(([x,z])=>basilicaFrame.local(x/100,z/100))
for(const i of [0,1]){
  const mid=towerEdge.reduce((n,p)=>n+p[i]/4,0)
  assert(Math.abs(eastBay[i]-mid)<.65)
}
assert(eastBay[0]>halfNave)
assert(belfry.x-2.77*belfry.ratio>5.51&&belfry.x+2.77*belfry.ratio<halfNave)
assert(Math.abs(belfry.z+2.78*belfry.ratio-westEnd)<.1)
assert(conventWings.every(([x,z])=>x>11.5||z< -21))
assert(!ids.has(-9251),'the adjoining house is already modelled')
for(const id of modelRoofs)assert(ids.has(id))
for(const id of [9754,17404,12273])assert(reservoirRoofs.has(id)&&modelRoofs.has(id))
assert.deepEqual(waterTower,[85.23,564.045])
assert.deepEqual(tibiraTank,[164.505,1200.97])
assert(tibiraTower[1]+3.83<pumpHouse[1]-2.375)
assert(pumpHouse[1]+2.375<tibiraTank[1]-6.45)
for(const plan of [...parishes,...chapels]){
  const {roof,edge,frame,width,depth}=plan
  const record=records.find(r=>r[2]===roof)
  const points=outline(record)
  assert(modelRoofs.has(roof))
  if('way' in plan)assert(streets.sites.some(([id])=>id===plan.way))
  else{
    assert.equal(points.length,4)
    for(const side of [-1,1]){
      const [x,z]=frame.world(side*width/2,-depth)
      assert(points.some(p=>Math.hypot(p.x-x,p.y-z)<.15),'rear corner of '+roof)
    }
  }
  for(const k of [0,1]){
    const p=points[(edge+k)%points.length]
    const [a,c]=frame.local(p.x,p.y)
    assert(Math.abs(c)<.01&&Math.abs(a-(k-.5)*width)<.1,'portal must face its surveyed edge')
  }
  assert(Math.abs(Math.min(...points.map(p=>frame.local(p.x,p.y)[1]))+depth)<.3)
}
// Sample the supplemental joins on both sides of each grid axis.
for(const id of [-23449,-26621,-21310,-5525,-21696,-8019]){
  const row=records.find(r=>r[2]===id)
  assert(row&&row[3]&&row[4]&&row[5].length,'lost the supported adjoining roof '+id)
}
// The civic lot includes a garden. Check the door against the public
// office address point at number 487 and the projected office frontage.
assert(Math.hypot(hallEntrance[0]-144.2,hallEntrance[1]+268.9)<1)
for(const [x,z] of hallRoof)assert(hallFrame.local(x/100,z/100)[1]<.01)
// A new source order or a clipped frontage must not displace the model.
for(const {id,frame} of facades){
  const points=outline(records.find(row=>row[2]===id))
  if(id===2408){
    // Control both faces of this oblique corner and the full depth of
    // the side colonnade. The origin here is the corner, not mid-edge.
    for(const [u,v] of [[0,0],[18.26,2],[0,-37.41],[16.29,-46.21]]){
      const [x,z]=frame.world(u,v)
      assert(points.some(p=>Math.hypot(p.x-x,p.y-z)<.03),'hotel roof corner '+[u,v])
    }
    const {door,spawn}=facades.find(item=>item.id===id)
    assert.equal(door[0],hotelAisle)
    assert(door[1]< -24&&hotelDepth>24)
    assert(Math.abs(frame.local(...spawn)[0]-door[0])<.001)
    continue
  }
  if(id===2329){
    assert(frame.world(0,7)[1]>frame.south+6.99,'Liceu veranda faces the southern courtyard')
    assert(points.every(p=>frame.local(p.x,p.y)[1]<.02),'rear of the Liceu')
  }
  const edge=points.map(p=>frame.local(p.x,p.y)).filter(([,z])=>Math.abs(z)<1.1)
  assert(edge.some(([x])=>x>2)&&edge.some(([x])=>x< -2),'front corners '+id)
}
for(const {roof,edge,at,entry,name} of stores){
  if(roof===null){
    assert.equal(name,'Don Ratón')
    const [left,right]=[9291,3381].map((id,i)=>outline(current.find(r=>r[2]===id))[i?0:2])
    assert(left.distanceTo(right)>2.8)
    assert(left.lerp(right,.5).distanceTo({x:at[0],y:at[1]})<.01)
    assert(entry[0]>at[0])
    continue
  }
  const row=current.find(r=>r[2]===roof)
  assert(row[5].includes(edge),'storefront must face the street')
  const points=outline(row),a=points[edge],b=points[(edge+1)%points.length]
  const dot=(at[0]-a.x)*(b.x-a.x)+(at[1]-a.y)*(b.y-a.y)
  const cross=(at[0]-a.x)*(b.y-a.y)-(at[1]-a.y)*(b.x-a.x)
  assert(dot>0&&dot<a.distanceToSquared(b)&&Math.abs(cross)<.001,'sign belongs to this wall')
  assert((entry[0]-at[0])*(b.y-a.y)<(entry[1]-at[1])*(b.x-a.x),'entrance faces outwards')
}
assert(ids.size>18000&&heights>15000&&fronts>12000&&additions>300&&known>7500&&tall>0)
assert(openings>1000&&signs>150&&multiple>100)
assert(Object.keys(blocks.fronts).every(id=>ids.has(+id)))
assert(Object.keys(blocks.exposed).every(id=>ids.has(+id)))
console.log({roofs:ids.size,openings,signs,multiple,additions,heights,fronts,known,tall,exposed})
