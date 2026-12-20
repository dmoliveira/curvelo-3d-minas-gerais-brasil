import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'

type Block=(x:number,z:number,w:number,d:number)=>void
const clay=0xb45433,plaster=0xfff7e9,wood=0x927968,blue=0x214f88,iron=0x433637
const ochre=0xe49a58,green=0x507152,pi=Math.PI
export const craftApron=.944

function lantern(b:Batch,x:number){
  b.box(iron,x,2.85,.383,.046,.231,.071)
  b.box(iron,x,2.916,.529,.035,.033,.349)
  b.add('ring',iron,x,2.85,.536,.164,.147,.225,pi/2)
  b.add('post',iron,x,2.795,.701,.022,.281,.022)
  b.add('pyramid',iron,x,2.612,.706,.449,.127,.448)
  b.add('globe',0xffe2a0,x,2.423,.706,.186,.211,.191)
  for(const s of [-1,1]){
    for(const t of [-1,1])b.box(iron,x+s*.144,2.415,.706+t*.142,.019,.312,.02,0,-s*.175,t*.175)
    b.add('ring',iron,x+s*.059,2.426,.848,.108,.123,.235)
  }
  b.box(iron,x,2.269,.706,.263,.038,.261)
}

// Segmental timber lintel fitted to the rectangle above the opening.
function lintel(b:Batch,x:number,y:number,w:number,depth:number){
  const n=12
  for(let i=0;i<n;i++){
    const u=(i+.5)*2/n-1,rise=(1-u*u)*.138
    b.box(wood,x+u*w/2,y+rise,.194,w/n+.043,.126,depth,0,-.54*u/w)
    b.box(clay,x+u*w/2,y+.166+rise*.5,.167,w/n+.008,.242-rise,.211)
  }
}

function sash(b:Batch,x:number,pair:boolean,close:boolean){
  const w=1.174
  // Recesses stay open at the bottom. The player can see the shop
  // through them from the sidewalk and the stage from behind the pots.
  b.add('wall',plaster,x,.227,.079,w+.32,1.758,.229)
  b.add('wall',plaster,x,2.638,.076,w+.32,.296,.226)
  b.box(clay,x,1.077,.198,w+.326,.16,.197)
  b.add('wood',wood,x,1.143,.206,w+.246,.138,.318)
  for(const s of [-1,1]){
    b.box(clay,x+s*(w/2+.106),1.825,.176,.139,1.657,.188)
    b.add('wood',wood,x+s*(w/2+.031),1.858,.198,.122,1.463,.265)
    b.box(blue,x+s*(w/2-.047),2.171,.174,.043,.599,.067)
    b.box(blue,x+s*.18,2.212,.174,.039,.701,.058)
  }
  b.add('window',0x576986,x,2.151,.094,w-.077,.626,.063)
  for(const y of [1.858,2.174,2.476])b.box(blue,x,y,.181,w-.051,.052,.105)
  lintel(b,x,2.421,w+.168,.259)
  if(!close)return
  for(const k of pair?[-.233,.228]:[-.089]){
    const y=k<0?1.669:1.634
    b.add('post',iron,x+k,1.844,.174,.011,.225,.011)
    b.add('pot',clay,x+k,y-.074,.165,.212,.168,.212)
    b.add('disk',0x372525,x+k,y,.269,.064,.064,.066)
  }
  for(let i=0;i<3;i++){
    const u=x+(i-1)*.306
    b.add('pot',[0xbc6a46,0x86916c,0x874d38][i],u,1.21,.196,.209,.136,.197)
    b.add('tuft',i%2?0x788c44:green,u,1.338,.193,.264,.145+i*.039,.211)
  }
}

