import {Matrix4} from 'three'
import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {felicioParking,pharmacyCurb,southCurb,wedgeNorth,wedgeSouth} from './felicioPlan'
import {markings,powerLine} from './pedroStreet'
import {signal} from './domPedroStreet'
import {bicycle} from './squareLane'
import {car,motorcycle,pickup,van} from './motor'
import {overhead} from './centenary'

const pi=Math.PI,sides=[-1,1],white=0xf6f5ec,steel=0x939696,ink=0x343331
const red=0xbc3439,blue=0x1d408f,yellow=0xeeba45,coal=0x25252a
const cm=(points:Pair[])=>points.map(([x,z]):Pair=>[100*x,100*z])

// South curb in front of the butcher and the hotel, then the bend
// onto the two halves of Dom Pedro II. Leave cuts for both crossings.
const turn:Pair[]=[]
for(let i=0;i<=12;i++){
  const a=i*pi/24
  turn.push([138.13+4.639*Math.sin(a),southCurb(138.13)+4.639*(1-Math.cos(a))])
}
const edge:Pair[]=[[70.524,-199.724],[74.417,southCurb(74.417)],[112.158,southCurb(112.158)],
  ...turn,[pharmacyCurb(-181.46),-181.46],[pharmacyCurb(-170.774),-170.774]]
export function felicioWalk(x:number,z:number){
  if(x<70.46||x>159.357||z< -203.883||z> -170.443)return false
  if(x<136.413)return z< -191.331
  if(x<145.79)return x>pharmacyCurb(z)-4.86
  return z< -186.135&&x<158.471
}

export const felicioTrees=[
  [89.905,-195.648,3.166,2.108],[111.712,-195.824,4.916,4.226],
  [141.802,-186.199,6.425,5.792],[139.677,-176.789,6.52,5.49],[137.416,-171.264,5.86,4.883]
] as const

function paving(b:Batch,ground:Ground,road:Surface,walk:Surface){
  walk.patch(cm([...edge,[134.794,-170.474],[139.48,-182.064],
    [139.947,-191.053],[137.552,-193.427],[110.196,-193.079],[70.502,-192.609]]),ground,.062,1.197)
  road.patch(cm([[70.524,-201.884],...edge,[144.19,-170.795],[146.584,-181.457],
    [147.687,-202.282]]),ground,.019,1.04)
  // Fill between the road axes in the triangle before the divided avenue.
  road.patch(cm([[146.23,-181.529],[147.258,-201.924],[157.316,-201.751],
    [157.809,-191.559],[157.115,-189.317],[151.81,-186.376]]),ground,.017,1.305)
  walk.patch(cm([[157.806,-191.553],[157.159,-189.377],[161.953,-187.859],
    [162.966,-189.936]]),ground,.059,.967)
  const paint=markings(b,ground)
  for(let i=1;i<edge.length;i++){
    const [x,z]=edge[i-1],[u,v]=edge[i]
    const len=Math.hypot(u-x,v-z),n=Math.ceil(len/1.135),step=len/n,yaw=Math.atan2(u-x,v-z)
    for(let k=0;k<n;k++){
      const dx=(u-x)/n,dz=(v-z)/n,a=x+(k+.5)*dx,c=z+(k+.5)*dz
      if(c< -194.829&&a>139.07&&a<140.915||a>142.052&&c> -193.756&&c< -191.553)continue
      const y=ground(a-dx/2,c-dz/2),h=ground(a+dx/2,c+dz/2),angle=Math.atan2(y-h,step)
      const slab=b.at(a,(y+h)/2,c,yaw)
      slab.box(k%3?0xbfb5a7:0xada79c,0,.024,0,.173,.179,step-.009,0,0,angle)
      slab.box(0x716f6c,.208,.028,0,.249,.022,step-.005,0,0,angle)
    }
  }
  // The yellow line swings out around the traffic island. The
  // dashed bay on the perpendicular street ends at the last board.
  for(const x of [78.274,84.388,90.498,96.621,102.751,108.884,115.007,121.12,127.244])
    paint(x,southCurb(x)-2.616,x+3.044,southCurb(x+3.044)-2.616,.109,white,.046)
  paint(132.618,southCurb(132.618)-2.616,132.631,southCurb(132.631)-.176,.108,white,.043)
  paint(145.794,-179.5,149.071,-187.809,.152,yellow)
  paint(145.665,-179.613,149.223,-193.266,.142,yellow)
  for(let k=1;k<=7;k++){
    const x=145.831+k*.419,z=-179.65-1.101*k
    paint(x,z,x-k*.127,z-.068*k,.158,yellow)
  }
  paint(149.223,-193.266,149.365,-198.182,.133,yellow)
  paint(150.484,-193.237,152.217,-197.663,.136,yellow)
  paint(146.584,-181.499,142.157,-171.154,.135,yellow)
  paint(146.339,-181.608,141.912,-171.261,.126,yellow)
  paint(150.896,-187.498,155.493,-185.74,.345,white)
  for(const ring of [wedgeNorth,wedgeSouth]){
    walk.patch(cm(ring),ground,.113,.477)
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[a,c]=ring[(i+1)%ring.length]
      const dx=a-x,dz=c-z,l=Math.hypot(dx,dz)
      const y=ground(x,z),h=ground(a,c)
      b.box(white,(x+a)/2,(y+h)/2+.086,(z+c)/2,.131,.166,l+.031,
        Math.atan2(dx,dz),0,Math.atan2(y-h,l))
    }
  }
  for(const [x,z,yaw] of [[88.373,-196.357,.013],[113.176,-196.621,.013],[142.967,-189.66,-1.612]]){
    const grate=b.at(x,ground(x,z),z,yaw)
    grate.box(ink,0,.037,0,.802,.034,.341)
    for(let j=-5;j<=5;j++)grate.box(steel,.069*j,.064,0,.028,.018,.319)
  }
}

