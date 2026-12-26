import {clippedTree} from './aerialRoots'
import {basilicaFrame as f,streetFrame} from './placement'
import {ivyGate,fenceJK,northHump,treesAt123,rackAt123} from './jkPlan'
import {pi,random,type Batch} from './kit'
import type {Ground} from './landmarks'

const pink=0xeec2ad,blush=0xffd6c0,mango=0xe69d6b,blue=0x366b9c
const ivory=0xfffbef,linen=0xe8e1ce,slate=0x514c49,steel=0x93948f,ash=0xb7b3ac
const sides=[-1,1]

function meter(p:Batch){
  p.box(steel,0,0,.043,.293,.444,.087)
  p.box(ash,0,.006,.089,.238,.389,.012)
  p.box(0x3d3b36,0,.103,.103,.117,.092,.021)
  for(let j=0;j<4;j++)p.box(steel,0,-.051-j*.026,.104,.123,.01,.012)
}

function shutter(p:Batch,w:number,h:number,c:number,close:boolean){
  p.add('wall',slate,0,h/2,.032,w+.126,h+.089,.091)
  p.add('wall',c,0,h/2,.099,w,h,.064)
  if(close)for(let y=.077;y<h;y+=.091){
    p.box(steel,0,y,.132,w,.016,.029)
    p.box(c,0,y-.018,.144,w,.017,.026)
  }
  for(const s of sides)p.box(steel,s*w/2,h/2,.164,.033,h,.026)
  p.box(slate,0,.021,.152,w+.1,.042,.041)
}

function lowShops(p:Batch,w:number,close:boolean){
  p.add('wall',0xedb8b1,0,1.528,-8.847,w,4.758,17.73)
  p.box(0x9a876e,0,3.872,-8.786,w+.042,.144,17.79)
  const q=p.at(-w/2,0,0)
  // Pale pink return, rolled-down fabric, dark glass, blue rolling door.
  const glass=q.at(3.247,.154,.026)
  meter(q.at(1.306,1.48,.021))
  glass.add('window',0x493f42,0,1.289,.041,2.97,2.578,.059)
  for(const x of [-1.5,-.488,.494,1.5])glass.box(slate,x,1.295,.093,.061,2.593,.082)
  for(let i=0;i<5;i++)glass.box(slate,0,.034+i*.641,.101,3.02,.035,.048)
  glass.box(linen,-.273,1.677,.118,.212,.286,.015)
  glass.box(0x9c887a,0,.034,.125,3.077,.095,.214)
  const blind=glass.at(0,2.599,.811)
  blind.add('wall',linen,0,.251,0,3.611,.911,.069,0,0,-.164)
  blind.box(0x80766b,0,-.217,.077,3.637,.056,.062)
  if(close)for(let k=-7;k<=7;k++){
    const x=k*.222
    blind.box(0xcabea4,x,.327,0,.016,.467+.24*Math.cos(k),.076,0,.141*k,-.162)
  }
  const r=q.at(7.141,0,.035)
  r.add('wall',blue,0,1.418,0,w-4.76,3.63,.148)
  r.letters('117',linen,-2.186,1.849,.087,.293,.17)
  meter(r.at(2.104,1.169,.073))
  shutter(r.at(-.061,.147,.075),3.709,2.237,0xdad2b8,close)
  r.box(0x3d6482,-.053,2.878,.137,3.917,.806,.118)
  r.box(0x32576c,-.029,2.498,.206,4.212,.072,.049)
  // One dark fascia wraps the shared projection above both doors.
  p.add('wall',0x464957,0,3.866,.359,w+.067,1.004,1.267)
  p.box(0x333b43,0,3.356,.41,w+.111,.079,1.178)
  p.box(0x7a736d,0,4.387,.351,w+.147,.057,1.353)
}

