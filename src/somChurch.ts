import type {PointLight} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {largo} from './largoPlan'
import {chairRows,churchGate,firstRow,frontDoor,frontFence,rowGap,rowSeats} from './somPlan'
import {number,wall} from './miltonDetails'

const white=0xfaf8ed,black=0x26262a,steel=0x464344,pi=Math.PI
const mid=111.745

// White line work on the narrow tower. Keep the same top-to-bottom
// order as the public face on Davi. Each stroke is a solid metal strip.
function emblems(b:Batch){
  function line(points:number[][]){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i]
      b.box(white,(x+u)/2,(y+v)/2,.029,Math.hypot(u-x,v-y)+.016,.041,.022,0,Math.atan2(v-y,u-x))
    }
  }
  line([[0,5.437],[0,6.348]])
  line([[-.294,5.975],[.301,5.975]])
  line([[-.417,5.012],[-.155,4.883],[.041,4.881],[.163,5.018],[.249,5.041],[.387,4.989],[.305,4.891],
    [.375,4.669],[.335,4.486],[.203,4.377],[.021,4.36],[-.078,4.188],[-.296,4.291],[-.184,4.428],[-.344,4.555],[-.417,5.012]])
  line([[-.275,3.887],[.269,3.887],[.218,3.672],[.065,3.431],[.055,3.277],[.157,3.139],[-.138,3.139],
    [-.055,3.277],[-.065,3.419],[-.237,3.69],[-.275,3.887]])
  line([[-.225,2.28],[-.378,2.706],[-.147,2.563],[0,2.89],[.148,2.563],[.378,2.706],[.221,2.28],[-.225,2.28]])
  line([[-.222,2.176],[.222,2.176]])
}

function grille(b:Batch,x:number,w:number,height:number,base:number,detail:boolean){
  const n=Math.ceil(w/(detail?.143:.264))
  for(let j=0;j<=n;j++)b.box(steel,x+w*j/n,base+height/2,0,.021,height,.031)
  for(const y of [base,base+height])b.box(steel,x+w/2,y,0,w+.019,.035,.031)
}

function entrance(b:Batch,detail:boolean){
  // The gate slides towards the letterbox on the left. Preserve a
  // full opening under the sign, the red pavement and the three steps.
  const door=churchGate[0],gateEnd=churchGate[1]
  for(const [a,c] of [[104.792,door],[gateEnd,118.749]]){
    const p=b.at(a,0,frontFence(a),.032)
    wall(p,0,c-a,1.163,white)
    grille(p,0,c-a,1.553,1.163,detail)
    p.box(white,.089,1.508,0,.179,2.598,.166)
  }
  const post=b.at(118.027,0,frontFence(118.027)+.067,.032)
  wall(post,-.711,.711,2.994,white,-.895,.386)
  number(post,'215',.25,2.176,.489,.234,.363)
  post.box(black,.162,1.616,.041,.338,.234,.069)
  post.box(steel,.162,1.717,.096,.39,.057,.067)
  const sliding=b.at(107.458,0,frontFence(107.458)+.069,.032)
  grille(sliding,.027,2.824,2.505,.193,detail)
  sliding.box(0x22616c,2.256,1.669,.039,.638,1.491,.047)
  sliding.box(0x96b891,2.256,2.182,.071,.567,.287,.023)
  if(detail)for(let j=0;j<6;j++)
    sliding.box(j%2?0x96b891:white,2.211,1.141+j*.136,.072,.362+j*.022,.032,.021)
  b.box(white,104.816,.882,-2.206,.182,3.75,3.901)
  b.box(steel,118.703,1.012,-2.298,.13,3.382,3.532)
  b.box(0x969587,111.773,-.069,-1.13,13.851,.472,1.377)
  for(let j=0;j<3;j++){
    const y=.309+j*.147,z=-1.162-j*.377
    b.box(0x565555,111.774,y-.42,z,13.787,.84,.391)
    b.box(0x939289,111.774,y,z,13.789,.034,.408)
    b.box(0x454448,111.774,y-.019,z+.181,13.779,.042,.045)
  }
  b.box(0xbab7b0,111.77,.248,-3.068,13.772,.717,2.007)
  const p=b.at(0,0,-3.8)
  for(const [x,u] of [[106.517,frontDoor[0]],[frontDoor[1],116.973]])wall(p,x,u,4.037,white,-.785,.234)
  wall(p,...frontDoor,4.037,white,3.094,.234)
  p.box(black,111.021,3.511,.134,8.912,.416,.48)
  p.box(white,110.904,4.699,0,8.393,2.046,.31)
  p.box(black,110.908,5.791,.017,8.515,.259,.446)
  p.box(black,106.713,4.67,.031,.243,2.393,.425)
  p.letters('QUADRANGULAR',0x191d20,111.027,4.947,.209,4.094,.831)
  p.letters('Som do Céu',black,111.032,4.402,.211,2.791,.577)
  p.add('wall',black,115.794,3.088,.487,2.316,7.559,1.556)
  emblems(p.at(115.798,0,1.269))
  p.box(0xadafae,117.815,4.061,.025,1.828,1.06,.109)
  p.box(steel,117.86,4.661,-.387,1.868,.061,1.178)
  p.box(0x737b73,118.718,2.383,-.071,.093,4.464,.128)
  if(!detail)return
  for(let i=0;i<20;i++)p.box(0x838681,116.979+.089*i,4.069,.076,.016,1.053,.037)
  p.box(0x413d38,110.781,3.136,.042,4.21,.068,.091)
  grille(p.at(0,0,.024),107.621,1.792,2.419,.637,detail)
  for(const s of [109.463,113.669])p.box(white,s,1.859,.072,.085,2.538,.099)
  for(const y of [3.807,6.503])p.box(steel,115.803,y,1.344,.132,.135,.153)
}

