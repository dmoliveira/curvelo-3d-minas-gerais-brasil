import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {upper} from './diamantePlan'
import {face201,face187,face177,sideWall} from './diamanteCrestPlan'
import {davi} from './miltonPlan'
import {damp,gate,gable,number,painted as wall,tiles} from './miltonDetails'
import {featherPalm} from './miltonCorner'
import {pollard} from './miltonTrees'
import {coil} from './indaiaHill'

const pi=Math.PI,cream=0xf5eadc,white=0xf9f6eb,timber=0x6d4936
const honey=0xe2ac74,iron=0x505354,metal=0xb3b6b2
const front=(b:Batch,g:Ground,origin:Pair,sill:number,offset:number)=>{
  const [x,z]=upper(origin)
  return b.at(x,g(...davi.world(sill,origin[1]))+offset,z,davi.yaw+pi)
}

function vent(p:Batch,x:number,y:number,w:number,h:number,tint:number){
  p.box(iron,x,y,.021,w,h,.052)
  for(const s of [-1,1]){
    p.box(tint,x+s*w/2,y,.06,.031,h,.037)
    p.box(tint,x,y+s*h/2,.06,w,.031,.037)
  }
  for(let i=1;i<6;i++)p.box(tint,x+w*(i/6-.5),y,.06,.017,h,.021)
  for(let i=1;i<4;i++)p.box(tint,x,y+h*(i/4-.5),.068,w,.015,.018)
}

function fittings(p:Batch,x:number,y:number,tint:number){
  p.box(tint,x,y,.044,.343,.451,.092)
  p.box(0x5c5c55,x-.019,y+.104,.095,.207,.102,.03)
  p.box(0x90928e,x+.019,y-.038,.104,.201,.051,.029)
  p.box(tint,x-.46,y+.211,.041,.39,.233,.08)
  p.box(iron,x-.46,y+.257,.089,.342,.039,.023)
  p.box(tint,x-.46,y+.361,.057,.466,.048,.125,0,-.027)
}

function dish(p:Batch,x:number,y:number,z:number,r:number){
  p.add('post',iron,x,y-.351,z,.047,.874,.047)
  const face=p.at(x,y,z,r)
  face.transform.multiply(new Matrix4().makeRotationX(-.643))
  face.add('disk',0xbfbdb5,0,0,0,.768,.768,1)
  face.add('ring',metal,0,0,.021,.803,.803,.038)
  face.box(iron,0,-.101,.159,.032,.038,.48,0,0,.445)
  face.box(0xd1cec4,0,.01,.341,.074,.079,.167)
}

// A deep eave shades the wall on the side street. The ridge runs
// across the lot. A second, lower roof is visible behind the gate.
function tiledReturn(p:Batch,detail:boolean){
  const side=p.at(8.54,0,0,pi/2)
  wall(side,0,19.98,3.024,cream,-1.687,.229)
  p.box(0xb7c4cd,4.263,3.036,-.095,8.65,.066,.353)
  side.box(0xaebac4,9.961,3.036,-.107,19.999,.063,.334)
  const back=side.at(0,0,-1.117)
  wall(back,5.031,15.433,4.488,0xe8d7cc,-1.624,6.987)
  gable(back,10.232,4.488,0,10.402,6.987,1.356,honey,detail)
  const balcony=side.at(0,0,-1.184)
  for(const [x,turn] of [[4.941,-1],[15.534,1]]){
    const eave=balcony.at(x,0,-3.865,turn*pi/2)
    tiles(eave,0,3.38,.427,7.893,3.624,.891,honey,detail)
    eave.box(timber,0,3.284,-1.324,7.875,.134,3.608,0,0,.24)
    eave.box(timber,0,3.317,.392,7.833,.186,.097)
    if(detail)for(let k=0;k<13;k++)eave.box(timber,(k-6)*.585,3.289,-1.311,.071,.12,3.555,0,0,.24)
  }
  wall(p.at(0,0,-1.713),.33,7.612,3.337,0xf0ded0,-1.691,16.951)
  if(!detail)return
  for(let i=0;i<4;i++)damp(side,i*4.97,4.968+i*4.97,-.594+.217*i,1.157,0x9b8b77)
  for(const x of [1.032,4.891,9.162,13.932,18.605]){
    side.add('post',0x635b51,x,3.307,-.131,.031,.604,.031)
    for(let j=0;j<3;j++)side.box(0x514e4a,x,3.117+j*.177,-.122,.086,.035,.039)
  }
  // Only the ends of the rafters extend under the overhang.
  for(const side of [-1,1]){
    const rafter=back.at(10.232+5.156*side,4.408,0)
    for(let j=0;j<7;j++)rafter.box(timber,-side*(.293+j*.768),.053+.197*j,.298,.104,.12,.602)
  }
  vent(back,9.991,3.574,1.32,.437,0xdbd5c7)
  for(let j=0;j<3;j++)back.box(0xe8dfcb,9.989,3.444+.142*j,.076,1.382,.024,.037)
  for(const x of [5.403,15.378])back.box(timber,x,4.539,.389,.06,.277,.887)
  dish(p,2.442,4.709,-4.417,-.481)
  dish(p,5.884,5.189,-6.213,.454)
}