function keepRight(b:Batch,a:number){
  b.add('disk',white,0,0,0,.619,.619,1)
  b.add('ring',red,0,0,.021,.627,.627,.48)
  const icon=b.at(0,0,.043)
  icon.transform.multiply(new Matrix4().makeRotationZ(a))
  icon.box(ink,0,-.039,0,.088,.273,.031)
  icon.add('gable',ink,0,.116,.018,.226,.173,.036)
}

function mast(b:Batch,side:number){
  overhead(b,side)
  const box=b.at(3.738*side+.93,5.67,.141)
  box.add('body',steel,0,0,0,.689,.779,.221)
  box.box(ink,0,0,.123,.589,.653,.068)
  box.box(coal,0,0,.171,.486,.558,.032)
  b.box(ink,0,2.863,.132,.339,1.049,.216)
  for(let j=-1;j<=1;j++){
    b.add('disk',j<0?0x53c57e:j?0x683934:0x665030,0,2.857+j*.325,.258,.248,.248,1)
    b.box(ink,0,2.999+j*.325,.302,.287,.027,.158)
  }
  if(side===1)keepRight(b.at(3.061,5.124,.143),0)
}

export function poleSign(b:Batch){
  b.add('disk',white,0,0,0,.643,.643,1)
  b.add('ring',red,0,0,.014,.635,.635,.289)
  b.letters('E',ink,0,-.006,.036,.245,.389)
  b.box(red,0,0,.043,.581,.067,.012,0,-.873)
}

export function curvedLamp(b:Batch){
  for(let j=0;j<11;j++){
    const a=(j+.5)*pi/22
    b.add('post',steel,1.972*(1-Math.cos(a)),6.133+1.972*Math.sin(a),0,.061,.289,.061,0,-a)
  }
  b.add('body',steel,2.276,8.097,0,.732,.123,.293)
  b.add('light',white,2.333,8.036,0,.534,.038,.216)
}

