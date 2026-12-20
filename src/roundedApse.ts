import {pi,type Batch} from './kit'
import {cream,trim,shadow,iron,wood,sides,cornice} from './geraldoDetails'
import {apseZ,rearWest,westEnd} from './basilicaPlan'
import {stairGable} from './secretaria'

const ivory=0xfff2c9,ochre=0xeabe84,coloured=0x343044
// The outside curve and interior half-dome share the same centre.
// Eight bays carry the half roof. Each springing has its own radial trim.
export function roundChancel(b:Batch){
  const root=b.at(0,0,apseZ)
  const n=8,arc=pi/n,r=5.577,face=r*Math.cos(arc/2),w=2*r*Math.sin(arc/2)
  function corniceBand(side:Batch,width:number){
    cornice(side,width,13.887)
    side.box(trim,0,13.543,.054,width,.391,.134)
    for(let j=0;j<5;j++){
      const x=(j-2)*width/5
      side.add('fanlight',cream,x,13.342,.124,width*.148,.349,1)
      if(j<4)side.box(trim,x+width/10,13.292,.065,.11,.232,.142)
    }
  }
  function bay(skin:Batch,width:number,glass:boolean){
    skin.add('wall',cream,0,10.993,-.133,width+.059,5.906,.282)
    corniceBand(skin,width)
    skin.box(trim,-width/2,10.97,.06,.253,5.97,.179)
    if(glass){
      skin.box(ochre,0,10.384,.063,.947,3.163,.081)
      skin.add('arch',ochre,0,11.94,.114,1.013,1.031,1.153)
      skin.add('window',coloured,0,10.364,.134,.782,3.214,.038)
      skin.add('fanlight',coloured,0,11.955,.164,.814,.822,1)
      skin.box(iron,0,10.383,.166,.029,3.326,.023)
      for(let i=0;i<10;i++)skin.box(iron,0,8.913+.342*i,.176,.784,.029,.041)
    }else{
      const a=width-.464
      skin.add('arch',ochre,0,11.939,.028,a+.043,a,.873)
      for(const s of sides)skin.box(ochre,s*a*.464,10.338,.039,.076,3.206,.088)
    }
  }
  for(const s of sides){
    const side=b.at(s*5.491,0,(westEnd+apseZ)/2,s*pi/2)
    for(const i of sides)bay(side.at((westEnd-apseZ)/4*i,0,0),(westEnd-apseZ)/2,i===s)
  }
  for(let i=0;i<n;i++){
    const row=root.at(0,0,0,pi/2+(i+.5)*arc).at(0,0,face)
    bay(row,w,i===1||i===6)
  }
  root.add('apseTiles',0xe6a16e,0,15.773,0,11.562,3.671,11.562)
}

function light(b:Batch,h:number,wide=false,blind=false){
  const w=wide?2.198:1.17
  for(const s of sides){
    b.box(trim,s*(w/2+.061),h/2,.114,.141,h,.219)
    for(const v of [.17,h*.6,h-.079])b.box(trim,s*(w/2+.141),v,.117,.115,.209,.198)
  }
  b.add('arch',trim,0,h,.132,w+.301,w+.301,1.523)
  b.box(trim,0,h+w*.511+.046,.136,.207,.223,.263)
  b.box(trim,0,-.034,.16,w+.511,.123,.417)
  b.box(shadow,0,-.096,.149,w+.493,.067,.356)
  for(const i of wide?sides:[0]){
    const x=i*.47,width=wide?.733:1.063,height=h+(wide?-.168:0)
    b.box(wood,x,height*.5,.138,width,height,.121)
    if(!blind)b.add('window',coloured,x,height*.5,.201,width-.109,height-.036,.041)
    b.add('fanlight',coloured,x,height,.194,width,width,1)
    b.add('arch',wood,x,height,.217,width+.079,width+.093,1.073)
    b.box(iron,x,height*.5,.238,.041,height,.058)
    for(let j=1;j<=3;j++)b.box(iron,x,height*j/3,.239,width,.04,.073)
  }
}