export function paleGate(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,face201,-87.411,.094)
  const sill=.364,lintel=2.647
  wall(p,0,.367,2.956,cream)
  wall(p,.367,3.182,2.956,cream,lintel)
  wall(p,3.182,8.54,2.956,cream)
  gate(p,1.775,sill,2.827,lintel-sill,0xe5d9c8,detail)
  tiledReturn(p,detail)
  p.box(0xe8dcd0,1.741,2.621,.047,2.895,.114,.198)
  p.box(0xecdfd1,4.249,3.068,-.093,8.494,.114,.268)
  p.box(0xfff5e8,4.262,2.961,-.068,8.559,.078,.346)
  number(p,'201',4.96,2.647,.446,.196,.321)
  if(!detail)return
  p.box(0xcec4b3,1.642,1.51,.035,.045,2.197,.056)
  p.add('brass',metal,1.703,1.46,.065,.077,.149,.054)
  p.box(0xf5eee2,5.859,.119,.013,5.323,.085,.054,0,-.087)
  damp(p,3.197,8.522,-.454,1.052,0x9c9081)
  vent(p,8.059,.089,.412,.349,0xd3d0c4)
  fittings(p,6.643,1.217,0x837d75)
  p.box(0x354448,7.319,1.437,.014,.429,.144,.034)
  p.box(0xadac9e,7.313,1.473,.036,.337,.018,.019)
  p.box(0xc9c2ad,7.386,2.762,.012,.532,.239,.026)
}

export function slateGate(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,face187,-80.267,.196)
  const grey=0xc6ced2,h=3.228
  wall(p,0,.327,h,grey)
  wall(p,.327,3.141,h,grey,2.607)
  wall(p,3.141,8.49,h,grey)
  gate(p,1.734,.323,2.814,2.292,0x535558,detail)
  p.box(0xa4acb2,4.245,h-.13,.009,8.49,.171,.081)
  p.box(0xd7dce0,4.245,h,-.092,8.519,.088,.368)
  p.box(0x6a6d71,4.245,h-.16,.067,8.49,.051,.041)
  number(p,'187',7.624,2.467,.365,.241,0)
  coil(p.at(4.244,.03,0),8.47,h,detail)
  const house=p.at(0,0,-2.589)
  wall(house,.256,8.436,3.346,0xdcd1c7,-1.229,15.517)
  wall(house.at(0,0,1.578),0,5.446,3.138,0xd1d1d0,-1,1.627)
  tiles(house,4.293,3.491,.581,8.69,6.788,1.108,honey,detail)
  tiles(house.at(0,0,-15.654,pi),-4.296,3.492,0,8.69,9.447,1.107,honey,false)
  house.box(timber,4.289,3.401,.534,8.646,.167,.092)
  p.add('wall',0xd7cfca,8.381,1.419,-1.429,.219,4.061,2.943,0,0,.133)
  if(!detail)return
  dish(house,2.036,4.291,-1.589,.697)
  fittings(p,7.797,1.474,0x555957)
  vent(p,7.519,.762,.467,.382,0x373b38)
  p.box(0xafb5b7,1.857,1.447,.042,.047,2.248,.05)
  p.add('brass',0x88837a,1.673,1.387,.069,.056,.195,.069)
  for(const z of [.092,.143])p.box(0x707577,1.708,.322,z,2.816,.035,.049)
  damp(p,3.144,8.487,-.115,.718,0x899091)
}

// The side wall rises to two small windows. At the ends of each
// white canopy the curved sheet is visible against the sky.
function windowShade(p:Batch,x:number,y:number,detail:boolean){
  const q=p.at(x,y,0)
  q.box(0xe3dfd4,0,0,.019,1.419,.912,.081)
  q.add('window',0x515a5f,0,0,.057,1.336,.837,.061)
  q.box(0xfff5df,0,-.425,.089,1.424,.048,.081)
  for(let j=0;j<7;j++){
    const a=(j+.5)*pi/14
    q.box(white,0,.372+.561*Math.cos(a),.032+.571*Math.sin(a),1.972,.032,.14,0,0,a)
    for(const s of [-1,1])q.box(0xbfb8a8,s*.983,.372+.561*Math.cos(a),.032+.571*Math.sin(a),.036,.051,.144,0,0,a)
  }
  if(!detail)return
  for(let j=-3;j<=3;j++)q.box(0xe0dcd2,j*.209,.01,.113,.027,.821,.023)
  for(let j=-2;j<=2;j++)q.box(0xe8decc,0,.202*j,.114,1.304,.023,.032)
  for(const s of [-1,1])for(const v of [-1,1])
    q.box(0xf3eadc,s*.211,v*.186,.128,.025,.549,.018,0,-s*v*.849)
}

