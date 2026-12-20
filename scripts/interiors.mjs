// Load the development server and exercise the same 60 Hz movement used in play.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const selected=process.argv.find(s=>s.startsWith('--photos='))?.slice(9).split(',')
  const photos=selected||process.argv.includes('--photos')
  const p=await browser.newPage({viewport:photos?{width:1440,height:810}:{width:960,height:600}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1600))})
  await p.route('**/src/game.ts*',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:await response.text()+`
      const travel=Game.prototype.travel
      Game.prototype.travel=function(i){ window.testGame=this;window.testPrefs=prefs;travel.call(this,i) }`})
  })
  await p.goto(process.argv.slice(2).find(s=>!s.startsWith('-'))||'http://127.0.0.1:5173/')
  await p.locator('#play').click()
  await p.locator('#world').waitFor()
  const results=await p.evaluate(async()=>{
    const g=window.testGame
    g.pause()
    const {places}=await import('/src/places.ts')
    const {inside,approach,roomFloor}=await import('/src/rooms.ts')
    const {chapelViews}=await import('/src/placement.ts')
    const errors=[],checks=[]
    const advance=(key,frames)=>{
      g.keys.add(key)
      for(let j=0;j<frames;j++)g.step(1/60)
      g.keys.delete(key)
    }
    for(let era=0;era<2;era++){
      for(const room of g.sites.rooms){
        const {name,frame,front,door,back}=room
        const local=()=>frame.local(...g.position).map(n=>Math.round(n*100)/100)
        const test=(condition,reason)=>{if(!condition)errors.push([g.era,name,reason,local()])}
        const destination=[...places,...g.sights].find(p=>p.name===name)
        // In 1963 we keep an accessible shell for visitors who change
        // era inside, with no present-day sign or named map destination.
        const chapel=chapelViews.find(p=>p.name===name)
        if(chapel)test(Boolean(destination)===(g.era==='Hoje'),'modern destination')
        const view=destination??chapel
        if(!view)throw Error('Missing destination '+name)
        // Some markers are at the outer gate, several metres before the door.
        const [x,z]=frame.world(door,front)
        if(name==='Mercado Municipal'){
          for(let z=back-1;z<=front+1;z+=.25){
            const point=frame.world(0,z)
            g.city.update(...point)
            test(!g.walls.blocked(...point)&&!g.city.walls.blocked(...point),'through aisle to the second door')
          }
        }
        if(name==='Prefeitura Municipal'){
          const panels=g.sites.models.map(m=>m.getObjectByName('prefeitura-487')).find(Boolean)
          test(!!panels&&panels.parent.visible===(g.era==='Hoje'),'panels only in Hoje')
          const leaves=panels.children.filter(p=>p.name==='móvel')
          test(leaves.length===2,'central pair')
          const check=z=>{
            g.sites.updateDoor(...frame.world(door,z))
            test(Math.abs(leaves[1].position.x+leaves[0].position.x)<.002,'symmetrical door')
            return leaves[1].position.x-.639
          }
          test(check(7)===0&&check(3)>.1&&check(3)<1.27,'opens on approach')
          for(const z of [1.57,.87,0,-.48,-.90])test(check(z)>1.27,'panels clear of visitor')
          test(check(-6.123)===0&&check(-1.102)>1.27,'also opens from inside')
          test(check(9)===0,'closes on departure')
        }
        if(name==='Basílica de São Geraldo'){
          const {basilicaEntries}=await import('/src/placement.ts')
          const {halfNave,base,stair,stairDoor,rampDoor,onLanding,reach,incline,portals,entranceSteps}=await import('/src/basilicaPlan.ts')
          const at=(u,v)=>{
            const p=frame.world(u,v)
            if(g.walls.blocked(...p)||g.city.walls.blocked(...p))return NaN
            return (inside([room],...p)?roomFloor(room,...p):approach(g.sites.rooms,...p))
              +g.city.streetLevel(...p)-g.city.ground(frame.east,frame.south)
          }
          g.city.update(frame.east,frame.south)
          for(const s of [-1,1]){
            test(Number.isNaN(at(s*4.832,-13.932)),'chancel wall')
            test(Number.isNaN(at(s*6.706,18.462)),'altar at entrance')
            test(Number.isNaN(at(s*8.852,-10.561)),'altar at rear')
          }
          const axis=-halfNave-incline.width/2
          test(Number.isNaN(at(-halfNave-incline.width,rampDoor)),'ramp outside rail')
          test(Number.isNaN(at(axis,incline.stop)),'ramp end rail')
          test(Number.isNaN(at(-halfNave-reach/2,stairDoor)),'stair centre rail')
          for(const t of [-1,0,1]){
            let last=0
            for(let z=incline.from+.5;z>=rampDoor;z-=.05){
              const h=at(axis+t*.32,z)
              if(!(Math.abs(last-h)<.013)){test(false,'ramp height '+z+' '+h);break}
              last=h
            }
            test(Math.abs(last-base)<.001,'ramp level')
            const side=t===0?rampDoor:stairDoor+t*stair.offset
            last=base
            for(let i=0;i<Math.round((t===0?-axis:halfNave+reach+.335)*20);i++){
              const h=at(-i/20,side)
              if(!(Math.abs(h-last)<.033)){
                test(false,'cross aisle and door '+side+' '+i+' '+h)
                break
              }
              last=h
            }
            test(Math.abs(last-(t===0?base:0))<.001,'landing meets pavement')
          }
          for(const [pace,speed] of [2.8,8.2,16.5].entries()){
            g.pace=pace
            for(const {x,gap} of portals){
              let h=0
              for(let z=front+entranceSteps.run+.04;z>front-3;z-=.05){
                const next=at(x,z)
                if(!(Math.abs(h-next)<.03)){test(false,'front step '+x+' '+z);break}
                h=next
              }
              test(Math.abs(h-base)<.02,'threshold '+x)
              for(const k of [-1,1])test(Number.isNaN(at(x+k*(gap/2+.07),21.08)),'door jamb '+x)
              g.position=frame.world(x,front+3)
              g.yaw=frame.yaw
              const n=Math.round(7*60/speed)
              advance('KeyW',n)
              test(inside([room],...g.position)===room&&local()[1]<front-3.8,'front entrance '+x+' '+speed)
              advance('KeyS',n)
              test(Math.abs(local()[1]-front-3)<.02,'front exit '+x+' '+speed)
            }
            for(const [i,view] of basilicaEntries.entries()){
              test(g.sights.some(p=>p.name===view.name),'map shortcut '+view.name)
              g.travel(view)
              g.pace=pace
              const frames=d=>Math.round(d*60/speed)
              if(!i){
                advance('KeyW',frames(14))
                test(onLanding(...local()),'stop at ramp return '+speed)
              }
              const start=local()[0],n=frames(-start)
              advance(i?'KeyW':'KeyD',n)
              test(Math.abs(local()[0])<.16&&inside([room],...g.position)===room,'to centre aisle '+view.name+' '+speed)
              advance(i?'KeyS':'KeyA',n)
              if(!i)advance('KeyS',frames(11.819))
              test(Math.abs(local()[0]-start)<.06&&Math.abs(local()[1]-frame.local(...view.spawn)[1])<.19,'exit '+view.name+' '+speed)
            }
          }
          g.pace=0
        }
        if(name==='Matriz de Santo Antônio'){
          const {riser,stairsAtMatriz,treadEnd,eastRamp,towerDoor}=await import('/src/matrizPlan.ts')
          const datum=g.city.ground(frame.east,frame.south),level=datum+room.floor
          const at=(u,v)=>{
            const p=frame.world(u,v)
            if(g.walls.blocked(...p)||g.city.walls.blocked(...p))return NaN
            return g.city.streetLevel(...p)+(inside([room],...p)?room.floor:0)
          }
          g.city.update(frame.east,frame.south)
          for(const stair of stairsAtMatriz){
            const {side,door:{v},count}=stair
            const end=treadEnd(stair,count-1)
            const name=(side>0?'west ':'east ')+count
            test(Math.abs(at(side*(9+end+.04),v)-(level-count*riser))<.009,name+' bottom')
            for(const d of [-.477,0,.477]){
              let y=level
              for(let i=0;i<=Math.ceil((end+9.36)*16);i++){
                const t=at(side*i/16,v+d)
                if(!(Math.abs(t-y)<.065)){test(false,name+' profile '+i+' '+d+' '+t);break}
                if(i<144&&Math.abs(t-level)>.001){test(false,name+' nave level');break}
                y=t
              }
            }
            for(const pace of [0,1,2]){
              const speed=[2.8,8.2,16.5][pace]
              g.pace=pace
              g.position=frame.world(side*(9+end+.39),v)
              g.yaw=frame.yaw+side*Math.PI/2
              const steps=Math.round((9+end+.39)*60/speed)
              advance('KeyW',steps)
              test(Math.abs(local()[0])<.16&&inside(g.sites.rooms,...g.position)===room,name+' centre '+speed)
              const exit=Math.ceil(13.547*60/speed)
              advance('KeyW',exit)
              test(side*local()[0]<-13.49&&Math.abs(local()[1]-v)<.02,name+' through both doors '+speed)
              advance('KeyS',exit+steps)
              test(Math.abs(side*local()[0]-9-end-.39)<.039,name+' return '+speed)
            }
          }
          for(const r of [.529,.816,1.099]){
            let y=level
            for(let i=0;i<=Math.ceil((eastRamp.run+1.77)*16);i++){
              const t=at(-9-r,towerDoor.v-i/16)
              if(!(Math.abs(t-y)<.012)){test(false,'east ramp '+i+' '+r+' '+t);break}
              y=t
            }
            test(Math.abs(y-level+3*riser)<.004,'lower end of ramp')
          }
          for(const s of [-1,1]){
            test(g.walls.blocked(...frame.world(3.34*s,22.17)),'planter at the portal')
            test(!g.walls.blocked(...frame.world(.66*s,22.17)),'entrance between the palms')
          }
        }
        if(room.octagonal){
          const {coretoDeck,coretoFrame}=await import('/src/placement.ts')
          const {cartography}=await import('/src/cartography.ts')
          const map=cartography(g.city.atlas,g.city.blocks)
          const {apothem,run,rise}=coretoDeck
          const clear=p=>!(g.walls.blocked(...p)||g.city.walls.blocked(...p))
          g.city.update(...view.spawn)
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4
            const at=r=>coretoFrame.world(r*Math.sin(a),r*Math.cos(a))
            test(!clear(at(2.341))===(i!==0),'only the stair is open')
            test(map.obstructed(at(apothem-.06))&&!map.obstructed(at(apothem+.06)),'octagonal footprint')
            test(clear(at(1.717))&&inside(g.sites.rooms,...at(1.717))===room,'continuous gallery')
          }
          for(let i=0;i<=40;i++){
            const t=i/40
            for(const s of [-1,1]){
              const p=frame.world(.129*s,Math.max(.0001,run*t))
              test(clear(p)&&Math.abs(approach(g.sites.rooms,...p)-rise*(1-t))<.002,'stair grade')
              test(!clear(frame.world(s*(.607+.28*t*t*t),run*t)),'curved cheek')
            }
          }
        }
        if(name==='Hotel Bandeirante'){
          const {hotelFrame,hotelDepth,hotelAisle}=await import('/src/placement.ts')
          const {cartography}=await import('/src/cartography.ts')
          const map=cartography(g.city.atlas,g.city.blocks)
          for(let z=-.15;z>=-hotelDepth+.01;z-=.25){
            const p=hotelFrame.world(hotelAisle,z)
            test(!map.obstructed(p)&&map.openSpace(p),'hotel arcade on the map')
          }
          test(map.obstructed(hotelFrame.world(11.36,-4.13)),'covered shop on the map')
          g.city.update(...hotelFrame.world(hotelAisle,-4))
          const clear=(x,z)=>!g.walls.blocked(...hotelFrame.world(x,z))&&!g.city.walls.blocked(...hotelFrame.world(x,z))
          for(let z=2;z>=-hotelDepth-.55;z-=.125)for(const s of [-1,1])
            test(clear(hotelAisle+s*.377,z),'covered path to reception '+[s,z])
          for(let i=0;i<9;i++)
            test(clear(2.94,-(i+.5)*hotelDepth/9)===(g.era==='1963'),'hotel parking by era')
          test(!clear(3.44,.106)&&!clear(5.61,-3.41)&&!clear(9.64,-1.264),'screen, planter and shop')
        }
        if(name==='Antigo Liceu Mineiro'){
          const [x,z]=frame.world(8,4.15)
          g.city.update(x,z)
          const clear=(a,b)=>!g.walls.blocked(...frame.world(a,b))&&!g.city.walls.blocked(...frame.world(a,b))
          for(let a=8.2;a>door;a-=.1)test(clear(a,4.15),'gate to courtyard')
          for(let b=4.15;b>=-.75;b-=.1)test(clear(door,b),'court through veranda')
          test(!clear(5.96,1.3)&&!clear(5.96,7),'school fence')
        }
        if(name==='Museu da Cidade'){
          const z=back*.53
          test(g.walls.blocked(...frame.world(0,z)),'bell pedestal collision')
          for(const s of [-1,1])for(let at=-2;at>=back+1;at-=.2)
            test(!g.walls.blocked(...frame.world(1.1*s,at)),'aisle around bell')
        }
        if(room.stairs){
          const height=approach(g.sites.rooms,...frame.world(door,front+.01))
          test(Math.abs(height-room.floor)<.02,'level threshold')
        }
        for(const pace of [0,1,2]){
          g.travel(view)
          g.pace=pace
          const speed=[2.8,8.2,16.5][pace]
          const walk=Math.ceil((Math.hypot(view.spawn[0]-x,view.spawn[1]-z)+1.8)*60/speed)
          advance('KeyW',walk)
          test(inside(g.sites.rooms,...g.position)===room,'from map '+speed)
          advance('KeyS',walk)
          test(Math.hypot(g.position[0]-view.spawn[0],g.position[1]-view.spawn[1])<.35,'back to map '+speed)
          g.position=frame.world(door,front+2.35)
          g.city.update(...g.position)
          g.yaw=frame.yaw
          // Stop on the sanctuary stairs, before the altar footprint.
          const walkIn=room.sanctuary?front+2.35+room.sanctuary+1:room.church?36:Math.min(6.5,front-back+1)
          const steps=Math.round(walkIn*60/speed)
          advance('KeyW',steps)
          test(inside(g.sites.rooms,...g.position)===room,'enter '+speed)
          test(Math.abs(local()[1]-(front+2.35-steps*speed/60))<.02,'movement '+speed)
          if(room.church)test(roomFloor(room,...g.position)>room.floor,'sanctuary step')
          advance('KeyS',steps)
          test(Math.abs(local()[1]-front-2.35)<.02,'exit '+speed)
        }
        checks.push([g.era,name])
      }
      g.switchEra()
    }
    return {errors,checks}
  })
  assert.equal(results.checks.length,48)
  assert.deepEqual(results.errors,[])
  console.log(results.checks.length,'room and era combinations at three speeds, entrances and map approaches clear')
  if(photos){
    await p.addStyleTag({content:'#hint,#interact{display:none!important}'})
    // Room poses use the doorway coordinates from the movement tests.
    // Street views use absolute atlas metres facing the surveyed edges.
    for(const [file,name,pose,time='Tarde',weather='Sol',style='Aquarela'] of [
      ['santuario','Basílica de São Geraldo',[31,60,0,17,-.395,27]],
      ['nave','Basílica de São Geraldo',[0,13.6,0,-14,.143]],
      ['paroquia','Matriz de Santo Antônio',[0,12,0,-14,.107]],
      ['museu','Museu da Cidade',[0,-1.4,0,-10,0]],
      ['curvello','Museu da Cidade',[72,-7,48,-7,.113]],
      ['biblioteca','Biblioteca Pública Infantil',[-.24,-1.37,.8,-10,.014]],
      ['dom-pedro','Avenida Dom Pedro II',[98,44,86,57,.057]],
      ['santa-helena','Rua Santa Helena',[1039.4,-414.16,1051.53,-414.8,.06]],
      ['avenida','Praça Voluntários da Pátria'],
      ['voluntarios','Basílica vista da praça',[139,-678,122,-709,.125]],
      ['esquina','Rua João Camilo de Oliveira',[138,-674,163,-641,.055]],
      ['arvores','Avenida Dom Pedro II',[145,-651,147,-579,.036]],
      ['rosacea','Basílica de São Geraldo',[0,34,0,21,.538]],
      ['lago','Lago Sanitária'],
      ['chamine','Chaminé da Antiga Fábrica de Óleo'],
      ['multiuso','Antigo Matadouro · Espaço Multiuso'],
      ['amalia','Escola Municipal Maria Amália'],
      ['mercado','Mercado Municipal'],
      ['feira','Mercado Municipal',[0,-1.5,0,-20,.069]],
      ['telhados','Rua Santa Helena',[1040,-395,1070,-412,-.7,27]],
      ['cobogo','Rua Major Mendes',[974.58,-373.734,966.69,-372.41,.065]],
      ['jardim','Praça Tiradentes',[175,-365,178,-315,.196]],
      ['othon','Avenida Othon Bezerra de Mello',[-859,-74,-840,-40,.18]],
      ['forquilha','Rua Forquilha',[1532,1318,1548,1330,.04]],
      ['cajueiros','Rua Desembargador Elias Pinto',[302.3,1099,299,1066,.068]],
      ['aquarela','Antiga Estação Ferroviária',null,'Manhã'],
      ['natural','Antiga Estação Ferroviária',null,'Manhã','Sol','Natural'],
      ['imaculada','Igreja Imaculada Conceição'],
      ['sagrada','Matriz Sagrada Família'],
      ['isa','Capela do ISA'],
      ['rosario','Capela Nossa Senhora do Rosário'],
      ['nave-isa','Capela do ISA',[.24,-1.56,0,-23,.072]],
      ['noite','Basílica de São Geraldo',null,'Noite'],
      ['chuva','Prefeitura Municipal',null,'Noite','Chuva']
    ]){
      if(selected&&!selected.includes(file))continue
      await p.evaluate(async({name,pose,time,weather,style})=>{
        const g=window.testGame
        g.pause();g.pace=0
        const {places}=await import('/src/places.ts')
        const view=[...places,...g.sights].find(v=>v.name===name)
        const frame=g.sites.rooms.find(r=>r.name===name)?.frame
        const point=(x,z)=>frame?frame.world(x,z):[x,z]
        Object.assign(window.testPrefs,{time,weather,style})
        if(pose){
          const spawn=point(pose[0],pose[1]),look=point(pose[2],pose[3])
          g.travel({name,entry:look,...view,spawn,look,pitch:pose[4]})
        }else g.travel(view)
        // Elevated inspection angles are test-only.
        if(pose?.[5])g.height=pose[5]
        // Advance a repeatable flight to mid-pass for the plaza photograph.
        if(name==='Praça Tiradentes'){
          const {Flock}=await import('/src/birds.ts')
          g.scene.remove(g.flock.mesh)
          g.flock=new Flock(()=>.75)
          g.scene.add(g.flock.mesh)
          g.flock.update(10.22,g.camera.position.clone().set(pose[0],g.city.ground(pose[0],pose[1])+1.62,pose[1]),g.yaw,true)
        }
        g.resume()
        for(let i=0;i<5;i++)await new Promise(requestAnimationFrame)
      },{name,pose,time,weather,style})
      await p.screenshot({path:`docs/images/${file}.jpg`,quality:91})
    }
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
