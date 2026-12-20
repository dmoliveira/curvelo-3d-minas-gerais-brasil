import {Batch,pi} from './kit'

// Small painted carvings at the scale of the chancel. Santo Antônio's
// brown habit, silver rays, cross and child follow the 2022 parish record.
// The flanking figures and the depth of the niches are interpretations.
const ivory=0xfff8e9,cream=0xf2dfc6,gold=0xc39350,shade=0xb79e87,sides=[-1,1]
function carving(b:Batch,side:number){
  const robe=side===0?0x563128:side<0?0x843933:0x456781
  const skin=0xeeb587,hair=0x472b26
  b.add('trunk',robe,0,.612,0,.708,1.14,.48)
  for(let i=-2;i<=2;i++)b.add('ball',robe,i*.113,.56,.151-.018*i*i,.18,1.023,.19,0,i*.061)
  b.add('post',gold,0,.103,0,.68,.039,.463)
  b.add('ball',robe,0,1.124,0,.636,.562,.425)
  b.add('ball',hair,0,1.512,-.013,.413,.434,.35)
  b.add('ball',skin,0,1.465,.086,.329,.399,.25,0,-.09)
  for(const k of sides){
    b.add('ball',hair,k*.138,1.617,.126,.121,.107,.11)
    b.add('ball',0x442721,k*.061,1.471,.204,.026,.022,.015)
    b.add('ball',robe,k*.293,1.032,.119,.286,.53,.266,0,k*.354)
    b.add('ball',robe,k*.387,.993,.211,.22,.434,.225,0,-k*.239,.361)
    b.add('ball',skin,k*.43,1.196,.297,.114,.168,.101)
    b.add('brass',gold,k*.123,1.26,.21,.036,.31,.032,0,-k*.98)
  }
  b.add('post',gold,0,.881,.056,.547,.046,.433)
  if(side){
    b.add('ball',0xd6a764,-.104*side,1.17,.25,.319,.364,.138,0,-.34*side)
    b.add('ring',gold,0,1.547,-.113,.531,.562,.65)
    return
  }
  const silver=0xe0e1d6
  for(let j=-7;j<=7;j++){
    const a=j*.158
    b.add('blade',silver,.35*Math.sin(a),1.58+.35*Math.cos(a),-.11,.055,j%2?.27:.36,.051,0,-a)
  }
  b.add('brass',silver,-.416,1.371,.276,.041,.704,.047)
  b.add('brass',silver,-.416,1.578,.276,.286,.045,.048)
  b.box(0x803925,.429,1.294,.223,.36,.063,.286)
  const child=b.at(.437,1.325,.202,-.4)
  child.add('trunk',ivory,0,.199,0,.255,.393,.186)
  child.add('ball',hair,0,.477,0,.238,.233,.211)
  child.add('ball',skin,0,.448,.039,.211,.206,.183)
  child.add('post',silver,0,.63,0,.135,.119,.135)
  child.add('ring',silver,0,.68,0,.163,.161,.52,0,0,pi/2)
  for(const k of sides)child.add('ball',ivory,k*.117,.314,.046,.087,.194,.081,0,.93*k)
}

