import {bankTrees,pastureTrees} from './policenaLots'
import {villaWalk,courtWalk,policenaRoad,villaTrees,brickTrees,yardTrees} from './policenaPlan'
import {gymTrees,gymWalk,playMat} from './playPlan'
import {apronTrees,rimWalk,upperLane,vergeTrees} from './largoApron'
import {bridgeRoad,bridgeWalks,palms as creekPalms,streamTrees} from './bridgePlan'
import {pitch,pitchOutline,pitchLines,fieldRoad,fieldWalk,fieldTrees,fieldBack} from './fieldPlan'
import {daviWalk,daviDrive} from './daviEndPlan'
import {somId,chapel,court as somCourt,churchWalk,gasTree,lowTree,shadeRow} from './somPlan'
import {along,contriaWalk,contriaRoad} from './contriaPlan'
import {lowerAvenue,truckPlaza,islandRing,daviLane,tipApron,islandTrees,saplings} from './largoParking'
import {largo,oddWalk,endTrees,frontTree} from './largoPlan'
import {westPaths,westStreet,westTrees,brushTrees} from './indaiaWestPlan'
import {diamanteRoad,upper,upperPaths,smallPalms,upperTrees} from './diamantePlan'
import {schoolId,schoolTrees,northPaths,northPaving} from './crechePlan'
import {brickId,cementTree,clubSide,cornerPavement,gateWalk,palm20,siteWalk} from './indaiaPlan'
import {arena,arenaId,envelope,pitchCorners,clubWalk} from './arenaPlan'
import {gardenRoad,gardenWalk,shedWalk,gardenTrees,datePalms} from './contriaGardenPlan'
import {marcioRoad,marcioWalks,marcioTrees} from './marcioPlan'
import {crestStreet,crestWalk} from './diamanteCrestPlan'
import {lowerStreet,lowerPaths,cornerPalms} from './diamanteRowPlan'
import {milton,davi} from './miltonPlan'
import {drive,triangle,washTrees} from './washPlan'
import {fencedLots,forkWalk,forkApron,toWorld,homeSolids,onMiltonPath,onMilton,homeTrees} from './miltonWalk'
import {altarPark,deck,stageBarriers,parkObstacles,court,walks,grove} from './plazaPlan'
import {altarFrame} from './placement'
import {courtWall,inGrove,diagonal,inSquare,squareTrees,northPoles,northPlots,imageSeat,portal,seats,seedlings,uberaba} from './plazaRows'
import {canopyIds,forecourts} from './forecourts'
import {roadProfile} from './roads'
import {treesAt123,courtWallJK,streetTreeJK,northFurniture,jkGarden,jkWall,jkPoles,jkStop,jkTrees,shelter,shrineSign,benchStop,
  gatePoles,gateTrees,stumpAt,jkHouseSign,jkGarage,lotCorner,frontPath,verandaWall,jkObjects,shadeTree,workshop,jkBin,jkSign,workshopTree,jkFrontage} from './jkPlan'
import {entranceSteps,front,halfNave,incline,reach,stair,stairDoor,turret} from './basilicaPlan'
import {parkBeds,parkTrees,isTiradentes} from './tiradentes'
import {outline} from './footprints'
import {eastPavement,outsideGate,gardenWall,palmsRow,palmsFrame,palmsGate,palmsRoofs,cashews,waterTower,tibiraTank,tibiraTower,pumpHouse,reservoirRoofs} from './placement'
import {hotelFrame,hotelDepth,chimneyCentre,parishes,basilicaFrame,conventWings,hallRoof,modelRoofs,coretoDeck,coretoFrame,rowTrees,stadiums} from './placement'
import {prefs,type Blocks,type Pair,type Streets,type Waypoint} from './places'
import {santo,centenary,gardenPalms,island,border,centreExits,crossPath} from './centenaryPlan'

// The main map and the HUD share these paths. Map coordinates are local
// metres (east, south); projection and rounding happen only in the Rust atlas.
function path(points:Pair[]){
  const p=new Path2D()
  for(const [x,z] of points)p.lineTo(x/100,z/100)
  return p
}

