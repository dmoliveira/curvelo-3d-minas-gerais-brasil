import {pi,random,type Batch} from './kit'

const plaster=0xfffbe7,iron=0x355248,jade=0x394c3b,sides=[-1,1]

function vine(b:Batch,w:number,rose:boolean){
  const rnd=random(rose?913:317)
  for(let k=0;k<Math.ceil(w*6);k++){
    const x=(rnd()-.5)*w,y=.19+rnd()*.617
    const spray=b.at(x,y,.059+rnd()*.167)
    const green=k%2?0x5f8335:0x729548
    for(let i=0;i<3;i++){
      spray.add('leaf',green,0,-.148*i,.124*i,.822,.843,1,rnd()*2-.97,rnd()*1.78,1.239-.441*i)
      if(rose&&rnd()>.45)spray.add('produce',i%2?0xb33154:0xf27686,.118,-.15*i,.223+.129*i,.167,.106,.134)
    }
  }
}

function gardenChair(b:Batch){
  const c=0x2f483d
  b.add('ring',c,0,.707,-.071,.721,.857,.637,0,0,-.597)
  b.add('disk',0x718966,0,.706,-.083,.66,.76,1,0,0,-.597)
  b.add('body',0x9c9779,0,.451,.018,.503,.101,.432)
  for(const s of sides){
    for(const t of sides)b.add('post',c,s*.161,.202,t*.166,.021,.495,.021,0,s*.353,-t*.422)
    for(let i=0;i<4;i++)b.add('blade',i%2?0xc8b7a4:0x4b704c,s*(.188-i*.031),.551+i*.096,
      .063-i*.065,.113,.168,.034,0,-s*.363,-.6)
  }
}

function windowBars(b:Batch,w:number){
  b.box(iron,0,0,.031,w+.106,1.459,.088)
  b.add('window',0x756e51,0,0,.114,w,1.341,.089)
  for(let j=-3;j<=3;j++)b.box(jade,j*w/8,0,.172,.026,1.434,.039)
  for(const y of [-.566,.359])b.box(jade,0,y,.169,w+.068,.029,.031)
}

function gate(b:Batch,w:number){
  b.box(iron,0,.251,.008,w,.267,.061)
  for(const y of [.421,1.718,1.939])b.box(iron,0,y,.008,w,.023,.029)
  for(const s of sides){
    b.box(iron,s*w/2,.991,0,.047,1.925,.081)
    for(const t of sides)b.box(iron,0,1.014+t*.194,0,.586,.016,.028,0,s*.633)
  }
  b.box(iron,0,.917,0,.022,1.725,.029)
}

function wall(b:Batch,w:number,h:number){
  b.add('wall',0xb1ae96,0,(h-.837)/2,0,w,h+.837,.223)
  b.box(0xccc4a7,0,h,.006,w+.014,.045,.239)
}

