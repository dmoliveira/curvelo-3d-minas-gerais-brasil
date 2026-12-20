import {pi,type Batch} from './kit'
import {boardJK,cartJK,pavementPosts,northCurb} from './jkPlan'
import {basilicaFrame as f} from './placement'
import type {Ground} from './landmarks'

const orange=0xe8a164,peach=0xf3b479,cream=0xfff1ce,ash=0xaaa59a,rust=0xa45538
const iron=0x363431,red=0xc5584e,white=0xfffcf2,oak=0xb87638,stone=0x827062
const sides=[-1,1]

// Each entrance has its own bay. The canopy, number 97 and the tile
// eave stop at the taller sign wall. The two openings share one lobby.
export function snackFront(b:Batch,w:number,h:number,close:boolean){
  const end=w/2
  b.add('wall',orange,-5.003,1.671,0,1.412,4.11,.308)
  b.add('wood',0x723f21,-5.262,1.143,.166,.742,2.091,.044)
  for(let k=-2;k<=2;k++)b.box(0x5c381f,-5.262+k*.132,1.143,.209,.019,2.066,.024)
  b.box(iron,-5.25,2.681,.174,.32,.303,.046)
  b.box(ash,-5.25,2.677,.204,.277,.019,.018)
  // A dark refrigerated display sits behind the narrow opening.
  b.add('wall',orange,-4.045,1.208,.014,.491,3.116,.246)
  b.box(iron,-3.204,1.36,-.608,1.32,2.47,.137)
  b.add('fanlight',0xe5c284,-3.177,2.243,-.166,.95,.736,.071)
  for(let i=-1;i<=1;i++)b.box(iron,-3.177+i*.142,2.384,-.116,.03,.414,.043,0,-i*.755)
  b.box(white,-3.106,.544,-.203,1.037,.895,.654)
  b.add('balcony',0x7b8a8e,-3.106,1.588,.105,1.031,1.206,.028)
  for(const s of sides)b.box(ash,-3.106+s*.51,1.62,.118,.033,1.286,.044)
  if(close)for(let j=0;j<3;j++){
    b.box(white,-3.106,1.047+j*.32,-.084,.969,.046,.397)
    for(let k=-2;k<=2;k++)b.add('produce',j===1?0xe09f41:0xe0cf97,-3.106+.172*k,1.152+j*.32,-.023,.164,.137,.17)
  }
  b.add('wall',orange,-2.305,1.111,.04,.658,3.216,.253)
  b.letters('97',0x655449,-2.307,2.133,.176,.355,.31)
  b.box(0x744928,-2.295,1.434,.183,.116,.068,.071)
  // Curved metal canopy. Shallow ribs are visible from the return walk.
  for(let i=0;i<7;i++){
    const t=(i+.5)/7,y=2.719-.198*t*t,z=t*.961
    const a=Math.atan(.409*t)
    b.add('balcony',0x8f7e66,-1.272,y,z,4.596,.045,.16,0,0,a)
    for(const x of [-3.563,-2.445,-1.289,-.143,.992])b.box(iron,x,y-.018,z,.024,.049,.171,0,0,a)
  }
  b.box(ash,-1.283,2.521,.965,4.596,.062,.054)
  for(const x of [-4.302,.928]){
    b.box(iron,x,3.024,.296,.287,.198,.177,0,0,.417)
    b.add('light',0xfff1b4,x,3.009,.389,.226,.135,.018,0,0,.417)
  }
  const crest=Math.max(3.354,h+.019)
  b.add('roof',0xc8926c,-1.529,crest+.261,-.418,5.648,.087,1.732,0,0,.245)
  if(close)for(let i=0;i<26;i++){
    const x=-4.256+i*.219
    b.add('post',rust,x,crest+.074,.303,.129,.235,.143,0,0,1.34)
    b.add('disk',0x583e31,x,crest+.045,.426,.098,.089,1)
  }
  // The hand-painted roundel is on the pier between the two doors.
  b.add('wall',peach,1.105,1.176,.037,1.484,3.166,.314)
  b.add('wall',peach,4.913,1.249,.028,1.579,3.259,.242)
  b.add('disk',0xffde61,1.103,1.551,.209,1.265,1.312,1)
  b.add('ring',cream,1.103,1.551,.213,1.309,1.345,.175)
  burger(b.at(1.103,1.558,.219))
  b.letters('HAMBURGUERIA',iron,1.11,2.298,.202,1.391,.249)
  b.letters('PÃO DE QUEIJO',iron,1.11,.757,.202,1.315,.262)
  const wall=b.at(3.413,0,0)
  wall.add('wall',peach,0,3.741,.033,end*2-6.812,2.096,.269)
  wall.add('brick',0xcc9879,-2.157,4.098,-2.183,.274,1.429,4.371)
  wall.add('brick',0xcc9879,2.157,4.098,-2.183,.274,1.429,4.371)
  wall.add('roof',0xbc8163,0,4.174,-2.753,4.154,.109,5.392,0,0,.164)
  wall.box(cream,-.051,3.588,.208,3.973,1.159,.096)
  wall.add('snackBoard',white,-.051,3.589,.264,3.956,1.137,1)
  if(close)for(const s of sides){
    wall.box(ash,-2.032+s*.076,4.969,.014,.018,.431,.017)
    b.box(0x744928,5.008,1.641+s*.478,.17,.153,.082,.057)
    b.add('light',cream,5.008,1.634+s*.478,.205,.076,.035,.016)
  }
}