function lattice(p:Batch,w:number,h:number,grille:boolean,close:boolean){
  p.box(0x3a312d,0,h/2,.016,w,h,.056)
  if(!grille)p.add('wall',ash,0,h*.437,.054,w-.068,h*.867,.053)
  const n=Math.round(w/.131)
  if(close)for(let i=1;i<n;i++)
    p.box(grille?0x706965:0x736c65,w*(i/n-.5),h/2,.119,.026,h,.044)
  if(grille)p.box(slate,0,h/2,.103,w,.022,.032)
  else p.box(steel,0,h*.879,.11,w,.04,.056)
}

function workshop(p:Batch,close:boolean){
  // A separate business bay with a grey blade awning. The apartment
  // gate and roller shutter to the right both remain private.
  const end=1.374
  p.box(0x7d6557,0,1.303,-3.448,2*end,2.682,.155)
  p.add('azulejo',0xcaad86,0,.028,-1.648,2*end,.117,3.568)
  for(const s of sides)p.add('wall',0xe0d2c2,s*end,1.319,-1.716,.126,2.673,3.577)
  p.box(ivory,-.624,.438,-2.105,1.223,.739,.652)
  p.box(slate,-.624,.823,-2.105,1.245,.073,.686)
  for(const s of sides)p.box(steel,-.624+s*.54,1.035,-2.105,.105,.401,.397)
  p.box(0x534339,-.624,1.225,-2.132,1.174,.158,.432)
  p.box(slate,.694,.274,-2.631,.676,.476,.609)
  p.add('post',0xc44235,1.263,1.271,-1.34,.181,.466,.182)
  p.box(slate,1.257,1.514,-1.334,.118,.063,.18)
  p.box(0x454244,0,2.404,.703,3.01,.068,1.607,0,0,.157)
  if(close)for(let i=-9;i<=9;i++)p.box(steel,i*.157,2.445,.691,.021,.025,1.601,0,0,.157)
  p.box(steel,0,2.293,1.469,3.023,.051,.068)
  const sign=p.at(-.861,2.929,.798)
  // Compress the print vertically to clear both the awning and soffit.
  sign.transform.elements[5]*=.874
  platesPanel(sign)
}

export function platesPanel(sign:Batch){
  sign.box(0x332e2c,0,0,0,1.296,1.038,.088)
  sign.box(linen,0,-.307,.052,1.251,.389,.031)
  sign.letters('ESTAMPADORA',ivory,0,.394,.054,.978,.138)
  sign.letters('DE PLACAS',ivory,0,.191,.054,.827,.145)
  sign.letters('VEICULARES',ivory,0,.012,.054,.877,.144)
  sign.letters('CREDENCIADA',0xaa443b,0,-.223,.079,.937,.135)
  sign.letters('PELO DETRAN-MG',0xaa443b,0,-.397,.079,1.084,.122)
}

function endWindow(p:Batch,close:boolean){
  p.add('window',0x554e4f,0,0,.027,1.599,1.312,.067)
  p.box(steel,0,0,.093,.047,1.31,.048)
  p.box(0x91857a,0,-.697,.122,1.692,.076,.28)
  if(close)for(let i=-7;i<=7;i++)p.box(ash,i*.106,0,.162,.021,1.303,.022)
}

