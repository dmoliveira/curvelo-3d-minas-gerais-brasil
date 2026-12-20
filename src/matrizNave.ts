import {type Batch,pi} from './kit'
import {sideDoors,chapelDoor,towerDoor,churchFloor} from './matrizPlan'

type Block=(x:number,z:number,w:number,d:number,yaw?:number)=>void
const sides=[-1,1],paint=0xfffaef,milk=0xfff1d7,wood=0x65312a,stone=0xe7bb78,pale=0xffdfac
const glass=0x354247,lead=0x483d37,bronze=0xc69962
// Five bays from the tower to the step in the roof, then four under
// the lower eaves. The first opening of each group is a through door.
const joint=-3.706,span=(towerDoor.v-joint)/4.5,low=(joint-chapelDoor.v)*2
const top=joint+5*span,foot=joint-4*low

// Each jamb encloses a real opening in the wall. The dark leaves
// fold back into the room, clear of the two parallel routes.
function portal(b:Batch,gap:number,h:number,hand:number,block:Block,v:number){
  b.add('vault',wood,0,h,-.16,gap,.243,.432)
  for(const s of sides){
    b.box(wood,s*(gap/2+.081),h/2,-.124,.192,h+.107,.472)
    b.box(0x8a4131,s*(gap/2+.015),h/2,.128,.057,h,.067)
    const leaf=b.at(s*(gap/2+.094),.061,-.353,-s*pi/2)
    leaf.add('wood',wood,-s*gap/4,h/2,0,gap/2,h-.097,.101)
    for(let j=0;j<4;j++){
      const y=h*(j+.5)/4
      leaf.add('wood',0x894931,-s*gap/4,y,.063,gap/2-.207,h/4-.17,.073)
      leaf.box(wood,-s*gap/4,y,.095,gap/2-.309,h/4-.271,.042)
    }
    leaf.add('brass',bronze,-s*(gap/2-.152),1.201,.161,.054,.462,.062)
    block(hand*(9-.351-gap/4),v-hand*s*(gap/2+.019),gap/2,.116)
  }
  for(const [y,z,w,d,c] of [[-.073,.124,.32,.154,wood],[.201,.17,.532,.227,stone],
    [.274,.211,.619,.127,pale],[.359,.189,.683,.106,stone]])
    b.add('architrave',c,0,h+y,z,gap+w,.387,d)
  b.box(0x918579,0,.026,-.141,gap+.041,.067,.517)
}

function oculus(b:Batch){
  const d=1.127
  b.add('disk',glass,0,0,.079,d,d,1)
  b.add('ring',stone,0,0,.138,1.565,1.565,1.211)
  b.add('ring',pale,0,0,.182,1.417,1.417,.941)
  b.add('ring',stone,0,0,.152,1.304,1.304,1.069)
  b.add('arch',stone,0,.062,.136,1.793,1.763,1.245)
  for(const s of sides)b.add('curl',stone,.877*s,.014,.198,.203,.178,.096,s<0?pi:0)
  for(let i=0;i<3;i++)b.box(milk,0,0,.117,d,.047,.061,0,i*pi/3)
}

function colouredLight(b:Batch,j:number){
  const shades=[0xb5d95a,0xf6af49,0xcc5237,0xdf923e,0xa4d553,0xdd5748]
  b.add('disk',lead,0,0,0,1.21,1.21,1)
  b.add('ring',milk,0,0,.027,1.284,1.284,.966)
  b.add('ring',bronze,0,0,.061,1.212,1.212,.711)
  for(let i=0;i<6;i++){
    const a=i*pi/3
    b.add('lightPane',shades[(i+j)%6],0,0,.028,1.049,1.049,1,0,a)
    if(i<3)b.box(lead,0,0,.048,1.092,.058,.046,0,a)
  }
  b.add('disk',bronze,0,0,.089,.126,.126,1)
}