function burger(b:Batch){
  b.add('disk',0xcd7935,0,.094,0,.666,.357,1)
  b.add('disk',0xdd8e37,0,-.114,.009,.636,.264,1)
  b.box(0x713626,0,-.054,.018,.597,.128,.016)
  b.box(0x77903b,0,.052,.023,.62,.048,.016)
  b.box(0xc64725,0,.006,.026,.644,.041,.016)
  for(const s of sides){
    b.box(iron,s*.405,.031,0,.029,.58,.027,0,-.112*s)
    b.box(iron,s*.42,.209,.003,.073,.169,.013,0,-.112*s)
  }
  for(let k=0;k<7;k++)b.add('disk',cream,(k-3)*.062,.176+Math.sin(2.125*k)*.024,.024,.019,.031,1)
}

// Two painted steel doors at 107. The smaller cream door remains
// closed. Swing the larger leaves inward for the playable dining room.
export function grillFront(b:Batch,w:number,h:number,close:boolean){
  const left=-w/2
  b.add('wall',red,left+.727,1.536,.04,1.493,3.938,.241)
  b.box(0x653c2d,left+.718,1.059,.18,1.051,2.198,.067)
  b.add('wall',0xe4cda6,left+.718,1.064,.23,.926,2.06,.077)
  b.box(ash,left+.718,.229,.284,.905,.023,.031)
  b.box(iron,left+1.121,1.162,.279,.052,.073,.037)
  const p=b.at(.818,0,0)
  const span=w-1.638
  for(const s of sides){
    p.add('wall',red,s*1.456,1.407,.138,1.524,3.902,.185)
    p.add('wall',cream,s*(span/2-.119),1.683,.179,.258,h+.486,.323)
    p.box(iron,s*.715,1.199,.216,.063,2.151,.058)
    const leaf=p.at(s*.688,.124,.105,-s*1.521)
    leaf.box(ash,-s*.337,1.014,.051,.651,.196,.044)
    leaf.add('balcony',0x614c4e,-s*.337,1.111,.023,.646,1.894,.027)
    for(const x of [.014,.338,.662])leaf.box(0xa98b6f,-s*x,1.064,.052,.026,2.054,.036)
    for(let j=0;j<=6;j++)leaf.box(0xb4a389,-s*.337,.133+j*.314,.059,.674,.033,.043)
    leaf.box(cream,-s*.591,.995,.086,.064,.169,.032)
  }
  p.box(0x7b4337,0,2.249,.156,1.524,.077,.217)
  p.box(0xe0d7be,0,h-.054,.175,span,.244,.31)
  p.box(iron,0,3.061,.284,span-.347,1.023,.132)
  p.add('grillBoard',white,0,3.062,.358,span-.376,1.008,1)
  p.letters('107',0x63574f,-span/2+.129,2.077,.351,.253,.235)
  if(close){
    p.box(iron,.497,2.447,.396,.142,.066,.295)
    p.add('light',cream,.497,2.381,.507,.224,.076,.145)
  }
}

