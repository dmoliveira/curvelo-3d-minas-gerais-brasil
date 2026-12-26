// Development-only geometry check. Use Vite rather than the minified build.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.argv[2]||'http://127.0.0.1:5173/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:900,height:600}})
  p.setDefaultTimeout(60000)
  p.on('pageerror',e=>console.error(e.message))
  await p.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(i){ window.testGame=this;travel.call(this,i) }`})
  })
  await p.goto(base)
  await p.locator('#play').waitFor()
  assert.match(await p.title(),/Curvelo/)
  await p.locator('#play').click()
  await p.waitForSelector('#world')
  const results=await p.evaluate(async()=>{
    const g=window.testGame
    g.pause()
    const {route}=g.city.atlas
    const {places}=await import('/src/places.ts')
    const {inDiniz,passageBend}=await import('/src/dinizPassage.ts')
    const {openShops,insideEntry,entryFloor}=await import('/src/entries.ts')
    const {terraceHeight}=await import('/src/terrace.ts')
    const {sideDoors,stairsRise}=await import('/src/showroom.ts')
    const {salesRise}=await import('/src/department.ts')
    const {porchHeight}=await import('/src/quintais.ts')
    const {altarFrame,plazaViews,gardenWall,basilicaFrame,streetFrame,avenueStops,stationFrame,cinemaFrame,lakeName,chimneyName,palmsStop,palmsFrame,palmsGate,reservoirs,districtHalls,facades,parishes,chapelViews,stores}=await import('/src/placement.ts')
    const {frontPath,benchStop}=await import('/src/jkPlan.ts')
    const {visits}=await import('/src/venues.ts')
    const {forecourts}=await import('/src/forecourts.ts')
    const {cartography}=await import('/src/cartography.ts')
    const map=cartography(g.city.atlas,g.city.blocks)
    const blocked=(x,z)=>g.walls.blocked(x,z)||g.city.walls.blocked(x,z)||(g.era==='1963'&&g.sites.coaches.blocked(x,z))
    const {approach,churches}=await import('/src/rooms.ts')
    const {coretoFrame,matrizFrame,matrizEntries,taxiView,taxiBooth}=await import('/src/placement.ts')
    const {parkGate}=await import('/src/parkRise.ts')
    const {decks,sicaTable,half,run,rise,painted:parkStripes,felicioStripes,churchTable}=await import('/src/raised.ts')
    const painted=[...parkStripes,...felicioStripes]
    const {gardenViews,centenary,santo,gardenPalms,centreExits,crossPath}=await import('/src/centenaryPlan.ts')
    function scan(){
      let metres=0,previous=0,maxStep=0,samples=0
      const obstacles=[]
      for(let i=1;i<route.length;i++){
        const [x,z]=route[i-1],[u,v]=route[i]
        const len=Math.hypot(x-u,z-v)/100,n=Math.ceil(len*2)
        for(let k=0;k<n;k++){
          const a=(x+(u-x)*k/n)/100,b=(z+(v-z)*k/n)/100
          g.city.update(a,b)
          const height=g.city.streetLevel(a,b)
          if(samples>0)maxStep=Math.max(maxStep,Math.abs(previous-height))
          samples++;previous=height
          if(blocked(a,b)){
            obstacles.push([Math.round(a),Math.round(b)])
          }
        }
        metres+=len
      }
      for(const {points,level} of g.city.lakes)for(const {x,y} of points)
        if(Math.abs(g.city.ground(x,y)-level)>.001)obstacles.push(['shoreline',x,y])
      // Cross every raised and painted zebra in both eras. These cut through
      // the streams of traffic and the centre-line route misses most.
      g.city.update(161,-390)
      for(const deck of [...decks,sicaTable,...painted]){
        g.city.update(deck.x,deck.z)
        const {x,z,c,s,length}=deck
        for(let at=-.65;at<length+.65;at+=.125)for(const v of [-.431,0,.431]){
          const u=x+c*at-s*v,t=z+s*at+c*v
          if(blocked(u,t))obstacles.push(['curb ramp',u,t])
        }
        const profile=t=>{
          const a=x+c*length/2-s*t,b=z+s*length/2+c*t
          return g.city.streetLevel(a,b)-g.city.ground(a,b)
        }
        for(const [t,level] of [[0,rise],[half+run/2,rise/2],[-half-run/2,rise/2],[half+run+.41,0]]){
          if(Math.abs(profile(t)-(g.era==='Hoje'&&!painted.includes(deck)?level:0))>.001)obstacles.push(['crossing grade',x,z,t,profile(t)])
        }
      }
      if(g.era==='Hoje'){
        const {frame}=streetFrame(7353,3)
        let last=0
        for(let u=2.05;u>-1.68;u-=.08){
          const p=frame.world(u,.877),lift=salesRise(...p,g.city.ground)
          if(Math.abs(last-lift)>.03||blocked(...p))obstacles.push(['side ramp',u,lift])
          last=lift
        }
        if(last<.104||!blocked(...frame.world(0,1.499)))obstacles.push('side entrance or rail')
      }
      // Check the orientation of the actual streamed sign quads. The
      // underlying map point alone cannot tell which street has the door.
      const fronts=(x,z,signs)=>{
        g.city.update(x,z)
        for(const [name,u,v,dx,dz] of signs){
          const sign=g.city.scenery.getObjectByName(name)
          if(g.era==='1963'){
            if(sign)obstacles.push(['modern panel in 1963',name])
            continue
          }
          if(sign?.count!==1){obstacles.push(['missing or repeated panel',name,sign?.count]);continue}
          const matrix=sign.instanceMatrix.array
          if(Math.hypot(matrix[12]-u,matrix[14]-v)>1.6||matrix[8]*dx+matrix[10]*dz<.96)
            obstacles.push(['misplaced panel',name,matrix[12],matrix[14],matrix[8],matrix[10]])
        }
      }
      fronts(146,-654,[
        ['civil',128.6,-640.2,1,0],['forte',134.8,-636.6,0,-1],
        ['laundry',157.4,-663,0,1],['pharmacy',156.55,-646.1,-1,0]
      ])
      if(g.era==='Hoje'){
        for(let j=0;j<6;j++){
          const x=151.42+j*.08,z=-645.744+j*1.333
          if(!blocked(x,z))obstacles.push(['missing motorcycle',x,z])
        }
        for(let z=-647.5;z<=-637.5;z+=.25){
          if(blocked(155.4,z))obstacles.push(['pharmacy footway',z])
        }
      }
      fronts(149,-618,[['shop13755104895',139.92,-617.55,.957,.292]])
      // A visit must lead into the gallery, not into the office next
      // door. Exercise the gap in the 2D map as well as the 3D scene.
      for(let x=135;x<=149.75;x+=.25){
        const p=[x,-617.76-(x-139)*.063]
        if(blocked(...p)||map.obstructed(p))obstacles.push(['gallery passage',...p])
      }
      if(!map.obstructed([137,-606])||!blocked(139.83,-606))obstacles.push('missing white house')
      if(g.era==='Hoje'){
        let last=0
        for(let x=155.3;x<160;x+=.08){
          const floor=terraceHeight(x,-629.31)
          if(floor<last||floor-last>.04||blocked(x,-629.31))obstacles.push(['terrace stair',x])
          last=floor
        }
        if(last<.45||!blocked(158.17,-625)||!blocked(157.32,-633.58))obstacles.push('terrace landing or rail')
      }
      g.city.update(149,-569)
      if(g.era==='Hoje'){
        for(let z=-577;z< -561.25;z+=.13){
          if(blocked(141.64,z))obstacles.push(['rank pavement',z])
        }
        for(let z=-562.44;z<=-553;z+=.16){
          if(blocked(138.78,z))obstacles.push(['Fleury crossing',z])
        }
      }
      for(let x=155.7;x<=165.5;x+=.2)for(const z of [-569.78,-569.1,-568.5]){
        if(blocked(x,z)||map.obstructed([x,z]))obstacles.push(['Canabrava drive',x,z])
      }
      for(const [x,z] of [[160.25,-573],[160.59,-566.11]]){
        if(!map.obstructed([x,z])||!blocked(x-.522,z))obstacles.push(['Canabrava frontage',x,z])
      }
      if(g.era==='Hoje'&&!blocked(166.338,-569.08))obstacles.push('rear gate')
      // Sample through each doorway to the service counter. The tiled
      // floor is below the player's eye, including the two shallow steps.
      for(const {frame,id,edge,counter,width,name,door,aisles} of openShops.values()){
        g.city.update(frame.east,frame.south)
        if(inDiniz(id,edge)){
          if(g.era!=='Hoje'){
            if(!blocked(...frame.world(0,0)))obstacles.push(['modern gallery in 1963',edge])
          }else if(edge===3){
            const other=streetFrame(id,11).frame
            if(!blocked(...frame.world(0,-3.89)))obstacles.push('missing gallery handrail')
            for(const side of [-1,1]){
              for(const f of [frame,other])for(const t of [1.09,3.55,5.07,8.097,9.45])
                if(!blocked(...f.world(1.49*side,-t)))obstacles.push(['missing arcade wall',side,t])
              const u=side*.635
              const path=[frame.world(u,1.48),frame.world(u,-7.52),passageBend,other.world(0,-9.39),other.world(0,1.45)]
              if(side>0)path.reverse()
              let previous
              for(let j=1;j<path.length;j++)for(let k=0;k<=240;k++){
                const p=path[j-1].map((n,i)=>n+(path[j][i]-n)*k/240)
                const shop=insideEntry(...p),h=shop?entryFloor(shop,...p,g.city.ground):g.city.ground(...p)
                if(blocked(...p)||j>1&&j<4&&(!shop||!inDiniz(shop.id,shop.edge))||
                   previous!==undefined&&Math.abs(previous-h)>.05)obstacles.push(['Diniz arcade',side,j,...p])
                previous=h
              }
            }
          }
          continue
        }
        if(g.era==='Hoje'){
          if(name==='Restaurante Tradição'){
            // The door facing Dom Pedro II and the one on the diagonal
            // share one room. Walk in through one and out through the other.
            const {frame:f,width:w}=streetFrame(id,0)
            for(let v=-.61;v> -9.98;v-=.237)
              if(!blocked(...f.world(-w/2+.076,v)))obstacles.push(['restaurant partition',v])
            for(let x=-2.91;x<4.74;x+=.21)
              if(!blocked(...f.world(x,-10.36)))obstacles.push(['dining room back',x])
            const path=[f.world(0,1.57),f.world(0,-2.5),frame.world(0,-3.18),frame.world(0,1.57)]
            let previous
            for(let j=1;j<path.length;j++)for(let k=0;k<=72;k++){
              const p=path[j-1].map((n,i)=>n+(path[j][i]-n)*k/72),shop=insideEntry(...p)
              const h=shop?entryFloor(shop,...p,g.city.ground):g.city.ground(...p)
              if(blocked(...p)||j===2&&shop?.frame!==frame||previous!==undefined&&Math.abs(h-previous)>.045)
                obstacles.push(['dining room',...p])
              previous=h
            }
          }else if(name==='Casas Bahia'){
            const lane=streetFrame(id,0).frame
            for(let v=-.58;v>counter;v-=.107){
              if(!blocked(...frame.world(width/2-.1,v)))obstacles.push(['clinic partition',v])
              const x=lane.local(...frame.world(0,v))[0]
              if(v<-1.5&&sideDoors.every(q=>Math.abs(q-v)>1.28)&&!blocked(...lane.world(x,0)))
                obstacles.push(['appliance shop side',v])
            }
            // A single showroom connects the plaza to both side openings.
            for(const q of sideDoors){
              const path=[[0,1.363],[0,-1.871],[-3.076,-1.871],[-3.076,q],[-5.637,q]]
              let last
              for(let j=1;j<path.length;j++)for(let k=0;k<=143;k++){
                const p=frame.world(...path[j-1].map((n,i)=>n+(path[j][i]-n)*k/143))
                const shop=insideEntry(...p),h=shop?entryFloor(shop,...p,g.city.ground):g.city.ground(...p)
                if(blocked(...p)||(j===2||j===3)&&shop?.name!==name||last!==undefined&&Math.abs(h-last)>.038)
                  obstacles.push(['showroom passage',q,j,k,...p])
                last=h
              }
            }
          }else for(const s of [-1,1])for(let v=-.57;v>counter;v-=.25){
            // One opening through the right wall leads to the arch. Keep
            // testing the wall on both sides of the walkable clear span.
            const through=id===16663&&s>0&&v< -1.45&&v> -2.65
            if(blocked(...frame.world(s*(width/2-.119),v))===through)
              obstacles.push([through?'closed side door':'missing shop wall',id,s,v])
          }
          if(name==='Santander'){
            for(const [v,open] of [[5,false],[1.321,true],[0,true],[-1.37,true],[-4.674,false]]){
              g.city.update(...frame.world(door[0],v))
              for(const s of [-1,1]){
                const node=g.city.scenery.getObjectByName(s<0?'bankLeft':'bankRight')
                if(!node||Math.abs(node.rotation.y-frame.yaw+s*(open?Math.PI/2:0))>.001)
                  obstacles.push(['bank hinge',s,v])
              }
            }
          }
          if(name==='Hospital do Dente'){
            const up=entryFloor(insideEntry(...frame.world(0,-6.13)),...frame.world(0,-6.13),g.city.ground)
            const down=entryFloor(insideEntry(...frame.world(0,-.13)),...frame.world(0,-.13),g.city.ground)
            if(Math.abs(up-down-stairsRise)>.001)obstacles.push(['dental stairs',up,down])
          }
          if(id===10381){
            for(const s of [-1,1]){
              for(let v=-1.248;v<=5.51;v+=.14){
                if(blocked(...frame.world(s*.321,v)))obstacles.push(['Fazenda gate',s,v])
              }
              for(let u=.878;u<6.584;u+=.109){
                if(!blocked(...frame.world(s*u,4.236)))obstacles.push(['missing state fence',s*u])
              }
            }
          }
          if(name==='Habitar Imóveis'){
            for(let u=4.67;u>3.414;u-=.067)if(blocked(...frame.world(u,.602)))obstacles.push(['office ramp approach',u])
            let previous
            for(let u=3.414;u>0;u-=.067){
              const p=frame.world(u,.602),shop=insideEntry(...p)
              if(blocked(...p)||shop?.frame!==frame){obstacles.push(['office ramp',u]);break}
              const h=entryFloor(shop,...p,g.city.ground)
              if(previous!==undefined&&Math.abs(previous-h)>.03)obstacles.push(['office ramp step',u])
              previous=h
            }
          }
        }
        if(id===-19436&&name==='A Ideal Modas'){
          const tent=g.city.scenery.getObjectByName('tent')
          if(g.era==='Hoje'){
            if(!blocked(...frame.world(-5.004,1.349)))obstacles.push(['walk through tent'])
            if(!tent||tent.count!==1||!tent.geometry.attributes.position.array.every(Number.isFinite))
              obstacles.push(['invalid display tent'])
          }else if(tent)obstacles.push(['modern display in 1963'])
        }
        if(door&&g.era==='Hoje')for(const sign of [-1,1]){
          const [center,span]=door
          for(let u=span/2+.07;u<width/2-sign*center;u+=.14)
            if(!blocked(...frame.world(center+sign*u,.04)))obstacles.push(['missing display pane',name,sign,u])
        }
        if(aisles&&g.era==='Hoje'){
          if(name==='Mega Beef Frigorífico')for(const sign of [-1,1]){
            for(let k=4.634;k<=9.251;k+=.12)
              if(!blocked(...frame.world(k*sign,.09)))obstacles.push(['open market display',sign,k])
          }
          if(name==='Passo Certo Calçados'){
            const bases=aisles.map(u=>g.city.ground(...frame.world(u,0)))
            if(Math.abs(bases[1]-bases[0])>.082)obstacles.push(['door grade',id,bases])
          }
          if(name==='Passo Certo Calçados')for(const sign of [-1,1]){
            if(!blocked(...frame.world(1.181*sign,.273)))obstacles.push(['balloon arches',sign])
          }
          const island=name==='Preciosa'
          if(!blocked(...frame.world(0,island?-2.465:0)))obstacles.push(['missing aisle divider',name])
          if(island&&blocked(...frame.world(0,0)))obstacles.push(['blocked centre of boutique',name])
          for(let u=aisles[1];u<=aisles[0];u+=.077){
            if(blocked(...frame.world(u,-1.137)))obstacles.push(['partition between aisles',id,u])
          }
        }
        for(const u of aisles?aisles:door?[door[0]]:name==='Bela Gula'?[-.179,0,.179]:id===-19907?[-.63,.63]:id===-22175?[-1.727,.81]:id===-13142||id===-8342?[-1.51,1.51]:[0]){
          if(g.era==='1963'){
            if(!blocked(...frame.world(u,0)))obstacles.push(['modern shop in 1963',id])
            continue
          }
          let previous
          for(let v=1.62;v>counter+.76;v-=.073){
            const p=frame.world(u,v),shop=insideEntry(...p)
            if(blocked(...p))obstacles.push(['shop entrance',id,u,v])
            if(v<0&&shop?.frame!==frame)obstacles.push(['wrong counter',id,u,v])
            const floor=shop?entryFloor(shop,...p,g.city.ground):g.city.ground(...p)
            if(previous!==undefined&&Math.abs(previous-floor)>.05)obstacles.push(['shop floor',id,v])
            previous=floor
          }
          if(!blocked(...frame.world(u,counter)))obstacles.push(['shop counter',id])
        }
      }
      // Walk the length of the pedestrian alley from Viriato to Dom
      // Pedro II, including both curb cuts. Test each era and the map.
      const link=g.city.atlas.roads.find(row=>row[2]==='Beco Manuel Rocha')
      if(!link)throw Error('Beco Manuel Rocha missing from map')
      const [[ax,az],[bx,bz]]=link[1]
      for(let i=0;i<=560;i++){
        const x=(ax+(bx-ax)*i/560)/100,z=(az+(bz-az)*i/560)/100
        g.city.update(x,z)
        if(blocked(x,z)||map.obstructed([x,z]))obstacles.push(['alley',x,z])
        if(i>55&&i<500&&g.city.street(x,z)!==link[2])obstacles.push(['alley name',x,z])
      }
      // Walk the three steps from Dom Pedro II, then follow the
      // middle of the paved path to the foot of the bandstand stairs.
      g.city.update(...coretoFrame.world(0,16.7))
      for(const side of [-1,0,1]){
        let prev
        const low=g.city.streetLevel(...coretoFrame.world(parkGate.shift+side*1.66,parkGate.from))
        const platform=g.city.ground(...coretoFrame.world(0,0))
        for(let v=26;v>6;v-=.0625){
          const t=Math.min(1,Math.max(0,(v-9)/10))
          const [x,z]=coretoFrame.world((parkGate.shift+side*1.66)*t,v)
          const h=g.city.streetLevel(x,z)
          if(blocked(x,z)||map.obstructed([x,z])||prev!==undefined&&Math.abs(h-prev)>.028)
            obstacles.push(['park path',side,v])
          if(v<=parkGate.to&&v>parkGate.to-.1&&Math.abs(h-low-parkGate.rise)>.01)obstacles.push(['park height',h,low])
          if(v<6.26&&Math.abs(h-platform)>.001)obstacles.push(['stair foundation',v,h,platform])
          prev=h
        }
      }
      // Walk from the viewpoint in the park onto the doorway apron.
      // The wide crossing is independent of the two shallow steps.
      for(const side of [-.61,0,.61]){
        let prev
        for(let v=45.5;v>=21.3;v-=.0625){
          const p=matrizFrame.world(side,v)
          const h=g.city.streetLevel(...p)+approach(churches,...p)
          if(blocked(...p)||prev!==undefined&&Math.abs(prev-h)>.031)obstacles.push(['Matriz approach',v,side])
          prev=h
        }
      }
      const {x:mx,z:mz,yaw,top,run:r}=churchTable
      for(const s of [-1,1])for(const [u,y] of [[0,rise],[top,rise],[top+r/2,rise/2],[top+r+.04,0]]){
        const x=mx+s*u*Math.cos(yaw),z=mz-s*u*Math.sin(yaw)
        const up=g.city.streetLevel(x,z)-g.city.ground(x,z)
        if(Math.abs(up-(g.era==='Hoje'?y:0))>.001)obstacles.push(['Matriz crossing',x,z,up])
      }
      // Across from the Liceu, leave a walk up the five steps and
      // stop at the front door. Keep both adjoining garage gates shut.
      if(g.era==='Hoje'){
        const {frame}=streetFrame(1209,0)
        g.city.update(frame.east,frame.south)
        let last
        for(let i=0;i<=65;i++){
          const v=7-i*.1,pt=frame.world(-.708,v)
          const y=g.city.ground(...pt)+porchHeight(...pt,g.city.ground)
          if(blocked(...pt)||map.obstructed(pt)||last!==undefined&&Math.abs(y-last)>.087)
            obstacles.push(['garden steps',pt,y,last])
          last=y
        }
        if(!blocked(...frame.world(-.708,.04))||porchHeight(...frame.world(-.708,1.01),g.city.ground)<.7)
          obstacles.push('porch threshold')
        for(const u of [1.43,3.76])if(!blocked(...frame.world(u,5.17)))obstacles.push(['garage gate',u])
        if(!blocked(...streetFrame(2802,0).frame.world(0,6.63)))obstacles.push('ochre fence')
      }
      // The thin return on roof 13715 once sealed this parking apron.
      g.city.update(136,-650)
      for(const [x,z] of [[128.1,-691.36],[133.98,-659.62],[135.98,-647.41]]){
        if(!blocked(x,z))obstacles.push(['missing island or vehicle barrier',x,z])
      }
      if(g.era==='Hoje'){
        for(let j=0;j<=Math.ceil(frontPath*5);j++){
          const u=Math.min(j/5,frontPath)
          if(!blocked(...gardenWall.world(u,0)))obstacles.push(['gap in private fence',u])
          for(const v of [2.41,3.145,5.164]){
            const point=gardenWall.world(u,v)
            if(blocked(...point)||map.obstructed(point)||!map.openSpace(point))
              obstacles.push(['east pavement',u,v])
          }
        }
      }
      if(g.era==='Hoje'&&!blocked(...gardenWall.world(benchStop[0],benchStop[1]-.369)))obstacles.push('missing bus shelter bench')
      if(blocked(...gardenWall.world(benchStop[0],benchStop[1]+.716)))obstacles.push('blocked access to bus shelter')
      for(let z=-661;z<=-638;z+=.25){
        if(blocked(139.4,z))obstacles.push(['forecourt',139.4,z])
      }
      for(let x=132;x<=145;x+=.25){
        if(blocked(x,-657))obstacles.push(['avenue',x,-657])
      }
      if(!blocked(140,-636.29))obstacles.push('missing forecourt rear wall')
      g.city.update(520,-92)
      if(!blocked(518.15,-92))obstacles.push('missing bank at Lago Sanitária')
      for(const {x,z,roof,world,length,islands} of forecourts){
        g.city.update(x,z)
        for(const u of islands)if(blocked(...world(u,0))!==(g.era==='Hoje'))
          obstacles.push(['wrong pump collision',roof,u])
        for(const lane of [-2,2])for(let u=-length*.45;u<length*.45;u+=.25){
          const p=world(u,lane)
          if(blocked(...p)||map.obstructed(p)||!map.openSpace(p)){
            obstacles.push(['blocked forecourt',roof,...p])
            break
          }
        }
      }
      if(g.era==='Hoje'){
        const {frame:facade,width}=streetFrame(-26621,0)
        g.city.update(facade.east,facade.south)
        for(let x=-width/2;x<width/2;x+=.125)
          if(!blocked(...facade.world(x,2.51))||blocked(...facade.world(x,3.134)))
            obstacles.push(['Casa Luciano screen or sidewalk',x])
        for(let x=139.2;x<147.8;x+=.09)
          if(blocked(x,-284.194))obstacles.push(['City Hall side passage',x])
        g.city.update(...taxiView.spawn)
        for(const u of [-.301,0,.301])for(let v=-.283;v<7.615;v+=.087){
          const p=taxiBooth.world(u,v)
          if(blocked(...p))obstacles.push(['taxi booth access',u,v])
        }
      }
      g.city.update(...santo.at)
      const figures=g.city.scenery.getObjectByName('habit')?.count??0
      if(figures!==(g.era==='Hoje'?1:0))obstacles.push(['saint in wrong era',figures])
      if(g.era==='Hoje'){
        for(const [x,z] of [...gardenPalms,santo.at,centenary.at]){
          if(!blocked(x,z))obstacles.push(['island object without collision',x,z])
        }
        const pass=([x,z],[u,v])=>{
          const l=Math.hypot(u-x,v-z)
          for(let t=0;t<=1;t+=.125/l)for(const d of [-.25,0,.25]){
            const a=x+t*(u-x)+d*(z-v)/l,c=z+t*(v-z)+d*(u-x)/l
            if(blocked(a,c))obstacles.push(['garden path',a,c])
          }
        }
        for(let i=1;i<crossPath.length;i++)pass(crossPath[i-1],crossPath[i])
        const [x,z]=centenary.at
        for(const [u,v] of centreExits)pass([u,v],[x+.255*(u-x),z+.255*(v-z)])
        for(let i=0;i<64;i++){
          const a=i*Math.PI/32
          if(blocked(x+2.967*Math.cos(a),z+2.967*Math.sin(a)))obstacles.push(['centenary circle',i])
        }
        pass([150.685,-209.749],[154.945,-210.654])
        pass([151.77,-229.55],[150.9,-213.19])
        pass([151.82,-229.55],[152.969,-247.52])
        pass([163.664,-231.13],[171.216,-248.514])
      }
      const views=[...places,...g.sights]
      for(const {name,entry,spawn} of views){
        g.city.update(...spawn)
        if(blocked(...spawn))obstacles.push([name,'spawn'])
        if(blocked(...entry))obstacles.push([name,'entrance'])
        if(name===places[4].name||name===places[5].square||name===lakeName||name===chimneyName||name===places[3].name||[palmsStop,taxiView,...plazaViews,...gardenViews,...matrizEntries,...reservoirs,...districtHalls,...facades,...parishes,...chapelViews,...stores,...avenueStops,...visits].some(f=>f.name===name)){
          const dx=entry[0]-spawn[0],dz=entry[1]-spawn[1]
          const steps=Math.ceil(Math.hypot(dx,dz)/.25)
          for(let i=1;i<steps;i++){
            const x=spawn[0]+dx*i/steps,z=spawn[1]+dz*i/steps
            if(blocked(x,z)){
              obstacles.push([name,'approach',x,z])
              break
            }
          }
        }
      }
      for(let z=12;z>=-156;z-=.5){
        const at=palmsFrame.world(palmsGate,z)
        if(z===12||z%30===0)g.city.update(...at)
        if(blocked(...at))obstacles.push(['cemetery path',...at])
      }
      for(const store of stores){
        g.city.update(...store.spawn)
        const panel=g.city.scenery.getObjectByName('shop'+store.node)
        if((g.era==='Hoje')!==(panel?.count===1))obstacles.push([store.name,'sign in '+g.era])
      }
      // Rua Major Mendes has a generated ceramic screen in the modern scene.
      g.city.update(974.58,-373.73)
      const lattice=g.city.scenery.getObjectByName('cobogo')
      if((g.era==='Hoje')!==Boolean(lattice?.count))obstacles.push(['ceramic screen in '+g.era])
      if(lattice&&!lattice.geometry.attributes.position.array.every(Number.isFinite))obstacles.push('invalid screen geometry')
      // Multiple uses on a single Avenida Dom Pedro II roof. Only one
      // of the surveyed bays on this wall supports an ice cream sign.
      const block=Object.values(g.city.blocks.cells).flat().find(r=>r[2]===2141)
      g.city.update(block[0]/100,block[1]/100)
      const ice=g.city.scenery.getObjectByName('tradeice')
      if((g.era==='Hoje')!==Boolean(ice?.count))obstacles.push(['surveyed storefront in '+g.era])
      const horizon=g.city.scenery.getObjectByName('skyline')
      const geometry=horizon.geometry
      const position=geometry.getAttribute('position')
      if(!position.count||!position.array.every(Number.isFinite)||
        !geometry.index.array.every(i=>i<position.count)||horizon.castShadow)
        obstacles.push(['invalid skyline',g.era])
      // Crossing the gallery, entering the cinema and leaving the train
      // platform must remain possible after reorienting these buildings.
      for(const [frame,from,to] of [[stationFrame,29,-13],[cinemaFrame,25,-5]]){
        g.city.update(...frame.world(0,from))
        for(let z=from;z>=to;z-=.25){
          const at=frame.world(0,z)
          if(blocked(...at))obstacles.push(['passage',...at])
        }
      }
      return {era:g.era,metres,samples,maxStep,viewpoints:views.length,obstacles}
    }
    const modern=scan()
    for(const {frame,id,edge,name,width,door} of openShops.values()){
      if(!avenueStops.some(s=>s.roof===id&&(!name||name===s.name)))throw new Error('Shop missing from the map '+id)
      const spawn=frame.world(door?.[0]??(id===-6325||inDiniz(id,edge)?0:Math.min(.73,width/2-.53)),-1.065)
      g.travel({name:'Loja',spawn,entry:frame.world(0,-3),pitch:.024,custom:true})
      if(Math.hypot(g.position[0]-spawn[0],g.position[1]-spawn[1])>.01)
        throw new Error('Lost custom camera in '+id+' '+name+' at '+spawn+' (moved to '+g.position+')')
      g.switchEra()
      if(blocked(...g.position)||map.obstructed(g.position))throw new Error('Trapped in former shop '+id)
      g.switchEra()
      if(blocked(...g.position))throw new Error('Trapped on return to shop '+id)
    }
    g.travel({name:'Galeria',spawn:passageBend,entry:streetFrame(-28042,11).frame.world(0,-3),pitch:.03,custom:true})
    if(Math.hypot(g.position[0]-passageBend[0],g.position[1]-passageBend[1])>.01)
      throw new Error('Lost favourite on upper gallery landing')
    for(let i=0;i<2;i++){
      g.switchEra()
      if(blocked(...g.position)||map.obstructed(g.position))throw new Error('Trapped in Diniz in '+g.era)
    }
    const booth=taxiBooth.world(0,.079)
    g.travel({name:taxiView.name,entry:booth,spawn:booth,pitch:.023,custom:true})
    if(Math.hypot(g.position[0]-booth[0],g.position[1]-booth[1])>.01)throw new Error('Lost booth favourite')
    for(let i=0;i<2;i++){
      g.switchEra()
      if(blocked(...g.position)||taxiBooth.local(...g.position)[1]<1.247)
        throw new Error('Trapped behind the taxi rank in '+g.era)
    }
    for(const p of [matrizFrame.world(10.745,3.762),matrizFrame.world(11.653,-18.598),matrizFrame.world(-1,-24.81)]){
      if(!blocked(...p))throw new Error('Unprotected bank at '+p)
      g.travel({name:'Praça Tiradentes',entry:p,spawn:p,pitch:.023,custom:true})
      if(blocked(...g.position))throw new Error('Custom pin remained inside bank at '+p)
    }
    g.position=stationFrame.world(15,-11)
    g.city.update(...g.position)
    g.switchEra()
    if(blocked(...g.position))throw new Error('Player trapped inside the train on era switch')
    route.reverse()
    const past=scan()
    g.position=[-8,503]
    g.city.update(...g.position)
    g.switchEra()
    if(blocked(...g.position))throw new Error('Player trapped inside the fitness station on return to Hoje')
    const privateLots=[2.312,10.965,22.407,31.719].map(u=>gardenWall.world(u,-3.193))
    for(const p of [...privateLots,basilicaFrame.world(44.7,37.63),basilicaFrame.world(68.35,40.17),
      ...[[81.102,38.107],[89.546,38.234],[103.799,39.098],[111.846,49.947]].map(q=>basilicaFrame.world(...q))]){
      if(!map.obstructed(p))throw Error('Pin behind the gate at '+p)
      g.travel({name:'Jardim',spawn:p,entry:p,pitch:.03,custom:true})
      if(blocked(...g.position)||map.obstructed(g.position))throw Error('Trapped by a fence after travel')
      g.switchEra()
      g.position=p
      g.city.update(...p)
      g.switchEra()
      if(blocked(...g.position)||map.obstructed(g.position)||!map.openSpace(g.position))
        throw Error('Trapped inside a garden on return to Hoje')
    }
    return [modern,past]
  })
  for(const result of results) {
    console.log(result)
    assert(Math.abs(result.metres-1484)<14.84)
    assert(result.maxStep<.18)
    assert.equal(result.viewpoints,result.era==='Hoje'?160:42)
    assert.deepEqual(result.obstacles,[])
  }
} finally {
  await browser.close()
}