function fan(b:Batch,high:boolean){
  const h=high?1.861:2.114,w=high?1.121:1.203
  b.box(stone,0,-h/2,.067,w+.242,h+.211,.184)
  b.add('glass',glass,0,-h/2,.174,w,h,.066)
  b.add('fanlight',glass,0,0,.214,w,.638,1)
  b.add('architrave',stone,0,.077,.093,w+.236,.377,.168)
  b.add('architrave',stone,0,.196,.138,w+.492,.389,.254)
  b.add('architrave',pale,0,.246,.225,w+.579,.431,.158)
  b.box(pale,0,-h-.104,.163,w+.397,.11,.316)
  for(const i of [-.5,-.27,-.037,.037,.27,.5])
    b.box(milk,i*w,-h/2,.245,.042,h+.024,.054)
  for(const y of [-.66,-.02])b.box(milk,0,y,.243,w,.043,.051)
  for(const i of [-1,0,1])b.box(milk,i*.187,.134,.254,.033,.295,.039,0,-i*.896)
  if(high){
    b.box(paint,0,-h-.472,.136,1.407,.629,.123)
    for(const x of [-.416,0,.416]){
      b.add('arch',stone,x,-h-.475,.231,.421,.541,.973)
      for(const s of sides)b.box(stone,x+s*.184,-h-.625,.236,.063,.321,.071)
    }
    b.box(stone,0,-h-.81,.153,w+.278,.081,.274)
  }else for(const s of sides)b.box(milk,s*.201,-h+.191,.243,.033,.49,.045,0,-s*.878)
}

function grille(b:Batch){
  const w=1.417,h=2.54
  b.box(stone,0,-.092,.07,w+.384,h+.39,.127)
  b.add('glass',glass,0,-.042,.138,w,h,.064)
  b.add('fanlight',glass,0,1.228,.174,w,.671,1)
  for(let j=-4;j<=4;j++)b.box(0xcfc1a2,0,.011+j*.31,.207,w,.041,.038)
  for(const x of [-1,0,1])b.box(0x978a72,x*.366,.041,.22,.027,2.701,.041)
  for(const s of sides)b.box(pale,s*.77,-.038,.153,.109,h+.11,.189)
  b.box(pale,0,-1.399,.172,1.922,.121,.352)
  b.add('architrave',stone,0,1.239,.123,1.941,.497,.201)
  b.add('architrave',pale,0,1.358,.165,2.042,.524,.232)
}

function pilaster(b:Batch,height:number){
  b.box(stone,0,height/2,.085,.51,height,.228)
  b.box(pale,0,.42,.097,.678,.829,.273)
  for(const [y,d,h,w,c] of [[.894,.153,.114,.733,stone],[.978,.145,.061,.659,pale],
    [height-.237,.143,.153,.683,stone],[height-.135,.169,.079,.832,pale],
    [height-.051,.192,.102,.961,stone]])b.box(c,0,y,d,w,h,.176)
}

function towerSide(b:Batch,s:number){
  const west=s>0
  b.box(paint,0,5.462,.036,5.242,10.791,.146)
  for(const i of sides){
    b.box(stone,i*2.416,6.53,.119,.412,8.469,.263)
    b.box(pale,i*2.416,10.431,.151,.61,.24,.297)
  }
  for(let i=0;i<(west?4:1);i++)b.box(0xe2b87b,0,-.202-i*.388,.081,5.621,.381,.248)
  if(west){
    oculus(b.at(0,3.833,.134))
    b.add('disk',0x587d98,1.361,2.011,.226,.309,.309,1)
  }else{
    grille(b.at(0,3.781,.219))
    b.add('gable',stone,0,5.848,.297,2.489,.665,.428)
    b.add('gable',pale,0,5.824,.52,1.897,.429,.068)
    b.box(pale,0,5.526,.407,2.539,.142,.391)
  }
}

