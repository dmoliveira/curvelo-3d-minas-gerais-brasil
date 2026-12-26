import {bumpWarning} from './arenaStreet'
import {random,type Batch} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import {fieldTrees,fieldBack,fieldCurb,fieldWalk,fieldRoad,pitch,goalHalf,pitchOutline,wireLine,
  fenceAt,curbAt,fieldPoles,crosswalk,speedBump,roadCentre} from './fieldPlan'
import {halfLength} from './fieldLevels'
import {playingLength,playingWidth} from './fieldArt'
import {milton} from './miltonPlan'
import {centimetres,homeRise,toWorld} from './miltonWalk'
import {pollard} from './miltonTrees'
import {streetTree} from './streetTree'
import {span,wire} from './streetEdge'
import {markings} from './pedroStreet'

const steel=0x585653,cementGrey=0xb3a799,white=0xe9e5d8,pi=Math.PI

function fieldFence(b:Batch,g:Ground,detail:boolean){
  for(let i=0;i<pitchOutline.length;i++){
    if(i===3)continue
    const a=pitchOutline[i],c=pitchOutline[(i+1)%pitchOutline.length]
    const street=i<wireLine.length-1,gate=i===1||i===4
    const gap=gate?Math.hypot(a[0]-c[0],a[1]-c[1])*.511:street?2.534:3.811
    span(b,g,a,c,gap,(p,w,r,j,n)=>{
      if(gate){
        const side=j===0?-1:1
        p.add('wall',cementGrey,side*w/2,1.204,0,.244,2.693,.313)
        for(const k of [-1,1]){
          p.box(steel,k*(w/2-.054),1.194,.004,.054,2.219,.071)
          if(detail)for(const t of [-1,1])
            p.box(steel,k*(w/2-.196),1.195+t*.923,.015,.042,.446,.038,0,-t*k*pi/4)
        }
        for(const y of [.136,2.273])p.box(steel,0,y,0,w-.097,.054,.055,0,r)
        wire(p,w-.079,.17,2.084,r,steel)
        if(i===4)p.box(steel,0,1.276,0,.032,2.174,.041)
        return
      }
      const colour=street?0x9e9282:0x7a7566
      const h=street?2.451:2.008
      p.box(colour,-w/2,1.036,0,.127,h+.289,.127)
      if(j===n-1)p.box(colour,w/2,1.036,0,.131,h+.309,.13)
      if(street){
        p.box(0x918375,0,.064,0,w+.047,.201,.16,0,r)
        p.box(0xc4bba8,-w/2,2.533,-.122,.127,.498,.125,0,0,-.65)
        if((j===0||j===n-1)&&n>4||j%11===7)
          p.box(0x9a9284,0,1.117,-.092,.109,2.458,.108,0,j===0?.501:-.501)
      }
      if(detail||street)wire(p,w,.147,h-.214,r,street?0x81766a:0x8c8265)
      else p.box(colour,0,h-.061,0,w,.041,.041,0,r)
    })
  }
}

function fieldWalkway(b:Batch,g:Ground,foot:Ground,detail:boolean){
  for(let i=1;i<fieldCurb.length;i++){
    const a=fieldCurb[i-1],c=fieldCurb[i]
    span(b,g,toWorld(a),toWorld(c),1.196,(p,w,r,j,n)=>{
      const u=a[0]+(c[0]-a[0])*(j+.5)/n
      const low=Math.abs(u-crosswalk)<3.093||Math.abs(u+99.886)<5.921
      const drain=Math.abs(u+110.821)<1.1||Math.abs(u+188.062)<.797
      p.box(drain?0x3d3837:j%4?white:0xd8d1c2,0,low?-.041:.056,0,w-.011,.173,.156,0,r)
      if(!detail)return
      p.box(0x807572,0,.023,-.199,w,.029,.292,0,r)
      if(drain){
        p.box(0xbdb4a4,0,.158,.052,w,.078,.281,0,r)
        for(let k=0;k<6;k++)p.box(0x4a4746,(k/6-.42)*w,.047,-.208,.081,.044,.16)
      }
    })
  }
  if(!detail)return
  const paint=markings(b,foot)
  for(let u=-65.837;u> -207;u-=1.545)
    if(Math.abs(u-crosswalk)>3.118)
      paint(...milton.world(u,fenceAt(u)+.106),...milton.world(u,curbAt(u)-.197),.012,0x887968,.039)
  const [x,z]=milton.world(-188.391,-3.543)
  const cover=b.at(x,foot(x,z),z,milton.yaw+.028)
  cover.box(0x786957,0,.035,0,1.41,.053,.844)
  for(let i=0;i<3;i++)cover.box(0xa79b89,0,.071,(i-1)*.267,1.34,.025,.251)
}

function paintFieldRoad(b:Batch,g:Ground,foot:Ground){
  const stripe=markings(b,g)
  for(const side of [-1,1]){
    const centre=(s:number)=>milton.world(s,roadCentre(s)+.139*side)
    for(const [a,c] of [[-54,-93.628],[-98.044,-138.654],[-144.621,-166.681],[-179.168,-197],[-197,-213.86]])
      stripe(...centre(a),...centre(c),.113,0xdabe76,.048)
    for(let u=-168;u> -178.5;u-=3.627)
      stripe(...centre(u),...centre(u-1.623),.104,0xcfb77b,.048)
  }
  for(let j=0;j<11;j++){
    const d=-3.416+.938*j
    stripe(...milton.world(crosswalk+1.135,d),...milton.world(crosswalk-1.135,d+.094),
      .427,j%3?0xd5ccae:0xbeb5a4,.053)
  }
  for(const [u,v,d] of [[-139.083,-3.617,.794],[-143.543,2.933,6.467]])
    stripe(...milton.world(u,v),...milton.world(u-.118,d),.253,0xd1c6b3,.049)
  const yellow=markings(b,foot)
  for(let i=0;i<9;i++){
    const d=-3.829+i*1.07
    for(let j=-4;j<4;j++){
      const p=(k:number)=>milton.world(speedBump+k*.43,d+.124*k)
      yellow(...p(j),...p(j+1),.327,i%3===0?0xd6a355:0xe4b35c,.057)
    }
  }
}

