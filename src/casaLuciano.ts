import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {hoardingDepth} from './placement'
import {atGrade} from './fleury'

// Praça Tiradentes 507. The January 2026 frontage is protected even
// where the joinery is open and the roof behind it is under repair.
const rose=0xcd8372,shade=0xa65f51,peach=0xdf9981,ivory=0xf7e6c5,cream=0xe1c8a5
const iron=0x423931,dark=0x372c25,wood=0x88705c,dust=0x988675,stone=0x8e7c68
const sides=[-1,1],pi=Math.PI

function key(b:Batch,broad=false){
  b.box(ivory,0,.079,.044,broad?.217:.165,.327,.114)
  b.box(shade,0,.083,.109,broad?.125:.081,.226,.036)
}

function leafFan(b:Batch){
  for(let i=-3;i<=3;i++){
    const a=i*.331,h=.429-.036*Math.abs(i)
    b.add('blade',ivory,Math.sin(a)*h*.473,Math.cos(a)*h*.43,0,.119,h,.083,0,-a)
  }
  b.add('produce',cream,0,.016,.037,.193,.107,.102)
}

function pier(b:Batch,h:number,center:boolean,close:boolean){
  b.box(shade,0,2.377,.072,.792,5.066,.086)
  b.box(shade,0,7.517,.082,.938,4.793,.104)
  for(const s of sides){
    const x=s*.228
    b.box(rose,x,2.32,.171,.426,5.127,.129)
    b.box(rose,x,7.611,.177,.419,4.741,.13)
    if(close){
      for(let i=0;i<11;i++){
        const y=i*.401
        b.box(shade,x,.237+y,.238,.429,.016,.018)
        b.box(shade,x,5.567+y,.242,.419,.018,.021)
      }
    }
    for(const y of [4.755,8.37]){
      b.box(cream,x,y,.242,.429,.11,.159)
      b.add('disk',ivory,x,y-.089,.288,.188,.188,1)
      if(close)b.add('disk',shade,x,y-.079,.294,.084,.084,1)
    }
    const fin=b.at(s*(center?.175:.308),h,0)
    fin.box(shade,0,.099,.106,.272,.899,.447)
    fin.box(peach,0,.061,.283,.188,.529,.159)
    fin.box(stone,0,.452,.101,.348,.113,.57)
    for(const u of sides)fin.box(iron,u*.116,.601,.067,.065,.213,.396)
  }
  b.box(shade,0,9.968,.116,.943,.614,.222)
  b.box(cream,0,9.744,.185,1.019,.134,.233)
  for(let i=-1;i<=1;i++)b.add('produce',ivory,i*.231,9.984,.238,.138,.138,.093)
  for(const y of [4.916,5.17,10.212,10.478]){
    b.box(y>10?cream:stone,0,y,.201,1.169,.112,.574)
    b.box(cream,0,y+.077,.248,1.203,.052,.603)
  }
}

function shutter(b:Batch,open:boolean,close:boolean){
  b.box(shade,0,1.694,.063,1.893,3.932,.114)
  b.box(dark,0,1.714,.131,1.648,3.77,.066)
  if(!open)b.box(0x635343,0,1.69,.171,1.547,3.677,.049)
  if(close)for(let i=open?22:0;i<27;i++)
    b.box(i<22?0x524133:wood,0,.07+.134*i,.207,1.545,.027,.039)
  for(const s of sides){
    b.box(cream,s*.841,3.611,.152,.091,.712,.132)
    b.add('curl',ivory,.066*s,3.784,.206,.683,.519,.089,s<0?pi:0)
    b.add('disk',cream,s*.673,3.862,.235,.067,.069,1)
  }
  b.box(open?dark:0xeadcc2,0,3.495,.185,1.571,.459,.072)
  b.add('architrave',cream,0,3.899,.146,1.777,.589,.147)
  b.add('architrave',ivory,0,3.93,.202,1.765,.641,.107)
  key(b.at(0,4.27,.222))
}

