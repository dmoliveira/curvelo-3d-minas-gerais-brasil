import type * as T from 'three'
import {sign,pi,type Batch} from './kit'

type Block=(x:number,z:number,w:number,d:number,yaw?:number)=>void
const sides=[-1,1],white=0xfffdf1,frame=0xf8f5eb,aluminium=0xb2afa2,ink=0x373a38

// Three quite different bands. The ground level sits on a stone
// plinth. Only the middle one has a full-length security grille.
function ribbon(b:Batch,x:number,y:number,width:number,height:number,count:number,level:number){
  const step=width/count
  b.box(0x5c605c,x,y,.136,width,height,.172)
  for(let i=0;i<count;i++){
    const u=x-width/2+(i+.5)*step
    const clear=level===0?i<4:level===1?[1,2,3,7,13].includes(i):i>0&&i<5
    b.add('window',clear?0x314248:0x717776,u,y,.204,step-.043,height-.062,.114)
    if(!clear){
      const h=height*(level===2?.792:.943)
      const v=y-(height-h)/2
      b.box(i%3?0xddd7cb:0xcac8bf,u,v,.269,step-.048,h,.031)
      for(let j=-3;j<=3;j++)
        b.box(i%2?0xb9b9b0:0xcfccbd,u+j*.131,v,.296,.025,h-.063,.038)
    }
    if(level>0||i===3)b.box(frame,u,y+height*.283,.323,step,.047,.057)
    if(level===2&&i===1){
      b.box(ink,u-.221,y-.264,.306,.391,1.971,.032)
      b.add('window',0x748782,u+.201,y-.217,.391,.541,height*.754,.056,.37)
    }
    b.box(frame,u-step/2,y,.332,level===0?.109:.062,height,.095)
  }
  for(const k of sides){
    b.box(frame,x+k*width/2,y,.311,.171,height+.224,.428)
    b.box(frame,x,y+k*height/2,.328,width+.153,.144,.489)
  }
}

function officeEquipment(b:Batch){
  for(const [x,y] of [[-4.524,8.338],[-.11,8.338],[6.136,8.938],[9.092,8.394],[.836,6.692]]){
    const unit=b.at(x,y,.757)
    unit.box(0xd8d4c9,0,0,0,.856,.612,.773)
    unit.box(0x55534e,0,-.341,.019,1.009,.075,.938)
    if(y===8.338){
      unit.add('disk',0x5c6160,-.099,0,.401,.496,.496,1)
      for(let i=-4;i<=4;i++)unit.box(0xb9b7ab,-.096+i*.053,0,.421,.022,.467,.037)
    }else{
      unit.box(0x656462,0,0,.416,.787,.511,.054)
      for(let i=-3;i<=3;i++)unit.box(0xaba99b,0,i*.064,.448,.748,.021,.044)
    }
    for(const s of sides)unit.add('brass',ink,s*.392,-.56,-.196,.041,.644,.053,0,0,.814)
  }
  b.add('post',0x374c57,4.025,8.676,.764,.474,.726,.474)
  b.add('post',ink,4.025,9.026,.764,.513,.037,.513)
  b.box(0x252627,5.448,11.397,.621,.038,1.682,.037,0,-.126)
  b.box(0x444444,5.498,11.981,.621,.322,.029,.05)
}

function flags(b:Batch){
  for(const i of [-1,0,1]){
    const pole=b.at(-2.677+i*.813,3.598,.724)
    pole.add('post',aluminium,0,1.422,.317,.051,2.949,.062,0,0,.212)
    pole.add('ball',0xd4af56,0,2.929,.628,.101,.099,.1)
    const cloth=pole.at(-.076,2.09,.682)
    for(let j=0;j<8;j++){
      const wave=Math.sin(j*.937+i)
      cloth.box(i<0?white:i===0?0x2e7845:0x3c7b71,-.066*j,-j*.032,.097*wave,.108,1.794-j*.037,.035,.609*Math.cos(j*.937+i),-.081)
    }
    if(i===0){
      cloth.box(0xf2bc43,-.211,-.093,.102,.413,.457,.044,0,pi/4)
      cloth.add('disk',0x355781,-.212,-.102,.136,.351,.35,1)
    }else if(i<0)cloth.add('gable',0xc54132,-.215,-.136,.132,.354,.398,.036)
    else{
      cloth.add('disk',white,-.213,-.112,.125,.357,.447,1)
      cloth.add('ring',0xbb453c,-.21,-.131,.142,.376,.406,.219)
    }
  }
}