export function awningSide(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(sideWall[0],147.82)
  const q=b.at(x,g(x,z)+.142,z,davi.yaw-pi/2)
  wall(q,0,8.82,5.197,cream,-1.821,8.24)
  q.box(0xe6dad1,4.411,5.211,-.089,8.835,.069,.293)
  windowShade(q,2.451,2.538,detail)
  windowShade(q,6.354,2.551,detail)
  wall(q,8.82,9.173,2.811,cream)
  wall(q,9.173,11.703,2.811,cream,2.21)
  wall(q,11.703,11.9,2.811,cream)
  gate(q,10.438,.063,2.53,2.152,white,detail)
  q.box(0xd2c9bd,10.334,2.821,-.094,3.129,.084,.32)
  if(detail){
    damp(q,.002,8.809,-.429,1.241,0x92857c)
    vent(q,8.079,.553,.339,.277,metal)
    fittings(q,8.401,1.248,0xe7e3dc)
  }
}

// The bars are almost flush with the garage. The narrower entry
// is set back far enough to see the two jambs and the tiled floor.
function grille(p:Batch,width:number,y:number,h:number,detail:boolean){
  const steel=0xdcd8d0
  p.box(0x504e4e,0,y+h/2,-.085,width,h,.102)
  p.box(0x989593,0,y-.694,-.132,width,1.383,.207)
  p.box(0xa9a6a1,0,y+h/2,.013,width-.056,h-.056,.036)
  for(const s of [-1,1]){
    p.box(steel,s*width/2,y+h/2,.047,.051,h,.074)
    p.box(steel,0,y+(s>0?h:0),.042,width+.037,.059,.099)
    p.box(steel,s*.061,y+h/2,.049,.053,h,.081)
  }
  if(!detail)return
  const count=Math.ceil(width/.066)
  for(let j=0;j<count;j++)
    p.box(steel,width*((j+.5)/count-.5),y+h/2,.049,.026,h-.075,.038)
  p.box(0xd6d5cf,0,y+.148,.067,width,.048,.088)
  p.box(iron,-.22,y+1.142,.081,.051,.14,.052)
}

function balcony(p:Batch,g:Ground,detail:boolean){
  const wood=0x64432e
  const main=p.at(0,0,-5.034)
  wall(main,4.543,14.553,6.887,0xf2e5d7,-1.878,15.184)
  wall(main,1.03,4.546,5.974,0xefe5dc,-1.993,14.162)
  // The lower wing steps up to a second pitched roof behind the
  // rounded end of the stair enclosure.
  const roof=main.at(0,0,1.157)
  tiles(roof,9.486,6.984,.191,11.892,8.291,1.349,0xb06547,detail)
  tiles(roof.at(0,0,-16.109,pi),-9.486,6.987,0,11.892,8.016,1.346,0xb06547,false)
  tiles(roof,2.285,5.975,-.558,5.185,8.196,1.262,0xb06547,false)
  for(const [x,w,h] of [[9.498,11.941,6.878],[2.264,5.166,5.868]]){
    roof.box(wood,x,h,.093,w,.227,.154)
    roof.box(wood,x,h,-.484,w,.113,1.161,0,0,.16)
    roof.box(0xdfd4bf,x,h-.114,.151,w,.048,.089)
    if(detail)for(let j=0;j<w;j+=.547)
      roof.box(0x503723,x-w/2+j,h-.131,-.432,.091,.197,1.388,0,0,.161)
  }
  for(const [x,w] of [[5.254,3.862],[12.756,2.848]]){
    main.box(0x837e73,x,5.244,.049,w,2.466,.161)
    main.add('glass',0x46616b,x,5.274,.131,w-.19,2.326,.119)
    for(let j=-1;j<=1;j++)main.box(0x536163,x+j*w/3,5.248,.211,.047,2.38,.052)
    main.box(0xe1d6ca,x,5.058,.225,w-.14,.035,.049)
    main.add('stucco',white,x,3.91,.969,w+.367,.19,2.136)
    for(let j=0;j<4;j++)main.box(0xdadcd8,x,4.115+j*.218,1.948,w+.08,.033,.048)
    for(const s of [-1,1])main.box(0xdbdcd6,x+s*w*.49,4.486,1.906,.056,1.104,.083)
  }
  const stair=p.at(9.316,0,-3.129)
  stair.add('stucco',0xc3c1b8,-.49,4.823,-.54,1.626,9.169,2.218)
  stair.add('post',0xc3c1b8,.307,4.823,-.543,2.209,9.169,2.218)
  stair.box(0xc9c6be,-.478,9.434,-.544,1.671,.078,2.248)
  stair.add('post',0xc9c6be,.301,9.434,-.547,2.232,.078,2.239)
  if(detail){
    main.box(0xd7d6ca,14.692,6.124,-2.02,.468,.628,.823)
    main.add('disk',0x626464,14.959,6.129,-2.03,.461,.469,1,pi/2)
    main.box(0x514f48,14.606,5.791,-2.003,.288,.071,1.013)
    for(const x of [3.756,4.753,6.026,12.537])main.box(0xebe7df,x,5.167,.275,.058,2.52,.071)
  }
  // Keep the tree to the right of the tower. These are behind the
  // fence and cast shadows onto the open entrance.
  const base=g(...davi.world(-70.232,128.08))+.121
  const at=(a:number,c:number)=>p.at(face177[0]-a,g(...davi.world(a,c))-base,face177[1]-c)
  for(const [a,c,h] of [[-66.18,130.236,4.98],[-63.193,131.221,4.56],[-62.024,132.743,5.992]])
    featherPalm(at(a,c),h,a*3.132)
  pollard(at(-73.921,132.153),6.733,3.723,918,detail)
}

