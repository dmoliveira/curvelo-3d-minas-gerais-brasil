import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'

const chalk=0xfffdf4,shadow=0xd1cbbf,black=0x252326
const yellow=0xffcf23,pink=0xc31963,plum=0x881346,violet=0x422871

function pinnacle(b:Batch,x:number,y:number,color:number){
  b.box(color,x,y+.103,.151,.343,.214,.365)
  b.box(color,x,y+.225,.151,.394,.065,.398)
  b.add('post',color,x,y+.316,.151,.141,.153,.147)
  b.add('ball',color,x,y+.429,.151,.263,.29,.263)
}

export function twinWindows(b:Batch,w:number,h:number,close:boolean){
  b.add('brick',0x68615b,0,.153,.141,w,.714,.226)
  b.box(shadow,0,.962,.122,w,.861,.176)
  b.box(chalk,0,.964,.202,w-.316,.774,.107)
  for(let j=-2;j<=2;j++){
    const x=j*.706
    b.add('disk',shadow,x,.938,.267,.403,.403,1)
    b.add('ring',chalk,x,.943,.277,.434,.434,1.22)
    b.add('disk',chalk,x,.954,.284,.31,.31,1)
  }
  b.box(chalk,0,1.316,.229,w-.495,.145,.427)
  for(const s of [-1,1]){
    const x=s*.821
    b.box(black,x,2.377,.142,1.534,2.047,.136)
    b.add('window',0x343435,x,2.185,.233,1.389,1.541,.093)
    b.add('fanlight',shadow,x,3.402,.209,1.583,1.213,1)
    b.add('fanlight',0xf9f6ef,x,3.402,.22,1.336,.949,1)
    b.add('arch',chalk,x,3.39,.256,1.721,1.404,1.924)
    for(const t of [-1,1]){
      // Heavy curtains drawn back behind the mullions.
      b.box(0xf4f0e7,x+t*.544,2.417,.293,.243,1.06,.028,0,t*.19)
      b.box(0xe1ddd6,x+t*.587,1.667,.293,.197,.52,.03,0,-t*.219)
      b.box(black,x+t*.248,2.19,.335,.036,1.587,.041)
    }
    b.box(black,x,2.976,.332,1.501,.049,.068)
    for(let i=-2;i<=2;i++)b.add('glass',0x645e57,x+i*.289,3.185,.256,.254,.325,.039)
    for(const x of [s*(w/2-.12),s*1.763])b.box(chalk,x,2.312,.228,.22,3.961,.316)
    b.box(shadow,s*1.984,2.372,.102,.203,3.089,.133)
    pinnacle(b,s*(w/2-.251),h,chalk)
  }
  b.add('post',chalk,0,2.46,.323,.186,2.256,.186)
  for(const [y,d] of [[1.459,.294],[1.581,.223],[3.338,.239],[3.452,.344]])
    b.add('post',chalk,0,y,.311,d,.121,d)
  for(const y of [4.205,h-.107]){
    b.box(shadow,0,y-.095,.115,w+.121,.107,.376)
    b.box(chalk,0,y,.183,w+.164,.139,.547)
  }
  b.box(chalk,0,h+.119,.113,3.282,.226,.253)
  b.add('fanlight',chalk,0,h+.204,.203,2.922,1.565,1)
  b.add('arch',shadow,0,h+.172,.219,3.012,1.662,2.396)
  b.add('arch',chalk,0,h+.178,.316,2.966,1.691,2.421)
  b.add('arch',shadow,0,h+.176,.223,2.583,1.358,1.786)
  b.add('ring',shadow,0,h+.393,.244,.544,.544,1.593)
  if(close)for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    b.add('ball',chalk,.162*Math.cos(a),h+.393+.162*Math.sin(a),.288,.146,.146,.107)
  }
  b.box(0xebe6db,0,4.558,.116,1.003,.279,.112)
  b.box(0x7c7e82,0,.89,.338,1.917,.459,.071)
  b.box(0xfafaf7,0,.89,.381,1.877,.417,.036)
  b.add('ring',0x445468,0,.918,.412,.148,.154,.361)
  b.add('brick',0x8b8579,0,.066,.457,3.773,.279,.434)
  b.box(0x3f422a,0,.206,.457,3.642,.041,.375)
  for(let j=-5;j<=5;j++){
    const plant=b.at(j*.317,.225,.475,j*1.751)
    for(const t of [-1,0,1])plant.add('blade',t?0x50713a:0x819542,t*.112,t?.221:.308,0,.167,t?.606:.832,.156,0,-t*.606)
  }
}