function roundTable(b:Batch,inside:boolean){
  const top=inside?0x986040:oak,frame=inside?white:iron
  b.add('post',top,0,.78,0,.694,.056,.697)
  b.add('post',frame,0,.382,0,.076,.784,.076)
  b.add('post',frame,0,.038,0,.374,.042,.372)
  b.add('post',0xf8eac2,.11,.893,.066,.086,.178,.087)
  b.add('post',0xe29b37,.11,.989,.066,.08,.021,.08)
  for(const s of sides){
    const chair=b.at(s*.498,0,0,pi*s/2)
    chair.add('post',inside?white:top,0,.438,0,.434,.053,.416)
    for(const t of sides){
      for(const k of sides)chair.add('post',frame,.119*t,.206,k*.121,.033,.442,.033,0,t*.104)
      chair.add('post',frame,t*.159,.623,.147,.034,.389,.041)
    }
    chair.box(frame,0,.806,.15,.363,.047,.038)
    if(inside)for(let i=-2;i<=2;i++)chair.box(white,i*.051,.636,.162,.031,.322,.046)
  }
}

function pastries(b:Batch,n:number){
  b.box(ash,0,.026,0,.511,.052,.406)
  for(let i=-1;i<=1;i++)for(const s of sides){
    const x=i*.149,z=s*.086
    if(n===0){
      b.add('produce',0xe5a344,x,.111,z,.119,.108,.141)
      b.add('spire',0xe5a042,x,.177,z,.119,.125,.126)
    }else if(n===1)b.add('produce',i?0xf2cc70:0xe1ac64,x,.098,z,.134,.098,.134)
    else b.add('body',0xcc753a,x,.089,z,.144,.072,.112,.165*i)
  }
}

type Barrier=(x:number,z:number,w:number,d:number)=>void
export function snackRoom(b:Batch,table:Batch,y:number,block:Barrier){
  // Stagger the display and chairs. Keep an uninterrupted line between
  // the two doors as well as a route to the counter through each one.
  for(const [x,w] of [[-3.653,2.812],[.454,1.486],[4.146,1.661]])block(x,.073,w,.237)
  const tile=b.at(0,y,-1.93)
  tile.add('terracotta',0xd39663,0,-.047,0,9.615,.106,3.989)
  for(const s of sides){
    const x=s*3.926
    roundTable(tile.at(x,0,-.246,s*pi/2),true)
    block(x,-2.176,.727,1.421)
  }
  // A smaller glass case next to the pillar and a shelf at the back.
  tile.add('wood',oak,.271,.457,-.41,.819,.897,.537)
  tile.add('balcony',0x8dc3c3,.271,1.172,-.41,.821,.552,.535)
  pastries(tile.at(.265,.916,-.41),1)
  tile.box(white,.271,1.477,-.41,.845,.062,.556)
  block(.271,-2.34,.824,.553)
  for(let i=-10;i<=10;i++)table.add('wood',i%2?0xbb743d:0x8e5334,i*.436,.519,.312,.406,.873,.036)
  for(const x of [-2.486,-1.219]){
    const caseTop=table.at(x,1.061,0)
    for(const s of sides){
      caseTop.box(ash,0,.278+s*.272,0,1.217,.033,.609)
      for(const k of sides)caseTop.box(ash,.591*s,.268,.277*k,.034,.529,.034)
    }
    caseTop.add('balcony',0x73a8b8,0,.286,.287,1.181,.498,.028)
    for(let i=0;i<4;i++)pastries(caseTop.at(i%2?.273:-.273,i>1?.267:.044,0),i%3)
  }
  table.add('body',0xe1ddd1,-.236,1.219,.134,.416,.334,.39)
  table.box(iron,-.236,1.532,.114,.47,.321,.039,0,0,-.113)
  for(let i=-1;i<=1;i++){
    table.box(ash,2.176,1.614+i*.517,-.478,3.019,.053,.522)
    for(let k=-4;k<=4;k++){
      const cup=table.at(2.19+k*.312,1.659+i*.517,-.308)
      cup.add('post',[0x598c68,0xf0ad39,0xae4936,0xe9dfd8][(k+8+i)%4],0,.13,0,.176,.255,.177)
      cup.add('post',iron,0,.273,0,.132,.043,.127)
    }
  }
}