// The low wall, chairs and vines are visible from both JK and Sete de
// Setembro. The narrow green gates align with two flights of steps.
export function gardenTerrace(b:Batch,close:boolean){
  const deck=1.989
  b.add('wall',plaster,1.219,2.126,-12.154,10.954,6.204,12.256)
  b.add('wall',plaster,2.718,2.038,-9.664,7.678,5.86,7.164)
  b.add('wall',plaster,-4.242,1.631,-12.013,2.273,5.196,11.998)
  b.box(plaster,1.865,5.843,-12.048,10.493,.157,13.094,0,0,-.043)
  b.add('wall',plaster,1.151,5.203,-6.048,10.808,.926,.128)
  b.add('wall',plaster,4.548,3.233,-5.817,3.017,3.466,.554)
  b.box(plaster,4.541,4.988,-6.579,4.142,.118,2.844)
  const floor=b.at(-1.806,deck,-4.965)
  floor.add('wall',0xdfd4af,0,-1.437,0,10.673,2.79,2.573)
  floor.add('marble',0xc8bc9e,0,-.052,0,10.783,.094,2.676)
  floor.box(plaster,0,2.733,0,11.172,.162,3.154)
  floor.box(0xbdbaa6,0,2.838,0,11.16,.061,3.142)
  for(const x of [-5.05,-2.218,2.16,5.021]){
    floor.add('wall',plaster,x,1.297,1.067,.308,2.712,.286)
    floor.box(plaster,x,2.57,1.067,.406,.233,.372)
  }
  floor.box(plaster,-5.048,.453,.103,.276,.973,2.041)
  b.add('wall',plaster,-7.064,3.08,-5.866,.331,2.892,.276)
  windowBars(b.at(-2.451,3.246,-6.021),2.859)
  windowBars(b.at(4.912,3.223,-5.525),2.069)
  b.add('wood',0x373622,.787,2.977,-5.923,1.158,2.347,.213)
  windowBars(b.at(-5.372,3.32,-10.76,-pi/2),2.928)
  if(close){
    for(const s of sides)gardenChair(floor.at(-.538+s*.603,.006,.317,-.146*s))
    floor.add('post',iron,-1.877,.227,.496,.067,.473,.067)
    floor.add('post',iron,-1.877,.47,.496,.601,.049,.601)
    for(const x of [.716,2.66]){
      const plant=floor.at(x,.013,.156)
      plant.add('pot',0xa1967e,0,0,0,.523,.512,.523)
      for(let i=0;i<7;i++)plant.add('frond',i%2?0x799347:0x62804b,0,.514,0,.388,.521,.534,i*2.4,-.381)
    }
  }
  // The steps behind the front gate climb towards a small paved landing.
  for(const s of sides){
    const w=s===1?7.084:5.927
    const patch=b.at(s*(w/2+.441),0,-.037+s*.058)
    wall(patch,w,1.727)
    patch.box(0x657044,0,.533,-1.915,w,2.212,3.61)
  }
  gate(b,.876)
  for(let i=0;i<11;i++)b.box(0xdac4a2,0,.163*i+.168,-.321*i-.166,.918,.173,.333)
  // Chamfer and street return. The side street climbs into the wall.
  const cut=b.at(-6.971,0,-.632,-.893)
  wall(cut,1.937,1.715)
  const side=b.at(-7.46,0,-1.381,-pi/2+.015)
  wall(side.at(-4.404,0,0),8.828,1.735)
  wall(side.at(-13.485,0,0),7.255,1.731)
  gate(side.at(-9.36,0,0),1.047)
  b.add('wall',plaster,-6.278,1.491,-17.448,2.386,2.882,.209)
  side.box(plaster,-6.495,1.955,.005,4.587,.462,.231)
  side.box(plaster,-11.587,1.961,.005,3.507,.468,.233)
  b.box(0x757443,-6.413,.394,-9.461,1.758,2.488,14.978)
  if(!close)return
  vine(side.at(-3.499,2.086,0),2.276,true)
  vine(side.at(-3.228,1.249,.02),1.356,true)
  vine(side.at(-7.832,2.151,0),1.769,false)
  vine(b.at(4.618,1.327,0),4.188,false)
  for(let i=0;i<30;i++){
    const x=-6.682+i%10*.459,z=-.294-Math.floor(i/10)*.412
    const plant=b.at(x,1.698,z,i*2.4)
    for(let n=0;n<8;n++){
      const leaf=plant.at(0,.24,0,n*.785)
      leaf.add('blade',n%2?0x82a657:0x657f47,.132,.078,0,.092,.63,.074,0,-.791+.387*Math.sin(i+n))
    }
  }
  for(let j=0;j<8;j++){
    const shrub=b.at(-6.501,1.815,-5.191-j*1.382,j*2.4)
    const h=.869+.361*Math.sin(j*3.7)
    shrub.add('post',0x6e5945,0,h/2,0,.058,h,.058)
    for(let i=0;i<8;i++){
      const crown=shrub.at(0,h,0,.785*i)
      crown.add('frond',i%3?0x9fb853:0x729555,0,0,0,.338,.391,.316,0,.811+.292*Math.sin(i))
      crown.add('leaf',i%3?0x618034:0x729555,.258,.067,0,.641,.919,1,0,-.678)
    }
  }
  for(let i=0;i<15;i++){
    const tree=b.at(-5.947,2.937,-2.569,i*2.4)
    tree.add('leaf',i%2?0x88ae32:0xa6bd3c,0,.209*Math.sin(i),.487,1.547,1.386,1,0,i*1.537)
  }
  b.add('post',0x694f37,-5.947,2.188,-2.569,.127,1.478,.127)
}
