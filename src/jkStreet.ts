import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {busSign} from './busStop'
import {powerLine} from './pedroStreet'
import {basilicaFrame as f,gardenWall} from './placement'
import {gatePoles,jkPoles,jkStop,jkTrees,shelter,shrineSign} from './jkPlan'

const dark=0x213831,steel=0x86867f,snow=0xfff9e9,brown=0x84452d
type Tree=(b:Batch,h:number,bloom:boolean,seed:number,d:number,near:boolean,clearance:number)=>void

function busShelter(b:Batch){
  const {w}=shelter
  for(const s of [-1,1]){
    const x=s*(w/2-.116)
    b.box(0x696251,x,.037,0,.26,.27,.283)
    b.box(dark,x,1.134,0,.102,2.387,.106)
    for(const k of [-1,1])
      b.box(dark,x,2.287,k*.388,.056,.854,.069,0,0,k*1.29)
    b.box(dark,x,.41,.167,.081,.096,.609)
    b.box(dark,x,.333,.13,.075,.069,.384,0,0,-.645)
  }
  for(let i=-4;i<=4;i++){
    const z=i*.207,y=2.596-.204*z*z
    b.add('balcony',0xc4e4de,0,y,z,w+.746,.057,.22,0,0,.408*z)
    for(const f of [-.5,-.167,.167,.5])b.box(dark,(w+.72)*f,y-.042,z,.057,.094,.221,0,0,.408*z)
  }
  for(const s of [-1,1]){
    b.box(0xa8a094,0,2.431,s*.919,w+.811,.107,.067)
    b.box(dark,s*(w/2-.252),1.343,0,.083,1.194,.099)
  }
  for(const y of [.755,1.934])b.box(dark,0,y,0,w-.225,.082,.109)
  b.add('balcony',0x273533,0,1.342,0,w-.585,1.117,.053)
  b.add('balcony',0x213638,0,1.342,-.051,w-.585,1.117,.029)
  b.box(0xceceb5,-.802,1.681,.036,.231,.333,.008)
  for(let j=0;j<5;j++)b.box(steel,-.804,1.751-.043*j,.043,.169,.008,.007)
  for(let i=0;i<6;i++)b.box(dark,0,.478,-.127+.094*i,w+.007,.077,.085)
}

function pictogram(b:Batch,kind:number){
  const ink=0x352b24
  b.box(snow,0,0,0,.31,.316,.016)
  if(kind===0){
    b.add('disk',ink,.038,.042,.016,.151,.16,1)
    b.box(ink,.037,-.038,.017,.027,.143,.014)
    b.box(ink,-.058,-.082,.016,.14,.032,.015)
    b.box(ink,-.106,-.053,.016,.023,.073,.015)
  }else if(kind===1){
    b.add('gable',ink,0,.034,.016,.221,.098,.025)
    b.box(ink,0,-.052,.016,.182,.092,.025)
    b.box(snow,0,-.069,.031,.052,.067,.014)
    b.box(ink,0,.092,.018,.024,.105,.021)
    b.box(ink,0,.101,.022,.077,.023,.023)
  }else{
    b.add('pot',ink,0,-.097,.032,.151,.191,.131)
    for(const s of [-1,1])b.box(ink,.083*s,.008,.024,.032,.161,.017,0,-.371*s)
  }
}

function directions(p:Batch){
  const sign=p.at(-2.806,5.879,.163)
  for(const s of [-1,1]){
    p.box(steel,-2.016,5.881+s*.325,.045,4.057,.07,.078)
    sign.box(snow,0,s*.628,.052,2.616,.024,.015)
    sign.box(snow,s*1.299,0,.052,.023,1.281,.015)
  }
  sign.box(brown,0,0,0,2.712,1.359,.092)
  sign.box(snow,0,-.181,.054,2.58,.023,.014)
  sign.letters('Pça. Central do Brasil',snow,.285,.421,.064,1.931,.253)
  sign.letters('Matriz de S. Antônio',snow,.271,.015,.064,1.878,.246)
  sign.letters('Art. Dedo de Gente',snow,-.026,-.398,.064,1.739,.251)
  pictogram(sign.at(-.854,.409,.067),0)
  pictogram(sign.at(-.854,.016,.067),1)
  pictogram(sign.at(-1.084,-.4,.067),2)
  for(const [x,y,d] of [[-1.127,.201,-1],[1.069,-.411,1]]){
    sign.box(snow,x,y,.068,.233,.042,.02)
    for(const s of [-1,1])sign.box(snow,x+.064*d,y+.047*s,.068,.132,.045,.025,0,-s*d*.722)
  }
}

