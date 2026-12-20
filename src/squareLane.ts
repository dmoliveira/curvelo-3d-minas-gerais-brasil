import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {markings,powerLine} from './pedroStreet'
import {busSign} from './busStop'
import {car,motorcycle} from './motor'
import type {Surface} from './city'
import {frontage,streetFrame} from './placement'

const pi=Math.PI,steel=0x9ea39e,chalk=0xfffbec,dark=0x26292e
const bus:Pair=[214.416,-384.32],corner:Pair=[233.86,-381.965]
const transformer:Pair=[227.571,-364.093]
const frontPole=frontage([218.19,-353.92],[204.73,-316.14],0,0).world(24.508,-4.294)
const side=(z:number)=>z< -353.92?226.82-(z+378.15)*8.63/24.23:218.19-(z+353.92)*13.46/37.78
const curb=(x:number)=>-387.805+(x-179.38)*.11679

function services(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const line=pi/2-.116
  powerLine(b,walls,ground,[[173.337,-397.623],[179.04,-388.411,.982],[201.23,-385.88,line],
    [...bus,line],[222.17,-383.4,line],[...corner,line],[...transformer,-.343]],
    [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6,true]],1)
  for(const [x,z,yaw] of [[201.23,-385.88,-.116],[...transformer,-1.914]]){
    const p=b.at(x,ground(x,z),z,yaw)
    p.box(steel,0,7.314,1.273,.092,2.79,.116,0,0,1.12)
    p.add('body',steel,0,7.931,2.649,.45,.175,.891)
    p.add('light',0xffeac7,0,7.863,2.684,.327,.093,.616)
    lights.push([x+2.684*Math.sin(yaw),z+2.684*Math.cos(yaw)])
  }
  for(const [x,z,c] of [[...bus,0x477165],[...transformer,0x82867f]]){
    const p=b.at(x,ground(x,z),z)
    p.box(0x474e49,0,7.441,0,1.449,.092,.118)
    p.add('post',c,.537,7.714,0,.66,1.019,.66)
    for(const h of [7.226,7.323,8.082,8.231])p.add('post',0x3c5148,.537,h,0,.722,.043,.722)
    for(const k of [-1,1])p.add('post',dark,.537+k*.178,8.339,0,.051,.296,.051)
    p.add('ring',dark,.32,5.996,0,.629,.732,.896)
  }
  const [x,z]=corner
  const name=b.at(x,ground(x,z),z,-.106)
  for(let i=0;i<2;i++){
    const sign=name.at(0,2.811+i*.336,0,-i*pi/2)
    sign.box(0x345777,.8,0,0,1.378,.316,.056)
    for(const d of [-1,1]){
      const face=sign.at(.8,0,d*.034,d>0?0:pi)
      face.letters(i?'R. Sete de Setembro':'R. Des. Barata',chalk,0,0,0,1.292,.176)
    }
  }
  busSign(b.at(bus[0],ground(...bus),bus[1],1.133).at(0,.258,.178),0x235d98)
  const mark=markings(b,ground)
  mark(196.87,curb(196.87)+.063,199.373,curb(199.373)+2.435,.158)
  mark(199.373,curb(199.373)+2.435,214.214,curb(214.214)+2.435,.158)
  mark(214.214,curb(214.214)+2.435,215.314,curb(215.314)+.162,.158)
  const text=b.at(209.62,ground(209.62,curb(209.62)+1.233)+.048,curb(209.62)+1.233,line)
  text.transform.multiply(new Matrix4().makeRotationX(-pi/2))
  text.letters('ÔNIBUS',0xece8d8,0,0,0,1.891,2.796)
}

