import type {Batch} from './kit'

const side=[-1,1],white=0xf9f9ef,silver=0xc4c4be,ivory=0xfff8df,dark=0x25262b
const iron=0x66686a,red=0xbe4335,glass=0x475965,amber=0xffac35,pi=Math.PI

// Cab-over delivery truck. Local +Z points uphill towards the Matriz.
export function delivery(b:Batch,long=false){
  const extra=long?5.499:0,half=extra/2
  b.add('shade',dark,0,.008,0,2.522,1,7.451+extra)
  b.box(dark,0,.655,0,1.83,.397,6.417+extra)
  for(const s of side){
    for(const z of long?[2.526+half,-2.737,-3.96]:[2.526,-2.107]){
      const wheel=b.at(.962*s,.425,z,s*pi/2)
      wheel.add('post',dark,0,0,0,.856,.302,.856,0,0,pi/2)
      wheel.add('post',silver,0,0,.157,.495,.051,.495,0,0,pi/2)
      wheel.add('post',iron,0,0,.189,.254,.043,.254,0,0,pi/2)
      for(let i=0;i<8;i++){
        const a=i*pi/4
        wheel.add('disk',dark,.173*Math.cos(a),.173*Math.sin(a),.188,.054,.054,1)
      }
    }
    b.box(iron,.977*s,.606,-.049,.203,.442,2.546)
    b.add('body',silver,.91*s,.607,.198,.374,.527,1.576)
    for(const z of [-.349,.752])b.box(iron,1.099*s,.602,z,.038,.507,.046)
    if(long){
      for(const y of [.51,.73])b.box(silver,s*1.069,y,1.123,.044,.059,5.604)
      for(const z of [-1.651,1.491,3.832])b.box(iron,s*1.046,.732,z,.067,.478,.061)
    }
    for(const z of long?[-4.501,1.894+half]:[-2.631,1.894])b.box(dark,s*.951,.562,z,.397,.742,.076)
  }
  driverCab(b.at(0,0,2.571+half))
  const box=b.at(0,0,-1.061)
  box.box(white,0,2.158,0,2.223,2.427,5.041+extra)
  for(const s of side){
    const panel=box.at(1.109*s,0,0,s*pi/2)
    for(let j=0;j<33;j++)panel.box(0xe7e6df,0,1.045+j*.07,.018,5.045+extra,.023,.029,0,0,.143)
    for(const z of side)panel.box(silver,z*(2.506+half),2.142,.027,.092,2.483,.082)
    for(const y of [.973,3.363])panel.box(silver,0,y,.035,5.079+extra,.095,.09)
    if(long){
      const x=s*1.105
      panel.box(0xeceae0,x,1.985,.06,1.153,1.982,.044)
      for(const a of side)panel.box(iron,x+a*.577,1.994,.084,.037,2.034,.026)
      panel.box(iron,x,3.009,.075,1.171,.04,.021)
      panel.box(iron,x-.341,1.587,.114,.173,.037,.063)
    }
    const count=long?9:4
    for(let j=-count;j<=count;j++)panel.box(j%2?red:ivory,j*.566,.959,.089,.324,.052,.017)
  }
  const rear=box.at(0,0,-2.553-half,pi)
  rear.box(iron,0,2.159,0,2.305,2.473,.055)
  rear.box(iron,0,.388,0,2.121,.136,.135)
  for(let i=-9;i<=9;i++)rear.box(i%2?red:ivory,i*.108,.391,.078,.077,.147,.012,0,-.487)
  for(const s of side){
    const door=rear.at(s*.554,0,.059)
    door.box(0xe2e0da,0,2.152,0,1.075,2.336,.119)
    for(let j=0;j<33;j++)door.box(0xd1d2ca,0,1.049+j*.07,.059,1.071,.022,.024)
    for(const h of [1.23,2.132,3.051])door.box(silver,s*.423,h,.09,.311,.061,.053)
    door.add('post',iron,-s*.327,2.173,.099,.046,2.346,.046)
    door.box(silver,-s*.14,1.566,.134,.394,.069,.056)
    door.box(red,s*.322,.79,0,.273,.131,.102)
    door.box(amber,s*.102,.788,0,.109,.127,.092)
    door.box(iron,s*.065,.581,-.088,.079,.511,.073)
  }
}

