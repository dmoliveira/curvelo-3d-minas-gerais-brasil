import {pi,type Batch,random} from './kit'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const sides=[-1,1]
const white=0xfffdf4,putty=0xdedbcf,timber=0x563b30,clay=0xb97553
const steel=0xa4a59d,iron=0x5c5c5a,shadow=0x312c2a

// Inlet and outlet of one tiled roof. Local z points down the slope
// towards the sidewalk. Expose the battens at the gable as well as
// at the eave, where the half round covers extend past the fascia.
function tiles(p:Batch,w:number,run:number,rise:number,over:number,close:boolean){
  const angle=Math.atan2(rise,run),length=Math.hypot(run,rise)
  const end=over/Math.cos(angle),d=length+end
  const point=(j:number)=>p.at(0,-j*Math.sin(angle),j*Math.cos(angle))
  const sheet=point(d/2)
  sheet.box(0x734637,0,.015,0,w,.086,d,0,0,angle)
  sheet.add('roof',0xf0d3bf,0,.083,0,w+.035,.089,d+.017,0,0,angle)
  const tip=point(d-.094)
  tip.box(timber,0,-.089,0,w+.012,.137,.097,0,0,angle)
  if(!close)return
  const n=Math.ceil(w/.603)
  for(let j=0;j<=n;j++){
    const x=(j/n-.5)*(w-.112)
    sheet.box(timber,x,-.078,0,.096,.148,d-.019,0,0,angle)
  }
  const rows=Math.round(d/.361)
  for(let i=1;i<rows;i++)point(i*d/rows).box(0x4c372c,0,-.038,0,w-.067,.048,.065,0,0,angle)
  const count=Math.round(w/.194)
  for(let j=0;j<count;j++){
    tip.add('tileEnd',[clay,0x955b41,0xb4745a,0xa8654d,0x89513b][j%5],w*((j+.5)/count-.5),.105,-.217,.167,.147,.369,0,0,angle)
  }
}

function ridge(p:Batch,w:number,d:number,eave:number,rise:number,over:number,paint:number,close:boolean){
  const root=p.at(0,eave+rise,-d/2)
  root.add('gable',paint,0,-rise/2,0,d,rise,w,pi/2)
  for(const s of sides)tiles(root.at(0,0,0,s<0?pi:0),w+2*over,d/2,rise,over,close)
  root.add('post',0x925036,0,.149,0,.232,w+2*over+.119,.232,0,pi/2)
}

// A welded rhombus clipped to the frame. Each diagonal is one piece,
// including the half diamonds where the grid meets a vertical stile.
export function diamonds(p:Batch,w:number,h:number,dx:number,dy:number,dia:number,color:number){
  const n=Math.ceil(.5*(w/dx+h/dy))
  for(let j=-n;j<=n;j++){
    const l=Math.max(-w/2,j*dx-h*dx/(2*dy)),r=Math.min(w/2,j*dx+h*dx/(2*dy))
    if(l+.001>=r)continue
    const mid=(l+r)/2,width=Math.hypot(r-l,(r-l)*dy/dx)
    for(const s of sides)p.box(color,mid,s*(mid/dx-j)*dy,0,width,dia,dia,0,s*Math.atan2(dy,dx))
  }
}

function lace(p:Batch,close:boolean,open:boolean){
  p.box(0xc2beb1,0,0,.026,1.542,1.419,.108)
  p.box(white,0,0,.081,1.505,1.378,.042)
  p.add('window',0x554d45,0,0,.114,1.369,1.251,.039)
  for(const s of sides){
    p.box(0x928881,s*.36,0,.143,.038,1.209,.053)
    p.box(putty,0,s*.587,.14,1.328,.032,.055)
  }
  if(open)p.box(0x282123,0,0,.153,.427,1.119,.03)
  else p.add('wall',0xb7a9a5,0,0,.15,.421,1.096,.022)
  if(!close)return
  // Two crosses of curled wire in the middle of each of three columns.
  for(let i=-3;i<=3;i++)p.box(putty,i*.222,0,.183,.012,1.287,.018)
  for(let j=-3;j<=3;j++)p.box(putty,0,j*.209,.184,1.368,.014,.018)
  diamonds(p.at(0,0,.186),1.361,1.26,.444,.418,.012,white)
  for(const x of [-.444,0,.444])for(const y of [-.209,.209]){
    const q=p.at(x,y,.193)
    for(const a of sides)for(const s of sides)
      q.add('ring',white,a*.038,s*.042,0,.064,.088,.127,0,-a*s*.662)
  }
}

function corner(p:Batch,w:number,close:boolean){
  const d=7.292
  p.add('wall',white,0,1.841,-d/2,w,5.087,d)
  const side=p.at(w/2,0,-d/2,pi/2)
  ridge(p,w,d,4.375,1.214,.724,white,close)
  p.add('wall',putty,0,.089,.026,w+.075,1.933,.063)
  side.add('wall',putty,0,-.232,.026,d+.075,1.796,.063)
  if(close){
    p.add('damp',white,0,.497,.064,w,1.289,1,0,.0433)
    side.add('damp',0xfff7e8,0,.417,.064,d,.833,1,0,.035)
  }
  for(const x of [-3.447,-.621,2.782])lace(p.at(x,2.576,.006),close,false)
  for(const x of [-2.246,1.452])lace(side.at(x,2.576,.006),close,true)
  for(const s of sides){
    const end=side.at(s*1.339,5.138,.064)
    end.box(timber,0,0,.214,.096,.135,.724)
    end.box(timber,0,-.247,.21,.065,.633,.082,0,0,.743)
  }
}