function shrine(p:Batch){
  p.add('post',steel,0,1.476,0,.074,3.078,.074)
  p.box(brown,0,2.532,.045,.898,1.111,.041)
  for(const k of [-1,1]){
    p.box(snow,0,2.532+k*.513,.072,.829,.02,.018)
    p.box(snow,k*.401,2.532,.073,.018,1.037,.017)
  }
  pictogram(p.at(0,2.804,.073),1)
  p.letters('Basílica de',snow,0,2.464,.077,.697,.193)
  p.letters('São Geraldo',snow,0,2.23,.077,.724,.191)
}

function arm(p:Batch){
  // Sweep out above traffic, then flatten at the lamp.
  for(let i=0;i<6;i++){
    const t=(i+.5)/6,dy=.391*(1-t)
    p.add('post',steel,0,6.616+2.346*t*(1-t/2),t*3.114,.066,Math.hypot(.519,dy)+.022,.066,0,0,Math.atan2(.519,dy))
  }
  p.add('body',dark,0,7.776,3.212,.317,.143,.674)
  p.add('light',0xfff2ce,0,7.723,3.245,.27,.116,.568)
}

export function jkStreet(b:Batch,walls:Walls,ground:Ground,lights:Pair[],tree:Tree,close:boolean){
  const at=(x:number,z:number,yaw=0)=>{
    const [u,v]=f.world(x,z)
    return b.at(u,ground(u,v),v,f.yaw+yaw)
  }
  for(const [x,z,h,d] of jkTrees){
    tree(at(x,z),h,false,Math.round(x*203+z),d,close,2.641)
    walls.add(...f.world(x,z),.455,.455,f.yaw)
  }
  const {x,z,w}=shelter
  busShelter(at(x,z))
  walls.add(...f.world(x,z+.131),w,.693,f.yaw)
  powerLine(b,walls,ground,jkPoles.map(p=>[...f.world(...p),f.yaw+pi/2]),[[0,1],[1,2],[2,3],[3,4],[4,5]])
  // Low service lines end on the tiled return at number 20.
  const service:Pair=[61.984,35.822]
  const insulator=at(...service)
  for(const y of [6.76,7.08])insulator.add('post',0x49433f,0,y,0,.076,.778,.076,0,0,pi/2)
  powerLine(b,walls,ground,[...jkPoles.slice(1,3).map((p):[number,number,number]=>[...f.world(...p),f.yaw+pi/2]),
    [...f.world(...service),f.yaw]],[[0,2,true],[1,2,true]],3)
  for(const [j,[u,v]] of jkPoles.entries()){
    const pole=at(u,v)
    arm(pole)
    lights.push(f.world(u,v+3.245))
    if(j===0)directions(pole.at(0,0,0,pi/2))
    if(j===1)busSign(pole.at(.154,0,0,pi/2-.238),0x245a86)
  }
  for(const [u,v] of gatePoles){
    const [x,z]=gardenWall.world(u,v)
    arm(b.at(x,ground(x,z),z,gardenWall.yaw))
    lights.push(gardenWall.world(u,v+3.245))
  }
  const sign=at(...jkStop,pi+.224)
  sign.add('post',steel,0,1.391,0,.076,2.827,.076)
  sign.add('octagon',snow,0,2.467,.053,.773,.051,.773,0,0,pi/2)
  sign.add('octagon',0xb93526,0,2.467,.087,.712,.022,.712,0,0,pi/2)
  sign.letters('PARE',snow,0,2.467,.104,.542,.247)
  shrine(at(...shrineSign,.406))
  for(const p of [jkStop,shrineSign])walls.add(...f.world(...p),.083,.083)
}