export class Cartography {
  cells=new Map<string,Path2D>()
  roads=new Map<number,Path2D>()
  construction=new Path2D()
  streets=new Map<string,Path2D>()
  arrows:{x:number,z:number,yaw:number}[]=[]
  parks=new Path2D()
  trees=new Path2D()
  canopy=new Map<string,Path2D>()
  plaza=new Path2D()
  lawns=new Path2D()
  memorials=new Path2D()
  openAltar=new Path2D()
  pavedSquare=new Path2D()
  squareCrowns=new Path2D()
  furniture=new Path2D()
  median=new Path2D()
  grass=new Path2D()
  footpaths=new Path2D()
  palms=new Path2D()
  pitches=new Path2D()
  campo=new Path2D()
  coveredPitch=new Path2D()
  somHall=new Path2D()
  coveredLines=new Path2D()
  serviceDrive=new Path2D()
  forkTrees=new Path2D()
  forkRoad=new Path2D()
  forkPaths=new Path2D()
  playArea=new Path2D()
  largoPaving=new Path2D()
  largoIsland=new Path2D()
  forkLots=new Path2D()
  newRoofs=new Path2D()
  recreation=new Path2D()
  markings=new Path2D()
  parking=new Path2D()
  water=new Path2D()
  streams=new Path2D()
  rail=new Path2D()
  sites=new Path2D()
  grounds=new Path2D()
  tour:Path2D
  constructor(atlas:Streets,blocks:Blocks){
    this.tour=path(atlas.route)
    for(const [wet,ring] of atlas.parks){
      ;(wet?this.water:this.parks).addPath(path(ring))
      if(!wet&&isTiradentes(ring))this.plaza.addPath(path(ring))
      if(!wet&&altarPark(ring))this.pavedSquare.addPath(path(ring))
    }
    const stage=new DOMMatrix().translate(altarFrame.east,altarFrame.south).rotate(-altarFrame.yaw*180/Math.PI)
    const paving=new Path2D()
    paving.rect(-deck.outer,deck.back,deck.outer*2,deck.start-deck.back)
    this.openAltar.addPath(paving,stage)
    for(const [x,z,w,d] of stageBarriers){
      const obstacle=new Path2D()
      obstacle.rect(x-w/2,z-d/2,w,d)
      this.memorials.addPath(obstacle,stage)
    }
    const solid=(x:number,z:number,yaw:number,w:number,d:number)=>{
      const p=new Path2D()
      p.rect(-w/2,-d/2,w,d)
      this.furniture.addPath(p,new DOMMatrix().translate(x,z).rotate(-yaw*180/Math.PI))
    }
    homeSolids(solid)
    const append=(area:Path2D,ring:Pair[])=>{
      area.moveTo(...ring[0])
      for(const p of ring.slice(1))area.lineTo(...p)
      area.closePath()
    }
    for(const {ring} of fencedLots)append(this.forkLots,ring)
    append(this.playArea,playMat)
    append(this.largoPaving,truckPlaza)
    append(this.largoPaving,upperLane)
    append(this.somHall,chapel.map(along))
    append(this.largoIsland,islandRing)
    for(const ring of [forkApron.map(toWorld),cornerPavement,diamanteRoad,westStreet,northPaving,lowerStreet,crestStreet,marcioRoad,gardenRoad,daviLane,tipApron,lowerAvenue,contriaRoad,daviDrive,fieldRoad,bridgeRoad,policenaRoad.map(toWorld)])append(this.forkRoad,ring)
    for(const ring of [forkWalk,clubWalk.map(toWorld),siteWalk,gateWalk,clubSide,...upperPaths,...westPaths,...northPaths,...lowerPaths,crestWalk,...marcioWalks,gardenWalk,shedWalk,oddWalk,contriaWalk,churchWalk,daviWalk,fieldWalk,rimWalk,gymWalk,...bridgeWalks,courtWalk.map(toWorld),villaWalk.map(toWorld),somCourt.map(along)])append(this.forkPaths,ring)
    for(const [[x,z],r] of [...brushTrees.map(([a,c,,w])=>[davi.world(a,c),w*.45] as const),...westTrees.map((p,i)=>[upper(p),i?3.3:1.454] as const),...cornerPalms.map(p=>[upper(p),1.159] as const),...smallPalms.map(p=>[upper(p),.867] as const),...upperTrees.map((p,i)=>[upper(p),i<2?4:2.113] as const),[cementTree,2.134],[palm20,.546],[along(lowTree),.814],[along(gasTree),2.666],[largo.world(...frontTree),1.966],...shadeRow.map(p=>[along(p),3.167] as const),...endTrees.map(p=>[largo.world(...p),1.982] as const)] as const){
      this.forkTrees.moveTo(x+r,z)
      this.forkTrees.arc(x,z,r,0,Math.PI*2)
    }
    append(this.campo,pitchOutline)
    for(const path of pitchLines){
      this.coveredLines.moveTo(...path[0])
      for(const p of path.slice(1))this.coveredLines.lineTo(...p)
    }
    this.coveredLines.moveTo(pitch.east+9.15,pitch.south)
    this.coveredLines.arc(pitch.east,pitch.south,9.15,0,2*Math.PI)
    for(const p of envelope)this.coveredPitch.lineTo(...arena.world(...p))
    this.coveredPitch.closePath()
    this.coveredLines.moveTo(...arena.world(...pitchCorners[0]))
    for(const p of pitchCorners.slice(1))this.coveredLines.lineTo(...arena.world(...p))
    this.coveredLines.closePath()
    this.coveredLines.moveTo(...arena.world(-9.39,0))
    this.coveredLines.lineTo(...arena.world(9.39,0))
    this.coveredLines.moveTo(arena.east+2.84,arena.south)
    this.coveredLines.arc(arena.east,arena.south,2.84,0,Math.PI*2)
    for(const p of triangle)this.grass.lineTo(...davi.world(...p))
    this.grass.closePath()
    for(const p of drive)this.serviceDrive.lineTo(...davi.world(...p))
    this.serviceDrive.closePath()
    for(const [frame,row] of [[milton,homeTrees],[davi,washTrees],[davi,schoolTrees],[davi,gardenTrees],[davi,marcioTrees],[largo,islandTrees],[milton,saplings],[milton,fieldTrees],[milton,fieldBack],[milton,creekPalms],[milton,streamTrees],[milton,apronTrees],[milton,vergeTrees],[milton,gymTrees],
      [milton,villaTrees],[milton,brickTrees],[milton,yardTrees],[milton,bankTrees],[milton,pastureTrees]] as const)
      for(const [u,v,,d] of row){
        const [x,z]=frame.world(u,v)
        this.forkTrees.moveTo(x+d/2,z)
        this.forkTrees.arc(x,z,d/2,0,Math.PI*2)
      }
    for(const [a,c] of datePalms){
      const [x,z]=davi.world(a,c)
      this.forkTrees.moveTo(x+.972,z)
      this.forkTrees.arc(x,z,.972,0,Math.PI*2)
    }
    for(const [a,c,w,d] of parkObstacles)solid(...diagonal.world(a,c),diagonal.yaw,w,d)
    const courtPath=new Path2D()
    for(const [a,c] of court)courtPath.lineTo(...diagonal.world(a,c))
    courtPath.closePath()
    this.pavedSquare.addPath(courtPath)
    for(const line of walks){
      this.footpaths.moveTo(...diagonal.world(...line[0]))
      for(const p of line.slice(1))this.footpaths.lineTo(...diagonal.world(...p))
    }
    for(const [a,c,,d] of grove){
      const [x,z]=diagonal.world(a,c)
      this.squareCrowns.moveTo(x+d/2,z)
      this.squareCrowns.arc(x,z,d/2,0,Math.PI*2)
    }
    for(const [f,u,v,,d] of squareTrees){
      const [x,z]=f.world(u,v)
      solid(x,z,f.yaw,.5,.5)
      this.squareCrowns.moveTo(x+d/2,z)
      this.squareCrowns.arc(x,z,d/2,0,Math.PI*2)
    }
    for(const [u,v,,d] of jkTrees){
      const [x,z]=basilicaFrame.world(u,v)
      solid(x,z,basilicaFrame.yaw,.455,.455)
      this.squareCrowns.moveTo(x+d/2,z)
      this.squareCrowns.arc(x,z,d/2,0,Math.PI*2)
    }
    const {x:sx,z:sz,width:sw,depth:sd,apron:sr}=workshop
    solid(...basilicaFrame.world(sx,sz+(sd-sr)/2),basilicaFrame.yaw,sw,sd+sr)
    solid(...basilicaFrame.world(...jkBin),basilicaFrame.yaw,.48,.42)
    solid(...basilicaFrame.world(...jkSign),0,.074,.074)
    const [tx,tz,,crown]=workshopTree,[east,south]=basilicaFrame.world(tx,tz)
    solid(east,south,0,.536,.536)
    this.squareCrowns.moveTo(east+crown/2,south)
    this.squareCrowns.arc(east,south,crown/2,0,Math.PI*2)
    for(const [p,w,d] of [...jkObjects,...northFurniture])solid(...basilicaFrame.world(...p),basilicaFrame.yaw,w,d)
    for(const wall of [verandaWall,courtWallJK])for(let i=1;i<wall.length;i++){
      const [u,v]=basilicaFrame.world(...wall[i-1]),[x,z]=basilicaFrame.world(...wall[i])
      solid((x+u)/2,(z+v)/2,Math.atan2(v-z,x-u),Math.hypot(x-u,z-v),.218)
    }
    for(const [x,z,,d] of [[...shadeTree,0,9.72],[...streetTreeJK,0,9.72],...treesAt123]){
      const [ax,az]=basilicaFrame.world(x,z)
      this.squareCrowns.moveTo(ax+d/2,az)
      this.squareCrowns.arc(ax,az,d/2,0,Math.PI*2)
    }
    const side=gardenWall
    for(const [u,v,,d] of gateTrees){
      const [x,z]=side.world(u,v)
      solid(x,z,side.yaw,.59,.59)
      this.squareCrowns.moveTo(x+d/2,z)
      this.squareCrowns.arc(x,z,d/2,0,Math.PI*2)
    }
    solid(...side.world(...stumpAt),side.yaw,.93,.883)
    for(const p of gatePoles)solid(...side.world(...p),0,.274,.274)
    const [u,v]=benchStop
    solid(...side.world(u,v-.369),side.yaw,3.61,.738)
    solid(...side.world(u+2.41,v+.47),0,.123,.123)
    solid(...side.world(frontPath/2,0),side.yaw,frontPath,.358)
    solid(...side.world(frontPath,-2.333),side.yaw+Math.PI/2,4.666,.183)
    solid(...basilicaFrame.world(...jkHouseSign),0,.074,.074)
    solid(...basilicaFrame.world((lotCorner[0]+jkGarage)/2,lotCorner[1]),basilicaFrame.yaw,jkGarage-lotCorner[0]+.19,.386)
    for(const p of jkPoles)solid(...basilicaFrame.world(...p),0,.274,.274)
    for(const p of [jkStop,shrineSign])solid(...basilicaFrame.world(...p),0,.083,.083)
    solid(...basilicaFrame.world(shelter.x,shelter.z+.131),basilicaFrame.yaw,shelter.w,.693)
    for(const [u,v,w,d,yaw] of courtWall)solid(...portal.world(u,v),portal.yaw+yaw,w,d)
    for(const [u,v,w,d] of northPlots)solid(...uberaba.world(u,v),uberaba.yaw,w,d)
    for(const p of northPoles)solid(...uberaba.world(...p),0,.274,.274)
    for(const p of seedlings)solid(...uberaba.world(...p),uberaba.yaw,.66,.66)
    for(const [f,u,v] of seats)solid(...f.world(u,v),f.yaw,2.071,.477)
    solid(...portal.world(...imageSeat),portal.yaw,2.071,.477)
    for(const bed of parkBeds)this.lawns.addPath(path(bed))
    for(const site of [centenary,santo]){
      const block=new Path2D(),{at,width:w,depth:d,yaw}=site
      block.rect(-w/2,-d/2,w,d)
      this.memorials.addPath(block,new DOMMatrix().translate(...at).rotate(-yaw*180/Math.PI))
    }
    for(const p of island)this.median.lineTo(...p)
    this.grass.moveTo(...border[0])
    for(const p of border.slice(1))this.grass.lineTo(...p)
    this.median.closePath()
    this.grass.closePath()
    this.footpaths.moveTo(...crossPath[0])
    for(const p of crossPath.slice(1))this.footpaths.lineTo(...p)
    for(const p of centreExits){
      this.footpaths.moveTo(...p)
      this.footpaths.lineTo(...centenary.at)
    }
    for(const [x,z] of gardenPalms){
      this.palms.moveTo(x+1.32,z)
      this.palms.arc(x,z,1.32,0,Math.PI*2)
    }
    const surfaces={
      grass:this.lawns,pitch:this.pitches,parking:this.parking,fountain:this.water,swimming_pool:this.water,
      wood:this.parks,stadium:this.grounds,fitness_station:this.recreation,playground:this.recreation
    }
    for(const [id,kind,ring] of atlas.plots){
      if(id==='w558564710'){this.median.addPath(path(ring));continue}
      // The gym is tagged as a pitch, but the roof is visible from above.
      if(id!=='w550313158')surfaces[kind].addPath(path(ring))
    }
    for(const [cell,crowns] of Object.entries(blocks.canopy)){
      const tile=new Path2D()
      for(const [x,z,,d] of crowns){
        if(onMilton(x+.5,z+.5)||inSquare(x+.5,z+.5)||inGrove(x+.5,z+.5)||jkGarden(...basilicaFrame.local(x+.5,z+.5))||jkFrontage(...basilicaFrame.local(x+.5,z+.5)))continue
        tile.moveTo(x+.5+d/20,z+.5)
        tile.arc(x+.5,z+.5,d/20,0,2*Math.PI)
      }
      this.canopy.set(cell,tile)
    }
    for(const [u,v] of [...rowTrees(atlas),...cashews,...palmsRow]){
      this.trees.moveTo(u+2.7,v)
      this.trees.arc(u,v,2.7,0,Math.PI*2)
    }
    for(const [u,v,,d] of parkTrees){
      this.trees.moveTo(u+d/2,v)
      this.trees.arc(u,v,d/2,0,2*Math.PI)
    }
    for(const {frame,w,d,field} of stadiums(atlas)){
      const matrix=new DOMMatrix().translate(frame.east,frame.south).rotate(-frame.yaw*180/Math.PI)
      const court=new Path2D()
      court.rect(-w/2,-d/2,w,d)
      if(!field)this.pitches.addPath(court,matrix)
      court.moveTo(-w/2,0);court.lineTo(w/2,0)
      court.moveTo(9.15,0);court.arc(0,0,9.15,0,2*Math.PI)
      for(const k of [-1,1])court.rect(-20.16,k*d/2,40.32,-k*16.5)
      this.markings.addPath(court,matrix)
    }
    for(const line of atlas.waterways)this.streams.addPath(path(line))
    for(const line of atlas.tracks)this.rail.addPath(path(line))
    for(const [id,,ring] of atlas.sites){
      // Some boundaries include gardens, courts or the rest of a civic lot.
      const site=parishes.some(p=>p.way===id)||id==='w550314548'||id==='w550184607'||id==='w550312351'?this.grounds:this.sites
      site.addPath(path(ring))
    }
    this.sites.addPath(path(hallRoof))
    const church=new DOMMatrix().translate(basilicaFrame.east,basilicaFrame.south).rotate(-basilicaFrame.yaw*180/Math.PI)
    const corner=new Path2D(),steps=new Path2D()
    corner.rect(turret.x-turret.size/2,turret.z-turret.size/2,turret.size,turret.size)
    this.sites.addPath(corner,church)
    steps.rect(-halfNave,front,halfNave+entranceSteps.returnX+entranceSteps.run,entranceSteps.run)
    steps.rect(-halfNave-incline.width,incline.stop,incline.width,incline.from-incline.stop)
    const stairRadius=stair.half+stair.tread*stair.steps
    steps.rect(-halfNave-reach,stairDoor-stairRadius,reach,2*stairRadius)
    this.plaza.addPath(steps,church)
    for(const [x,z,w,d,,angle] of conventWings){
      const wing=new Path2D()
      wing.rect(-w/2,-d/2,w,d)
      const pose=new DOMMatrix().translate(...basilicaFrame.world(x,z)).rotate(-(basilicaFrame.yaw+angle)*180/Math.PI)
      this.sites.addPath(wing,pose)
    }
    for(const {x,z,w,yaw} of jkWall){
      const wall=new Path2D()
      wall.rect(-w/2-.018,-.194,w+.036,.388)
      const pose=new DOMMatrix().translate(...basilicaFrame.world(x,z)).rotate(-(basilicaFrame.yaw+yaw)*180/Math.PI)
      this.sites.addPath(wall,pose)
    }
    const grounds=new Path2D()
    grounds.rect(-54.54,-162.6,109.08,162.6)
    const pose=new DOMMatrix().translate(palmsFrame.east,palmsFrame.south).rotate(-palmsFrame.yaw*180/Math.PI)
    this.grounds.addPath(grounds,pose)
    const aisles=new Path2D()
    aisles.rect(palmsGate-1.9,-158,3.8,164)
    aisles.rect(27,-158,3,155)
    for(const y of [-44,-80,-118])aisles.rect(-51,y,102,2.5)
    this.plaza.addPath(aisles,pose)
    for(const [c,r] of [[waterTower,5.99],[tibiraTank,6.45],[tibiraTower,3.83]] as const){
      this.sites.moveTo(c[0]+r,c[1])
      this.sites.arc(...c,r,0,2*Math.PI)
    }
    this.sites.rect(pumpHouse[0]-3.21,pumpHouse[1]-2.375,6.42,4.75)
    this.sites.moveTo(chimneyCentre[0]+1.62,chimneyCentre[1])
    this.sites.arc(...chimneyCentre,1.62,0,2*Math.PI)
    // The staircase is outside the raised octagonal floor.
    const radius=coretoDeck.apothem/Math.cos(Math.PI/8)
    for(let i=0;i<8;i++){
      const a=(i+.5)*Math.PI/4
      const p=coretoFrame.world(radius*Math.sin(a),radius*Math.cos(a))
      if(i===0)this.sites.moveTo(...p)
      else this.sites.lineTo(...p)
    }
    this.sites.closePath()
    for(const road of atlas.roads){
      const [,line,name]=road
      const {w:width,direction,works}=roadProfile(road)
      if(!this.roads.has(width))this.roads.set(width,new Path2D())
      const trace=path(line)
      if(works)this.construction.addPath(trace)
      else this.roads.get(width)!.addPath(trace)
      if(name){
        if(!this.streets.has(name))this.streets.set(name,new Path2D())
        this.streets.get(name)!.addPath(trace)
      }
      if(direction){
        // Carry the spacing across short links, including roundabout arcs.
        let next=direction==='roundabout'?7:14
        for(let i=1;i<line.length;i++){
          const [ax,az]=line[i-1],[bx,bz]=line[i]
          const dx=(bx-ax)/100,dz=(bz-az)/100,len=Math.hypot(dx,dz)
          const gap=direction==='roundabout'?23:49
          for(;next<len;next+=gap){
            this.arrows.push({x:ax/100+dx*next/len,z:az/100+dz*next/len,yaw:Math.atan2(dz,dx)})
          }
          next-=len
        }
      }
    }
    // Walkable under the open canopy. Only the pump islands collide.
    for(const {corners} of forecourts){
      this.parking.moveTo(...corners[0])
      for(const point of corners.slice(1))this.parking.lineTo(...point)
      this.parking.closePath()
    }
    // Within the archive and sports grounds, highlight the individual
    // Microsoft roof outlines instead of colouring the whole parcel.
    for(const [cell,records] of Object.entries(blocks.cells)){
      const tile=new Path2D()
      for(const record of records){
        if(record[2]===arenaId||record[2]===somId||canopyIds.has(record[2])||reservoirRoofs.has(record[2])||palmsRoofs.has(record[2]))continue
        if(record[2]===2408){
          // The upper storey covers the parking and the pedestrian
          // approach. Keep the tiled walk available for a map pin.
          const {world}=hotelFrame
          this.parking.moveTo(...world(0,0))
          this.parking.lineTo(...world(8.46,0))
          this.parking.lineTo(...world(8.46,-hotelDepth))
          this.parking.lineTo(...world(0,-hotelDepth))
          this.parking.closePath()
          this.sites.moveTo(...world(0,-hotelDepth))
          for(const [u,v] of [[8.46,-hotelDepth],[8.46,-.74],[18.26,-.74],
            [18.26,-14],[16.29,-14],[16.29,-46.21],[.38,-46.21],[0,-37.41]])
            this.sites.lineTo(...world(u,v))
          this.sites.closePath()
          continue
        }
        const p=record[2]===brickId||record[2]===schoolId?this.newRoofs:modelRoofs.has(record[2])?this.sites:tile
        const points=outline(record)
        p.moveTo(points[0].x,points[0].y)
        for(let i=1;i<points.length;i++)p.lineTo(points[i].x,points[i].y)
        p.closePath()
      }
      this.cells.set(cell,tile)
    }
  }
  private probe=document.createElement('canvas').getContext('2d')!
  // Paths are in atlas metres. Use an unscaled context independent of
  // map zoom, device pixel ratio or whether the minimap is visible.
  obstructed([x,z]:Pair){
    const inside=(p:Path2D)=>this.probe.isPointInPath(p,x,z)
    if(prefs.era==='Hoje'?(inside(this.forkLots)||inside(this.newRoofs)):(inside(this.coveredPitch)||inside(this.somHall)))return true
    if(inside(this.water)||inside(this.sites)||prefs.era==='Hoje'&&(inside(this.memorials)||inside(this.furniture)||outsideGate(x,z)))return true
    const cx=Math.floor(x/128),cz=Math.floor(z/128)
    for(let i=cx-1;i<=cx+1;i++)for(let j=cz-1;j<=cz+1;j++){
      const tile=this.cells.get(i+':'+j)
      if(tile&&inside(tile))return true
    }
    return false
  }
  openSpace([x,z]:Pair){
    if(prefs.era==='Hoje'&&(onMiltonPath(x,z)||this.probe.isPointInPath(this.largoPaving,x,z)||this.probe.isPointInPath(this.largoIsland,x,z)||this.probe.isPointInPath(this.serviceDrive,x,z)||eastPavement(x,z)))return true
    return [this.parks,this.plaza,this.lawns,this.pitches,this.parking].some(p=>this.probe.isPointInPath(p,x,z))
  }
  draw(ctx:CanvasRenderingContext2D,x:number,z:number,w:number,h:number,scale:number,mini=false,selected?:Waypoint){
    ctx.save()
    ctx.fillStyle='#193430'
    ctx.fillRect(0,0,w,h)
    ctx.translate(w/2,h/2);ctx.scale(scale,scale);ctx.translate(-x,-z)
    ctx.lineJoin=ctx.lineCap='round'
    const stroke=(p:Path2D,color:string,width:number)=>{
      ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke(p)
    }
    ctx.fillStyle='#305d45';ctx.fill(this.parks)
    ctx.fillStyle='#827c66';ctx.fill(this.plaza)
    if(prefs.era==='Hoje')ctx.fill(this.pavedSquare)
    stroke(this.streams,'#427e90',Math.max(3,1.5/scale))
    ctx.fillStyle=mini?'#566c5d':'#40554b'
    const a=w/(2*scale)+96,b=h/(2*scale)+96
    for(let i=Math.floor((x-a)/128);i<=Math.floor((x+a)/128);i++){
      for(let j=Math.floor((z-b)/128);j<=Math.floor((z+b)/128);j++){
        const key=`${i}:${j}`
        const trees=scale>=.55&&this.canopy.get(key)
        if(trees){
          ctx.fillStyle='#387458';ctx.fill(trees)
          ctx.fillStyle=mini?'#566c5d':'#40554b'
        }
        const tile=this.cells.get(key)
        if(tile)ctx.fill(tile)
      }
    }
    if(prefs.era==='Hoje'){
      ctx.fillStyle=mini?'#566c5d':'#40554b';ctx.fill(this.newRoofs)
      ctx.fillStyle='#7b8754';ctx.fill(this.campo)
      ctx.fillStyle='#3b795a';ctx.fill(this.coveredPitch)
      ctx.fillStyle='#977c59';ctx.fill(this.somHall)
      if(scale>.55)stroke(this.somHall,'#e6cb92',.91/scale)
      if(scale>=.55)stroke(this.coveredLines,'#ccdeaf',.84/scale)
    }else{
      ctx.fillStyle=mini?'#566c5d':'#40554b'
      ctx.fill(this.coveredPitch);ctx.fill(this.somHall)
    }
    stroke(this.grounds,'#a0936e',.85/scale)
    ctx.fillStyle='#386d52';ctx.fill(this.pitches)
    stroke(this.pitches,'#80ac8e',.8/scale)
    if(scale>=.5)stroke(this.markings,'#b0d2b1',.85/scale)
    ctx.fillStyle='#44534c';ctx.fill(this.parking)
    ctx.fillStyle='#326d80';ctx.fill(this.water)
    ctx.fillStyle='#937e55';ctx.fill(this.sites)
    stroke(this.sites,'#d0af74',.9/scale)
    for(const [width,p] of this.roads)stroke(p,'#203833',width+2/scale)
    for(const [width,p] of this.roads){
      const color=width>=8?'#a0a991':width>=5?'#798e80':'#557365'
      stroke(p,color,Math.max(width,.85/scale))
    }
    ctx.setLineDash([9,5])
    stroke(this.construction,'#c89660',Math.max(4,1/scale))
    ctx.setLineDash([])
    // Several mapped grass islands are narrower than the estimated road width.
    ctx.fillStyle='#477b53';ctx.fill(this.lawns)
    if(prefs.era==='Hoje'){
      ctx.fillStyle='#a0a991';ctx.fill(this.forkRoad)
      ctx.fillStyle='#72796f';ctx.fill(this.largoPaving)
      ctx.fillStyle='#566765';ctx.fill(this.playArea)
      stroke(this.playArea,'#e9ce98',Math.max(.198,.776/scale))
      ctx.fillStyle='#b6b099';ctx.fill(this.largoIsland)
      if(scale>=.55){ctx.fillStyle='#b2a990';ctx.fill(this.forkPaths)}
      ctx.fillStyle='#bda984';ctx.fill(this.median)
      ctx.fillStyle='#558357';ctx.fill(this.grass)
      ctx.fillStyle='#7e806d';ctx.fill(this.serviceDrive)
      if(scale>=.55){ctx.fillStyle='#397457';ctx.fill(this.forkTrees)}
      stroke(this.footpaths,'#bda984',1.02)
      ctx.beginPath()
      ctx.arc(...centenary.at,centenary.radius,0,2*Math.PI)
      ctx.fillStyle='#bb8961';ctx.fill()
      ctx.fillStyle='#c5ad81';ctx.fill(this.openAltar)
      ctx.fillStyle='#fff0cf';ctx.fill(this.memorials)
      ctx.fillStyle='#305f3c';ctx.fill(this.palms)
      if(scale>=.55)ctx.fill(this.squareCrowns)
      if(scale>=1.75){ctx.fillStyle='#eee3c9';ctx.fill(this.furniture)}
    }
    ctx.fillStyle='#a88661';ctx.fill(this.recreation)
    if(scale>=.55){
      ctx.fillStyle='#295e42';ctx.fill(this.trees)
      stroke(this.trees,'#689567',.65/scale)
    }
    stroke(this.rail,'#0d2323',2/scale)
    ctx.setLineDash([5/scale,4/scale]);stroke(this.rail,'#8a9a91',1.4/scale);ctx.setLineDash([])
    stroke(this.tour,'#664828',mini?5/scale:4.4/scale)
    if(mini)ctx.setLineDash([4,2])
    stroke(this.tour,'#ffcf78',mini?3.6/scale:2.65/scale)
    const street=selected?.road&&this.streets.get(selected.name)
    if(street){
      ctx.setLineDash([])
      stroke(street,'#0b5557',(mini?8:5)/scale)
      stroke(street,'#67ece4',(mini?5:3)/scale)
    }
    if(scale>=1.55){
      ctx.fillStyle='#213e37'
      for(const arrow of this.arrows){
        if(Math.abs(arrow.x-x)>w/(2*scale)+5||Math.abs(arrow.z-z)>h/(2*scale)+5)continue
        ctx.save()
        ctx.translate(arrow.x,arrow.z);ctx.rotate(arrow.yaw)
        const size=mini?1.45/scale:1/scale
        ctx.scale(size,size)
        ctx.beginPath()
        ctx.moveTo(6,0);ctx.lineTo(-.5,-3.6);ctx.lineTo(-.5,-1.1);ctx.lineTo(-6,-1.1)
        ctx.lineTo(-6,1.1);ctx.lineTo(-.5,1.1);ctx.lineTo(-.5,3.6)
        ctx.closePath();ctx.fill();ctx.restore()
      }
    }
    ctx.restore()
  }
}
let drawing:Cartography|undefined
export const cartography=(atlas:Streets,blocks:Blocks)=>drawing??=new Cartography(atlas,blocks)