function lowDoor(b:Batch,width:number){
  b.add('wood',wood,0,1.697,.103,width,2.628,.136)
  b.box(trim,0,3.052,.138,.22,.233,.256)
  for(const s of sides){
    b.box(trim,s*width/2,1.653,.114,.211,2.799,.337)
    b.box(trim,s*width/4,2.959,.139,width*.559,.189,.298,0,-s*.137)
    b.box(trim,s*(width/2+.13),2.819,.158,.157,.303,.279)
    b.add('window',0x312b28,s*width*.226,1.937,.194,width*.396,1.723,.059)
    for(const y of [1.333,1.949,2.371])b.box(wood,s*width*.217,y,.247,width*.413,.062,.051)
  }
}

function gardenDoor(b:Batch){
  b.add('wood',wood,0,1.668,.169,1.82,3.354,.224)
  b.add('fanlight',0x91907a,0,3.31,.247,1.886,1.847,1)
  b.add('arch',iron,0,3.31,.279,1.982,1.953,1)
  b.add('gable',trim,0,4.319,.078,2.969,1.207,.326)
  for(let i=1;i<6;i++){
    const a=i*pi/6
    b.box(iron,.471*Math.cos(a),3.329+.471*Math.sin(a),.288,.953,.034,.046,0,a)
  }
  for(const s of sides){
    b.box(trim,s*1.196,1.964,.114,.477,3.972,.388)
    b.box(shadow,s*1.219,3.732,.168,.56,.144,.361)
    b.box(ivory,s*.751,4.357,.122,1.943,.09,.445,0,-s*.675)
    b.box(trim,s*1.288,4.842,.082,.212,.221,.143,0,.785)
    b.add('brass',0x956e3f,s*.132,1.529,.327,.061,.557,.076)
  }
}

export function chancelWest(b:Batch){
  const face=b.at(rearWest,0,0,-pi/2)
  const start=-28.45,shoulder=-24.04,len=westEnd-start,mid=(westEnd+start)/2,h=8.86
  const skin=face.at(mid,0,.084)
  skin.add('wall',cream,0,4.341,-.059,len,9.039,.168)
  skin.box(trim,0,.418,.064,len,.947,.106)
  skin.box(ivory,0,.936,.109,len,.08,.288)
  cornice(skin,len,h,.094)
  skin.box(trim,0,h-.351,.088,len,.389,.164)
  for(let i=0;i<38;i++)skin.box(trim,-len/2+(i+.5)*len/38,h-.599,.076,.233,.171,.136)
  const tower=face.at((start+shoulder)/2,0,.342)
  stairGable(tower,shoulder-start,h,7.219,true)
  tower.add('wall',cream,0,4.417,-.082,shoulder-start,h+.08,.37)
  tower.box(trim,0,.413,.131,shoulder-start,.947,.131)
  for(const s of sides){
    tower.box(trim,2.06*s,4.415,.193,.262,8.871,.246)
    for(let i=0;i<11;i++)tower.box(trim,1.932*s,1.149+i*.733,.21,.412,.364,.251)
    tower.box(trim,1.183*s,8.296,.207,.274,.272,.176,0,.785)
  }
  light(tower.at(0,4.013,.189),2.572,true)
  lowDoor(tower.at(0,0,.163),1.62)
  tower.box(ivory,0,h+.979,.498,.346,.104,.068)
  tower.box(ivory,0,h+.979,.499,.112,.36,.069)
  for(const z of [-22.971,-17.542]){
    const bay=face.at(z,0,.179)
    light(bay.at(0,4.126,0),2.632)
    lowDoor(bay,1.283)
  }
  const door=face.at(-20.292,0,.213)
  gardenDoor(door)
  light(door.at(0,5.522,0),1.173)
  face.box(trim,-15.948,4.535,.21,.46,9.118,.289)
  face.add('pyramid',ivory,-15.948,9.181,.176,.524,.271,.432)
  const pair=face.at(-13.497,0,.18)
  light(pair.at(0,4.12,0),2.629,true)
  lowDoor(pair,2.078)
}