function roof(b:Batch,detail:boolean){
  // Low corrugated gable on exposed dark purlins, with a narrow
  // longitudinal seam down the nave, as seen through the gate.
  const pitch=.203
  for(const side of [-1,1]){
    const x=mid+side*2.684
    b.box(0xa2a398,x,5.528,-14.82,5.568,.084,22.119,0,-side*pitch)
    for(let i=0;i<8;i++)b.box(steel,x,5.341,-4.113-i*3.06,5.382,.194,.092,0,-side*pitch)
    if(detail){
      for(let i=1;i<27;i++)
        b.box(0x717475,mid+side*i*.199,6.012-i*.041,-14.811,.048,.058,21.959)
      for(let i=1;i<=3;i++)
        b.box(steel,mid+side*i*1.341,5.873-i*.277,-14.81,.081,.141,21.921)
    }
  }
  b.box(steel,mid,5.967,-14.818,.116,.154,22.112)
  b.add('gable',white,mid,4.881,-4.028,10.536,1.172,.126)
  for(const d of [-7.278,-11.328,-15.48,-19.613,-23.691])for(const s of [-1,1]){
    const x=mid+s*1.872
    b.add('post',black,x,5.141,d,.023,1.044,.023)
    b.add('post',steel,x,4.632,d,.113,.152,.113)
    b.add('flame',0xffffe9,x,4.513,d,.148,.17,.148)
  }
}

function fan(b:Batch){
  b.box(0x968c7f,0,0,.113,.126,.177,.267)
  b.add('disk',0xafa794,0,0,.257,.712,.712,1)
  for(let i=0;i<3;i++){
    const a=2*pi*i/3
    b.box(steel,.177*Math.cos(a),.177*Math.sin(a),.297,.317,.104,.033,0,a+.294)
  }
  b.add('ring',steel,0,0,.302,.74,.741,.214)
  b.add('ring',steel,0,0,.363,.61,.61,.11)
  b.add('disk',0x858281,0,0,.394,.173,.173,1)
  for(let i=0;i<6;i++)b.box(steel,0,0,.38,.682,.009,.012,0,i*pi/6)
}

function windows(b:Batch,detail:boolean){
  for(const s of [-1,1]){
    const x=mid+s*5.222
    b.add('wall',white,x,1.854,-14.863,.232,6.242,22.011)
    if(!detail)continue
    for(let j=0;j<4;j++){
      const p=b.at(x-s*.126,0,-6.455-4.116*j,-s*pi/2)
      p.add('glass',0x7b8584,0,2.437,0,1.661,1.619,.078)
      for(const v of [-.857,0,.857])p.box(steel,v,2.437,.05,.041,1.687,.077)
      for(let i=0;i<8;i++)p.box(steel,0,1.621+i*.233,.055,1.754,.042,.088)
      fan(p.at(s*1.571,3.71,.038))
    }
  }
}