function sash(b:Batch,i:number,close:boolean){
  const center=i===0
  b.box(shade,0,7.542,.071,1.65,3.234,.117)
  b.box(dark,0,7.557,.148,1.478,2.965,.061)
  if(!center){
    b.box(peach,0,5.636,.169,1.154,.285,.088)
    b.box(shade,0,5.636,.212,1.038,.193,.032)
  }
  b.box(stone,0,6.003,.199,1.717,.135,.314)
  b.box(cream,0,6.116,.226,1.568,.082,.327)
  b.box(wood,0,8.365,.211,1.486,.105,.168)
  b.box(iron,0,8.99,.196,1.648,.112,.201)
  if(i===-1){
    // Scaffold and the diagonal braces seen through the open bay.
    b.box(0x554841,0,7.531,.187,1.421,2.741,.021)
    for(const s of sides){
      b.box(0xb4aaa0,s*.591,7.463,.197,.057,2.707,.038)
      b.box(0x958672,0,7.419,.223,.053,2.468,.033,0,s*.48)
    }
    b.box(0xb2a087,0,7.329,.234,1.409,.062,.084)
  }
  for(const s of sides){
    b.box(dust,s*.716,7.527,.227,.055,2.773,.088)
    const x=s*.345
    b.add('window',0x524f4c,x,8.675,.191,.627,.447,.042)
    b.box(wood,x,8.669,.225,.639,.026,.043)
    b.box(wood,x,8.673,.231,.028,.513,.041)
    if(i===-1||i===2&&s<0)continue
    const leaf=b.at(x,0,.183)
    leaf.add('window',i<0?0x91938b:0x656767,0,7.561,0,.629,1.385,.04)
    leaf.box(dust,0,7.61,.041,.671,.054,.066)
    leaf.box(wood,0,6.473,.046,.651,.649,.068)
    if(close)for(let j=0;j<9;j++)
      leaf.box(j%3===1?cream:dust,0,6.21+j*.068,.098,.594,.033,.062,0,0,.337)
    for(const u of sides)leaf.box(0xb3a28a,u*.307,7.179,.139,.045,2.183,.045)
    leaf.box(cream,0,6.832,.111,.63,.08,.101)
  }
  if(center){
    b.box(peach,0,9.34,.178,1.412,.558,.186)
    b.box(shade,0,9.338,.267,1.26,.401,.047)
    b.add('architrave',cream,0,9.467,.221,1.416,.252,.132)
    leafFan(b.at(0,9.162,.316))
    b.add('architrave',ivory,0,9.584,.214,1.809,.418,.176)
    key(b.at(0,9.887,.29),true)
  }else{
    for(const s of sides)b.add('curl',ivory,s*.07,9.029,.251,.72,.551,.14,s<0?pi:0)
    key(b.at(0,9.306,.321))
    if(close)for(let j=0;j<5;j++)b.box(cream,0,9.147+j*.074,.447,.145,.032,.034)
  }
}

function balcony(b:Batch,close:boolean){
  for(const s of sides){
    b.add('curl',shade,s*.769,4.691,.143,1.076,.897,.325,-pi/2)
    b.add('curl',cream,s*.928,4.687,.159,1.041,.839,.054,-pi/2)
    b.box(iron,s*1.093,6.318,.727,.084,.084,1.172)
    b.box(iron,s*1.093,5.916,1.298,.085,.859,.082)
    if(close)for(let i=0;i<7;i++)
      b.box(iron,s*1.093,5.902,.292+i*.159,.033,.819,.028)
  }
  b.box(stone,0,5.389,.642,2.346,.176,1.425)
  b.box(cream,0,5.478,.668,2.408,.099,1.452)
  for(const y of [5.567,5.683,6.218,6.318])b.box(iron,0,y,1.298,2.262,.046,.083)
  for(let i=-3;i<=3;i++){
    const x=i*.307
    b.box(iron,x,5.936,1.293,.034,.78,.024)
    b.add('ring',cream,x,5.967,1.333,.312,.461,.242)
    if(!close)continue
    b.add('blade',ivory,x,5.966,1.372,.181,.268,.065)
    for(const s of sides)b.add('curl',cream,x,5.667,1.349,.183,.28,.042,s<0?pi:0)
  }
}

function crown(b:Batch,w:number,h:number,close:boolean){
  const g=b.at(0,h,0)
  g.add('fanlight',rose,0,-.078,.098,2.281,1.451,1)
  g.add('architrave',iron,0,.449,.137,1.385,.427,.512)
  g.add('architrave',cream,0,.391,.197,1.384,.265,.353)
  g.box(shade,0,.232,.068,1.201,.591,.334)
  g.box(peach,0,.244,.247,1.018,.486,.119)
  g.box(shade,0,.711,.101,.166,.812,.409)
  g.box(iron,0,1.108,.072,.223,.05,.529)
  if(close)leafFan(g.at(0,.069,.327))
  for(const s of sides){
    g.box(cream,s*.901,.158,.183,.585,.158,.138)
    for(let j=0;j<3;j++)g.box(cream,s*(.687+j*.19),.037,.183,.091,.174,.154)
  }
  for(const [y,paint,depth] of [[10.193,cream,.386],[10.293,stone,.432],[10.37,cream,.461],[10.443,ivory,.484]])
    b.add('architrave',paint,0,y,.238,w,.567,depth)
}