export function bicycle(b:Batch,color:number){
  for(const s of [-1,1]){
    const z=.532*s
    b.add('ring',dark,0,.34,z,.685,.685,.73,pi/2)
    b.add('ring',steel,0,.34,z,.597,.597,.278,pi/2)
    for(let i=0;i<9;i++)b.box(steel,0,.34,z,.009,.568,.011,0,0,i*pi/9)
    b.add('rim',steel,0,.34,z,1.74,.172,.171)
    b.add('brass',steel,.107*s,.291+s*.096,-.142,.15,.026,.038)
    b.add('brass',steel,.06*s,.984,.367,.251,.026,.036)
    b.box(dark,.244*s,.984,.367,.142,.041,.043)
  }
  for(const [a,h,z,y] of [[-.532,.34,-.214,.769],[-.532,.34,-.142,.291],[-.142,.291,-.232,.858],
    [-.142,.291,.302,.739],[-.214,.769,.301,.808],[.532,.34,.277,.933],[.277,.933,.367,.984]]){
    b.box(color,0,(y+h)/2,(a+z)/2,.038,.039,Math.hypot(y-h,z-a)+.025,0,0,Math.atan2(h-y,z-a))
  }
  b.add('body',dark,0,.861,-.205,.213,.069,.261)
  b.add('ring',steel,.045,.291,-.142,.213,.213,.562,pi/2)
}

function cycleRack(b:Batch,walls:Walls,ground:Ground){
  const {frame:f}=streetFrame(7353,1)
  const [x,z]=f.world(0,1.89)
  const rack=b.at(x,ground(x,z),z,f.yaw)
  for(const s of [-1,1]){
    rack.box(steel,s*1.551,.391,0,.057,.851,.053)
    rack.box(steel,0,.508+s*.282,0,3.135,.059,.065)
  }
  for(let j=-4;j<=4;j++)rack.add('ring',steel,j*.309,.277,0,.559,.596,.733,pi/2)
  bicycle(rack.at(-.272,0,-.451,pi/2-.078),0x773c32)
  walls.add(x,z,3.184,.473,f.yaw)
  walls.add(...f.world(-.272,1.44),1.786,.521,f.yaw)
  const side=streetFrame(7353,0).frame
  const [u,v]=side.world(-.683,.623)
  const rail=b.at(u,ground(u,v),v,side.yaw)
  for(let i=-2;i<=2;i++)rail.box(steel,1.355*i,.511,0,.052,1.129,.051)
  for(let i=0;i<3;i++)rail.box(steel,0,.398+.327*i,0,5.465,.046,.053)
  walls.add(u,v,5.461,.067,side.yaw)
}

// A blue pavement symbol and the same small symbol on the sign.
// Render it in the sign's vertical plane or face up on the asphalt.
function accessible(b:Batch,r:number,tilt=0){
  const white=0xf4f3e9
  const detail=(part:'box'|'ring'|'disk',x:number,y:number,w:number,h:number,z=0,angle=0)=>
    b.add(part,white,x*r,(y*Math.cos(tilt)-z*Math.sin(tilt))*r,
      (y*Math.sin(tilt)+z*Math.cos(tilt))*r,w*r,h*r,.027*r,0,angle,tilt)
  b.box(0x3f688f,0,0,0,r,r,.012*r,0,0,tilt)
  detail('ring',-.095,-.122,.551,.551,.019)
  detail('disk',-.119,.329,.167,.167,.031)
  detail('box',-.079,.153,.088,.311,.028,.223)
  detail('box',.063,.137,.287,.078,.028)
  detail('box',.091,-.039,.334,.092,.028)
  detail('box',.282,-.166,.089,.338,.028,.411)
  detail('box',.376,-.311,.166,.082,.028,.279)
}