function balcony(b:Batch,y:number,first:boolean,close:boolean){
  const p=b.at(0,y,.622),bow=(x:number)=>.446*(1-x*x/9)
  // Twelve chords across the street face avoid the harsh square cut
  // at the ends of the shallow bow. Each half has its own lintel and door.
  p.box(linen,0,.05,-.782,5.97,.138,1.416)
  for(let j=0;j<12;j++){
    const u=-3+j*.5,v=u+.5,a=bow(u),c=bow(v)
    const w=Math.hypot(.5,c-a),r=p.at(u+.25,0,(a+c)/2,Math.atan2(a-c,.5))
    r.add('wall',pink,0,.051,-.194,w+.012,.958,.413)
    r.box(linen,0,.538,-.033,w+.019,.053,.196)
    for(const h of [.588,.802,1.075])r.box(0xddd8c5,0,h,0,w+.006,.04,.049)
    if(j%2===0)r.box(ash,-.25,.784,0,.039,.574,.039)
    if(!first||!close||j===0||j===11)continue
    const col=[0x353544,0x424e70,0xaeac9b,0x657da2,0x2d3744,0x727b92,0x77816d,0xc6c0b2,0x566278,0x28364c,0xe3a443][j]
    r.add('wall',col,0,.944,.037,.483,.205+.077*Math.sin(j*17),.06,0,.094*Math.sin(j*8))
    for(let k=-1;k<=1;k++)r.box(col,k*.118,.904,.068,.019,.149,.017,0,.173*k)
  }
  p.add('wall',blush,0,1.469,-.387,.173,3.076,1.556)
  for(const s of sides){
    const room=p.at(s*1.494,.1,-1.478)
    room.add('wall',first&&s<0?0xe9bbb1:ivory,0,1.395,0,2.974,2.897,.137)
    room.add('window',0x373632,-s*.366,1.064,.129,.944,2.128,.045)
    room.add('post',0xb4ac9a,0,2.473,.873,.318,.053,.318)
    room.add('light',linen,0,2.441,.873,.186,.023,.186)
    if(first&&s<0){
      room.box(ash,.278,2.324,.226,.744,.272,.341)
      for(let j=-2;j<=2;j++)room.box(slate,.278,2.316+j*.037,.401,.632,.017,.024)
    }
  }
}

function apartments(p:Batch,w:number,close:boolean){
  const end=w/2
  // Number 123 projects above the workshop. Its narrow pedestrian
  // gate, wide garage and shutter are three different openings.
  const q=p.at(-end,0,0)
  p.add('wall',mango,0,1.365,-10.751,w,4.669,14.576)
  for(const [x,length] of [[.301,.602],[(w+3.458)/2,w-3.458]])
    q.add('wall',mango,x,1.388,-1.719,length,4.786,3.472)
  q.add('wall',mango,2.03,3.12,-1.722,2.884,1.332,3.479)
  workshop(q.at(2.03,.106,.053),close)
  q.letters('123',slate,.277,2.16,.027,.326,.186)
  q.letters('123',slate,6.492,2.634,.028,.282,.158)
  for(const x of [3.767,8.318])meter(q.at(x,1.111,.037))
  lattice(q.at(4.479,.093,.041),.736,2.385,false,close)
  lattice(q.at(6.523,.072,.042),3.071,2.419,false,close)
  shutter(q.at(10.127,-.102,.042),2.847,2.507,0x716b65,close)
  for(const [x,y,l,h] of [[2.03,3.051,2.763,.367],[6.074,3.039,4.019,.547],[10.106,3.104,3.124,.347]])
    lattice(q.at(x,y-h/2,.041),l,h,true,close)
  p.add('wall',pink,0,7.383,-9.439,w,7.686,16.957)
  for(const s of sides){
    const x=s*(w/4+1.5)
    p.add('wall',pink,x,7.365,-.232,end-3.009,7.71,1.731)
    for(const y of [5.43,8.539])endWindow(p.at(x,y,.637),close)
  }
  p.add('wall',blush,0,3.576,-.235,w+.006,.195,1.74)
  p.box(ivory,0,6.517,-.258,6.036,.208,1.789)
  for(const [j,y] of [3.977,7.061].entries())balcony(p,y,j===0,close)
  p.add('jkCrown',blush,0,9.765,0,1,1,1)
  for(const s of sides){
    p.box(0xab8b73,s*(w/4+1.5),11.234,-8.594,end-2.92,.077,18.456)
    p.box(slate,s*5.417,3.418,.414,.243,.076,.127)
  }
  if(close){
    // Flaked limewash around the coping and window reveals.
    const rng=random(495)
    for(const [x,y] of [[-5.563,10.938],[3.214,10.574],[3.326,9.695],[5.649,8.487],[-2.897,4.012]]){
      for(let i=0;i<11;i++){
        const u=x+.33*rng()-.164,v=y-.28*rng()
        p.add('disk',i%2?0xb39281:0xd7ac91,u,v,.641+i*.0007,.049+rng()*.171,.044+rng()*.231,1,0,i)
      }
    }
  }
}

