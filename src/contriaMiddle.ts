import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {davi} from './miltonPlan'
import {upper} from './diamantePlan'
import {bayEnd,driveStart,gateLeft,gateRight,lowerWall,warehouseFace,yardEdge,yardFront} from './contriaGardenPlan'
import {damp,painted,tiles,wall} from './miltonDetails'
import {span,wire} from './streetEdge'
import {car,motorcycle} from './motor'
import {streetTree} from './streetTree'

const pi=Math.PI,steel=0x7b858d,soot=0x404449,roof=0xd0d5d9

// The tall front and the set-back roof share the same ridge. Keep the
// undercroft open to view from the street, with the stock behind it.
function loadingBay(p:Batch,width:number,detail:boolean){
  const left=8.159,right=width-.23,depth=13.52
  const dark=0x36383b
  p.add('wall',dark,width/2,2.637,-depth,width,5.412,.236)
  p.add('wall',soot,0,1.813,-depth/2,.241,5.922,depth)
  p.add('wall',dark,width-.111,2.347,-depth/2,.241,5.682,depth)
  p.add('wall',0x55585a,left-.141,2.312,-depth/2,.274,5.57,depth)
  p.add('wall',0x6f6f68,width/2,-.25,-depth/2,width,.531,depth+.139)
  p.box(0xa9a69c,(left+right)/2,.021,-.047,right-left,.037,.22)
  p.box(0x353639,(left+right)/2,.021,-.142,right-left,.014,.031)
  for(const x of [left,right]){
    p.box(steel,x,2.319,-.238,.141,4.683,.239)
    p.box(0x9b9d9b,x,2.323,-.101,.061,4.674,.057)
  }
  p.box(0x494c4c,(left+right)/2,4.499,-.195,right-left,.131,.438)
  p.box(0x42464b,left+.197,2.187,-.227,.452,4.295,.184)
  for(const x of [left+.027,left+.196,left+.381])p.box(steel,x,2.154,-.114,.049,4.327,.11)
  p.box(0xacaeab,left+.204,2.294,-.054,.386,.122,.044)
  // A red extinguisher and the deep side door catch the light beyond
  // the bright concrete apron.
  const end=p.at(right-.133,0,-1.949,-pi/2)
  end.add('post',0xab372a,0,1.031,.101,.176,.408,.16)
  end.box(0xbe4930,0,1.691,.027,.169,.251,.064)
  end.box(0xdacfae,0,1.691,.067,.077,.141,.03)
  end.box(0x423b35,0,1.306,.092,.166,.082,.107)
  end.box(0xafa793,1.359,1.253,.067,.132,.203,.093)
  if(!detail)return
  for(const z of [-.5,-4.5,-8.5,-12.73]){
    for(const x of [left+.397,right-.169])p.box(0x505355,x,2.43,z,.201,4.851,.241)
    p.box(0x353739,(right+left)/2,4.814,z,right-left,.162,.222)
    p.add('light',0xf2ead9,(right+left)/2,4.688,z-.318,.481,.06,.174)
    p.box(0x434545,(right+left)/2,.027,z,right-left-.177,.017,.037)
  }
  for(let j=0;j<10;j++){
    const x=left+.651+1.206*(j%4),z=-11.984-1.009*Math.floor(j/4)
    p.box(j%3===1?0x827057:0xa89074,x,.667,z,1.089,1.381,.928)
    p.box(0x6f6658,x,.774,z+.482,.097,1.137,.063)
  }
  for(let j=0;j<8;j++)p.box(0x8f938f,right-.185,2.63,-.768-j*.843,.105,4.706,.067)
}

// Folded steel ribs catch the changing light under the deep eave.
function highRoof(p:Batch,width:number,detail:boolean){
  const h=5.713,rise=1.168,span=width/2
  p.add('gable',0x77818a,span,h+rise/2,-6.747,width,rise,13.524)
  for(const side of [-1,1]){
    const mid=span+.5*side*(span+.381),slope=Math.atan(rise/span)*side
    const length=Math.hypot(span+.391,rise+.072)
    p.box(roof,mid,h+rise*.47+.077,-6.4,length,.092,14.523,0,-slope)
    p.box(0x5f6568,mid,h+rise*.47,-6.391,length,.147,14.476,0,-slope)
    p.box(0x565c5f,mid,h+rise*.457,.872,length,.156,.111,0,-slope)
    for(const x of [0,1,2,3]){
      const u=span+side*(x+.5)*span/4
      p.box(0x505454,u,h+rise*(1-(x+.5)/4)-.157,-6.362,.086,.156,14.46)
    }
  }
  const breakAt=8.159
  for(const [from,to,bottom] of [[0,breakAt,4.753],[breakAt,width,4.463]]){
    p.box(roof,(from+to)/2,(h+bottom)/2,-.059,to-from,h-bottom,.164)
    p.box(0xa0a5a6,(from+to)/2,bottom,.017,to-from,.052,.067)
    if(!detail)continue
    const count=Math.round((to-from)/.137)
    for(let j=0;j<count;j++){
      const x=from+(j+.5)*(to-from)/count
      const top=h+rise*(1-Math.abs(x-span)/span)
      p.box(0xb0b7bb,x,(top+bottom)/2,.022,.038,top-bottom,.047)
      p.box(0xf1f1e9,x+.048,(top+bottom)/2,.039,.035,top-bottom,.029)
    }
  }
  p.box(0xbcc1be,span,h+rise+.126,-6.399,.422,.074,14.49)
}

