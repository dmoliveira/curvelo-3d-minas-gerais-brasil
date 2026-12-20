import {Color} from 'three'
import {pi,random,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import type {Surface} from './city'
import type {Pair} from './places'
import {planting} from './bandstandGarden'
import {featherPalm} from './civicGarden'
import {friar} from './friar'
import {island,border,centreExits,crossPath,centenary,santo,gardenPalms} from './centenaryPlan'
import {felicioStripes} from './raised'
import {crossing} from './travessia'
import {signal} from './domPedroStreet'

// The stone has a pale, almost white finish over the warm veining.
const marble=new Color(1.81,2.233,2.663),cream=new Color(2.126,2.58,3.162)
const white=0xfffbef,grey=0x948d81,ink=0x35312a,steel=0x959692
const sides=[-1,1]
const cm=(ps:Pair[])=>ps.map(([x,z]):Pair=>[100*x,100*z])

function statue(b:Batch,close:boolean){
  const {width:w,depth:d}=santo
  b.add('shade',0x443e2a,0,.008,0,w*1.86,1,d*1.78)
  b.add('marble',marble,0,1.163,0,w,2.337,d)
  b.add('marble',0xdcc8aa,0,.045,0,w+.01,.137,d+.01)
  b.box(grey,0,2.326,0,w+.039,.029,d+.044)
  b.add('marble',cream,0,2.391,0,w+.057,.123,d+.075)
  b.add('marble',cream,0,2.519,0,w+.26,.14,d+.255)
  const plate=b.at(0,1.677,d/2+.012)
  plate.box(0x706f69,0,0,0,.711,.881,.031)
  plate.box(0xbeb6a7,0,0,.019,.676,.853,.019)
  if(close){
    // The crest and line breaks are discernible, the wording is not.
    plate.add('ring',0x6e685d,0,.338,.037,.119,.1,.873)
    plate.add('gable',0x8b7e66,0,.335,.041,.087,.074,.014,0,pi)
    const widths=[.256,0,.342,.492,.421,.519,.337,.416,.364,.489,.525,.57,.297,0,
      .231,.156,.207,.219,.123,.208,.193,.145,.221,0,.457,.551]
    widths.forEach((w,j)=>{
      if(w)plate.box(0x79756e,0,.267-j*.026,.034,w,.01,.008)
    })
    const basket=b.at(-.47,2.588,.474)
    basket.add('trunk',0x604631,0,.098,0,.214,.201,.215,0,pi)
    for(let j=0;j<6;j++)basket.add('ring',0x815946,0,.023+j*.032,0,.141+j*.016,.141+j*.016,1,0,0,pi/2)
    basket.add('tuft',0x677738,0,.188,0,.278,.233,.263)
    for(let i=0;i<14;i++){
      const a=i*2.4
      basket.add('produce',i%2?0xeb9d83:0xc66866,.127*Math.sin(a),.32+.044*Math.sin(i*1.16),.126*Math.cos(a),.073,.083,.074)
    }
    basket.add('arch',0x4d3927,0,.168,0,.187,.49,.231,-pi/3)
    for(const sign of sides)for(const y of [-.379,.379])
      plate.add('ball',0x716852,sign*.308,y,.035,.029,.029,.013)
  }
  friar(b.at(0,2.589,0),close)
}

function pillar(b:Batch,close:boolean){
  const {width:w,depth:d}=centenary
  b.add('shade',0x494236,0,.012,0,1.867,1,1.16)
  b.add('marble',0x716e69,0,.075,0,w+.306,.159,d+.219)
  b.box(0x817261,0,1.394,0,w-.007,2.486,d-.009)
  for(let i=0;i<3;i++)b.add('marble',i===0?marble:cream,0,.57+i*.828,0,w,.815,d)
  const front=b.at(0,0,d/2+.009)
  front.letters('1875',ink,-.234,1.934,.002,.271,.149)
  front.letters('1975',ink,-.234,1.496,.002,.271,.149)
  front.letters('CURVELO',ink,-.04,1.344,.002,.691,.207)
  front.letters('CEM ANOS',ink,-.012,1.179,.002,.749,.207)
  front.letters('DE CIDADE',ink,.008,1.012,.002,.775,.207)
  front.box(0xccbda7,-.031,.436,.001,.496,.319,.013)
  if(close)for(let j=0;j<2;j++){
    for(let i=0;i<9;i++)
      front.box(0x756958,-.341+.055*i,.866-.092*j,.003,.036,.037,.013)
  }
}

function paths(b:Batch,ground:Ground,walk:Surface,plaza:Surface,lawn:Surface){
  walk.patch(cm(island),ground,.052,1.126)
  lawn.patch(cm(border),ground,.094,1.035)
  for(const rim of [island,border])for(const [i,[x,z]] of rim.entries()){
    const [u,v]=rim[(i+1)%rim.length],l=Math.hypot(u-x,v-z)
    const n=Math.ceil(l/1.038),yaw=Math.atan2(z-v,u-x)
    for(let j=0;j<n;j++){
      const a=x+(u-x)*(j+.5)/n,c=z+(v-z)*(j+.5)/n
      if(rim===island&&a<150.11&&c> -210.804&&c< -208.68)continue
      if(rim===border&&[...centreExits,crossPath[0],crossPath.at(-1)!].some(([x,z])=>Math.hypot(a-x,c-z)<.827))continue
      b.box(j%3===0?0xd2bfa1:0xbcb4a4,a,ground(a,c)+.058,c,l/n-.009,.136,.101,yaw,
        Math.atan2(ground(u,v)-ground(x,z),l))
    }
  }
  const {at:[x,z],radius:r}=centenary,circle:Pair[]=[]
  for(let i=0;i<48;i++){
    const a=pi*i/24
    circle.push([x+r*Math.cos(a),z+r*Math.sin(a)])
  }
  plaza.patch(cm(circle),ground,.127,.914)
  for(const [u,v] of centreExits){
    const dx=u-x,dz=v-z,dist=Math.hypot(dx,dz),yaw=Math.atan2(-dz,dx)
    const length=(dist-r+.112)/4
    for(let i=0;i<4;i++){
      const t=(r-.011+length*(i+.5))/dist
      walk.grid(x+dx*t,z+dz*t,length-.068,.907,yaw,.118,ground,.619)
    }
  }
  for(let i=1;i<crossPath.length;i++){
    const [a,c]=crossPath[i-1],[u,v]=crossPath[i]
    plaza.grid((a+u)/2,(c+v)/2,Math.hypot(a-u,c-v)+.163,1.03,Math.atan2(c-v,u-a),.125+i*.003,ground,.758)
  }
}

function flowers(b:Batch,close:boolean){
  const rng=random(1936)
  for(let j=0;j<11;j++){
    const tree=b.at(0,0,0,j*2.4)
    const y=3.926+rng()*.912,r=.692+(4.876-y)*.779
    const stem=r*.352,branch=(r-stem)/2
    tree.add('trunk',j%2?0x674d37:0x83624c,stem/2,y*.229,0,.122,y*.459+.027,.121,0,-Math.atan2(stem,y*.458))
    tree.add('trunk',0x694b31,stem+branch,y*.729,0,.068,Math.hypot(2*branch,y*.542),.068,0,-Math.atan2(2*branch,y*.542))
    for(let k=0;k<3;k++){
      tree.add('leaf',k===1?0x889946:0x647f35,r,y-.334,0,1.361,1.419,1,k*pi/3)
      tree.add('leaf',0x637a2e,r*.79,y-.932,0,.842,1.279,1,k*pi/3)
    }
    for(let i=0;i<(close?10:4);i++){
      const a=i*2.4,u=r+.548*Math.cos(a),v=.574*Math.sin(a)
      const h=y-.521+rng()*.774
      tree.add('blade',i%3?0xfff7db:0xf6ebc0,u,h,v,.235,.194,.201,a)
      if(close){
        tree.add('produce',white,u+.053,h+.052,v,.129,.119,.121)
        tree.add('produce',0xe4b449,u+.084,h+.078,v,.068,.063,.067)
      }
    }
  }
}

function beds(b:Batch,walls:Walls,ground:Ground,close:boolean){
  for(const [x,z,h,r] of gardenPalms){
    const root=b.at(x,ground(x,z)+.094,z,x*1.163)
    featherPalm(root,h,r)
    root.add('shade',0x423a28,0,.014,0,2.32,1,2.36)
    for(let i=0;i<7;i++){
      const plant=root.at(0,0,0,i*2.4)
      plant.add('tuft',i%2?0x87913a:0x9da93f,.646,0,0,1.176,1.194,1.136)
      if(!close)continue
      for(let j=0;j<4;j++)plant.add('post',0x806747,0,.132+h*(i*4+j)/34,0,
        .39-.14*(i*4+j)/34,.016,.39-.14*(i*4+j)/34)
    }
    for(let i=0;i<3;i++){
      const bunch=root.at(0,h-.484,0,i*2.09)
      bunch.add('ball',0xbd8230,.319,-.086,0,.396,.659,.321,0,.216)
      if(close)for(let j=0;j<19;j++){
        bunch.add('produce',j%2?0xd6982d:0xb56a2a,.298+.172*Math.sin(j*2.39),.159-j*.026,.127*Math.cos(j*2.39),.115,.104,.096)
      }
    }
    walls.add(x,z,.316,.316)
  }
  const at=(x:number,z:number)=>b.at(x,ground(x,z)+.095,z)
  const [x,z]=santo.at
  flowers(at(x-.4,z-3.258),close)
  walls.add(x-.4,z-3.258,.361,.361)
  for(const dx of [-2.119,1.667]){
    const hedge=at(x+dx,z-1.57)
    hedge.add('tuft',0x5b743b,0,.038,0,1.186,.518,1.093)
    hedge.add('trunk',0x60412b,0,.495,0,.171,1.091,.165)
    for(let i=0;i<7;i++){
      hedge.add('leaf',i%2?0x587832:0x769236,0,1.147,0,1.785,1.019,1,i*pi/7)
      hedge.add('leaf',0x3e5c29,0,.88,0,1.429,.87,1,i*pi/7)
    }
    walls.add(x+dx,z-1.57,.35,.364)
  }
  const strelitzia=at(x-2.05,z+.179)
  for(let i=0;i<19;i++){
    const fan=strelitzia.at(0,0,0,i*2.4),pitch=.146+.748*(i%4)/3
    fan.add('post',0x426032,.423*Math.sin(pitch),.423*Math.cos(pitch),0,.027,.853,.029,0,-pitch)
    fan.add('blade',i%2?0x3c6953:0x4b8064,1.053*Math.sin(pitch),1.053*Math.cos(pitch),0,.105,.951,.327,0,-pitch)
    if(i%3===0){
      fan.add('blade',0xcc5526,.566,1.398,0,.376,.097,.092,0,.118)
      fan.add('blade',0xf89924,.592,1.483,0,.084,.229,.106,0,-.335)
      fan.add('post',0x667f42,.214,.694,0,.033,1.483,.027,0,-.303)
    }
  }
  if(!close)return
  planting(b,ground,x+.79,z+.683,x+1.273,z-.614,0xf18596)
  planting(b,ground,153.562,-247.795,168.857,-247.815)
  for(const [a,c,u,v] of [[153.882,-241.913,157.274,-240.602],[157.274,-240.602,165.664,-240.086],
    [153.936,-228.804,160.856,-227.235],[154.091,-225.529,159.522,-224.321]])
    planting(b,ground,a,c,u,v,0xfff4df)
}

function wayfinding(mast:Batch){
  mast.add('post',steel,0,2.103,0,.102,4.27,.102)
  mast.add('post',steel,.633,4.702,0,.102,1.623,.102,0,-.913)
  mast.add('post',steel,2.977,5.184,0,.101,3.549,.101,0,pi/2)
  const sign=mast.at(3.256,5.19,.099)
  sign.box(steel,0,0,0,2.759,1.337,.084)
  sign.box(white,0,0,.046,2.734,1.301,.018)
  sign.box(0x1f8757,0,.316,.062,2.695,.629,.018)
  for(const s of sides){
    sign.box(0x2045a4,0,-.322+s*.161,.063,2.695,.297,.019)
    const icon=sign.at(-s*.986,-.322+s*.159,.076)
    icon.box(white,0,0,0,.184,.177,.021)
    icon.box(0xc02938,0,0,.014,.045,.138,.016)
    icon.box(0xc02938,0,0,.014,.137,.046,.017)
  }
  for(const [x,y,a] of [[1.176,.331,0],[1.196,-.487,0],[-1.215,-.155,pi/2]]){
    sign.box(white,x,y,.08,.151,.042,.019,0,a)
    sign.add('gable',white,x+.043*Math.cos(a),y+.043*Math.sin(a),.092,.167,.098,.013,0,a-pi/2)
  }
  sign.letters('Tibira',white,.765,.458,.092,.585,.233)
  sign.letters('Vila Nova',white,.597,.213,.092,.919,.225)
  sign.letters('Hosp. Santo Antônio',white,.123,-.158,.092,2.028,.214)
  sign.letters('Pronto Atend. Mun.',white,-.127,-.486,.092,1.972,.214)
}

// A bent steel mast carrying three horizontal signal heads. Local +X
// reaches across the carriageway, +Z faces approaching traffic.
export function overhead(mast:Batch,side=1){
  const dark=0x242a2b
  mast.add('post',steel,0,2.457,0,.146,4.945,.146)
  for(let j=0;j<7;j++){
    const a=(j+.5)*pi/14
    mast.add('post',steel,side*.811*(1-Math.cos(a)),4.923+.811*Math.sin(a),0,.134,.204,.134,0,-side*a)
  }
  mast.add('post',steel,side*2.512,5.732,0,.133,3.421,.133,0,pi/2)
  const light=mast.at(side*3.738,5.661,.087)
  light.box(dark,0,0,0,1.363,.503,.279)
  light.box(0xd7dacc,0,0,.152,1.31,.46,.026)
  light.box(dark,0,0,.172,1.274,.419,.029)
  for(const [i,color] of [0x692e2d,0x694934,0x65cf92].entries()){
    const x=.413*(i-1)
    light.add('disk',color,x,0,.201,.317,.317,1)
    light.box(dark,x,.166,.26,.37,.021,.174)
  }
}

export function centenaryGarden(b:Batch,walls:Walls,ground:Ground,walk:Surface,plaza:Surface,lawn:Surface,close:boolean){
  paths(b,ground,walk,plaza,lawn)
  for(const site of [santo,centenary]){
    const {at:[x,z],yaw,width:w,depth:d}=site
    const base=b.at(x,ground(x,z)+(site===santo?.094:.127),z,yaw)
    if(site===santo)statue(base,close)
    else pillar(base,close)
    walls.add(x,z,w+(site===santo?0:.306),d+(site===santo?0:.219),yaw)
  }
  beds(b,walls,ground,close)
  for(const stripe of felicioStripes)crossing(b,ground,stripe,true)
  for(const [x,z,a,draw] of [
    [150.854,-208.278,pi-.072,overhead],[159.918,-219.818,-.364,wayfinding],
    [150.586,-211.135,-pi/2-.073,signal],[143.621,-211.527,pi/2-.068,signal]
  ] as const){
    draw(b.at(x,ground(x,z),z,a))
    walls.add(x,z,.154,.154)
  }
}