export function jkBlock(b:Batch,ground:Ground,id:number,close:boolean){
  const {frame,width}=streetFrame(id,0)
  const {east,south,yaw}=frame,p=b.at(east,ground(east,south),south,yaw)
  if(id===495)apartments(p,width,close)
  else lowShops(p,width,close)
}

// Shared sign on each approach to the short yellow ridge. The arrow
// faces into the road. The one on the opposite kerb leans downhill.
export function humpWarning(b:Batch,tilt:number,side:number){
  const p=b.at(0,1.221,0)
  p.add('post',steel,0,0,0,.066,2.536,.066,0,tilt)
  const s=p.at(-Math.sin(tilt)*1.05,1.042,0)
  s.box(0xa7a49d,0,0,0,.653,.654,.041,0,pi/4+tilt)
  s.box(slate,0,0,.027,.629,.629,.023,0,pi/4+tilt)
  s.box(0xeab439,0,0,.044,.604,.604,.013,0,pi/4+tilt)
  s.box(slate,0,-.018,.061,.498,.057,.016)
  s.add('fanlight',slate,0,-.011,.073,.308,.247,1)
  const k=side*.105
  s.box(slate,k,-.168,.063,.038,.197,.019,0,side*.654)
  for(const i of sides)s.box(slate,k*1.497+i*.043,-.227+i*.028*side,.074,.023,.109,.015,0,i*.81+side*.645)
}

export function lowerPavement(b:Batch,ground:Ground){
  const at=(x:number,z:number,yaw=0)=>{
    const [a,c]=f.world(x,z)
    return b.at(a,ground(a,c),c,f.yaw+yaw)
  }
  const ivy=at(...ivyGate,.009)
  ivy.add('wall',0x7a7770,0,1.25,-.009,6.04,3.36,.157)
  for(let k=-2;k<=2;k++){
    ivy.add('wall',k%2?0x88857c:0x8d8d83,1.184*k,1.463,.089,1.171,2.926,.041)
    ivy.box(0x63635e,1.185*k+.574,1.388,.127,.035,3.113,.027)
  }
  ivy.box(0x62635b,0,2.111,.134,5.991,.042,.041)
  ivy.box(slate,.42,1.12,.161,.123,.073,.034)
  ivy.add('wall',0xb1a494,0,2.991,-.061,6.29,.168,.56)
  const rng=random(1362)
  for(let j=0;j<=23;j++){
    const x=j*.268-3.112
    const fall=1.168*Math.max(Math.sin(j*.752),.05)**11
    for(let k=0;k<3;k++)
      ivy.add('leaf',k===0?0x517442:k===1?0x748e3b:0x88a949,x+.146*rng(),3.168-fall/2+.168*rng(),.213+rng()*.231,.674,.534+fall,1,rng()*1.97-.682,.208*Math.cos(j*3),rng()*.621)
    if(j%6===0)ivy.add('trailing',0x708840,x,3.093,.184,.487,.755,.58,rng()*.5)
  }
  const fence=at(...fenceJK,-.061)
  fence.add('wall',ash,0,.875,0,6.707,2.424,.103)
  for(let k=-35;k<=35;k++){
    fence.box(k%9===0?0x77756c:0xc2c0b5,.094*k,.938,.069,.052,2.287,.065)
  }
  for(const [x,z,h,d] of treesAt123){
    const tree=at(x,z)
    clippedTree(tree,h,d,Math.floor(x*3),false,true)
  }
  humpWarning(at(...northHump,1.141),-.093,1)
  const bin=at(...rackAt123)
  bin.add('post',slate,0,.551,0,.047,1.102,.047)
  for(let k=-2;k<=2;k++){
    for(const s of sides)bin.box(steel,0,1.09+k*.053,s*.182,.824,.016,.016)
    bin.box(steel,k*.154,.988,0,.016,.017,.368)
  }
  for(const s of sides)bin.box(slate,s*.39,1.086,0,.024,.285,.428,0,s*-.114)
}