// Front and back are different widths. The short red roof below
// the chancel windows shelters the two smaller doorways.
function roof(b:Batch,w:number,y:number,h:number,v:number,d:number){
  b.add('gable',paint,0,y+h/2,v,w,h,d)
  const a=Math.atan2(h,w/2),distance=Math.hypot(h,w/2)
  for(const s of sides){
    b.add('roof',0xf9c39b,s*w/4,y+h/2+.074,v,distance+.623,.202,d+.25,0,-s*a)
    b.box(0x90432d,s*(w/2+.24),y-.076,v,.175,.161,d+.306)
  }
  b.add('post',0xa35138,0,y+h+.147,v,.306,d+.324,.306,0,0,pi/2)
}

function rear(b:Batch){
  b.box(paint,0,4.781,.071,12.761,9.656,.136)
  for(const s of sides){
    pilaster(b.at(6.038*s,0,.123),9.517)
    grille(b.at(3.394*s,2.414,.158))
  }
  grille(b.at(0,2.414,.158))
  b.box(0xd4b68e,0,-1.17,.106,18.071,2.421,.196)
  for(const [c,w,d,z] of [[stone,1.416,6.762,.172],[pale,1.258,6.58,.246],[glass,1.113,6.44,.323]]){
    b.box(c,0,7.517,z,w,d,.167)
    b.box(c,0,8.527,z+.007,d*.773,w,.167)
  }
  for(let i=-6;i<=6;i++){
    const x=i*.363
    b.box(lead,x,8.527,.448,.041,Math.abs(i)<2?1.187:1.135,.067)
    if(i< -1||i>1)b.box(0xbfaa8c,x,8.527,.473,.024,1.095,.071)
  }
  for(let j=0;j<18;j++){
    const y=4.364+j*.369
    b.box(lead,0,y,.439,Math.abs(y-8.527)<.559?4.919:1.127,.039,.067)
  }
  for(const x of [-.363,0,.363])b.box(lead,x,7.511,.449,.042,6.387,.066)
  for(const s of sides){
    b.box(paint,7.694*s,2.527,.061,2.764,5.115,.206)
    b.add('post',paint,s*6.314,2.674,.331,.12,5.477,.115)
  }
}

