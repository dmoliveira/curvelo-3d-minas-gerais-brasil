import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import type {Surface} from './city'
import {markings,powerLine} from './pedroStreet'
import {bicycle} from './squareLane'
import {luciano} from './placement'
import {car,motorcycle} from './motor'

// w261098016 runs down the west side of Praça Tiradentes. The parking
// strip starts below the painted crossing, opposite the first garden.
const axis=(z:number)=>156.32-(z+372.79)*2.87/57.93
const yaw=Math.atan2(-2.87,57.93)
export const westLane={x:axis,west:3.26,east:4.07}
export const southWalk={x:(u:number)=>-372.79+(u-156.32)*.36/54.91,east:3.005}
const white=0xf2e7d1,ink=0x29282a,tin=0xbabdb6

function rack(b:Batch,walls:Walls,ground:Ground){
  const x=146.503,z=-369.636,angle=-.00656
  const rail=b.at(x,ground(x,z),z,angle),yellow=0xe6a82b
  for(const s of [-1,1]){
    rail.box(yellow,1.752*s,.273,0,.069,.553,.069)
    rail.box(yellow,0,.271+s*.216,s*.198,3.576,.048,.056)
  }
  for(let i=-5;i<=5;i++){
    const slot=rail.at(i*.321,0,0,.491)
    for(const k of [-1,1])slot.box(yellow,k*.053,.271,0,.025,.613,.029,0,0,.794)
  }
  bicycle(b.at(146.059,ground(146.059,-369.981)+.019,-369.981,.488),ink)
  walls.add(x,z,3.57,.487,angle)
  walls.add(146.059,-369.981,.524,1.748,.488)
}

function feeder(b:Batch,walls:Walls,ground:Ground,lights:Pair[]){
  const start:Pair=[152.206,-365.517],end:Pair=[151.306,-340.182]
  const bank:Pair=[149.736,-313.069],hall:Pair=[148.056,-282.161]
  const garden:Pair=[axis(-251.58)-3.496,-251.58]
  powerLine(b,walls,ground,[[153.424,-394.548],[...start,yaw],[...end,yaw],
    [150.969,-368.992,1.5642],[127.889,-369.768,1.5642],[113.675,-369.921,1.5642],
    [...bank,yaw],[...hall,yaw],[...garden,yaw]],
    [[0,1],[1,2],[1,3,true],[3,4],[4,5],[2,6],[6,7],[7,8]],1)
  for(const [x,z] of [start,end,hall,garden]){
    const pole=b.at(x,ground(x,z),z,yaw)
    pole.box(tin,1.176,7.35,0,2.69,.082,.082,0,.486)
    pole.add('body',tin,2.674,7.984,0,.971,.153,.421)
    pole.add('light',0xffebc8,2.741,7.916,0,.713,.089,.305)
    lights.push([x+2.741*Math.cos(yaw),z-2.741*Math.sin(yaw)])
  }
  for(const [x,z] of [bank,hall,garden]){
    const p=b.at(x,ground(x,z),z,yaw)
    for(let j=0;j<4;j++)p.add('ring',ink,.317+j*.027,5.581,-.14,.673+j*.037,.843,.588,0,.71)
    for(let j=0;j<5;j++)p.add('post',ink,0,3.194+j*.686,0,.31,.041,.31)
    p.box(0x33352f,.194,4.184,-.083,.331,.421,.302)
    p.box(ink,.14,4.849,-.11,.059,1.63,.057)
  }
  const tx=b.at(bank[0],ground(...bank),bank[1],yaw)
  tx.add('post',0x86928e,.613,7.44,0,.778,1.091,.778)
  for(const h of [6.996,7.907])tx.add('post',0x47535a,.613,h,0,.829,.074,.829)
  for(let i=-1;i<=1;i++)tx.add('post',ink,.613+i*.224,8.047,0,.083,.337,.083)
  const pole=b.at(start[0],ground(...start),start[1],yaw)
  for(const h of [5.44,5.816])pole.add('ring',ink,.347,h,0,.82,.71,.74)
  pole.box(ink,.31,6.228,0,.703,.138,.387)
  pole.add('post',0x344440,.597,6.831,0,.744,1.106,.744)
  for(const h of [6.343,6.521,7.192,7.342])pole.add('post',ink,.597,h,0,.791,.04,.791)
  for(const s of [-1,1])pole.add('post',ink,.597+s*.201,7.486,0,.074,.268,.074)
}