function easternFront(b:Batch,walls:Walls,ground:Ground,walk:Surface){
  const f=frontage([218.19,-353.92],[204.73,-316.14],0,0)
  const north=f.yaw-pi/2,south=f.yaw+pi/2
  const surface=(u:number,v:number,yaw=f.yaw,up=.022)=>{
    const [x,z]=f.world(u,v)
    return b.at(x,ground(x,z)+up,z,yaw)
  }
  // The walk tapers from number 570 to the garage. Road width is
  // eight metres. Measure the remaining width to each outer wall.
  walk.patch([[4.48,-4.02],[44.074,-4.02],[44.044,-5.21],[24.201,-5.79],[4.48,-6.618]]
    .map(([u,v]):Pair=>{const [x,z]=f.world(u,v);return [x*100,z*100]}),ground,.013,1.47)
  powerLine(b,walls,ground,[[...transformer,-.343],[...frontPole,south]],[[0,1]],1)
  const box=surface(24.508,-4.294,south)
  box.add('body',0x7c8382,-.457,7.596,0,.772,.898,.933)
  for(let i=-4;i<=4;i++)box.box(0x4b5354,-.443+i*.066,7.598,.469,.036,.696,.168)
  for(const i of [-1,0,1]){
    box.add('post',dark,-.433+i*.244,8.195,.169,.109,.341,.103)
    box.add('ring',dark,-.182,6.347+i*.061,0,.696,.7,.636)
  }
  const mark=markings(b,ground)
  for(const u of [4.86,10.515,15.972,20.823,22.551,27.54,33.75,39.356]){
    mark(...f.world(u,-3.949),...f.world(u,-1.996),.067,0xd0cdc1)
    mark(...f.world(u-.337,-1.996),...f.world(u+.337,-1.996),.081,0xd0cdc1)
  }
  accessible(surface(7.774,-2.917,south,.038),1.237,-pi/2)
  for(const u of [8.952,30.641,38.619]){
    const sign=surface(u,-4.152,south+.24)
    sign.add('post',steel,0,1.373,0,.057,2.846,.057)
    sign.box(0x4b5050,0,2.367,0,.493,.877,.054)
    sign.box(chalk,0,2.366,.03,.462,.841,.034)
    sign.add('ring',u<9?0x987e34:0xb6312a,0,2.521,.067,.396,.396,.27)
    sign.letters('E',dark,0,2.521,.083,.162,.241)
    sign.letters('ROTATIVO',dark,0,2.066,.069,.391,.1)
    if(u<9||u>38)accessible(sign.at(-.095,2.217,.062),.152)
    walls.add(...f.world(u,-4.152),.075,.075)
  }
  // A staggered row on this side, interrupted by the arched gate
  // and the entrance to the garage. The other kerb has its own row.
  for(const [u,color] of [[18.263,0xeeeae2],[24.653,0xe6e5dc],[30.826,0xf4f1e6],[36.964,0x282c32]]){
    const auto=surface(u,-2.993,north)
    car(auto,color,false)
    auto.add('shade',dark,0,.014,0,2.29,1,4.792)
    walls.add(...f.world(u,-2.993),1.832,4.109,north)
  }
  motorcycle(surface(22.062,-3.052,f.yaw+.072),0x696a6a)
  walls.add(...f.world(22.062,-3.052),.687,1.849,f.yaw+.072)
  bicycle(surface(31.869,-4.044,south-.07),0x3a494f)
  walls.add(...f.world(31.869,-4.044),.455,1.76,south-.07)
}

// Continue along w123296198, from the Travessa to the next bend.
const lane=frontage([204.73,-316.14],[190.43,-278.02],0,0)
// The alignment changes at the office garden. Continue all placements
// along the second segment so poles and parked cars stay at the curb.
export const retailLane=frontage([190.43,-278.02],[170.94,-237.82],0,0)
const bend=Math.hypot(204.73-190.43,316.14-278.02)
const officeCurb=(u:number,v:number)=>u<=bend?lane.world(u,v):retailLane.world(u-bend,v)
export const loadingPole=officeCurb(49.656,-4.105)
export const storefrontTrees=[
  [9.627,5.016,4.377],[20.131,5.407,4.095],[26.155,5.394,4.253],
  [41.621,7.753,6.522],[48.062,6.264,5.516]
].map(([u,h,d])=>[...officeCurb(u,-4.136),h,d])