function directions(b:Batch){
  b.add('post',steel,0,1.819,0,.062,3.677,.062)
  const face=b.at(0,3.231,.087)
  face.box(steel,0,0,0,2.179,1.119,.065)
  face.box(white,0,0,.043,2.143,1.073,.029)
  face.box(blue,0,0,.063,2.109,1.039,.021)
  for(const [i,text] of (['RECEITA FEDERAL','POLÍCIA MILITAR','CORPO DE BOMBEIROS'] as const).entries()){
    const row=face.at(0,.352-i*.352,.065)
    row.letters(text,white,-.173,0,.023,1.642,.243)
    if(i!==1)continue
    row.box(white,.833,0,.029,.166,.038,.023)
    row.add('gable',white,.926,0,.039,.179,.139,.013,0,-pi/2)
  }
}

function boards(b:Batch){
  for(const side of sides){
    const panel=b.at(0,.705,0,side>0?0:pi)
    panel.transform.multiply(new Matrix4().makeRotationX(-.142))
    panel.box(coal,0,0,.106,.547,1.202,.061)
    panel.box(0xbd332d,0,.481,.14,.508,.141,.019)
    panel.letters('MEGA BEEF',white,0,.49,.154,.467,.101)
    for(const s of sides)panel.box(ink,.254*s,-.049,.091,.039,1.321,.048)
    for(let j=0;j<7;j++){
      const y=.322-j*.122
      for(let k=0;k<7;k++)panel.box(j%3?white:yellow,-.198+k*.043,y,.142,
        .021,.02+.034*(.5+.5*Math.sin(5*j+3*k)),.019,0,k%2?.122:-.265)
      panel.box(0xf2bd54,.151,y,.146,.119,.04,.016)
    }
  }
}