function entrance(b:Batch,close:boolean){
  // The west leaf folds inward. Leave a walkable slot in the same
  // position as the entrance pin. Two ceramic risers lead to the room.
  const x=.702
  b.add('azulejo',0xcfc992,x,.096,.438,2.046,.181,.907)
  b.add('marble',0x927d65,x,.174,.448,2.076,.035,.921)
  b.add('azulejo',0xe2dbab,x,.261,.204,1.887,.159,.483)
  b.add('marble',0x827668,x,.336,.193,1.913,.036,.515)
  for(const s of [-1,1]){
    b.add('wall',clay,x+s*.986,1.438,.185,.104,2.669,.211)
    b.add('wood',wood,x+s*.951,1.455,.209,.133,2.155,.269)
    lantern(b,x+s*1.322)
  }
  b.add('wood',0x874936,1.312,1.496,.137,.591,2.341,.078)
  b.add('wood',0x7b422f,-.234,1.468,-.381,.083,2.262,.983)
  lintel(b,x,2.492,1.923,.256)
  if(!close)return
  for(let i=0;i<7;i++){
    b.box(i%2?0x8f5441:0xa25d47,1.059+i*.086,1.45,.187,.081,2.159,.025)
    for(let j=0;j<3;j++){
      const y=.58+j*.824+.116*Math.sin(3.752*i+j)
      b.box(0xbc927a,1.056+i*.086,y,.204,.012,.289+.186*Math.cos(9*i-j),.018)
    }
  }
  for(const y of [.57,1.317,2.132]){
    b.add('ring',iron,1.372,y,.224,.176,.163,.347)
    b.add('ring',iron,1.224,y+.118,.224,.124,.118,.272)
    b.box(iron,1.31,y+.099,.222,.041,.256,.028,0,.649)
  }
  b.add('ball',iron,1.093,1.412,.248,.064,.088,.078)
}

function boundary(b:Batch,w:number,ground:Ground){
  const gate=atGrade(b,-w/2-.644,ground).at(0,0,.211)
  for(const s of [-1,1])gate.add('wall',plaster,s*.559,.613,0,.185,1.925,.301)
  gate.add('ring',iron,0,.873,.049,.878,.848,.467)
  for(let i=-4;i<=4;i++)gate.box(iron,i*.101,.803,.052,.017,1.554,.029)
  for(const y of [.061,1.581])gate.box(iron,0,y,.05,.99,.044,.051)
  gate.add('post',0x8d8986,-.542,1.433,.32,.064,2.853,.064)
  gate.box(plaster,-.542,2.557,.363,.696,.783,.044)
  gate.box(0x874737,-.542,2.557,.389,.655,.731,.025)
  gate.add('pot',plaster,-.54,2.574,.416,.302,.301,.088)
  gate.letters('Artesanato',plaster,-.542,2.472,.408,.562,.141)
  gate.letters('Dedo de Gente',plaster,-.542,2.315,.408,.577,.141)

  const court=atGrade(b,w/2+1.289,ground)
  court.add('wall',clay,0,.474,.007,2.592,1.747,.201)
  for(const s of [-1,1])court.box(clay,s*1.15,.541,.027,.201,1.842,.292)
  court.add('roof',0xaf5933,0,1.408,.026,2.681,.089,.441,0,0,.236)
}

export function craftFront(b:Batch,w:number,h:number,close:boolean,ground:Ground){
  for(const [l,r] of [[-w/2,-2.392],[-1.006,-.191],[1.588,2.313],[3.711,w/2]]){
    b.add('wall',plaster,(l+r)/2,1.171,.049,r-l,3.255,.276)
  }
  for(const [l,r] of [[-w/2,-.191],[1.588,w/2]]){
    b.add('wall',clay,(l+r)/2,-.033,.154,r-l,.737,.172)
  }
  b.add('wall',plaster,0,(2.681+h)/2,.071,w,h-2.668,.231)
  b.add('wood',0x30445e,0,h-.062,.393,w+.284,.116,.208)
  b.add('roof',0xb05533,0,h+.017,.132,w+.527,.082,.897,0,0,.206)
  if(close){
    for(let i=0;i<=42;i++){
      b.add('post',i%3?0xac5938:0xc16c42,(w+.315)*(i/42-.5),h-.032,.356,.156,.511,.096,0,0,pi/2-.206)
    }
    for(let i=-8;i<=8;i++)b.add('wood',0x34405a,i*.517,h-.157,.288,.084,.087,.541,0,0,.204)
  }
  entrance(b,close)
  sash(b,-1.701,false,close)
  sash(b,3.016,true,close)
  b.letters('Cooperativa',iron,-3.352,2.574,.245,1.513,.313)
  b.letters('Dedo',iron,-3.371,2.248,.196,.887,.478)
  b.letters('de',iron,-3.371,1.877,.196,.413,.357)
  b.letters('Gente',iron,-3.371,1.499,.196,.967,.459)
  b.letters('65',iron,4.046,2.839,.238,.227,.148)
  boundary(b,w,ground)
}