// Movable items refer to the month of the street view. Keep the
// corrugated screen separate from the permanent five-bay facade.
function works(b:Batch,w:number,close:boolean,ground:Ground){
  const tin=0xaaaeb0,n=Math.ceil(w/.97)
  b.box(0xb2a48b,0,3.114,.951,w-1.12,.197,1.806)
  b.box(0xc7baa1,0,3.313,1.764,w-1.122,.429,.248)
  b.box(0x7f7162,0,3.529,1.763,w-1.113,.044,.259)
  for(let j=0;j<n;j++){
    const panel=atGrade(b,w*((j+.5)/n-.5),ground)
    panel.box(j%3===0?0x939b9f:tin,0,.94,hoardingDepth,w/n+.017,2.364,.074)
    if(close)for(let k=-3;k<=3;k++)
      panel.box(k%2?0xbcbebb:0xb2b6b6,k*w/n/7,.951,hoardingDepth+.049,.055,2.327,.039)
  }
  for(const s of sides){
    const screen=atGrade(b,s*(w/2-.056),ground)
    screen.box(tin,0,1,hoardingDepth*.49,.098,2.289,hoardingDepth)
    screen.box(0x384041,-s*.388,2.34,hoardingDepth-.069,.061,1.186,.071)
    const sign=screen.at(-s*.397,2.622,hoardingDepth+.037)
    sign.box(iron,0,0,0,1.126,.704,.067)
    sign.box(0xf17536,0,0,.036,1.071,.649,.027)
    sign.letters(s<0?'FIM DAS':'INÍCIO DAS',dark,0,.124,.065,.861,.218)
    sign.letters('OBRAS',dark,0,-.141,.065,.652,.223)
  }
  // A narrow timber service door and a separate sloping hood are
  // tucked behind the end of the screen next to the arcade.
  const service=b.at(w/2-.421,0,.13)
  service.add('wood',0x6c4233,0,1.23,0,.812,2.641,.137)
  service.box(shade,0,2.588,.037,.891,.172,.316)
  service.box(0xb2a58d,0,2.578,.689,.926,.062,1.732,0,0,.284)
  for(const s of sides){
    service.box(iron,s*.409,2.324,.592,.037,.041,1.26)
    service.box(iron,s*.409,2.204,.342,.036,.029,.886,0,0,-.371)
  }
  if(!close)return
  for(let j=0;j<11;j++)b.add('wood',wood,-w/2-.341,9.751-j*.061,-1.034-j*.876,1.058,.091,.099)
}

export function casaLuciano(b:Batch,w:number,h:number,close:boolean,ground:Ground){
  const pitch=(w-.917)/5
  for(let i=0;i<=5;i++)pier(b.at((i-2.5)*pitch,0,0),h,i===2||i===3,close)
  for(let i=-2;i<=2;i++){
    const bay=b.at(i*pitch,0,0)
    shutter(bay,i===0,close)
    sash(bay,i,close)
    if(i===0){
      crown(bay,pitch-.71,h,close)
      balcony(bay,close)
    }else{
      bay.box(cream,0,10.293,.197,pitch-.886,.198,.362)
      bay.box(cream,0,10.429,.263,pitch-.834,.098,.448)
      bay.box(iron,0,h,.126,pitch-.431,.134,.558)
      bay.box(peach,0,h-.242,.109,pitch-.482,.269,.212)
    }
    if(close)for(let j=0;j<11;j++){
      for(const s of sides)bay.box(shade,s*.904,5.546+j*.384,.04,.152,.026,.044)
    }
  }
  b.box(stone,0,5.069,.182,w,.25,.366)
  b.box(cream,0,5.177,.211,w,.117,.463)
  b.box(shade,0,4.922,.183,w,.076,.372)
  b.box(cream,0,8.399,.136,w,.119,.194)
  b.box(iron,1.5*pitch,2.563,.287,.403,.236,.064)
  b.letters('507',cream,1.5*pitch,2.566,.327,.291,.182)
  works(b,w,close,ground)
}
