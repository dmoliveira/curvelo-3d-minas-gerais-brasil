import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'

const lime=0x79b947,navy=0x1f4063,blue=0x1d5887,white=0xfff9de,orange=0xe27244
const dark=0x332f32,iron=0x363a36,cream=0xdfd6ba,coral=0xe67c67,wood=0x825239
const sides=[-1,1]
type Barrier=(x:number,z:number,w:number,d:number)=>void

// Roof 845 has perpendicular counters. Keep the office on the
// square and leave an independent entrance on Rua Sete de Setembro.
export function cornerFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===0){
    const facade=b.at(-1.13,0,0)
    facade.box(lime,-1.558,h/2-.139,.117,.835,h+.296,.22)
    facade.box(lime,.128,(2.711+h)/2,.091,4.165,h-2.708,.24)
    facade.box(navy,1.667,1.369,.133,.979,2.888,.229)
    facade.box(navy,3.086,h/2-.136,.119,2.182,h+.272,.221)
    facade.box(blue,.217,3.012,.252,2.883,.774,.137)
    facade.letters('HABITAR IMÓVEIS',orange,.224,3.166,.325,2.664,.345)
    facade.letters('Aluguel • Venda',white,.213,2.959,.326,1.57,.18)
    facade.letters('Financiamento',0xcedf70,.213,2.831,.326,1.65,.173)
    facade.letters('614',white,1.59,2.523,.273,.316,.137)
    for(let x=-1.39;x<1.85;x+=.884)facade.box(0x568937,x,(h+3.45)/2,.221,.018,h-3.423,.013)
    for(let y=.57;y<h;y+=.684)facade.box(0x598c3b,-1.584,y,.223,.746,.019,.022)
    // A separate projecting commercial panel above the little planter.
    facade.box(cream,3.187,3.359,.349,2.214,1.996,.206)
    facade.box(0x393945,3.187,3.369,.473,2.133,1.903,.07)
    for(const s of sides){
      const x=3.187+s*.766
      facade.box(0x73716d,x,1.435,.282,.066,2.394,.07)
      facade.box(iron,x,2.207,.304,.05,.774,.055,0,-.829*s)
    }
    if(close){
      facade.add('disk',0xeee1b8,2.724,3.759,.52,.466,.466,1)
      facade.add('disk',0x393945,2.811,3.825,.524,.403,.403,1)
      for(let i=0;i<4;i++)facade.box(i===2?orange:0xa0abb4,3.534,3.938-i*.153,.528,.882-(i%2)*.165,.084,.028)
      for(let j=0;j<5;j++){
        const panel=facade.at(2.409+.394*j,2.891,.536,-.097)
        panel.box(j%2?blue:orange,0,0,0,.317,.484,.036,0,-.119)
        panel.box(dark,0,.031,.032,.249,.37,.03,0,-.119)
      }
    }
  }else if(edge===1){
    const x=-2.431
    b.add('wall',coral,x,(h+2.883)/2,.102,8.42,h-2.828,.131)
    b.box(0xad5f53,x,h-.074,.193,8.517,.119,.286)
    b.box(0xcf6c56,4.37,h-.314,.136,4.607,.12,.284)
    for(const s of sides)b.box(0xfff5de,x+s*3.256,1.267,.139,.443,2.972,.49)
    b.box(0x633e38,5.228,2.217,.103,1.166,1.798,.158)
    for(let i=0;i<6;i++)b.box(0xa37a50,5.228,1.489+i*.29,.202,1.169,.063,.056)
    if(!close)return
    const ac=b.at(-5.367,3.886,.384)
    ac.box(0xd7cbb2,0,0,0,1.03,.624,.656)
    ac.add('disk',iron,-.146,0,.335,.497,.497,1)
    for(let i=-3;i<=3;i++)ac.box(0xb6aa98,-.146,.067*i,.349,.569,.023,.033)
    const dish=b.at(1.243,h+.389,.072,.374)
    dish.add('post',iron,0,-.211,0,.073,.664,.073)
    dish.add('ball',0xa8aba3,0,0,0,.753,.767,.165,0,0,.484)
    dish.box(iron,0,-.226,.217,.038,.031,.394,0,0,.36)
  }
}