export function festa(b:Batch,w:number,h:number,close:boolean){
  b.add('wall',yellow,0,h/2-.139,.116,w,h+.234,.153)
  b.box(0xffb517,0,.348,.228,w,.938,.164)
  if(close)for(let i=1;i<5;i++)b.box(0xd38318,0,i*.172,.319,w,.023,.041)
  for(const [y,d] of [[.841,.132],[3.197,.137],[4.324,.16],[h-.105,.134]]){
    b.box(plum,0,y-.058,.26,w+.108,d,.276)
    b.box(pink,0,y,.333,w+.116,d,.303)
  }
  for(const s of [-1,1]){
    const x=s*w*.328
    b.box(plum,x,2.493,.297,1.312,3.374,.114)
    b.box(pink,x,2.546,.346,1.312,3.346,.111)
    b.box(yellow,x,2.001,.409,1.042,2.141,.048)
    b.box(violet,x,3.702,.419,1.081,.728,.055)
    b.box(pink,x,3.195,.461,1.32,.144,.115)
    for(let j=-2;j<=2;j++){
      const a=j*.278
      b.box(pink,x+.377*Math.sin(a),3.336+.377*Math.cos(a),.467,.04,.781,.043,0,-a)
    }
    for(const t of [-1,1])b.box(pink,x+t*.612,2.578,.449,.109,3.312,.197)
    b.box(violet,x,1.496,.483,1.06,.631,.072)
    b.box(0xffca32,x,1.496,.53,.979,.537,.042)
    b.box(violet,x,1.496,.567,.88,.453,.035)
    for(const t of [-1,1])b.add('ring',0xffd871,x+t*.207,1.499,.603,.379,.31,.81)
    b.add('arch',pink,s*2.514,h-.151,.367,1.44,.91,1.721,0,Math.PI)
    b.box(pink,s*2.662,h-.279,.36,.114,.749,.174)
    b.box(pink,s*(w/2-.255),2.528,.284,.101,h,.162)
  }
  // Shop threshold, shelves, projecting canopy and its scalloped valance.
  b.box(plum,0,1.671,.424,2.66,3.121,.203)
  b.add('window',0x241932,0,1.663,.537,2.411,2.843,.085)
  if(close)for(const s of [-1,1])for(let j=0;j<5;j++){
    const x=s*.98,y=.532+j*.375
    b.box(0x694542,x,y,.642,.379,.054,.124)
    b.box([0xb87d99,0xa0aa74,0x9484b3][j%3],x,y+.151,.63,.289,.198,.075)
  }
  for(let j=0;j<2;j++)b.add('brick',0x938070,0,.044+j*.118,1.006-j*.325,2.514,.152,.363)
  b.box(violet,0,3.041,.956,2.943,.102,1.217,0,0,.277)
  for(let j=-5;j<=5;j++){
    const color=j%2?0x392566:0x513489
    b.box(color,j*.265,3.093,.975,.266,.046,1.219,0,0,.277)
    b.add('fanlight',color,j*.265,2.898,1.572,.271,.308,1,0,Math.PI)
  }
  b.box(0xfdd35d,0,3.909,.492,3.323,1.047,.126)
  b.box(pink,0,3.91,.576,3.251,.956,.095)
  b.add('fanlight',0xffda4c,0,4.373,.559,3.231,.914,1)
  b.add('fanlight',pink,0,4.374,.621,3.108,.828,1)
  b.letters('Fazendo a Festa',0xffe775,0,4.012,.651,3.126,.596)
  for(const [i,n] of (['7','9','4'] as const).entries())b.letters(n,violet,1.456,2.751-i*.267,.431,.194,.323)
  // Stepped pediment, paired circular bands and three finial clusters.
  b.add('fanlight',yellow,0,h-.058,.272,3.899,2.525,1)
  for(const r of [3.424,4.017])b.add('arch',pink,0,h-.059,.337,r,r*.679,2.427)
  for(const x of [-1.89,0,1.89])pinnacle(b,x,h+(x?0:1.097),violet)
}

