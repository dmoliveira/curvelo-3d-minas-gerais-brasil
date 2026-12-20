import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'

// The low orange wall between the wine-coloured corner and the steps
// faces west. Positions on this short terrace use local east/south axes.
const start=157.03,landing=158.17,end=160.65
const north=-630.96,gap=-627.72,south=-621.32,level=.485
const orange=0xf19b5f,black=0x302f2a,cream=0xfff5dd

// Keep the camera on the treads while crossing the threshold. A small
// continuous ramp avoids jolting the view at each shallow riser.
export function terraceHeight(x:number,z:number){
  if(z<north||z>south||x<start||x>end)return 0
  if(z>gap&&x<landing)return 0
  return level*Math.min(1,(x-start)/(landing-start))
}

function cafeTable(b:Batch,parasol:boolean){
  b.add('post',black,0,.355,0,.086,.698,.086)
  b.add('post',black,0,.063,0,.389,.082,.389)
  b.add('post',0x9e6844,0,.735,0,.824,.069,.824)
  for(const s of [-1,1]){
    const chair=b.at(0,0,.7*s,s<0?Math.PI:0)
    for(const side of [-1,1]){
      chair.add('post',black,side*.19,.223,-.19,.039,.451,.039)
      chair.add('post',black,side*.19,.441,.19,.039,.894,.039)
    }
    for(let i=-2;i<=2;i++){
      chair.add('wood',0xb97e51,0,.46,i*.077,.449,.038,.07)
      chair.add('wood',0xb97e51,0,.753+i*.065,.199,.439,.06,.031)
    }
  }
  if(!parasol)return
  b.add('post',0xdbccae,0,1.332,0,.062,2.672,.062)
  b.add('spire',cream,0,2.595,0,2.64,.561,2.64)
  b.add('octagon',cream,0,2.302,0,2.432,.073,2.432,Math.PI/8)
  b.add('ball',0x624e37,0,2.913,0,.135,.14,.135)
}

export function terrace(b:Batch,walls:Walls,ground:Ground){
  const wall=b.at(157.32,ground(157.32,-633.58),-633.58,-Math.PI/2)
  wall.add('wall',orange,0,1.948,0,5.28,4.243,.294)
  wall.box(0xd9864d,0,4.064,0,5.37,.107,.329)
  for(const s of [-1,1]){
    wall.add('wall',orange,s*2.55,1.949,-.931,.221,4.244,1.967)
    walls.add(158.25,-633.58+s*2.55,1.941,.22)
  }
  walls.add(157.32,-633.58,.291,5.31)
  wall.letters('ESPAÇO LIVRE',0x252222,0,2.286,.168,3.65,.72)
  for(const j of [-1,0,1])wall.add('blade',j?0xc3371f:0xeb5626,j*.169,3.073-(j?.107:0),.2,.247,j?.568:.907,.095,0,j*.245)
  wall.box(black,0,1.823,.168,3.533,.035,.034)

  const z=(north+gap)/2
  for(let i=0;i<3;i++){
    const dx=(landing-start)/3,x=start+dx*(i+.5)
    const height=level*(i+1)/3
    b.box(0xd2c5a9,x,ground(x,z)+(height-.14)/2,z,dx+.01,height+.14,gap-north)
    b.box(cream,x-dx/2,ground(x,z)+height-.023,z,.053,.046,gap-north)
  }
  // Follow the grade of the pavement in short runs. The shared floor
  // function above is independent of the direction of approach.
  for(let i=0;i<12;i++){
    const dz=(south-north)/12,pz=north+(i+.5)*dz,px=(landing+end)/2
    b.box(0xdbd2bd,px,ground(px,pz)+level/2-.069,pz,end-landing+.08,level+.137,dz+.017)
  }
  const railing=(south+gap)/2,span=south-gap
  const front=b.at(landing,ground(landing,railing),railing)
  front.add('wall',orange,0,.317,0,.198,.79,span)
  for(const y of [.741,1.139,1.549])front.box(black,0,y,0,.076,.081,span)
  for(let j=0;j<=5;j++)front.box(black,0,1.064,(j/5-.5)*span,.079,1.19,.068)
  walls.add(landing,railing,.16,span)
  b.box(orange,159.43,ground(159.43,south)+.462,south,2.51,1.024,.17)
  walls.add(159.43,south,2.51,.17)
  for(const pz of [-626.25,-623.19]){
    const x=159.45
    cafeTable(b.at(x,ground(x,pz)+level,pz),true)
    walls.add(x,pz,.78,1.81)
  }
}