function fieldVegetation(b:Batch,g:Ground,foot:Ground,detail:boolean){
  for(const [i,[u,v,h,w]] of fieldTrees.entries()){
    const [x,z]=milton.world(u,v)
    const tree=b.at(x,foot(x,z)+.027,z,milton.yaw+.029)
    if(i===0||i===10||i===12||i===17||i>=20)
      streetTree(tree,h,w,i+473,i!==21&&i!==23,detail)
    else pollard(tree,h,w,281*i+433,detail)
    tree.box(0x756451,0,-.018,0,i===0?.468:.834,.058,.715)
    if(detail)tree.add('tuft',0x9d945d,-.228,.026,-.119,.28,.212,.267,u)
  }
  for(const [u,v,h,w] of fieldBack){
    const [x,z]=milton.world(u,v)
    streetTree(b.at(x,g(x,z),z),h,w,u*127,true,false)
  }
  const rng=random(142)
  // The brush along the stream is higher than the rear wire. Its
  // uneven upper edge is visible beyond both goals from the avenue.
  for(let i=0;i<34;i++){
    const s=-207.893+.353*i-.71*rng(),d=-68.783+1.715*i
    const [u,v]=i<17?milton.world(-104.49-5.538*i,-87.81+7.04*i/17):milton.world(s,d)
    const patch=b.at(u,g(u,v),v,milton.yaw)
    const height=3.307+5.439*rng()
    for(let j=0;j<6;j++){
      const base=height*(.314+rng()*.381)
      patch.add('leaf',j%3?0x5e773d:0x949049,rng()*5.149-2.7,base,rng()*3.012,
        6.715,base*1.65,1,j*.872,rng()*.587-.311,.228)
    }
  }
  // Untended boundary, beyond the area that is cut for play.
  for(let i=5;i<pitchOutline.length;i++){
    const a=pitchOutline[i],c=pitchOutline[(i+1)%pitchOutline.length]
    span(b,g,a,c,3.51,(p,w)=>{
      const h=1.335+rng()*2.832
      for(let j=0;j<3;j++){
        const y=h*(.274+.23*rng())
        p.add('leaf',j===0?0x5b7136:j===1?0x899148:0xb0a765,(j-1)*w*.269,y,.231+1.373*rng(),
          w*(.917+.439*rng()),y*2.485,1,(rng()-.5)*1.781,rng()*.418-.24,rng()*.436-.12)
      }
      if(detail)p.add('tuft',0xb69d5b,.12,.088,-.444,3.796,.63+rng(),2.43,rng()*pi)
    })
  }
}

export function campo(b:Batch,g:Ground,road:Surface,cement:Surface,field:Surface,detail:boolean){
  const foot:Ground=(x,z)=>g(x,z)+homeRise(x,z)
  const y=g(pitch.east,pitch.south)
  const centre=b.at(pitch.east,y,pitch.south,pitch.yaw)
  field.patch(pitchOutline.map(centimetres),g,.031,2.491)
  for(let i=0;i<field.uv.length;i+=2){
    const [u,v]=pitch.local(field.uv[i],-field.uv[i+1])
    field.uv[i]=.5+u/playingLength
    field.uv[i+1]=.5-v/playingWidth
  }
  for(const s of [-1,1]){
    const goal=centre.at(s*halfLength,.034,0)
    for(const k of [-1,1]){
      goal.add('post',white,0,1.239,k*goalHalf,.117,2.519,.117)
      goal.add('post',0xa09578,0,.082,k*goalHalf,.133,.162,.133)
    }
    goal.add('post',white,0,2.497,0,.118,goalHalf*2+.096,.118,0,0,pi/2)
  }
  road.patch(fieldRoad.map(centimetres),g,.026,1.758)
  road.grid(...milton.world(speedBump,.734),4.018,10.093,milton.yaw,.038,foot,.292)
  cement.patch(fieldWalk.map(centimetres),foot,.031,.704)
  fieldWalkway(b,g,foot,detail)
  fieldFence(b,g,detail)
  fieldVegetation(b,g,foot,detail)
  if(!detail)return
  paintFieldRoad(b,g,foot)
  for(const [i,[u,v]] of fieldPoles.entries()){
    const [x,z]=milton.world(u,v),p=b.at(x,g(x,z),z,milton.yaw+pi)
    if(i===0)bumpWarning(p.at(-.168,0,0,-pi/2))
    if(i===3){
      p.box(steel,0,7.197,-.537,1.311,.083,.676)
      for(const j of [-1,0,1])p.add('post',0xb1aea3,j*.367,7.673,-.573,.342,.887,.347)
    }
    if(i===2||i===1){
      p.box(0x455266,0,3.168,-.207,.556,.266,.074)
      p.box(white,0,3.16,-.251,.419,.059,.034)
    }
  }
}