function flank(batch:Batch,block:Block,s:number){
  const yaw=s*pi/2
  const outer=batch.at(s*9,0,0,yaw)
  function solid(a:number,c:number){
    const z=(a+c)/2,d=c-a
    batch.add('wall',paint,s*8.853,2.637,z,.309,5.272,d)
    block(s*8.853,z,.317,d)
    batch.box(0xede0c9,s*8.714,1.147,z,.144,2.159,d)
    batch.box(0xe3d5ba,s*8.618,1.299,z,.132,.106,d)
  }
  let last=21
  for(const door of sideDoors){
    solid(door.v+door.gap/2,last)
    last=door.v-door.gap/2
    const y=door.lintel+.235
    batch.box(paint,s*8.853,(5.281+y)/2,door.v,.309,5.281-y,door.gap+.025)
    portal(outer.at(-s*door.v,0,0),door.gap,door.lintel,s,block,door.v)
  }
  solid(-21,last)
  batch.add('marble',0xe8cfac,s*8.879,-1.137,-2.141,.442,2.379,37.958)
  const middle=(top+joint)/2,back=(foot+joint)/2
  batch.add('wall',paint,s*8.853,7.629,(21+joint)/2,.307,4.795,21-joint)
  batch.add('wall',paint,s*6.199,7.399,back,.316,4.612,joint-foot)
  batch.box(paint,s*7.514,7.603,joint,2.963,4.814,.24)
  batch.box(milk,s*7.515,5.038,back,2.974,.197,joint-foot)
  // The tall wall ends in a plain return above the lean-to roof.
  const cover=batch.at(s*7.777,5.543,back-.314)
  cover.add('roof',0xffcaa9,0,0,0,3.493,.188,joint-foot+.315,0,-s*.261)
  cover.box(paint,s*1.624,-.499,0,.213,.178,joint-foot+.339)
  cover.box(0x93513a,s*1.633,-.351,0,.236,.128,joint-foot+.344)
  for(const end of [foot-.02,joint-.311])batch.add('post',0xf5f1e6,9.194*s,1.738,end,.126,6.912,.135)
  const frontWidth=top-joint
  for(const [y,h,d,c] of [[5.39,.271,.291,stone],[5.556,.113,.314,pale],
    [9.62,.14,.191,stone],[9.748,.112,.269,pale],[9.88,.166,.332,milk]])
    outer.box(c,-s*middle,y,d/2,frontWidth+.11,h,d)
  const upper=batch.at(s*6.355,0,0,yaw)
  upper.box(milk,-s*back,9.454,.113,joint-foot+.206,.183,.361)
  upper.box(stone,-s*back,9.566,.17,joint-foot+.244,.081,.428)
  for(let i=0;i<=5;i++){
    const v=top-span*i
    pilaster(outer.at(-s*v,0,0),5.282)
    pilaster(outer.at(-s*v,5.59,0),4.061)
    if(i===5)continue
    const z=v-span/2
    fan(outer.at(-s*z,8.733,0),true)
    if(i){
      oculus(outer.at(-s*z,3.691,0))
      colouredLight(batch.at(s*8.594,3.691,z,-yaw),i)
    }
    const high=batch.at(s*8.606,7.337,z,-yaw)
    high.add('light',0xffeed2,0,.29,.018,1.146,2.053,.092)
    for(let k=-1;k<=1;k++)high.box(bronze,.561*k,.29,.103,.052,2.159,.047)
    for(let k=-1;k<=1;k++)high.box(bronze,0,.29+k*1.038,.101,1.166,.039,.071)
  }
  for(let i=0;i<4;i++){
    const v=joint-i*low,z=v-low/2
    pilaster(outer.at(-s*(v-low),0,0),5.093)
    pilaster(upper.at(-s*(v-low),5.552,0),3.964)
    if(i)grille(outer.at(-s*z,2.51,0))
    else if(s<0)outer.add('disk',0x477fa3,-s*z-s*1.435,2.588,.141,.439,.439,1)
    fan(upper.at(-s*z,8.328,0),false)
  }
  towerSide(batch.at(s*9.09,0,19,yaw),s)
}

export function matrizShell(b:Batch,block:Block){
  // The roofline steps down just beyond the last round window.
  roof(b,18.189,10,2.816,(21+joint)/2,21-joint+.062)
  roof(b,12.752,9.62,2.232,(foot+joint)/2-.161,joint-foot-.117)
  for(const s of sides)flank(b,block,s)
  rear(b.at(0,0,-21.013,pi))
}

function pier(b:Batch,height:number,width:number){
  b.box(0xe5d4b3,0,height/2,0,width,height,width)
  for(let i=0;i<4;i++){
    const face=b.at(0,0,0,i*pi/2)
    face.box(paint,0,height*.561,width*.504,width*.748,height*.711,.059)
    face.box(0xf1dfb8,0,height*.561,width*.539,width*.607,height*.686,.046)
  }
  b.add('marble',0x988a76,0,.486,0,width+.235,.972,width+.235)
  for(const [y,w,h,c] of [[.125,.343,.232,0x716657],[.931,.31,.112,0x776852],
    [1.073,.261,.174,milk],[height-.418,.174,.112,milk],[height-.312,.238,.081,bronze],
    [height-.185,.368,.136,milk],[height,.573,.212,paint]]){
    b.box(c,0,y,0,width+w,h,width+w)
  }
}

// Faceted, boarded nave ceiling. The cream arch and two smaller
// openings mark the transition to the narrower chancel.
function lining(b:Batch,w:number,y:number,length:number){
  const half=w/2,third=w*.24
  b.box(0xfff8e9,0,y,0,2*third,.137,length)
  for(const i of sides){
    const a=Math.atan2(1.322,half-third)
    const span=Math.hypot(half-third,1.322)
    b.box(0xf7efdc,i*(half+third)/2,y-.661,0,span+.024,.152,length,0,-i*a)
    for(const [x,h] of [[third,y],[half-.08,y-1.322]])
      b.box(milk,i*x,h-.081,0,.197,.199,length+.022)
    for(let j=0;j<12;j++){
      const t=(j+.5)/12
      b.box(0xe5dcc7,i*(third+t*(half-third)),y-1.322*t-.082,0,.012,.028,length,0,-i*a)
      b.box(0xe8e1cc,i*t*third,y-.07,0,.011,.023,length)
    }
  }
}