function driverCab(cab:Batch){
  cab.add('body',white,0,1.258,0,2.116,1.028,1.974)
  cab.add('body',white,0,2.124,-.062,2.101,1.124,1.786)
  cab.add('glass',glass,0,2.095,.821,1.918,.823,.102,0,0,-.119)
  cab.box(dark,0,1.712,.943,1.968,.067,.06)
  cab.add('body',white,0,2.714,-.073,2.212,.147,2.088)
  cab.box(dark,0,1.201,.952,1.581,.481,.114)
  cab.box(iron,0,.785,.991,2.084,.366,.153)
  for(let j=0;j<3;j++)cab.box(silver,0,1.023+j*.137,1.024,1.546,.046,.061)
  cab.add('ring',silver,0,1.234,1.064,.241,.24,.341)
  cab.box(white,0,.742,1.071,.485,.172,.021)
  for(const s of side){
    const door=cab.at(s*1.038,0,0,s*pi/2)
    door.add('glass',glass,0,2.107,.016,1.313,.772,.074)
    door.box(white,.536*s,2.129,.072,.053,.802,.081)
    door.box(dark,s*.566,1.399,.063,.246,.084,.053)
    door.box(iron,-s*.552,1.977,.127,.069,.953,.024)
    door.add('body',dark,-s*.567,2.112,.243,.233,.464,.107)
    for(const y of [1.714,2.388])door.box(dark,-s*.542,y,.113,.055,.032,.329)
    cab.add('light',0xffe4ab,.804*s,.783,1.069,.332,.129,.037)
    cab.box(amber,.967*s,.93,1.023,.091,.088,.122)
    cab.box(dark,.386*s,1.803,.918,.761,.032,.035,0,.146)
  }
}

// A long articulated vehicle at the south end of the marked parking
// strips. The ribbed box on the delivery truck gives way to a tarpaulin
// over drop sides, with a clear gap between trailer and tractor.
export function flatbed(b:Batch,detail:boolean){
  const oxide=0x9d4830,canvas=0x7d4b30
  b.add('shade',dark,0,.008,0,2.899,1,19.827)
  b.box(dark,0,.896,5.949,1.722,.389,6.769)
  b.box(iron,0,1.093,-1.58,1.582,.428,15.913)
  const cab=b.at(0,.065,8.453)
  driverCab(cab)
  cab.add('body',ivory,0,1.98,-.935,2.151,2.297,.655)
  cab.add('tapered',white,0,3.169,-.379,2.132,.918,1.843)
  cab.box(white,0,2.586,.859,2.138,.116,.339)
  b.add('post',dark,0,1.148,4.076,.939,.174,.939)
  for(const s of side){
    b.add('body',silver,s*.894,.732,6.912,.599,.62,1.148)
    for(const z of [-8.297,-7.055,-5.808,3.593,4.828,8.363]){
      const tyre=b.at(s*1.008,.513,z,s*pi/2)
      tyre.add('post',dark,0,0,0,1.028,.439,1.028,0,0,pi/2)
      tyre.add('post',silver,0,0,.222,.593,.062,.593,0,0,pi/2)
      tyre.add('post',iron,0,0,.258,.343,.041,.343,0,0,pi/2)
      if(detail)for(let j=0;j<10;j++){
        const t=.2*j*pi
        tyre.add('disk',dark,.215*Math.cos(t),.215*Math.sin(t),.257,.061,.061,1)
      }
    }
    for(const z of [-8.881,2.961,7.796])b.box(dark,s*1.025,.695,z,.411,.832,.081)
    for(const y of [.432,.723])b.box(silver,1.089*s,y,-.852,.048,.079,7.491)
    b.box(iron,1.036*s,.794,1.369,.167,.782,.166)
    b.box(oxide,1.193*s,1.651,-1.583,.111,.708,15.948)
    b.box(white,1.254*s,1.393,-1.583,.018,.059,15.931)
    if(!detail)continue
    for(let i=0;i<16;i++){
      const z=-9.075+i
      b.box(0x643827,1.259*s,1.651,z,.031,.744,.049)
      b.box(0xb35933,1.221*s,2.906,z,.047,1.936,.037)
      for(const j of [-1,1])b.box(0x482f26,1.275*s,2.001,z+j*.214,.023,.941,.026,0,0,j*.475)
      b.box(i%2?red:ivory,s*1.275,1.501,z,.028,.071,.219)
    }
  }
  b.box(0x543933,0,1.343,-1.583,2.494,.167,15.943)
  b.add('body',canvas,0,2.811,-1.582,2.447,2.24,15.894)
  b.box(canvas,0,2.746,-1.594,2.415,1.83,15.916)
  b.box(oxide,0,1.629,-9.551,2.377,.638,.098)
  b.box(white,0,.552,-9.631,2.371,.239,.122)
  for(const s of side){
    for(const x of [.813,1.018])b.box(red,s*x,.914,-9.54,.168,.17,.057)
    b.box(dark,s*.547,.904,-9.412,.149,.751,.14)
  }
  if(detail)for(let i=-5;i<=5;i++)b.box(red,i*.212,.556,-9.7,.109,.236,.021,0,-.415)
}