const back=.843,toe=1.661,turn=1.146,run=2.271
export function officeSteps(u:number,v:number){
  return v>=0&&(v<=toe&&u>=-1.306&&u<=turn||v<=1.158&&u>turn&&u<=turn+run)
}

export function officeFloor(u:number,v:number,top:number,ground:number){
  const t=Math.min(1,Math.max(0,(u-turn)/run,(v-back)/(toe-back)))
  return top*(1-t)+ground*t
}

export function propertyDesk(b:Batch,desk:Batch,block:Barrier,y:number,ground:Ground){
  const landing=b.at(0,y,0)
  landing.add('marble',cream,-.072,-.258,.433,2.475,.519,.939)
  for(let j=0;j<2;j++){
    const d=back+.409*(j+1)
    landing.add('marble',0xa99f89,-.07,-.362-j*.119,d-.214,2.464,.487,.473)
    landing.box(white,-.07,-.124-j*.119,d-.027,2.448,.025,.051)
  }
  const m=b.transform.elements
  const drop=m[13]+y-ground(m[12]+(turn+run)*m[0]+.574*m[8],m[14]+(turn+run)*m[2]+.574*m[10])-.017
  const tilt=Math.atan2(drop,run)
  const ramp=b.at(turn+run/2,y-drop/2,.574)
  ramp.add('marble',0xbcb59e,-.216*Math.sin(tilt),-.216*Math.cos(tilt),0,Math.hypot(drop,run),.432,1.155,0,-tilt)
  for(const u of [-run/2,0,run/2])ramp.add('post',iron,u,.456-u*drop/run,.519,.053,.952,.053)
  for(const level of [.493,.942])ramp.box(iron,0,level,.519,Math.hypot(drop,run),.049,.053,0,-tilt)
  block(turn+run/2,1.102,run,.066)
  for(const z of [.535,1.511])landing.add('post',iron,-1.27,.377-(z-.521)*.24,z,.051,.896,.051)
  landing.box(iron,-1.27,.709,1.011,.044,.059,1.104,0,0,.251)
  block(-1.273,.999,.062,1.082)
  b.add('balcony',0x8eabbc,.764,1.52,.078,.65,2.313,.056)
  b.box(blue,.429,1.517,.117,.058,2.334,.062)
  b.box(blue,.762,1.971,.134,.653,.922,.087)
  b.letters('CAIXA',white,.757,2.134,.189,.582,.229)
  b.letters('AQUI',white,.757,1.745,.189,.534,.249)
  b.box(orange,.746,1.944,.189,.49,.039,.035)
  block(.78,.107,.705,.097)
  const planter=atGrade(b,4.033,ground).at(0,0,.127)
  planter.box(0x927c6c,0,.136,0,.344,.383,.202)
  for(let j=-3;j<=3;j++)planter.add('blade',j%2?0x73804d:0x365535,j*.05,.573,0,.127,.627,.139,0,-.212*j,.321*j)
  block(4.033,.127,.344,.202)
  desk.box(navy,0,.523,.321,1.65,.731,.062)
  desk.letters('HABITAR IMÓVEIS',white,0,.522,.362,1.513,.291)
  desk.box(dark,-.358,1.264,0,.547,.382,.101)
  desk.box(0x666865,-.358,1.11,0,.074,.183,.067)
  for(let j=0;j<3;j++){
    const picture=desk.at(-.657+j*.657,1.608,-.907)
    picture.box(wood,0,0,0,.551,.7,.072)
    picture.box(white,0,0,.042,.503,.651,.032)
    picture.box(0x709292,0,.104,.066,.439,.366,.021)
    picture.add('gable',coral,0,.101,.083,.386,.169,.032)
    picture.box(cream,0,-.025,.072,.315,.127,.053)
    picture.box(navy,0,-.155,.062,.365,.049,.033)
  }
}