export function towerGate(b:Batch,g:Ground,detail:boolean){
  const p=front(b,g,face177,-70.232,.121)
  const height=3.918,opening=3.181,door=7.16,returnWidth=3.44,depth=1.19
  wall(p,0,.507,height,white)
  wall(p,.507,3.893,height,white,opening)
  wall(p,3.893,door,height,white)
  wall(p,door,door+returnWidth,height,white,opening,depth+.167)
  wall(p,door+returnWidth,15.11,height,white)
  grille(p.at(2.2,0,-.062),3.376,.835,opening-.835,detail)
  // Recessed side walls meet the overhead slab and the smaller leaf.
  for(const s of [-1,1])
    p.add('stucco',white,door+returnWidth*(s+1)/2,1.134,-depth/2,.185,4.386,depth+.052)
  const entry=p.at(door+returnWidth/2,0,-depth)
  wall(entry,-returnWidth/2,returnWidth/2,opening,0xe7ddce,2.638)
  grille(entry.at(0,0,.143),2.208,.382,2.248,detail)
  for(const s of [-1,1])entry.add('stucco',0xe7ddce,s*1.411,1.142,0,.663,3.178,.283)
  entry.add('terracotta',0xe7b68c,0,.343,.611,returnWidth-.083,.098,1.24,0,0,.063)
  entry.box(0xe1ddd3,0,2.89,.05,.326,.174,.076)
  entry.add('light',0xffe6b3,0,2.908,.093,.231,.061,.048)
  p.box(0xb9b5ab,7.55,height-.264,.034,15.187,.18,.143)
  p.box(white,7.552,height,-.039,15.207,.135,.428)
  p.box(0xe3ddd0,7.559,height-.035,.171,15.203,.064,.071)
  p.add('stucco',0xe5e4da,17.13,1.294,-.358,4.056,3.608,.264,0,.013)
  p.box(0xb9c1ac,17.121,3.095,-.323,4.13,.111,.338)
  p.box(0xc98463,17.129,3.184,-.353,4.039,.076,.288)
  balcony(p,g,detail)
  number(p,'177',6.594,2.479,.35,.156,0)
  for(const x of [4.84,5.568,6.258]){
    const slit=p.at(x,1.854,.042)
    slit.box(0x71685c,0,0,0,.302,2.664,.088)
    for(const s of [-1,1])slit.box(0xe0ded6,s*.147,0,.056,.033,2.662,.042)
    for(let i=-1;i<=1;i++)slit.box(white,i*.057,0,.057,.023,2.648,.027)
    slit.box(white,0,-1.309,.058,.314,.047,.071)
  }
  if(!detail)return
  vent(p,14.469,.437,.606,.57,0xe8e6de)
  p.box(0xa5a39c,14.11,1.628,.037,.39,.427,.083)
  p.box(0x666763,14.111,1.736,.086,.232,.093,.031)
  p.box(0xbdbab0,6.594,2.804,.028,.504,.322,.036)
  p.box(0xfdf7f1,6.595,2.808,.053,.469,.283,.019)
  p.box(0xaa5650,6.588,2.854,.063,.347,.047,.015)
  p.box(0x444446,door-.237,1.344,.083,.119,.186,.121)
  p.box(0x826f65,door+.046,1.465,-.391,.176,.091,.071)
  damp(p,3.928,7.115,.078,.586,0xb9b0a4)
  damp(p,10.613,15.099,-.066,.567,0xaba497)
  damp(p.at(0,0,-.214),15.104,19.119,-.314,.973,0x93988a)
}