function schoolKerb(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const south=lane.yaw+pi/2
  const high=lane.world(17.107,-4.201),low=loadingPole
  powerLine(b,walls,ground,[[...frontPole,-.342],[...high,south],[...low,retailLane.yaw+pi/2]],[[0,1],[1,2]],1)
  for(const [x,z,yaw] of [[...high,lane.yaw],[...low,retailLane.yaw]]){
    const p=b.at(x,ground(x,z),z,yaw)
    p.box(steel,0,7.193,.803,.083,1.982,.085,0,0,.962)
    p.box(steel,0,7.877,1.987,.087,1.421,.088,0,0,1.341)
    p.add('body',steel,0,8.062,2.79,.436,.197,.679)
    p.add('light',0xffedc9,0,7.993,2.826,.361,.141,.583)
    lights.push([x+Math.sin(yaw)*2.747,z+Math.cos(yaw)*2.747])
  }
  const [x,z]=lane.world(14.737,-4.137)
  const sign=b.at(x,ground(x,z),z,south+.122)
  sign.add('post',steel,0,1.361,0,.061,2.786,.061)
  sign.box(chalk,0,2.359,0,.522,.843,.063)
  sign.add('ring',0xb23133,0,2.49,.059,.381,.381,.156)
  sign.letters('E',dark,0,2.493,.077,.151,.236)
  sign.letters('ROTATIVO',dark,0,2.193,.064,.394,.106)
  walls.add(x,z,.069,.069)
  const [bx,bz]=lane.world(14.499,-4.071)
  bicycle(b.at(bx,ground(bx,bz),bz,south+.057),dark)
  walls.add(bx,bz,.473,1.794,south+.057)
  // Leave a break in each row at the map approaches and the drive.
  for(const [u,tone] of [[9.622,0xf6f4ea],[14.903,0x783541],[27.698,0xf1f2eb],
    [34.144,0xf3f0e4],[40.686,0x24272d],[45.794,0xfdf9f1]]){
    const [cx,cz]=officeCurb(u,-2.966),north=(u>bend?retailLane:lane).yaw-pi/2
    const body=b.at(cx,ground(cx,cz)+.019,cz,north)
    car(body,tone,false)
    body.add('shade',dark,0,.019,0,2.34,1,4.793)
    walls.add(cx,cz,1.827,4.113,north)
  }
}

export function squareLane(b:Batch,walls:Walls,ground:Ground,lights:Pair[],walk:Surface){
  easternFront(b,walls,ground,walk)
  schoolKerb(b,walls,ground,lights)
  services(b,walls,ground,lights)
  cycleRack(b,walls,ground)
  const mark=markings(b,ground)
  const colors=[0x222725,0x982b24,0x33353b,0xe0dbcb,0x383437,0x263042,0x8e2023]
  const moto=(x:number,z:number,angle:number,id:number)=>{
    const yaw=angle+Math.sin(id*8.31)*.134
    motorcycle(b.at(x,ground(x,z)+.018,z,yaw),colors[id%colors.length])
    walls.add(x,z,.69,1.86,yaw)
  }
  // The two opposing ranks begin beyond the painted ramp. They
  // leave the gate and the driveway at 570 free of parked vehicles.
  for(const [start,offset,n] of [[-359.374,3.062,4],[-361.917,-3.146,7]]){
    for(let j=0;j<=n;j++){
      const z=start+1.184*j,x=side(z)+offset
      mark(x-1.038,z-.529,x+1.038,z+.529,.081)
      if(j<n)moto(side(z+.584)+offset,z+.584,offset>0?1.099:pi+1.099,j+(n===7?5:0))
    }
  }
  // The motorcycles on the west side give way to a line of parked
  // cars. Leave gaps along the two footpaths leading out of the park.
  const angle=pi-Math.atan2(13.46,37.78)
  for(const [z,paint] of [[-351.161,0xeceae1],[-345.781,0x444b52],
    [-340.692,0x989b98],[-335.586,0x282c2e],[-327.271,0xdedecf],[-322.116,0x51575a]]){
    const x=side(z)-3.094
    const auto=b.at(x,ground(x,z)+.021,z,angle)
    car(auto,paint,false)
    auto.add('shade',dark,0,.016,0,2.45,1,4.75)
    walls.add(x,z,1.824,4.093,angle)
  }
  // Short rank outside the school, parallel parking around the corner.
  for(let i=0;i<=9;i++){
    const x=240.618+i*1.269,z=-379.636+i*.129
    mark(x+.157,z-1.042,x-.157,z+1.042,.081)
    if(i<9)moto(x+.629,z+.077,pi-.155,8+i)
  }
  const parked=b.at(230.944,ground(230.944,-393.878)+.012,-393.878,-.087)
  car(parked,0xbcbdb6,false)
  parked.add('shade',dark,0,.016,0,2.489,1,4.989)
  walls.add(230.944,-393.878,1.824,4.093,-.087)
  moto(230.466,-388.812,1.137,3)
  for(const [x,z,yaw] of [[231.281,-398.642,2.14],[231.183,-397.213,1.719]]){
    bicycle(b.at(x,ground(x,z),z,yaw),z< -396?0x633632:0x45639a)
    walls.add(x,z,.544,1.788,yaw)
  }
}