function plinth(b:Batch){
  const stone=[0x8b7661,0x967d60,0x806d58,0x887866,0xa37e5e]
  b.box(0x716352,5.36,.866,.148,10.734,2.139,.168)
  for(let row=0;row<6;row++){
    let start=.081
    for(let i=0;start<10.697;i++){
      const end=Math.min(10.711,start+.411+Math.abs(Math.cos((i+1)*4.231+row*3.247))*.347)
      const y=row*.263-.017
      const j=(i*3+row*2)%5
      b.box(row===0?0xa16645:stone[j],(start+end)/2,y,.233,end-start-.017,.247,.042+.011*j,0,.012*(j-2))
      start=end
    }
  }
}

function beds(b:Batch,block:Block){
  // A brick walk flanked by low stone edges. Keep the approach level
  // at the door and meet the street over a shallow incline.
  const slope=Math.atan2(.12,2.94)
  b.add('marble',0xd9ac82,-2.55,.016,1.969,5.315,.096,2.944,0,0,slope)
  for(let j=0;j<15;j++){
    const z=.501+j*.198,y=.131-(z-.5)*Math.tan(slope)
    b.box(0x9a7e62,-2.55,y,z,5.315,.009,.011,0,0,slope)
    for(let i=-6;i<=5;i++)
      b.box(0x9a7e62,-2.55+(i+.5)*.404+(j%2)*.202,y-.004,z+.099,.012,.008,.194,0,0,slope)
  }
  b.box(0xab9c8a,-2.55,.074,.254,5.329,.09,.528)
  for(const [x,w] of [[-8.111,5.395],[5.411,10.503]]){
    const plot=b.at(x,0,1.632)
    plot.box(0xa99880,0,-.016,0,w,.511,3.328)
    plot.box(0x799453,0,.228,0,w-.244,.115,3.128)
    for(const s of sides)plot.box(0xcbb9a0,s*(w/2-.081),.213,0,.147,.182,3.328)
    plot.box(0xd1bda4,0,.201,1.594,w,.222,.145)
    block(x,1.635,w,3.286)
    if(x<0){
      for(let i=-3;i<=3;i++){
        plot.add('tuft',0x607b3a,i*.688,.279,-.927,.871,.921+Math.cos(i)*.16,.716,i*2.311)
        plot.add('tuft',0x75924c,i*.671,.28,-.729,.764,.628,.692,i*2.511)
      }
      continue
    }
    plot.box(0x9b6643,0,.286,-.553,w-.438,.03,1.887)
    for(let i=-5;i<=5;i++){
      for(let j=0;j<3;j++)plot.add('leaf',i%2?0x57743c:0x4c703b,i*.875,.72,-.634,1.968,1.287,1,j*pi/3+.41*i)
    }
    for(const [u,v,d,tone] of [[-3.523,.071,1.897,0x628345],[4.236,.398,1.175,0xa1a753],[1.418,-.151,1.399,0x415b3d]]){
      const shrub=plot.at(u,.293,v)
      shrub.add('trunk',0x5b4336,0,.478,0,.144,1.082,.167)
      for(let j=0;j<4;j++)
        shrub.add('leaf',tone,0,d*.696,0,d*1.151,d,1,j*.7853,.116*Math.cos(1.47*j))
    }
    plot.add('tuft',0x527043,-.086,.304,-.158,1.963,1.623,1.517)
  }
}