function relief(b:Batch){
  for(let j=-6;j<=6;j++){
    const a=j*pi/12
    b.add('gilding',gold,1.62*Math.sin(a),5.213+1.63*Math.cos(a),.668,.105,.19,.097,0,-a)
  }
  for(const k of sides){
    for(let j=0;j<2;j++){
      const x=k*(2.016+1.916*j)
      b.add('marblePost',cream,x,4.247,.867,.424,3.612,.456)
      b.box(ivory,x,1.224,.766,.658,2.448,.715)
      b.box(shade,x,1.278,1.13,.427,1.811,.051)
      b.box(cream,x,1.278,1.165,.335,1.714,.053)
      for(const y of [2.399,5.982])for(let i=0;i<4;i++){
        const w=.716-.079*i
        b.add('post',i===1?gold:ivory,x,y+.127*i,.867,w,.134,w)
      }
      for(let i=-2;i<=2;i++)b.add('blade',i%2?ivory:gold,x+.111*i,6.193,1.17,.131,.312,.138,0,-i*.251)
      for(const y of [1,1.49,1.8])b.add('gilding',gold,x,y,1.229,.11,.27,.064)
    }
    // Recesses between the paired columns.
    const wing=b.at(2.97*k,0,.41,-k*.151)
    wing.box(shade,0,3.847,.02,1.43,3.168,.151)
    wing.box(cream,0,3.713,.13,1.282,2.978,.093)
    wing.add('arch',ivory,0,5.132,.13,1.56,.814,1.61)
    wing.add('arch',gold,0,5.132,.197,1.374,.65,1.61)
    wing.add('post',ivory,0,2.806,.401,.71,.89,.616)
    wing.add('post',gold,0,3.22,.401,.858,.083,.687)
    carving(wing.at(0,3.25,.44),k)
    for(let j=0;j<=3;j++){
      const y=6.338+j*.142
      b.box(j===1?gold:ivory,k*3.152,y,.753,2.75,.14,1.289,0,k*.113)
    }
    // Rolled pediment and scalloped lower edge of the crown.
    b.add('ring',shade,k*.915,7.375,.859,.915,.898,1.8)
    b.add('ring',ivory,k*.915,7.375,.983,.851,.851,1.91)
    b.add('gilding',gold,k*.915,7.375,.996,.234,.239,.225)
    for(let j=0;j<10;j++){
      const t=(j+.5)/10
      b.add('gilding',gold,k*(.106+2.29*t),8.466-.577*t-.238*Math.sin(t*pi),.947,.185,.218,.138)
    }
    for(const j of [0,1])b.box(j?ivory:gold,k*1.11,8.057+j*.104,.65,2.456,.124,.804,0,-k*.313)
    b.add('arch',cream,k*3.099,6.485,.667,2.731,1.861,2.24)
    b.add('arch',gold,k*3.099,6.498,.719,2.511,1.655,1.91)
  }
}

// The pale side niches flank a taller central arch. Keep the three
// silhouettes separated even from the far end of the nave.
export function retabulo(b:Batch){
  b.box(cream,0,3.446,0,9.32,6.892,.642)
  b.box(ivory,0,7.072,0,4.59,1.9,.662)
  b.add('gable',ivory,0,8.257,0,4.64,.581,.65)
  b.box(0x938082,0,3.668,.36,3.123,3.168,.074)
  b.add('fanlight',0x938082,0,5.234,.4,3.122,3.119,1)
  for(const [r,c,z] of [[3.695,ivory,.427],[3.477,gold,.565],[3.271,ivory,.582]]){
    b.add('arch',c,0,5.217,z,r,r,2.31)
    for(const s of sides)b.box(c,s*r*.46,3.738,z,.153,2.996,.212)
  }
  relief(b)
  // Flower-covered steps, with a gilt tabernacle below the image.
  for(let j=0;j<5;j++){
    const w=3.41-j*.614,h=1.831+j*.414
    b.add('marble',ivory,0,h/2,.713,w,h,1.009)
    b.box(gold,0,h,1.217,w+.094,.073,.097)
    for(let i=0;i<Math.ceil(w*6);i++){
      const x=-.5*w+i*.169
      b.add('produce',[0x9e75a5,0xd6b4d9,0xf5eee7,0x6c785c][(i+2*j)%4],x,h+.053*Math.sin(i*8),1.298,.212,.216,.229)
    }
  }
  for(const y of [.19,1.77,2.18])b.add('marble',cream,0,y,1.028,8.87,.15,1.16)
  b.box(ivory,0,1.248,1.642,1.284,2.497,.53)
  b.add('brass',gold,0,1.482,1.943,.7,.936,.117)
  b.add('arch',gold,0,2.36,1.807,1.315,.835,3)
  b.add('disk',gold,0,2.371,1.923,.235,.235,1)
  b.add('post',cream,0,3.568,.864,.988,.21,.822)
  carving(b.at(0,3.67,.91),0)
  b.add('gilding',gold,0,8.061,1.111,.319,.553,.248)
  b.add('brass',gold,0,7.432,.888,.076,.556,.081)
  b.add('brass',gold,0,7.511,.888,.409,.085,.081)
}