function stage(b:Batch,detail:boolean){
  const p=b.at(mid,0,-25.705)
  p.box(0x222128,0,2.963,0,10.486,6.291,.184)
  p.add('gable',black,0,4.936,0,10.423,1.217,.192)
  p.box(0x28252b,0,.521,2.139,10.433,1.021,4.165)
  p.add('wood',0x9c7950,0,1.026,2.145,10.328,.064,4.167)
  for(let i=0;i<2;i++){
    p.box(0x827974,0,.689+i*.151,4.42-i*.163,10.184,.23,.278)
    p.box(0xd1c3ac,0,.793+i*.151,4.43-i*.163,10.187,.027,.301)
  }
  p.box(0x41393a,0,3.776,.166,5.912,3.371,.144)
  p.box(0xeee9db,0,3.787,.261,5.661,3.129,.079)
  p.box(0x4e4b4a,0,5.389,.278,5.793,.069,.104)
  const stand=p.at(0,1.047,2.837)
  stand.add('brass',0xc8c8bc,0,.049,0,1.084,.067,.621)
  stand.add('balcony',0xafa999,0,.602,0,.721,1.069,.201)
  for(const x of [-.383,.383])stand.add('brass',0xc9cdc6,x,.587,0,.042,1.134,.197)
  stand.add('brass',0xc9cdc6,0,1.168,0,1.128,.044,.628,0,0,.169)
  if(!detail)return
  for(const s of [-1,1]){
    const q=p.at(s*4.152,1.037,1.933,-s*.376)
    q.box(black,0,.471,0,.672,.925,.553)
    for(const y of [.301,.704])q.add('disk',0x19191c,0,y,.288,.363,.363,1)
    q.add('post',steel,0,2.764,.392,.034,3.661,.034)
    q.box(black,0,4.14,.392,.61,.879,.519)
    p.add('post',steel,s*1.672,1.817,3.122,.037,1.527,.036)
    p.add('post',black,s*1.672,2.611,3.159,.074,.247,.074,0,0,1.31)
    p.add('post',steel,s*1.672,1.075,3.122,.332,.044,.332)
  }
}

function seating(b:Batch,detail:boolean){
  // Two banks of blue chairs. Keep their real outlines out of the
  // approach, side passages and open central aisle used by map pins.
  for(const s of rowSeats)for(let j=0;j<chairRows;j++){
    const row=b.at(s,.61,firstRow-rowGap*j)
    if(!detail){
      row.box(0x2e46a5,0,.633,0,3,.435,.467)
      continue
    }
    for(let n=0;n<6;n++){
      const x=(n-2.5)*.508,blue=n%3===j%3?0x334fb0:0x28489b
      row.box(blue,x,.441,0,.461,.061,.455)
      row.box(blue,x,.679,.223,.464,.454,.047,0,0,.091)
      row.box(blue,x,.92,.248,.387,.046,.048)
      for(const offset of [-.174,.174])for(const side of [-1,1])
        row.box(steel,x+offset,.211,side*.178,.028,.462,.031,0,0,-side*.183)
    }
    row.add('shade',0x383034,0,.016,0,3.293,1,.809)
  }
}

export function somChurch(batch:Batch,g:Ground,detail:boolean){
  const y=g(...largo.world(mid,-4.901))
  const b=batch.at(largo.east,y,largo.south,largo.yaw)
  entrance(b,detail)
  windows(b,detail)
  b.box(0xb5ac9f,mid,.225,-14.877,10.531,.76,21.913)
  if(detail){
    // Slim grout joints across the reflective square floor.
    for(let j=-7;j<=7;j++)b.box(0x938d82,mid+j*.668,.604,-14.79,.011,.006,21.734)
    for(let j=0;j<28;j++)b.box(0x938d82,mid,.604,-3.917-j*.668,10.316,.006,.011)
  }
  roof(b,detail)
  stage(b,detail)
  seating(b,detail)
}

// Reuse the three existing local lights. Only the front one changes
// colour at dusk. Keep the two hall lights white during the day.
export function somLights(lamps:PointLight[],g:Ground,night:number){
  const base=g(...largo.world(mid,-4.901))
  for(const [i,lamp] of lamps.entries()){
    const [x,z]=largo.world(i===0?111.094:mid,i===0?-1.452:i===1?-10.811:-20.372)
    lamp.position.set(x,base+(i===0?4.372:4.47),z)
    lamp.color.set(i===0?0x42ff69:0xffeed9)
    lamp.distance=i===0?7.9:13
    lamp.intensity=i===0?night*43:32+night*7
  }
}