export function drive(b:Batch,walls:Walls,ground:Ground){
  const x=159.831,z=-569.077,yaw=-1.533
  const entrance=b.at(x,ground(x,z),z,yaw)
  for(const s of [-1,1]){
    entrance.box(chalk,s*1.524,2.336,.068,.264,5.146,.513)
    walls.add(x+.058*s,z+1.524*s,.513,.264,yaw+Math.PI/2)
    entrance.box(shadow,s*1.529,2.984,.112,.365,.186,.599)
    entrance.add('brass',black,s*1.534,2.754,.596,.061,.071,.673)
    entrance.add('ring',black,s*1.533,2.586,.564,.329,.308,.619,Math.PI/2)
    entrance.add('spire',black,s*1.531,2.664,.872,.306,.171,.312)
    entrance.add('globe',0xffebbd,s*1.531,2.466,.872,.217,.286,.217)
  }
  entrance.add('vault',chalk,0,2.971,.069,2.798,1.221,.512)
  entrance.box(chalk,0,4.591,.067,3.377,.847,.515)
  entrance.add('arch',shadow,0,2.967,.364,2.952,2.613,1.991)
  entrance.box(chalk,0,5.034,.132,3.412,.179,.736)
  const leaf=b.at(161.932,ground(161.932,-570.442),-570.442,.025)
  for(const y of [.183,1.539,2.881])leaf.box(chalk,0,y,0,3.351,.107,.12)
  for(let j=-11;j<=11;j++)leaf.box(chalk,.143*j,1.521,.028,.051,2.745,.046)
  walls.add(161.932,-570.442,3.351,.13,.025)
  const door=b.at(166.338,ground(166.338,-569.077),z,-Math.PI/2)
  door.box(0x5e4434,0,1.237,0,3.41,2.814,.146)
  for(let i=-9.5;i<10;i++)door.add('wood',0xc59b64,i*.166,1.352,.106,.156,2.51,.066)
  for(const s of [-1,1]){
    for(const y of [.229,2.47])door.box(0x724f3f,s*.827,y,.196,1.614,.117,.092)
    door.box(black,s*.107,1.121,.175,.044,.276,.14)
  }
  walls.add(166.338,z,.132,3.412)
}

export function rankWall(b:Batch,w:number,h:number,close:boolean){
  const slate=0x525a56
  b.add('wall',slate,0,.548,.109,w,1.563,.139)
  b.add('wood',0x564337,0,h+.017,.279,w+.237,.147,.57)
  b.box(0xe3dcc2,0,h+.573,-1.608,w+.331,.133,4.419,0,0,.273)
  b.box(0x9faaa0,0,1.33,.151,w,.067,.193)
  b.box(0x708066,0,h-.094,.156,w+.042,.169,.309)
  for(let i=0;i<4;i++){
    const x=-w/2+1.781+i*3.047
    b.box(slate,x,2.347,.094,2.342,.988,.155)
    for(let j=-1;j<=1;j++){
      b.add('window',0x1c2e2b,x+j*.751,2.342,.203,.681,.873,.057)
      if(close)for(let k=-2;k<=2;k++)
        b.box(0x55625c,x+j*.751,2.34+k*.156,.246,.692,.051,.095,0,0,.38)
    }
  }
  b.box(chalk,w/2-1.324,1.294,.206,1.706,2.83,.151)
  if(close)for(let i=-6;i<=6;i++)b.box(0xced2c5,w/2-1.324+i*.119,1.301,.301,.034,2.673,.048)
}