export function grillRoom(b:Batch,table:Batch,y:number,block:Barrier){
  b.add('azulejo',0xece1bc,0,y-.053,-1.821,3.675,.114,3.652)
  for(const s of sides){
    block(s*.699,-.312,.058,.729)
    const seat=b.at(1.516*s,y,-2.118)
    seat.add('wood',0x975435,0,.327,0,.517,.241,1.782)
    seat.add('wood',rust,s*.206,.722,0,.097,.811,1.782)
    seat.add('wood',0xc17043,-s*.621,.762,0,.541,.059,1.215)
    seat.add('post',iron,-s*.621,.371,0,.081,.761,.081)
    seat.add('post',white,-s*.608,.805,.151,.296,.038,.296)
    seat.add('post',0xc04b31,-s*.624,.874,-.29,.103,.183,.103)
    block(s*1.187,-2.118,1.056,1.797)
    table.add('brick',0xb67251,1.413*s,1.526,-.417,.459,1.543,.771)
  }
  table.box(iron,0,1.727,-.599,2.392,1.414,.067)
  table.add('tapered',ash,0,2.165,-.036,2.58,.584,1.102)
  for(let k=-6;k<=6;k++){
    table.add('post',iron,k*.167,1.125,-.17,.026,.842,.026,0,0,pi/2)
    if(k%2)for(let j=-1;j<=1;j++)
      table.add('body',j===0?0xd78f51:0x8b3d22,k*.167,1.199,-.141+j*.189,.137,.116,.171,k*.018)
  }
  table.add('light',0xf69546,0,1.063,-.212,1.822,.019,.477)
}

function waterCart(b:Batch){
  const rim=0x938778
  for(const s of sides){
    const p=b.at(s*.377,.151,.111,pi/2*s)
    p.add('post',iron,0,0,0,.268,.058,.268,0,0,pi/2)
    p.add('disk',ash,0,0,.043,.18,.18,1)
    p.add('disk',iron,0,0,.047,.068,.068,1)
    b.box(iron,s*.345,.156,-.227,.036,.281,.045)
    b.box(rim,s*.388,.543,0,.067,.638,.603)
  }
  b.add('body',0xddd98f,0,.551,0,.855,.611,.648)
  b.box(white,0,.557,.33,.815,.492,.029)
  b.box(ash,0,.861,0,.898,.069,.665)
  b.letters('ÁGUA DE COCO',0x355937,0,.727,.347,.711,.102)
  b.letters('GELADA',0x355937,0,.638,.347,.414,.089)
  b.add('disk',0x638235,.036,.477,.348,.197,.166,1)
  b.add('disk',cream,.027,.492,.354,.12,.11,1)
  b.add('post',rim,0,1.654,-.237,.031,1.631,.031)
  for(let i=-1;i<=1;i++){
    b.add('produce',i===0?0x94a349:0x7f8d37,i*.239,1.011,.042,.243,.249,.28)
    b.add('leaf',0x789037,i*.214,.461,.361,.254,.218,1,0,-.54*i)
  }
  b.add('ball',0x766e9a,0,2.269,-.237,1.506,.438,1.506)
  b.add('spire',0xb6a8cf,0,2.381,-.237,1.467,.324,1.467)
  for(let j=0;j<10;j++){
    const part=b.at(0,2.261,-.237,j*pi/5)
    part.add('ball',j%2?0x7a79a1:0xa4a1c7,0,-.011,.629,.463,.166,.263)
    part.add('post',cream,0,.119,.367,.014,.78,.014,0,0,1.922)
  }
}

export function jkCafe(b:Batch,ground:Ground){
  const at=(a:number,c:number,r=0)=>{
    const [x,z]=f.world(a,c)
    return b.at(x,ground(x,z)+.038,z,f.yaw+r)
  }
  waterCart(at(...cartJK,.432))
  roundTable(at(115.918,22.697,-.046),false)
  const stand=at(118.736,22.627)
  stand.add('post',iron,0,.398,0,.058,.803,.058)
  stand.add('post',iron,0,.021,0,.31,.046,.31)
  stand.add('post',oak,0,.789,0,.613,.049,.608)
  for(let j=0;j<7;j++)stand.add('produce',j%2?0x8eaa44:0x739b37,.17*Math.sin(j*3.4),.898,.184*Math.cos(j*3.4),.167,.151,.171)
  for(const x of pavementPosts)at(x,northCurb(x)-.153).add('wood',0x94694b,0,.471,0,.124,.949,.121)
  const board=at(...boardJK,-.267)
  board.add('wood',rust,0,.635,0,.457,1.164,.071)
  board.box(0x3b4545,0,.645,.032,.435,1.14,.025)
  const words=['TEMOS','PÃO','DE','QUEIJO','COM','SUCO','DE LARANJA'] as const
  words.forEach((line,i)=>board.letters(line,cream,0,1.093-i*.14,.05,i===2?.142:i===6?.394:.356,.113))
  for(const s of sides)board.box(iron,.186*s,.484,-.121,.034,.991,.041,0,0,.265)
}