export function warehouse79(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(warehouseFace,driveStart)
  const base=g(...davi.world(warehouseFace,46.571))+.055
  const p=b.at(x,base,z,davi.yaw+pi/2)
  const width=driveStart-bayEnd
  loadingBay(p,width,detail)
  highRoof(p,width,detail)
  painted(p,0,8.173,4.769,0x61626a)
  p.box(0xa72e2a,6.012,2.027,.034,1.78,.542,.064)
  p.letters('J&T EXPRESS',0xfff6e7,6.012,2.03,.079,1.387,.169)
  p.letters('79',0xf2f0dc,2.498,2.079,.022,.223,.181)
  p.box(0xacaeae,.688,1.697,.043,.375,.477,.073)
  p.box(0x474448,.633,1.816,.084,.129,.139,.032)
  p.box(0x483e37,1.598,1.778,.031,.277,.184,.042)
  p.box(0x393939,1.127,.781,.034,.471,.393,.048)
  if(detail){
    for(let j=0;j<5;j++)p.box(0xa4a29a,1.122,.649+j*.069,.064,.445,.018,.018)
    p.box(0xc1c2bf,.479,3.716,.223,.146,.108,.416)
    p.box(0x514f4e,.479,3.719,.446,.084,.071,.049)
    damp(p,.014,2.557,.078,1.218,0x746c60)
  }
  // Roof beyond the loading dock. The low covered end joins the tall
  // bay where the paved yard turns in beside the warehouse.
  const rear=p.at(4.529,0,-19.623)
  rear.add('wall',0x797e7b,0,1.298,0,13.14,6.873,12.236)
  rear.box(0xb4b4b0,0,4.743,0,13.279,.167,12.348,0,0,-.039)
  p.add('wall',0xaaa9a4,-.994,1.499,-12.22,2.054,6.481,3.394)
  p.box(0xc1c0b9,-1.032,4.782,-12.338,2.113,.132,3.759)
  const [a,c]=davi.world(-94.843,58.249)
  car(b.at(a,g(a,c)+.036,c,davi.yaw-.276),0xb4b2a5,false,true)
}

// Steps in the base of the boundary wall are visible on the downhill
// approach. The bare brick stops at the old metal gate by the red wall.
export function loadingWall(b:Batch,g:Ground,detail:boolean){
  const [from,gate,end]=lowerWall
  span(b,g,upper(gate),upper(from),4,(p,w,r)=>{
    p.add('wall',0x865440,0,.862,-.087,w,2.77,.202,0,r)
    p.box(0x977666,0,2.121,-.061,w,.261,.279,0,r)
    p.box(0x60473d,0,1.069,.035,w-.243,1.801,.079,0,r)
    if(!detail)return
    const ribs=Math.round(w/.121)
    for(let i=0;i<ribs;i++)p.box(i%3===1?0x594133:0x925e44,
      w*((i+.5)/ribs-.5),1.097,.084,.061,1.792,.041,0,r)
    p.box(0xc0aa85,0,1.17,.112,.147,.177,.069)
  })
  span(b,g,upper(end),upper(gate),2.901,(p,w,r)=>{
    p.add('brick',0xcf9779,0,.789,-.069,w-.112,2.353,.18,0,r)
    p.box(0x875946,0,1.823,.044,w,.213,.095,0,r)
    p.box(0xb1846a,0,2.069,-.09,w+.053,.178,.246,0,r)
    p.box(0x76716a,-w/2+.088,.921,-.056,.215,2.468,.231)
    if(detail)p.add('rainMarks',0xa37d6e,0,1.549,.134,w,.963,1,0,pi)
  })
  const [x,z]=davi.world(-94.724,39.936)
  streetTree(b.at(x,g(x,z),z),6.741,4.936,751,true,detail)
  // The white return of 51 is visible through the space between
  // the two buildings, with the motorcycles parked inside the yard.
  span(b,g,davi.world(-89.852,63.315),davi.world(-100.867,63.315),4.633,(p,w,r)=>{
    p.add('stucco',0xe4e4de,0,1.764,-.096,w+.011,4.946,.219,0,r)
    p.add('wall',0x616569,0,.419,.036,w+.019,1.218,.056,0,r)
    p.box(0xcacbc6,0,4.242,-.063,w+.061,.132,.347,0,r)
  })
  for(const [i,a] of [-93.147,-94.607].entries()){
    const [u,v]=davi.world(a,62.021)
    motorcycle(b.at(u,g(u,v)+.039,v,davi.yaw+pi/2+.341),i?0x44444c:0xb7352a)
  }
  for(const a of [-92.318,-96.741]){
    const [u,v]=davi.world(a,63.107)
    const box=b.at(u,g(u,v)+2.222,v,davi.yaw)
    box.box(0xd0c7b4,0,0,0,.735,.607,.512)
    box.add('disk',0x636463,0,0,.269,.411,.431,1)
  }
}

