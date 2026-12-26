// Start at the two distinct, public street views. Exercise the normal
// controller through the narrow section behind the trunks in both directions.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1040,height:640}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(p){window.walk=this;travel.call(this,p)}`})
  })
  await page.goto(process.argv[2]||'http://127.0.0.1:5173/')
  await page.locator('#play').click()
  await page.locator('#world').waitFor()
  const report=await page.evaluate(async()=>{
    const g=window.walk
    g.pause()
    const {milton,homes,davi,miltonViews}=await import('/src/miltonPlan.ts')
    const {schoolView}=await import('/src/crechePlan.ts')
    const {diamanteView}=await import('/src/diamanteCrestPlan.ts')
    const {stoneView}=await import('/src/contriaGardenPlan.ts')
    const {balconyView}=await import('/src/marcioPlan.ts')
    const {play,playView,equipment}=await import('/src/playPlan.ts')
    const {longBay,bankEdge,apronPoles,cones}=await import('/src/largoApron.ts')
    const {rail,axis,channelDepth,bankSigns,seats}=await import('/src/bridgePlan.ts')
    const {fieldView,pitch,fieldPoles,curbAt}=await import('/src/fieldPlan.ts')
    const {somView}=await import('/src/somPlan.ts')
    const {largoView}=await import('/src/largoParking.ts')
    const {largo}=await import('/src/largoPlan.ts')
    const {arena,arenaView}=await import('/src/arenaPlan.ts')
    const {homeSolids}=await import('/src/miltonWalk.ts')
    const {cartography}=await import('/src/cartography.ts')
    const {localSights}=await import('/src/placement.ts')
    const atlas=cartography(g.city.atlas,g.city.blocks)
    const fail=(s,p)=>{throw Error(s+' near '+milton.local(...p).map(x=>x.toFixed(3)).join(', '))}
    const clear=p=>!g.walls.blocked(...p)&&!g.city.walls.blocked(...p)&&!atlas.obstructed(p)
    const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v)
    const past=localSights(g.city.atlas,false)
    const starts=[...miltonViews,diamanteView,stoneView,balconyView]
    for(const view of [...starts,arenaView,largoView,somView,fieldView,playView,schoolView]){
      if(past.some(v=>v.name===view.name))fail('Modern destination in 1963',view.entry)
      const item=g.sights.find(s=>s.name===view.name)
      if(!item)fail('Missing arrival '+view.name,view.spawn)
      g.travel(item)
      if(!clear(view.spawn)||!clear(view.entry)||dist(g.position,view.spawn)>.001)fail('Blocked start '+view.name,view.spawn)
      if(!atlas.openSpace(view.entry))fail('Pavement missed by map',view.entry)
      if(!g.city.walls.blocked(...view.at))fail('Walk through a closed gate',view.at)
      g.travel({...view,spawn:view.entry,custom:true})
      if(dist(g.position,view.entry)>.001)fail('Map pin displaced',view.entry)
    }
    // An arrival label must give way to the neighbouring entrance.
    for(const [from,to] of [[0,1],[1,0]]){
      g.travel(miltonViews[from])
      g.position=[...miltonViews[to].entry]
      g.hud()
      if(document.querySelector('#street').textContent!==miltonViews[to].name)fail('Wrong street label',g.position)
    }
    homeSolids((x,z)=>{
      if(!g.city.walls.blocked(x,z)||!atlas.obstructed([x,z]))fail('Missing object',[x,z])
    })
    // Both terrain layers have a coarser pitch than the slabs above
    // them. A controller can pass even if a triangle covers the walk.
    const terrainAt=([x,z],size,drop)=>{
      const u=Math.floor(x/size)*size,v=Math.floor(z/size)*size
      const i=(x-u)/size,j=(z-v)/size,gnd=g.city.ground
      const a=gnd(u,v),d=gnd(u+size,v+size)
      return a*(1-Math.max(i,j))+d*Math.min(i,j)+Math.abs(i-j)*
        (i>j?gnd(u+size,v):gnd(u,v+size))-drop
    }
    let samples=0,legs=0
    const testPath=(points,checkPath=true)=>{
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i],n=Math.ceil(dist(a,b)/.096)
        let h=g.city.streetLevel(...a)
        for(let j=0;j<=n;j++){
          const p=a.map((x,k)=>x+(b[k]-x)*j/n),level=g.city.streetLevel(...p)
          for(const [pitch,offset] of [[4,.105],[20,.77]]){
            const through=terrainAt(p,pitch,offset)-level
            if(through>.018)fail(pitch+' m terrain above paving by '+through,p)
          }
          if(!clear(p))fail('Closed path',p)
          if(checkPath&&!atlas.openSpace(p))fail('Pin off pavement',p)
          if(Math.abs(level-h)>.063)fail('Pavement step '+(level-h),p)
          h=level
          samples++
        }
      }
      for(const fps of [12,30,60])for(const [pace,speed] of [2.8,8.2,16.5].entries()){
        for(const path of [points,points.slice().reverse()]){
          g.travel({name:'Santa Cruz',spawn:path[0],entry:path[1],pitch:0,custom:true})
          g.pace=pace
          g.keys.add('KeyW')
          for(const p of path.slice(1)){
            const [x,z]=g.position
            g.yaw=Math.atan2(x-p[0],z-p[1])
            let t=dist(g.position,p)/speed
            while(t>1e-7){
              const dt=Math.min(t,1/fps)
              g.step(dt)
              g.city.update(...g.position)
              t-=dt
            }
            if(dist(g.position,p)>.002)fail('Controller caught at '+fps+' fps, pace '+pace,g.position)
            legs++
          }
          g.keys.clear()
        }
      }
    }
    // Walk straight across from each named arrival to its own doorstep.
    // A parked car, branch or sign must not separate the spawn from
    // the pedestrian strip. The middle of this path is on the asphalt.
    for(const {spawn,entry} of starts)testPath([spawn,entry],false)
    testPath([homes.world(-50.447,1.23),homes.world(-15.121,1.22),homes.world(-10.04,1.34),
      homes.world(2.918,1.193),homes.world(6.823,.854),davi.world(-2.48,.742),
      davi.world(2.425,.754),davi.world(10.193,.766),davi.world(31.853,.873),
      davi.world(55.673,1.023),davi.world(67.197,.768),davi.world(79.538,.764),davi.world(85.888,.773)])
    // Opposite edge from the shop to the bend up Indaiá. Stay
    // inside the kerb and pass behind the poles, palms and tree pits.
    testPath([milton.world(3.364,4.814),milton.world(12.321,4.366),milton.world(23.846,4.369),
      milton.world(25.475,4.841),davi.world(7.657,20.314),davi.world(7.791,35.881),
      davi.world(7.118,46.386),davi.world(7.134,49.046),davi.world(7.036,61.71),davi.world(7.214,64.92)])
    testPath([davi.world(17.481,27.878),davi.world(17.519,35.53),davi.world(18.715,40.431),davi.world(18.825,72.416)])
    // Both sides of the climb, around the new diagonal gate, behind
    // the PARE sign and back down the opposite side by the arena.
    const {upper,upperLots}=await import('/src/diamantePlan.ts')
    testPath([[7.214,64.92],[7.427,73.111],[7.31,91.56],[7.17,109.622],
      [6.866,113.362],[5.614,115.918],[1.464,116.394],[-14.521,116.429]].map(upper))
    testPath([[18.825,72.416],[18.824,79.83],[18.934,89.635],[18.535,106.803],
      [18.487,114.523],[19.22,116.134],[19.407,116.614],[20.529,116.603],[20.745,115.617],[21.557,115.524],
      [23.906,115.625],[46.918,115.537]].map(upper))
    testPath([[46.461,127.361],[29.663,127.28],[19.335,127.362],[16.354,127.235],
      [13.556,127.532],[2.871,127.433],[-14.512,127.477]].map(upper))
    testPath([[13.561,17.479],[13.744,53.176],[13.376,91.61],[12.37,112.099],
      [12.634,120.773],[10.975,127.334]].map(upper),false)
    for(const lot of upperLots)if(!clear(lot.safe)||!atlas.openSpace(lot.safe))fail('Diamante recovery',lot.safe)
    // The other leg of Indaiá opens on the opposite side of
    // Diamante. Follow both walls to the last pair of gates.
    const {westLots}=await import('/src/indaiaWestPlan.ts')
    testPath([[-14.512,127.477],[-14.515,130.862],[-14.866,150.818],
      [-15.096,152.843],[-14.906,154.92],[-14.648,174.632],[-14.759,188.113],[-14.536,192.64]].map(upper))
    testPath([[-48.884,127.414],[-40.043,127.186],[-33.334,127.293],[-27.594,127.241],
      [-26.029,128.811],[-25.898,150.615],[-25.973,168.699],[-25.84,188.395]].map(upper))
    testPath([[-14.623,116.449],[-29.38,116.266],[-35.237,115.958],[-46.848,116.017]].map(upper))
    testPath([[14.084,121.494],[-20.336,121.502],[-20.401,165.37],[-20.45,193.311],[-21.045,222.937],[-20.823,230.28]].map(upper),false)
    testPath([[-14.85,212.941],[-14.95,228.987]].map(upper))
    for(const lot of westLots)if(!clear(lot.safe)||!atlas.openSpace(lot.safe))fail('Indaiá recovery',lot.safe)
    for(const p of [[-27.08,161.2],[-27.08,163.063],[-27.08,168.2],[-13.68,185.163],[-27.08,199.97],[-27.08,215.28],[-13.68,226.44]].map(upper))
      if(!g.city.walls.blocked(...p)||!atlas.obstructed(p))fail('Gated drive misread as road',p)
    // Walk from the shed to the sign for the new creche and turn
    // uphill between the trunks and the metal construction fence.
    testPath([schoolView.spawn,schoolView.entry],false)
    testPath([[-175.074,15.7],[-170.496,36],[-165.61,59],[-164.156,69.4],[-164.256,71.289],[-163.621,74.082],[-162.404,76.838],[-160.724,84.19],[-156.316,101.628],
      [-153.776,112.42],[-153.027,115.742],[-152.718,116.104],[-151.4,116.257],[-140.4,116.023],[-119.6,115.542]].map(upper))
    testPath([[-199.862,28.66],[-196.66,39.82],[-188.55,81.4],[-180.812,113.72]].map(upper))
    // The school walk changes to a driveway, two steps and a long
    // blank wall. On the other side go past the curved screen, the
    // recessed gate of 239 and the palms by the bevel at number 229.
    testPath([[-119.6,115.542],[-118.616,115.638],[-117.721,116.04],[-113.212,116.089],
      [-112.359,116.088],[-100.434,116.142],[-90.337,116.011],[-88.452,115.576],
      [-88.248,114.651],[-88.491,110.791]].map(upper))
    testPath([[-139.581,148.376],[-139.51,131.161],[-139.591,129.125],[-139.555,127.743],[-138.741,127.44],
      [-137.895,127.062],[-136.918,126.87],[-131.176,126.859],[-130.671,127.073],[-130.218,127.754],[-129.913,127.102],[-129.149,126.863],
      [-126.231,126.441],[-123.964,126.422],[-122.673,126.654],[-117.937,126.886],[-108.424,126.857],
      [-107.338,127.368],[-105.327,129.593],[-104.734,131.469],[-105.047,139.023],[-104.82,147.593]].map(upper))
    testPath([[-165.67,122.91],[-138.333,123.636],[-128.386,123.016],[-117.931,122.56],
      [-99.684,123.272],[-90.435,122.692]].map(upper),false)
    const {stepLots}=await import('/src/diamanteRowPlan.ts')
    for(const lot of stepLots)if(!clear(lot.safe)||!atlas.openSpace(lot.safe))fail('Lower Diamante recovery',lot.safe)
    // The two stepped driveways and the recessed door are on the
    // same pavement. Go around the sign into the side street.
    testPath([[-96.72,121.77],[-91,121.79],[-83.17,121.85],[-70.481,121.935],[-59.247,122.103],[-44.162,122.081]].map(upper),false)
    testPath([[-94.536,150.256],[-94.271,145.26],[-94.332,130.361],[-94.081,129.045],
      [-93.578,128.627],[-93.352,128.157],[-93.338,127.341],[-92.653,127.155],[-92.188,127.146],[-91.239,127.142],[-87.298,127.135],
      [-84.363,127.395],[-82.893,127.401],[-81.822,127.24],[-81.067,127.249],[-80.223,127.223],
      [-78.983,127.104],[-76.048,127.165],[-72.86,127.143],[-71.114,127.394],[-68.249,127.426],[-66.399,127.257],
      [-64.285,127.438],[-60.859,127.394],[-58.412,127.452],[-51.873,127.438]].map(upper))
    testPath([[-70.536,127.436],[-70.316,128.746],[-69.331,128.774],[-68.738,127.46]].map(upper))
    for(const p of [[-86.422,127.91],[-78.188,127.92],[-70.185,129.34],[-92.859,139.284]].map(upper))
      if(!g.city.walls.blocked(...p)||!atlas.obstructed(p))fail('Open garage at Diamante',p)
    // Continue past the stepped gates to the end of Dr. Márcio.
    // The tree pits and bins pinch the opposite walks at different points.
    testPath([[-94.536,150.256],[-93.749,152.231],[-93.627,153.766],[-93.921,155.264],
      [-94.073,160.313],[-94.115,166.719],[-93.876,169.748],[-93.817,173.205],
      [-93.82,176.254],[-93.879,179.093],[-94.171,187.462],[-94.051,194.811],
      [-93.875,204.217],[-93.077,208.214],[-93.071,210.842],[-93.814,214.019],
      [-93.433,221.612],[-93.285,232.19]].map(upper))
    testPath([[-104.661,149.794],[-104.485,160.816],[-104.771,162.362],[-104.706,164.475],
      [-104.634,168.251],[-104.678,171.728],[-104.813,173.966],[-104.931,175.071],
      [-104.217,178.292],[-103.67,185.637],[-103.74,188.291],[-103.817,191.734],
      [-104.156,199.352],[-104.414,201.248],[-103.807,204.229],[-103.845,210.127],
      [-103.799,213.447],[-103.681,222.517],[-104.078,224.217],[-104.076,225.452]].map(upper))
    testPath([[-99.416,126.553],[-99.13,162.818],[-98.878,190.367],[-98.46,213.461],[-98.331,232.463]].map(upper),false)
    const {marcioLots}=await import('/src/marcioPlan.ts')
    for(const lot of marcioLots)if(!clear(lot.safe))fail('Dr. Márcio recovery',lot.safe)
    // The wall on Contria has a narrow door and two pole bases.
    // Cross the road between the parked vehicles, then make the
    // turn around the planting at the corner of the stone garden.
    testPath([[-88.582,32.91],[-88.67,37.761],[-88.911,43.16],[-88.924,47.217],
      [-88.674,52.629],[-88.617,56.339],[-88.692,62.423],[-88.574,64.252],
      [-88.661,72.54],[-88.635,84.046],[-88.601,100.014],[-88.63,110.811]].map(upper))
    testPath([[-79.12,35.163],[-79.091,38.682],[-78.956,40.146],[-78.909,42.275],
      [-79.236,44.637],[-79.183,47.219],[-79.107,50.669],[-79.36,54.194],
      [-79.372,58.842],[-79.496,61.1],[-79.761,64.913]].map(upper))
    testPath([[-79.228,44.625],[-77.876,44.607],[-77.213,44.563],[-77.038,44.947]].map(upper))
    testPath([[-88.661,57.921],[-84.113,57.718],[-79.322,57.685]].map(upper),false)
    testPath([[-88.849,45.817],[-89.541,45.951],[-89.526,43.771]].map(upper))
    for(const p of [[-76.459,44.997],[-78.244,55.35],[-90.721,46.517],[-90.414,59.332]].map(upper))
      if(!g.city.walls.blocked(...p)||!atlas.obstructed(p))fail('Open gate on Contria',p)
    testPath([[-84.116,62.151],[-84.285,81.91],[-84.581,94.377],[-84.983,109.89],[-84.898,121.36]].map(upper),false)
    testPath([[-79.761,64.913],[-80.075,67.481],[-80.138,71.089],[-79.921,73.013],[-79.083,73.532],
      [-79.091,75.312],[-79.663,76.189],[-80.005,78.158],[-80.001,79.176],[-79.178,80.252],[-79.115,82.349],
      [-79.884,83.969],[-79.827,84.985],[-79.408,85.333],[-79.569,86.496],[-79.887,86.779],[-79.894,87.138],[-79.883,89.587],
      [-80.086,92.394],[-80.101,94.328],[-79.063,96.362],[-79.071,97.895],[-79.42,100.11],[-79.334,104.462],
      [-79.736,105.383],[-80.235,106.466],[-80.475,109.171],[-79.722,110.133],[-79.541,111.614],
      [-79.9,113.645],[-80.561,114.37],[-80.474,115.978],[-79.369,116.374],[-77.285,116.843],
      [-75.586,116.825],[-74.376,116.349],[-73.354,116.108],[-72.439,116.106],[-72.401,116.789],
      [-70.634,116.944],[-68.65,116.954],[-66.554,116.571],[-65.903,116.181],[-65.214,116.086],
      [-64.383,116.093],[-64.275,116.524],[-62.798,117.011],[-60.941,116.835],[-58.659,116.737],[-57.329,116.456],
      [-54.01,116.199]].map(upper))
    testPath([[-79.476,100.076],[-78.372,100.12],[-77.493,100.124]].map(upper))
    testPath([largo.world(15.439,1.264),largo.world(23.638,.988),largo.world(29.886,.953),
      largo.world(36.911,.863),largo.world(39.256,.793),largo.world(39.256,-2.839)])
    testPath([largo.world(39.256,1.123),largo.world(43.411,1.127),largo.world(48.02,1.096),
      largo.world(55.143,1.147),largo.world(66.692,1.052),largo.world(75.989,.874)])
    testPath([largo.world(75.71,.794),largo.world(76.527,.391),largo.world(77.548,-.555),
      largo.world(77.583,-11.492),largo.world(78.94,-15.916),largo.world(78.984,-24.314),largo.world(79.113,-36.894)])
    // Walk round the island on its parking side, past the cab
    // and through the gap between the trees and the long box.
    testPath([largoView.entry,largo.world(41.443,11.263),largo.world(78.222,11.255)])
    testPath([largo.world(60.134,12.74),milton.world(-43.211,9.139),
      milton.world(-50.335,9.747),milton.world(-55.043,8.289),
      milton.world(-69.072,6.881),milton.world(-73.142,11.37)])
    // Driveway from Davi under the shade cloth to JK. The avenue
    // edge is fenced even where the yard looks open from the road.
    testPath([[49,6],[49,13.42],[54.5,14.22],[63.28,14.575],[70.288,19.279],
      [81.49,20.736],[88.23,24.218],[94.274,25.131],[100.17,24.11]].map(p=>davi.world(...p)),false)
    testPath([milton.world(38.3,4.075),arenaView.entry,arena.world(-6.21,18.251),
      arena.world(-6.21,12.952),arena.world(0,0),arena.world(4.279,-16.588)])
    testPath([largo.world(94.259,.816),largo.world(98.661,.546),largo.world(102.222,.617),
      largo.world(107.216,.449),somView.entry,largo.world(118.04,.32)])
    // Normal movement from the arrival needs to clear the pole and
    // the slid grille. Walk along both outside aisles as well.
    testPath([largo.world(118.14,.316),largo.world(121.842,.162),largo.world(134,.114),
      largo.world(145,.144),largo.world(150,.011),largo.world(168,.017),largo.world(175,.087)])
    testPath([largo.world(148,.202),largo.world(147.846,-1.579),largo.world(148.461,-16.589)])
    // The upper pedestrian gate stays open. The double gate at the
    // crossing is closed. Walk across the pitch and under both goals.
    testPath([fieldView.spawn,fieldView.entry],false)
    testPath([fieldView.entry,milton.world(-103.99,-9.884),pitch.world(46.459,23.518),
      pitch.world(24.613,6.199),pitch.world(0,0),pitch.world(-42.731,0)])
    testPath([pitch.world(0,0),pitch.world(43.12,0)])
    for(const p of [milton.world(-141.813,-6.864),pitch.world(-40.391,-3.66),milton.world(...fieldPoles[2])])
      if(clear(p)||!atlas.obstructed(p))fail('Missing field barrier',p)
    const level=g.city.streetLevel(pitch.east,pitch.south)
    for(let u=-40;u<=40;u+=4)for(let v=-33;v<=33;v+=3){
      const p=pitch.world(u,v)
      if(!atlas.openSpace(p)||Math.abs(g.city.streetLevel(...p)-level)>.01)fail('Uneven campo',p)
    }
    const lane=u=>milton.world(u,curbAt(u)-.734)
    testPath([homes.world(-50.447,1.23),milton.world(-51.79,-7.39),milton.world(-51.86,-15.24),milton.world(-52.038,-33.84),
      milton.world(-52.536,-48.431),milton.world(-52.865,-58.443),milton.world(-52.987,-76.872)])
    testPath([milton.world(-64.883,-6.454),milton.world(-62.211,-6.561),milton.world(-62.279,-9.77),milton.world(-62.61,-40.44),
      milton.world(-62.712,-55.25),milton.world(-62.477,-74.722),milton.world(-62.514,-82.38),milton.world(-62.328,-91.42)])
    testPath([milton.world(-58.64,-91),milton.world(-58.629,-45.27),milton.world(-57.432,-7.891),milton.world(-57.234,1.15)],false)
    for(const p of [milton.world(-62.021,-46.128),milton.world(-67.773,-75.155),
      milton.world(-50.573,-50.367),milton.world(-58.899,-92.749)])
      if(clear(p)||!atlas.obstructed(p))fail('Missing Policena boundary',p)
    testPath([milton.world(-64.883,-6.454),milton.world(-67.548,-6.359),milton.world(-83.58,-6.486),milton.world(-90.94,-6.671),milton.world(-95.974,-6.398),milton.world(-100.977,-6.349),lane(-105.18),lane(-119.51),lane(-123.84),
      milton.world(-125.998,-5.599),lane(-128.51),lane(-146.67),
      milton.world(-156.21,-5.035),milton.world(-160.6,-5.302),lane(-166.81),
      lane(-179.33),milton.world(-184.592,-4.25),lane(-189.841),lane(-203.413)])
    // The playground is open on all four sides. Walk in from the
    // parking lane, go around the spiral and come out along the swings.
    testPath([[-214.48,8.13],[-208.22,8.609],[-200.628,8.522],[-193.414,8.894],
      [-189.86,9.806],[-187.069,9.294],[-182.007,8.983],[-180.507,9.618],
      [-180.239,14.499],[-179.033,16.234]].map(p=>milton.world(...p)))
    testPath([playView.spawn,playView.entry,play.world(-1.472,3.813),
      play.world(-4.151,3.735),play.world(-4.117,9.564),play.world(-13.839,9.571),
      play.world(-13.912,5.416)])
    testPath([play.world(-1.473,3.813),play.world(-1.444,.646),play.world(-14.236,.606)])
    for(const [s,d] of equipment)if(clear(milton.world(s,d)))fail('Exercise machine',milton.world(s,d))
    // Turn from Davi into the same open forecourt as the zebra crossing.
    // Cross the wall's former position and follow both sides of the bays.
    testPath([milton.world(-154.37,68.586),milton.world(-156.559,69.138)],false)
    testPath([[-156.559,69.138],[-160.991,70.254],[-166.619,67.875],[-172.24,63.779],
      [-178.303,60.337],[-180.839,55.241],[-179.123,31.959],[-174.216,21.603],
      [-172.687,11.184],[-172.644,8.247]].map(p=>milton.world(...p)))
    testPath([[-106.15,18.64],[-110.728,15.142],[-141.757,15.911],[-141.498,29.394],
      [-162.636,30.157],[-167.62,33.144],[-167.813,49.416],[-171.958,55.217]].map(p=>milton.world(...p)))
    for(const p of [longBay.middle,...[...bankEdge,...apronPoles,...cones].map(p=>milton.world(...p))])
      if(clear(p)||!atlas.obstructed(p))fail('Missing forecourt obstacle',p)
    // Approach along the field, pass the last pole, and cross each
    // pavement in both directions. A map pin cannot go through a rail.
    const bridge=(u,side)=>milton.world(u,axis(u)+side*4.961)
    testPath([lane(-203.413),lane(-206.673),lane(-210.416),milton.world(-212.156,-1.681),
      bridge(-213.86,-1),bridge(-224,-1),bridge(-230.98,-1),milton.world(-233.246,-2.048),
      milton.world(-240.411,-2.264),milton.world(-245.218,-2.223)])
    testPath([bridge(-213.86,1),bridge(-224,1),bridge(-230.98,1),milton.world(-231.933,8.452),milton.world(-233.697,10.224),milton.world(-235.137,11.958)])
    for(const side of [-1,1]){
      const p=milton.world(...rail(-222,side))
      if(clear(p)||!atlas.obstructed(p))fail('Missing bridge rail',p)
      const deck=bridge(-224,side)
      if(channelDepth(...deck)<2||g.city.streetLevel(...deck)-g.city.ground(...deck)<.19)
        fail('Walk not raised above channel',deck)
    }
    for(const p of [...seats,...bankSigns])
      if(clear(milton.world(...p)))fail('Missing bridge furniture',milton.world(...p))
    testPath([milton.world(-91.728,.115),milton.world(-100.479,.316)],false)
    const back=largo.world(111.721,-4.524),front=largo.world(111.721,-19.66)
    testPath([somView.spawn,largo.world(112.275,-.833)],false)
    testPath([somView.entry,back,front,largo.world(107.298,-19.114),largo.world(107.298,-4.929),
      back,largo.world(116.156,-5.041),largo.world(116.156,-19.245)])
    g.travel({...somView,spawn:front,custom:true})
    g.hud()
    if(dist(g.position,front)>.002||document.querySelector('#street').textContent!==somView.name)
      fail('Map missed the central aisle',g.position)
    g.switchEra()
    if(!atlas.obstructed(front)||!clear(g.position)||dist(g.position,somView.entry)>.01)fail('1963 chapel',g.position)
    g.switchEra()
    if(atlas.obstructed(front)||!clear(g.position))fail('Reopened chapel',g.position)
    // A roof with an open court accepts a map pin and the era switch
    // brings us back to the pavement before the old enclosed shell appears.
    const centre=arena.world(0,0)
    g.travel({...arenaView,spawn:centre,custom:true})
    if(dist(g.position,centre)>.001)fail('Map missed the covered court',g.position)
    g.switchEra()
    if(!atlas.obstructed(centre)||!clear(g.position)||dist(g.position,arenaView.entry)>.01)fail('1963 roof at switch',g.position)
    g.switchEra()
    if(atlas.obstructed(centre)||!clear(g.position))fail('Reopened pitch',g.position)
    const worksite=davi.world(-133.3,90.71)
    if(clear(worksite)||!atlas.obstructed(worksite))fail('Site fence ignored',worksite)
    g.switchEra()
    g.travel({...schoolView,spawn:worksite,custom:true})
    if(!clear(worksite)||dist(g.position,worksite)>.001)fail('Creche in 1963',worksite)
    g.switchEra()
    if(!clear(g.position)||dist(g.position,schoolView.entry)>.01)fail('Site at switch',g.position)
    const {indaiaLots}=await import('/src/indaiaPlan.ts')
    const brickSite=milton.world(17.748,9.128)
    if(clear(brickSite)||!atlas.obstructed(brickSite))fail('Fence ignored',brickSite)
    g.switchEra()
    g.travel({name:'Indaiá',spawn:brickSite,entry:indaiaLots[0].safe,pitch:0,custom:true})
    if(!clear(brickSite)||dist(g.position,brickSite)>.001)fail('Construction in 1963',brickSite)
    g.switchEra()
    if(!clear(g.position)||dist(g.position,indaiaLots[0].safe)>.01)fail('Construction at switch',g.position)
    // Check the shared paving across an out-of-range refresh and an
    // era switch. A cached object must not be disposed or left visible.
    const paving=key=>g.city.scenery.getObjectByName('paving-'+key)
    const fork=paving('fork')
    if(!fork?.children.length||!paving('diamante')?.children.length||!paving('indaiaWest')?.children.length)fail('Fork paving absent',g.position)
    let disposed=false
    for(const mesh of fork.children)mesh.geometry.addEventListener('dispose',()=>{disposed=true})
    g.travel(playView)
    for(const key of ['bridge','largo','playground','campo','policena','fork','creche','diamanteRow','diamanteCrest','contriaGarden'])
      if(!paving(key)?.children.length)fail('Missing '+key,g.position)
    g.travel({name:'Rua Doutor Márcio de Carvalho Lopes',spawn:davi.world(-98.26,203.154),entry:davi.world(-98,229.38),pitch:0,custom:true})
    if(!paving('marcio')?.children.length)fail('Missing paving on Dr. Márcio',g.position)
    g.travel(past[0])
    if(paving('fork'))fail('Out-of-range paving',g.position)
    g.travel(playView)
    g.switchEra()
    if(g.city.scenery.children.some(c=>c.name.startsWith('paving-')))fail('Modern paving in 1963',g.position)
    g.switchEra()
    g.travel(miltonViews[0])
    if(fork!==paving('fork')||disposed)fail('Lost fork paving',g.position)
    return {samples,legs}
  })
  assert.deepEqual(errors,[])
  console.log('Santa Cruz · public footways, pins, doors and furniture',report)
}finally{await browser.close()}