export function cityHall(b:Batch,block:Block,root:T.Group,services:Batch){
  const render=0xf1eee4
  b.box(render,0,8.25,.01,21.61,9.96,.21)
  b.box(frame,0,13.21,.038,21.72,.18,.32)
  b.box(render,-8.11,2.711,.047,5.292,5.967,.155)
  plinth(b)
  ribbon(b,5.438,2.306,10.281,1.166,10,0)
  ribbon(b,2.557,5.336,15.981,2.534,16,1)
  ribbon(b,2.557,9.888,15.981,2.829,16,2)
  for(let j=0;j<112;j++)b.box(aluminium,-5.365+j*.1426,5.352,.558,.029,2.973,.038)
  for(const y of [4.204,6.226])b.box(aluminium,2.557,y,.566,15.913,.041,.063)
  b.box(frame,2.571,3.638,.36,16.382,.439,.79)
  b.box(0xb3af9f,2.573,11.378,.391,16.218,.141,.957)
  b.box(0x262c2b,-2.55,3.137,.196,5.422,.24,.134)
  for(const s of sides){
    b.box(frame,-2.55+s*2.719,1.58,.413,.185,3.531,.693)
    b.add('glass',0x4e6164,-2.55+s*1.936,1.591,.279,1.272,2.964,.053)
    b.box(aluminium,-2.55+s*1.284,1.585,.331,.041,2.962,.047)
  }
  b.box(frame,-2.55,3.31,.272,5.586,.274,.549)
  sign(root,'P R E F E I T U R A',-8.106,5.236,.146,3.138,.665,0,'#373a39',null)
  sign(root,'M U N I C I P A L',-8.276,4.591,.146,2.785,.643,0,'#373a39',null)
  sign(root,'E D I F Í C I O       S E D E',-8.24,4.177,.146,2.328,.251,0,'#424441',null)
  sign(root,'PREFEITO   OLAVO   DE   MATOS',-8.112,3.843,.146,3.127,.266,0,'#424441',null)
  sign(root,'4  8  7',-2.55,3.643,.772,1.229,.516,0,'#4d4e48',null)
  flags(b)
  officeEquipment(services)
  beds(b,block)
  southernOffice(b,block,services)
}

// The side visible from the southern travessa has a high vent,
// a recessed ribbon of offices and a garden wrapping around the corner.
function southernOffice(b:Batch,block:Block,services:Batch){
  const wall=b.at(-10.815,0,0,-pi/2)
  wall.box(0xeeeadd,-11.065,6.525,.072,22.276,13.433,.149)
  wall.box(frame,-11.117,13.202,.061,22.396,.172,.246)
  wall.box(0x585f60,-1.448,10.301,.163,1.823,.532,.09)
  for(let i=0;i<10;i++)wall.box(0x969c90,-2.243+i*.177,10.311,.217,.022,.533,.027)
  ribbon(wall,-10.742,9.83,15.197,2.857,15,2)
  for(const x of [-3.113,-6.153,-9.193,-12.233,-15.273,-18.313])
    wall.box(frame,x,9.721,.46,.212,3.143,.51)
  const equipment=services.at(-10.815,0,0,-pi/2)
  for(const x of [-5.68,-13.137]){
    equipment.box(0xd1cbc0,x,7.74,.652,.88,.807,.795)
    equipment.add('disk',0x666556,x,7.74,1.079,.599,.599,1)
    for(let j=-3;j<=3;j++)equipment.box(0xa39f94,x+j*.084,7.739,1.097,.027,.638,.038)
  }
  const start=-17.661,end=3.265
  // The stone cap continues down the path. The low planting against
  // the front inscription leaves the lettering visible from across the road.
  wall.box(0x7b6656,(start+end)/2,.117,1.434,end-start,.563,2.946)
  wall.box(0x799453,(start+end)/2,.391,1.411,end-start-.078,.091,2.814)
  for(let j=0;j<34;j++){
    const x=start+(j+.5)*(end-start)/34
    wall.box([0x9e8267,0x8b7460,0x796452][j%3],x,.151,2.911,.591,.444,.048,0,.023*(j%3-1))
  }
  wall.box(0xc8ae90,(start+end)/2,.423,2.923,end-start+.076,.109,.262)
  wall.box(0xc8ae90,end,.415,1.412,.155,.139,2.93)
  block(-12.249,(start+end)/2,2.926,end-start)
  for(const [u,v,d,tone] of [[1.605,1.168,1.57,0x829943],[-.394,.795,3.415,0x52734b],
    [-2.039,1.741,1.224,0x587638],[-7.134,1.107,2.406,0x455e34],[-12.678,.786,2.711,0x46622d]]){
    const shrub=wall.at(u,.43,v)
    shrub.add('trunk',0x685039,0,.816,0,.137,1.684,.146)
    for(let j=0;j<5;j++)
      shrub.add('leaf',tone,0,.44+d*.466,0,d*1.092,d,1,j*.645,.077*Math.cos(3.43*j+v))
  }
  for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)
    wall.add('leaf',0x4d6d3f,1.56+i*.376,.747,1.186+j*.244,1.022,.883,1,j*.978)
}