export function parishAisles(batch:Batch,block:Block){
  const b=batch.at(0,churchFloor,0)
  // The same short carpet as the five dark chancel steps. The rest
  // of the centre aisle is polished pink stone.
  b.add('marble',0xf2d7c1,0,.003,5.004,2.739,.02,31.899)
  for(const s of sides){
    b.box(0x897364,1.307*s,.016,5.031,.073,.017,31.996)
    for(const door of sideDoors){
      b.add('marble',0xf4ddc8,s*5.146,.004,door.v,7.597,.028,door.gap-.081)
      for(const d of sides)b.box(0x897364,s*5.11,.023,door.v+d*(door.gap/2-.072),7.491,.018,.061)
    }
  }
  const arch=b.at(0,0,joint+.14)
  arch.add('vault',milk,0,6.613,0,9.326,2.872,.562)
  arch.box(milk,0,9.914,0,9.406,.971,.574)
  for(const s of sides){
    arch.add('arch',0xd9c4a1,0,6.621,s*.316,10.04,6.216,1.02)
    arch.add('arch',paint,0,6.621,s*.358,9.842,6.002,.883)
    pier(arch.at(s*5.018,0,0),6.606,.708)
    block(s*5.018,joint+.14,.912,.919)
    const wing=arch.at(s*7.026,0,0)
    wing.add('vault',milk,0,2.445,0,3.346,1.868,.354)
    wing.box(0xe7d9bb,0,4.659,0,3.363,.943,.359)
    wing.add('arch',0xd6c3a2,0,2.44,.21,3.632,4.062,.967)
    arch.box(paint,s*5.658,8.046,0,1.274,3.134,.417)
    arch.box(milk,s*5.377,9.696,0,1.446,1.456,.568)
    arch.box(milk,s*5.473,5.627,0,.22,2.243,.341)
    for(const h of [3.947,4.161,4.304])wing.box(paint,0,h,.227,3.374,.071,.107)
    arch.box(paint,s*5.46,7.843,0,1.841,2.878,.364)
    arch.add('vault',paint,s*5.396,6.519,0,1.526,.889,.447)
    for(let i=0;i<6;i++){
      const v=top-span*i
      const relief=b.at(s*8.412,0,v,-s*pi/2)
      pier(relief,6.281,.453)
      block(s*8.405,v,.69,.681)
      if(i<5){
        const bay=relief.at(-s*span/2,6.301,0)
        bay.add('vault',0xecdcbc,0,0,.087,span,2.592,.468)
        bay.add('arch',milk,0,0,.305,span*1.081,5.613,1.229)
        bay.box(milk,0,2.911,.069,span,.596,.609)
      }
    }
    b.box(paint,s*8.436,9.144,8.252,.826,.409,24.104)
    b.box(milk,s*8.173,8.911,8.252,.512,.153,24.104)
    for(let i=0;i<4;i++){
      const v=joint-low*(i+.5)
      const side=b.at(s*6.012,7.105,v,-s*pi/2)
      side.add('lancet',0xffffdd,0,.097,0,1.21,2.464,1)
      side.add('arch',0xe9d5b0,0,.626,.056,1.387,1.502,.963)
      for(const k of [-1,0,1])side.box(bronze,k*.586,-.184,.051,.04,1.986,.051)
      side.box(milk,0,-1.121,.071,1.46,.163,.286)
    }
  }
  lining(b.at(0,0,8.547),17.413,10.307,24.773)
  lining(b.at(0,0,-12.371),12.418,9.815,17.346)
}