// An interpretation of the public display, based on the cooperative's
// catalogue. No claim about the actual arrangement inside the workshop.
function vase(b:Batch,x:number,y:number,z:number,i:number){
  const colors=[clay,0xe6b67a,0x934a31,0x537381,0xae765b]
  const w=.218+(i%3)*.044,h=.324+(i%4)*.043
  b.add('pot',colors[i%5],x,y,z,w,h,w)
  for(const k of [.381,.607])b.add('ring',i%2?clay:plaster,x,y+k*h,z,w*1.032,w*1.032,.161,0,0,pi/2)
  for(let j=0;j<8;j++){
    const a=j*pi/4
    b.add('blade',i%2?iron:ochre,x+Math.sin(a)*w*.49,y+h*.49,z+Math.cos(a)*w*.49,.056,.082,.025,a)
  }
}

function framedLandscape(b:Batch){
  // A small panel in the earth tones of the workshops.
  b.add('wood',0x593c2c,0,.026,-.022,1.891,.982,.094)
  b.box(0xf2b468,0,.026,.035,1.78,.881,.032)
  b.add('disk',0xffedb8,.419,.154,.054,.329,.329,.04)
  for(let i=0;i<3;i++)b.add('fanlight',[0xc9673b,0x9b4b38,0x70382b][i],[-.343,.25,-.229][i],-.401,.064+i*.009,
    [1.061,1.262,1.283][i],[1.071,.94,.59][i],.087)
  b.box(iron,-.424,-.151,.114,.041,.512,.021,0,.144)
  for(let i=-2;i<=2;i++)b.add('disk',0x575038,-.454+i*.086,.124-.023*i*i,.142,.225,.193,.043)
}

export function craftRoom(b:Batch,table:Batch,y:number,w:number,block:Block){
  block(-5.011,.24,1.302,.263)
  block(5.639,.033,2.543,.245)
  const floor=b.at(0,y,0)
  for(const s of [-1,1]){
    const shelf=floor.at(s*(w/2-.52),0,-3.578,-s*pi/2)
    block(s*(w/2-.456),-3.578,.789,4.699)
    shelf.add('wood',0x9d6844,0,.367,0,4.507,.732,.499)
    for(let i=-1;i<=1;i++)shelf.add('wood',wood,2.194*i,1.395,-.155,.093,1.676,.112)
    for(let j=0;j<3;j++){
      const level=.738+j*.559
      shelf.add('wood',0x9f734a,0,level,0,4.52,.062,.618)
      for(let i=0;i<7;i++){
        const x=(i-3)*.598
        if(j===1&&s<0){
          shelf.add('post',i%2?clay:ochre,x,level+.192,.022,.221,.332,.221)
          shelf.add('post',wood,x,level+.364,.022,.236,.035,.236)
          shelf.box(plaster,x,level+.191,.129,.164,.104,.018)
        }else if(j===2){
          shelf.add('pot',i%2?ochre:clay,x,level+.031,0,.244,.183,.253)
          shelf.add('tuft',green,x,level+.195,0,.311,.173,.264)
        }else vase(shelf,x,level+.031,.016,i+2*j)
      }
    }
    const plinth=floor.at(s*2.14,0,-2.853)
    block(s*2.14,-2.853,.972,1.807)
    plinth.add('wood',0x814729,0,.369,0,.886,.735,1.717)
    plinth.box(0xd8b378,0,.781,0,.968,.122,1.812)
    for(let i=0;i<3;i++)vase(plinth,0,.851,(i-1)*.476,i+1)
  }
  // Preserve the line of sight to the till down the main aisle.
  framedLandscape(table.at(0,1.694,-.932))
  for(const s of [-1,1]){
    for(let i=0;i<3;i++)vase(table,s*(1.114+i*.668),1.053,0,2+i)
    const shade=b.at(s*1.488,2.246,-4.073)
    shade.add('post',iron,0,.408,0,.026,.338,.026)
    shade.add('spire',s>0?0xcd6a3e:ochre,0,.139,0,.548,.335,.548)
    shade.add('globe',0xffde8c,0,-.045,0,.162,.154,.162)
  }
}