function yardGate(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(yardEdge,gateLeft)
  const p=b.at(x,g(x,z)+.091,z,davi.yaw-pi/2)
  const w=gateRight-gateLeft,top=3.012
  p.add('wall',0x8a959a,w*.5,top*.5,-.097,w,top,.113)
  p.box(0x40484b,w-.474,1.047,-.027,.897,2.161,.107)
  p.box(0xebe8da,1.718,1.491,.008,.861,.447,.035)
  p.letters('ALUGA-SE',0x363738,1.718,1.512,.034,.731,.193)
  for(const y of [.038,1.061,2.115,top,3.764])p.box(0x6d6457,w/2,y,-.018,w,.055,.089)
  for(const a of [.057,1.134,2.154,w-.97,w-.057]){
    p.box(0x747872,a,1.51,-.004,.063,3.097,.109)
    p.box(0x736557,a,3.418,-.022,.053,.791,.094)
  }
  wire(p.at(w/2,0,-.058),w-.126,top,.744,0,0x605d52)
  if(!detail)return
  for(let i=0;i<8;i++)p.box(0x6d706d,w-.887+.114*i,1.056,.029,.024,2.06,.035)
  for(let i=0;i<5;i++)p.box(0x717478,w-.477,.28+i*.394,.05,.863,.021,.021)
  for(const a of [.746,2.142])p.box(0xd4d0c7,a,1.016,.026,.429,.234,.031)
  p.box(0x4d443b,1.105,.698,.084,.085,.096,.056)
  p.box(0x7e5941,2.365,1.059,.098,.628,.032,.076)
  damp(p.at(0,0,.042),.071,1.102,.063,.493,0x764a34)
  damp(p.at(0,0,.041),.035,.538,2.172,.653,0x9b6138)
}

export function oliveYard(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-77.408,50.828)
  const p=b.at(x,g(x,z)+.219,z,davi.yaw-pi/2)
  // The two parts of the roof have different depths. A pale return
  // rises behind the boundary just before the palms.
  p.add('wall',0xd5d2c2,7.916,1.057,-11.219,15.243,4.391,22.629)
  p.box(0xc8c5b9,7.934,3.265,-11.625,15.581,.119,23.012)
  p.add('wall',0xf5f1e4,15.157,2.845,-7.177,.197,7.039,14.563)
  p.box(0xb79577,15.178,6.331,-7.178,.279,.133,14.924)
  tiles(p,8.698,3.147,-14.809,12.733,8.647,.716,0xeec49b,detail)
  yardGate(b,g,detail)
  for(const i of [1,2,4]){
    span(b,g,upper(yardFront[i-1]),upper(yardFront[i]),3.839,(q,w,r)=>{
      q.add('wall',0xc8c36d,0,1.541,-.104,w+.021,4.591,.228,0,r)
      q.add('wall',0xbab264,0,.139,.015,w+.019,.542,.046,0,r)
      q.box(0x8d814f,0,3.829,-.127,w+.068,.081,.327,0,r)
      q.box(0xa69661,0,2.911,.009,w,.052,.071,0,r)
      if(detail){
        damp(q.at(0,0,.059),-w/2,w/2,-.218,1.471,0xa49764)
        q.add('rainMarks',0xc7c4a1,0,3.211,.055,w,1.131,1,0,pi)
      }
    })
  }
  for(const c of [gateLeft,gateRight]){
    const [u,v]=davi.world(yardEdge,c)
    b.add('wall',0xbdb577,u,g(u,v)+1.692,v,.279,4.369,.243,davi.yaw)
  }
  const [m,n]=davi.world(-78.271,51.273)
  const meter=b.at(m,g(m,n)+.921,n,davi.yaw-pi/2)
  meter.box(0xd2c298,0,0,0,.259,.39,.11)
  meter.box(0x383933,.016,.091,.067,.095,.121,.048)
  const [s,t]=davi.world(-78.254,61.211)
  b.box(0x444436,s,g(s,t)+.378,t,.438,.302,.176,davi.yaw-pi/2)
}