function fixtures(b:Batch,walls:Walls,ground:Ground){
  const at=(x:number,z:number,yaw=0,w=.113,d=w)=>{
    walls.add(x,z,w,d,yaw)
    return b.at(x,ground(x,z)+.066,z,yaw)
  }
  powerLine(b,walls,ground,[
    [105.098,-209.52,pi/2],[137.096,-209.641,pi/2],[160.293,-196.523,-.306],
    [102.669,-195.88,pi/2],[137.499,-196.069,pi/2],[141.865,-181.719,-.332],
    [136.859,-170.956,-.391],[77.94,-195.486,pi/2]],
    [[3,0,true],[3,4],[4,1,true],[4,2,true],[4,5],[5,6],[3,7]],3)
  for(const [x,z] of [[102.669,-195.88],[137.499,-196.069]]){
    const pole=b.at(x,ground(x,z),z,pi/2)
    curvedLamp(pole)
    for(const i of sides)pole.add('ring',ink,0,6.019+i*.115,.188,.653,.747,.854,0,0,.467)
  }
  const drain=b.at(141.865,ground(141.865,-181.719),-181.719,1.67)
  drain.add('post',blue,-.151,2.446,.149,.076,4.931,.076)
  poleSign(drain.at(0,2.284,.186,1.163))
  poleSign(b.at(136.859,ground(136.859,-170.956)+2.41,-170.956,2.27).at(0,0,.205))
  mast(at(149.905,-194.21,-.287,.172),1)
  mast(at(138.309,-195.997,-pi/2+.011,.172),-1)
  const tip=at(149.589,-190.251,-.303,.083)
  tip.add('post',steel,0,.779,0,.071,1.539,.071)
  keepRight(tip.at(0,1.496,.063),-2.331)
  tip.add('post',steel,0,1.496,-.032,.631,.064,.631,0,0,pi/2)
  signal(at(142.032,-194.267,1.404,.109))
  signal(at(158.424,-191.936,-1.798,.109))
  directions(at(141.948,-191.341,2.829,.083))
  poleSign(b.at(137.499,ground(137.499,-196.069)+2.602,-196.069,-pi/2).at(0,0,.222))
  const arrow=b.at(137.499,ground(137.499,-196.069)+3.282,-196.069,-pi/2).at(0,0,.216)
  keepRight(arrow,0)
  arrow.box(ink,.061,-.074,.044,.127,.065,.031,0,.398)
  arrow.add('gable',ink,.159,-.054,.055,.126,.109,.023,0,-pi/2)

  for(const x of [113.125,120.762,125.471,129.599])boards(at(x,southCurb(x)+.431,-2.582,.553,.416))
  const offer=at(141.632,-191.138,2.875,.489,.347)
  offer.box(ink,0,.611,0,.49,1.063,.031,0,0,-.14)
  offer.box(0xafd95b,0,.941,-.042,.46,.114,.041,0,0,-.14)
  offer.letters('OFERTA',white,0,.759,.026,.425,.151)
  for(const s of sides)offer.box(ink,s*.213,.538,-.122,.046,1.15,.036,0,0,.139)
  const box=at(110.358,southCurb(110.358)+.54,.101,.997,.482)
  for(const s of sides){
    box.box(steel,s*.444,.588,0,.056,1.067,.052)
    for(let i=0;i<5;i++)box.box(ink,0,.673+i*.104,s*.221,.958,.027,.034)
    for(let j=-5;j<=5;j++)box.box(ink,j*.089,.864,s*.224,.021,.446,.031)
  }
  box.box(ink,0,.657,0,.955,.062,.492)
  const parking=at(109.522,southCurb(109.522)+.389,-1.815,.076)
  parking.add('post',steel,0,1.252,0,.068,2.54,.068)
  parking.box(white,0,2.519,0,.585,.918,.049)
  poleSign(parking.at(0,2.701,.041))
  parking.letters('CARGA E',coal,0,2.224,.031,.473,.113)
  parking.letters('DESCARGA',coal,0,2.125,.032,.534,.117)

  const rack=at(132.949,southCurb(132.949)+.128,.01,3.349,.185)
  rack.box(steel,0,.218,0,3.331,.053,.083)
  for(let i=-3;i<=3;i++)rack.add('ring',steel,i*.473,.225,0,.498,.459,.611,pi/2)
  for(const [j,x] of [131.504,132.237,132.954,133.641,134.412].entries()){
    const bike=at(x,southCurb(x)+.726,j%2?-2.679:.474,.481,1.722)
    bicycle(bike,[coal,0x6d8482,blue,red,ink][j])
  }
  const stand=at(141.864,-187.952,1.083,.083)
  stand.add('post',steel,0,1.224,0,.066,2.476,.073,0,-.089)
  poleSign(stand.at(.209,2.435,.06))
  bicycle(at(141.704,-187.971,3.078,.546,1.74),ink)
}

function parking(b:Batch,walls:Walls,ground:Ground){
  for(const {kind,x,z,yaw,width,depth} of felicioParking){
    const at=b.at(x,ground(x,z)+.032,z,yaw)
    const dx=Math.sin(yaw)*depth/2,dz=Math.cos(yaw)*depth/2
    at.transform.multiply(new Matrix4().makeRotationX(Math.atan2(ground(x-dx,z-dz)-ground(x+dx,z+dz),depth)))
    if(kind==='pickup')pickup(at,0xb7bab7)
    else if(kind==='van')van(at,white,false)
    else if(kind==='hatch')car(at,0xdfded6,false)
    else{
      motorcycle(at,0x9d2e33)
      at.add('body',ink,0,1.073,-.597,.553,.421,.477)
    }
    at.add('shade',coal,0,.019,0,width+.276,1,depth+.467)
    walls.add(x,z,width,depth,yaw)
  }
}

export function felicioStreet(b:Batch,walls:Walls,ground:Ground,road:Surface,walk:Surface){
  paving(b,ground,road,walk)
  fixtures(b,walls,ground)
  parking(b,walls,ground)
}