function foldingTable(b:Batch){
  for(const s of sides){
    for(const tilt of sides)b.box(wood,s*.232,.339,0,.043,.883,.05,0,0,.761*tilt)
    const seat=b.at(s*.557,0,0,s*Math.PI/2)
    for(const d of sides)for(const leg of sides)
      seat.box(dark,d*.145,.19,0,.044,.569,.038,0,0,leg*.719)
    seat.add('wood',wood,0,.419,0,.371,.048,.334)
    seat.box(wood,0,.754,.207,.396,.134,.047)
    for(const d of sides)seat.box(dark,d*.16,.558,.163,.03,.468,.033,0,0,.193)
  }
  b.add('wood',wood,0,.713,0,.636,.076,.679)
  b.box(cream,-.227,.829,-.2,.117,.154,.081)
  b.add('post',0xad3123,-.118,.829,-.216,.079,.184,.079)
}

export function lunchBar(b:Batch,table:Batch,block:Barrier,ground:Ground){
  const gold=0xf5cc55,wine=0xa13324
  // The eave reaches over three small folding tables, leaving a route
  // between the centre table and the first pair of chairs.
  const fascia=b.at(.098,2.79,1.036)
  fascia.box(cream,0,.239,0,8.228,.083,2.124,0,0,.183)
  for(let i=-17;i<=17;i++)fascia.box(0xcec7b6,i*.237,.207,.044,.036,.095,2.188,0,0,.183)
  fascia.box(0xac6945,0,.421,1.026,8.237,.794,.078)
  fascia.box(gold,0,.421,1.08,8.182,.705,.054)
  fascia.letters('Nelliu’s Lanches',wine,0,.435,1.117,4.542,.754)
  for(const d of sides){
    const side=fascia.at(d*4.077,.426,.007,d*Math.PI/2)
    side.box(gold,0,0,0,2.132,.735,.087)
    side.letters('Lanches',wine,0,0,.055,1.673,.524)
    for(let j=-1;j<=1;j++){
      const fruit=fascia.at(d*3.19+j*.338,.399,1.13)
      fruit.add('disk',j===1?wine:orange,0,0,0,.324,.308,1)
      fruit.add('blade',0x4a8038,.081,.177,.027,.091,.209,.037,0,-.738)
    }
    for(let j=0;j<12;j++)b.box(0xb2ad9d,d*3.109,.212+j*.199,.339,.317,.077,.116)
  }
  for(const x of [-2.44,1.586,3.681]){
    foldingTable(atGrade(b,x,ground).at(0,0,.767))
    block(x,.767,1.592,.67)
  }
  for(const s of sides){
    const cold=table.at(s*2.268,1.061,.025)
    cold.box(0x505650,0,.864,-.327,1.262,1.732,.367)
    cold.add('balcony',0x89aabc,0,.836,.312,1.195,1.537,.036)
    for(let j=0;j<4;j++){
      cold.box(white,0,.073+j*.348,0,1.205,.046,.647)
      for(let i=-2;i<3;i++){
        const c=[0xb33126,0xd19528,0x55784b,0x204c7c][(j+Math.abs(i))%4]
        cold.add('post',c,i*.212,.207+j*.348,.141,.136,.239,.136)
        cold.add('post',cream,i*.212,.338+j*.348,.142,.071,.056,.071)
      }
    }
  }
  table.box(coral,0,.523,.355,5.689,.865,.094)
  table.letters('Nelliu’s Lanches',white,0,.519,.413,3.326,.577)
  table.box(wine,0,2.192,-.91,3.155,.761,.125)
  table.letters('Café e sucos',gold,0,2.171,-.831,2.693,.599)
  table.add('balcony',0xb3c8c7,.17,1.358,.269,2.386,.591,.061)
  for(let i=-4;i<5;i++)table.add('produce',i%2?0xc77e36:0xe5a248,.168+i*.253,1.147,.087,.245,.127,.167)
  table.box(cream,.169,1.674,0,2.395,.05,.596)
}