function rank(b:Batch,walls:Walls,ground:Ground){
  const mark=markings(b,ground)
  const from=-364.124,step=1.151
  mark(152.632,-365.567,154.785,-364.551,.102)
  mark(154.785,-364.551,axis(-345.05)-1.126,-345.05,.104)
  for(let i=0;i<4;i++){
    const x=152.718,z=-365.322+i*.302
    mark(x,z,x+.32+i*.392,z-.039,.167,white)
  }
  // Two openings also let a visitor walk straight to the doors from
  // the park. The mix of models and colours changes in real life.
  const paints=[0x282f34,0xede8de,0x404e6e,0x25282b,0xb12721,0x566065,0xa8a9a6,0x202826]
  for(let i=0;i<=16;i++){
    const z=from+i*step,x=axis(z)-2.192,a=1.354+.051*Math.sin(i*4.124)
    mark(x-1.025,z-.733,x+1.031,z-.387,.073,white)
    if(i===8||i===11)continue
    motorcycle(b.at(x,ground(x,z)+.024,z,a),paints[i%paints.length])
    walls.add(x,z,.69,1.86,a)
  }
  mark(axis(-345.05)-3.261,-345.458,axis(-345.05)-1.126,-345.05,.108,white)
}

export function westPark(b:Batch,walls:Walls,ground:Ground,walk:Surface,lights:Pair[]){
  const mid=-349.87
  walk.grid(axis(mid)-4.64,mid,2.78,35.301,yaw,.022,ground,1.585)
  walk.grid(axis(-316.02)-4.665,-316.02,2.814,33.012,yaw,.067,ground,1.32)
  walk.grid(axis(-290.25)-5.723,-290.25,4.938,19.052,yaw,.069,ground,1.41)
  walk.grid(140.341,-284.316,8.934,1.935,.061,.046,ground)
  atTheBank(b,walls,ground)
  verge(b,walls,ground)
  rack(b,walls,ground)
  feeder(b,walls,ground,lights)
  rank(b,walls,ground)
  civicParking(b,walls,ground)
  const park=(x:number,z:number,a:number,color:number)=>{
    const auto=b.at(x,ground(x,z)+.018,z,a)
    car(auto,color,false)
    auto.add('shade',ink,0,.016,0,2.45,1,4.75)
    walls.add(x,z,1.824,4.093,a)
  }
  for(const [z,dx,color] of [[-342.561,-2.41,0x30353a],[-333.57,-2.426,tin],
    [-328.74,-2.37,0x44464d],[-321.566,-2.354,0xa4a5ab],[-296.817,-2.323,0xedeae2],[-287.167,-2.327,0x7c8181],
    [-278.786,-2.36,tin],[-273.77,-2.316,0xc5c7c1],[-265.68,-2.325,0x565c64],[-260.977,-2.321,0x33343a],
    [-362.817,3.03,0xcacac3],[-357.537,3.031,0x303e4a],[-345.231,3.03,0x777f84],
    [-333.748,2.976,0xeeeae1],[-328.833,2.977,tin],[-323.273,2.979,0x414745],
    // The openings in this row face the two side stairways and City Hall.
    [-299.514,3.011,0xeeeeec],[-294.718,3.042,0x3b3a40],
    [-288.022,3.019,tin],[-277.114,3.034,0xeaeae6],[-272.344,3.021,0x414343],
    [-264.211,3.051,0x646e75],[-259.651,3.007,0xe6e4dd]]){
    park(axis(z)+dx,z,yaw,color)
  }
  for(const [x,c] of [[141.559,0x434a4e],[131.505,0xdfddd2],[123.762,tin],[116.044,0x454f53],[110.64,0xf7f3dc]]){
    park(x,southWalk.x(x)+1.918,-1.577,c)
  }
}

function atTheBank(b:Batch,walls:Walls,ground:Ground){
  const mark=markings(b,ground)
  // The bicycles face north along the kerb. Keep one person-width
  // behind them all the way to the municipal office.
  for(const [z,tone] of [[-331.164,ink],[-328.641,0x5f606e]]){
    const x=axis(z)-3.677
    bicycle(b.at(x,ground(x,z)+.071,z,yaw+Math.PI),tone)
    walls.add(x,z,.461,1.716,yaw)
  }
  for(const z of [-329.894,-322.713,-316.043]){
    const x=axis(z)-3.454
    const p=b.at(x,ground(x,z)+.061,z,Math.PI+yaw)
    p.add('post',0x727673,0,1.416,0,.056,2.856,.056)
    p.box(0x5f625f,0,2.335,0,.484,.861,.054)
    p.box(white,0,2.332,.029,.453,.829,.031)
    p.add('ring',0xb92f2d,0,2.448,.071,.368,.368,.256)
    p.letters('E',ink,0,2.448,.074,.159,.237)
    p.letters('ROTATIVO',ink,0,2.132,.065,.36,.109)
    walls.add(x,z,.067,.067)
  }
  for(const z of [-331.34,-326.153,-320.81,-315.473,-310.2,-304.947,-299.611,-294.64,-289.461,-284.097]){
    const u=axis(z)
    mark(u-3.209,z-.097,u-1.24,z,.073,0xc7c5bd)
    mark(u-1.24,z-.683,u-1.24,z+.694,.082,0xc7c5bd)
  }
  // The painted wedge on the Matriz side leaves the Travessa mouth open.
  mark(157.718,-311.342,155.461,-311.41,.109)
  mark(155.461,-311.41,157.334,-307.624,.109)
  for(let i=0;i<4;i++){
    const v=-311.181+i*.775
    mark(155.641+i*.413,v,157.551-i*.061,v+.463,.136)
  }
}

