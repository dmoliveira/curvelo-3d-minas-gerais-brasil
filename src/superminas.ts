import type {Batch} from './kit'

const white=0xf5f0e7

export function supermarket(b:Batch,w:number,h:number,close:boolean){
  const iron=0x693d31,ochre=0xe3c7a4,dark=0x2c3431
  // The separate stair entrance stays outside the two shopping bays.
  for(const [x,span] of [[-4.654,1.526],[-.616,1.224],[3.86,3.27]])
    b.add('brick',0xd88867,x,1.433,.231,span,3.436,.281)
  const entry=b.at(4.276,0,.396)
  entry.add('wood',0x462d25,0,1.412,0,1.395,2.967,.071)
  entry.add('window',0x1f2f28,0,1.862,.066,1.25,1.776,.069)
  if(close)for(let j=-3;j<=3;j++)entry.box(iron,j*.151,1.829,.135,.033,1.762,.052)
  b.box(0x6b3929,4.191,3.11,.53,2.273,.136,1.055,0,0,.183)
  b.box(dark,-.737,3.587,.318,9.367,.842,.344)
  b.letters('SUPER MINAS',0xe95b47,-.783,3.611,.516,5.623,.677)
  b.letters('699',white,-4.774,2.593,.391,.473,.229)
  b.box(white,0,4.103,.451,w+.23,.17,1.561)
  b.add('brick',0xa14633,1.02,5.594,.059,w-2.612,2.85,.166)
  // Two railed storeys and a covered terrace above the masonry block.
  const railWidth=w-1.762,mid=.779,step=(h-4.196)/3
  for(let i=0;i<3;i++){
    const y=4.153+step*i
    for(const k of [-1,1]){
      const x=mid+railWidth*k*.242
      b.add('window',i===2?dark:0x4f453b,x,y+step*.55,.217,railWidth*.443,step*.718,.112)
      b.box(iron,x,y+step*.55,.294,.056,step*.723,.058)
    }
    b.add('wall',ochre,mid,y+.479,.82,railWidth,.948,.169)
    b.box(white,mid,y+.942,.884,railWidth+.143,.088,.194)
    b.box(white,mid,y+step,.471,railWidth+.162,.159,.987)
    for(const s of [-1,0,1])b.box(ochre,mid+s*(railWidth*.5-.113),y+step*.5,.674,.235,step,.361)
    if(close)for(let k=-22;k<=22;k++)
      b.box(iron,mid+k*railWidth/45,y+(step+1)/2,.856,.029,step-1,.041)
    for(const m of [.469,.826])b.box(iron,mid,y+m*step,.86,railWidth,.044,.046)
  }
  b.box(0x535654,0,h+.081,.516,w+.43,.146,1.409,0,0,.044)
}

const metal=0x8b9792,fern=0x276551,brown=0x5b3b2e

// Interior details are interpretations. Keep everything behind the
// counter or against the walls so both aisles remain usable.
export function checkout(table:Batch,w:number){
  table.box(0x832c25,0,.539,.29,w-.49,.848,.084)
  table.box(white,0,.781,.335,w-.49,.096,.033)
  for(const s of [-1,1]){
    const end=table.at(s*1.831,0,.035)
    end.box(0x22292b,0,1.072,0,1.611,.046,.476)
    end.box(0x3f4647,.423,1.193,-.118,.223,.278,.237)
    end.add('body',0x252b30,.483,1.453,-.111,.532,.383,.083)
    end.box(0x5d7776,.483,1.469,-.044,.434,.294,.031)
    end.box(0xb93128,.526,1.158,.167,.188,.164,.111,0,0,-.199)
    end.add('post',metal,-.781,1.766,-.084,.049,1.439,.049)
    end.box(0xb3362c,-.781,2.365,-.089,.852,.41,.103)
    end.letters('CAIXA',white,-.781,2.376,-.027,.651,.251)
    for(let i=0;i<5;i++){
      const p=table.at(s*3.514,1.168+.076*i,0)
      p.box(0xb6392f,0,0,0,.542,.191,.441)
      p.box(0xd95747,0,.083,0,.578,.069,.474)
      for(let k=-2;k<=2;k++)p.box(0x6e2a24,k*.093,0,.229,.046,.068,.013)
    }
  }
  const shades=[0xabc35b,0xeedcb4,0xdd8038,0xbb4932,0x5792b9,0x398057]
  for(let i=0;i<4;i++){
    const row=table.at(0,1.118+i*.353,-.685)
    row.box(metal,0,0,0,w-.485,.039,.458)
    for(let j=0;j<31;j++){
      const x=(j-15)*.269,h=.191+.045*((i*5+j)%3)
      row.box(shades[(i+Math.floor(j/3))%6],x,h/2+.035,0,.237,h,.192)
      if(j%2===1)row.box(white,x,.183,.104,.161,.049,.018)
    }
  }
}

export function coffeeCounter(table:Batch){
  const pot=table.at(-1.727,1.054,-.04)
  pot.add('post',metal,0,.363,0,.529,.811,.529)
  for(const height of [.084,.751])pot.add('post',0x464546,0,height,0,.583,.085,.583)
  pot.add('post',0x30312a,0,.817,0,.138,.101,.138)
  for(const x of [-.127,.127]){
    pot.box(brown,x,.328,.301,.064,.058,.233)
    pot.add('post',metal,x,.29,.394,.074,.139,.074)
    pot.add('post',0xc4392c,x,.388,.394,.063,.119,.063)
  }
  table.add('wood',brown,0,1.979,-.811,2.482,1.226,.101)
  table.box(0x203329,0,1.979,-.749,2.389,1.135,.051)
  table.letters('Café',white,0,2.225,-.709,1.021,.486)
  table.letters('Pão de queijo',white,0,1.716,-.709,1.924,.332)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const cup=table.at(-.821+j*.165,1.117+.119*i,.073)
    cup.add('post',white,0,0,0,.115,.126,.115)
    cup.add('ring',white,.061,.008,0,.068,.068,.214)
    cup.add('post',brown,0,.064,0,.094,.008,.094)
  }
  for(const x of [-.94,.94]){
    const lamp=table.at(x,0,.094)
    lamp.add('post',brown,0,2.732,0,.026,.538,.026)
    lamp.add('spire',fern,0,2.475,0,.437,.26,.437)
    lamp.add('globe',0xffcd78,0,2.356,0,.182,.137,.182)
  }
  const warmer=table.at(1.393,1.087,0)
  warmer.box(metal,0,0,0,1.525,.103,.564)
  for(const s of [-1,1])warmer.box(white,s*.716,.257,.224,.042,.509,.068)
  warmer.box(metal,0,.534,0,1.525,.055,.564)
  for(let k=0;k<2;k++){
    warmer.box(white,0,.235*k+.062,0,1.412,.033,.483)
    for(let j=0;j<7;j++)warmer.add('produce',k?0xe9b769:0xc98946,(j-3)*.187,k*.235+.142,(j%2-.5)*.157,.189,.149,.168)
  }
}