function blueWall(p:Batch,w:number,close:boolean){
  p.add('wall',0x485366,0,1.342,-.15,w+.02,4.004,.306)
  p.add('wall',0x354257,.121,1.47,-3.815,w-.291,3.956,7.191)
  p.add('wall',0x6f6a60,0,3.363,-.086,w+.059,.079,.248)
  const lean=p.at(.524,3.906,-4.115,pi)
  tiles(lean,w-.654,3.525,.538,.257,close)
  p.add('mural',white,0,1.699,.019,w,3.221,1)
  if(!close)return
  const rng=random(17062)
  for(let i=0;i<8;i++){
    const v=1.25+i*.088
    const n=i<4?4:3
    for(let j=0;j<n;j++){
      const u=-2.112+.252*j+i*.048+(i%2)*.086
      if(j===0&&rng()<.28)continue
      p.box([0x955139,0xbd603d,0xc7724e,0x9c543e][Math.floor(rng()*4)],u,v,.024,.234,.079,.022)
    }
  }
  p.add('damp',0xc8b4a9,0,.368,.044,w,1.063,1,0,.0433)
  const slab=p.at(.019,.37,.211)
  slab.box(iron,0,0,0,.29,.907,.108,0,0,-.391)
}

function metalWindow(p:Batch,open:boolean,close:boolean){
  p.box(0xdcb8a3,0,0,.028,1.514,1.326,.102)
  p.box(iron,0,0,.094,1.457,1.245,.066)
  p.box(shadow,0,0,.132,1.38,1.161,.039)
  p.box(0xb6a08f,0,-.651,.136,1.566,.059,.289)
  for(let i=-1;i<=1;i++){
    const q=p.at(.457*i,0,.153)
    if(open&&i>-1)continue
    q.add('window',0xa9946e,0,.123,.011,.421,.884,.027)
    q.box(0x848581,0,-.413,.014,.434,.334,.031)
    for(const s of sides)q.box(steel,0,.12+s*.22,.055,.432,.031,.043)
    q.box(steel,.214,0,.054,.041,1.176,.043)
    q.box(steel,0,-.241,.055,.44,.029,.043)
    if(close)for(let k=0;k<9;k++)q.box(steel,0,-.28-k*.034,.061,.436,.012,.038,0,0,.288)
  }
  for(const s of sides)p.box(steel,0,s*.578,.21,1.394,.052,.034)
}

function blushHouse(p:Batch,w:number,close:boolean){
  const shell=p.at(0,0,0),peach=0xf7d9c7
  // The old cadastral side lines drift west towards the back. Shear
  // the side walls only. The sills and roof overhang stay horizontal.
  shell.transform.elements[8]-=.086*shell.transform.elements[0]
  shell.transform.elements[10]-=.086*shell.transform.elements[2]
  shell.add('wall',peach,0,1.514,-3.922,w,4.782,7.849)
  shell.add('wall',0xe7c0a5,0,1.426,-10.987,w,4.478,6.316)
  ridge(shell,w,7.842,3.885,1.167,.559,peach,close)
  tiles(shell.at(0,3.924,-7.521,pi),w+.256,6.657,.466,.24,false)
  p.add('wall',0xdbb6a0,0,.156,.028,w+.026,1.828,.084)
  p.box(0xedcdb6,0,1.061,.069,w+.022,.051,.051)
  if(close){
    p.add('damp',0xb8ac9c,0,.437,.079,w,1.389,1,0,.042)
    p.add('damp',0x968370,-.958,.244,.084,w-.775,1.073,1,0,.017)
  }
  for(const [i,x] of [-3.103,.138,3.378].entries())metalWindow(p.at(x,2.176,0),i===1,close)
  p.letters('132',iron,-w/2+.257,1.852,.046,.363,.171)
  const aerial=p.at(2.29,5.138,-3.616)
  aerial.add('post',steel,0,.742,0,.029,1.816,.029)
  aerial.box(iron,0,1.673,0,.89,.022,.036)
  for(let i=-2;i<=2;i++)aerial.box(steel,i*.212,1.692,0,.018,.02,.773+i*.117)
}

function stoneHouse(p:Batch,w:number,close:boolean){
  p.add('wall',white,0,1.533,-11.407,w,4.473,22.839)
  p.add('fieldstone',0xafa69a,0,1.533,.023,w,4.464,.097)
  p.add('window',0x353f41,.734,2.107,.091,2.713,1.375,.081)
  for(let j=-1;j<2;j++)p.box(white,.734+j*.89,2.107,.152,.057,1.392,.04)
  const angle=Math.atan2(1.26,w),span=Math.hypot(1.26,w)
  p.box(white,0,4.063,-10.908,span+.521,.235,23.62,0,angle)
  p.add('wall',white,0,3.783,-10.921,w,.588,23.592,0,angle)
  p.add('wall',0xbcb8aa,0,4.215,-10.875,span+.581,.096,23.752,0,angle)
  if(!close)return
  for(const x of [-2.334,2.076]){
    const palm=p.at(x,0,1.372)
    for(let j=0;j<3;j++){
      const stem=palm.at(0,0,0,j*2.4),h=2.52+j*.267
      stem.add('post',0x878b5a,.127,h/2,0,.079,h,.082,0,-.094)
      for(let k=0;k<9;k++)stem.add('frond',k%2?0x628244:0x7a984e,.257,h,0,.339,.453,.537,k*2.4,.052*j)
    }
  }
}

export const southJK=new Set([17689,-17062,2134,15555])
export function seteHouse(b:Batch,ground:Ground,id:number,close:boolean){
  const {frame:{east,south,yaw},width}=streetFrame(id,0)
  const p=b.at(east,ground(east,south),south,yaw)
  if(id===17689)corner(p,width,close)
  else if(id===-17062)blueWall(p,width,close)
  else if(id===2134)blushHouse(p,width,close)
  else stoneHouse(p,width,close)
}