// A pruned tree behind the temporary metal panels, with a much lower
// canopy than the trees on the church side. The footway stays open.
function verge(b:Batch,walls:Walls,ground:Ground){
  const [x,z]=luciano.frame.world(-2.738,2.361)
  const tree=b.at(x,ground(x,z),z,luciano.frame.yaw)
  tree.add('trunk',0x5b452f,0,1.901,0,.315,3.917,.33)
  tree.add('shade',0x302d1f,0,.085,0,4.346,1,2.91)
  for(const [u,v] of [[-2.361,4.572],[-1.094,4.282],[.211,4.393],[1.246,4.139],[2.013,4.74]]){
    const base=2.114+Math.abs(Math.sin(u*9.21))*.371
    const tilt=Math.atan2(u,v-base)
    tree.add('trunk',0x5c4734,u*.5,(v+base)*.5,0,.134,Math.hypot(v-base,u),.151,0,-tilt)
    for(let j=0;j<3;j++){
      const group=tree.at(u+Math.sin(j*2.115)*.419,v-.113*j,(j-1)*.48)
      for(let k=0;k<3;k++)
        group.add('leaf',[0x939c5e,0x648348,0x7e974e][j],0,0,0,1.791,1.529,1,k*1.048,.246*Math.cos(j+u),.216*Math.sin(j+u))
    }
  }
  const binX=148.184,binZ=-283.457
  const bin=b.at(binX,ground(binX,binZ),binZ,luciano.frame.yaw)
  bin.add('post',0xe1dfcd,0,.694,0,.394,.439,.393)
  bin.add('ball',white,0,.884,0,.402,.338,.406)
  bin.box(ink,0,.904,.191,.199,.067,.023)
  for(const s of [-1,1])bin.add('post',0x3c5d41,s*.282,.521,0,.049,1.046,.051)
  bin.add('arch',0x3c5d41,0,1.041,0,.621,.561,.654)
  walls.add(binX,binZ,.591,.439,luciano.frame.yaw)
}

// Separate row by the southern travessa. A break between the two
// groups of bikes lines up with the concrete pole and the garden path.
function civicParking(b:Batch,walls:Walls,ground:Ground){
  const mark=markings(b,ground)
  const z0=-258.66,step=1.019,last=z0+17*step
  mark(axis(z0)-1.105,z0+.22,axis(last)-1.105,last+.22,.087,white)
  for(let j=0;j<=17;j++){
    const z=z0+j*step,x=axis(z)-2.193
    mark(x-1.036,z-.19,x+1.083,z+.22,.063,white)
    if(j===7||j===17)continue
    const a=1.381+.059*Math.cos(j*4.296)
    const paint=[0x26262a,0xd6d7d0,0x94211d,0x343840,0x273659,0x9b3730,0xcac8ba,0x42434a][j%8]
    motorcycle(b.at(x,ground(x,z)+.025,z+.51,a),paint)
    walls.add(x,z+.51,.671,1.849,a)
  }
  for(const z of [-258.151,-240.891]){
    const x=axis(z)-3.473,p=b.at(x,ground(x,z)+.052,z,yaw+Math.PI)
    p.add('post',0x626865,0,1.451,0,.051,2.97,.051)
    if(z< -250){
      p.box(0x3a3a37,0,2.39,0,.458,1.146,.055)
      p.box(0xf3eade,0,2.39,.037,.421,1.098,.029)
      p.add('disk',0x364a54,0,2.654,.062,.361,.361,1)
      p.box(0xb84f3b,0,2.061,.061,.409,.105,.014)
    }else{
      p.add('disk',0x42413f,0,2.597,0,.576,.576,1)
      p.add('disk',0xb73325,0,2.597,.021,.569,.569,1)
      p.add('disk',white,0,2.597,.043,.462,.462,1)
      p.box(ink,-.062,2.539,.058,.054,.222,.035)
      p.box(ink,.003,2.627,.058,.176,.058,.034)
      p.add('gable',ink,.119,2.628,.064,.167,.102,.037,0,-Math.PI/2)
      p.box(0xb73325,0,2.597,.086,.055,.521,.024,0,Math.PI/4)
    }
    walls.add(x,z,.109,.109)
  }
}
