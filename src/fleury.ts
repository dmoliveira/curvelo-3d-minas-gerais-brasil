import type {Batch} from './kit'
import type {Ground} from './landmarks'

const white=0xfff8e8,ink=0x282a2f,cream=0xffdf88,wood=0x73472e

// Slabs stay level across several premises. Place each opening on
// its own pavement, especially on the uphill side of Dom Pedro II.
export function atGrade(b:Batch,x:number,ground:Ground){
  const m=b.transform.elements
  const y=ground(m[12]+x*m[0],m[14]+x*m[2])-m[13]
  return b.at(x,y,0)
}

function veranda(b:Batch,w:number,h:number,close:boolean){
  const base=0x5e5447
  b.add('wall',cream,0,h*.5-.13,.082,w,h+.32,.123)
  b.add('brick',base,0,.188,.195,w,.83,.178)
  // Two deep arches behind a low wall with inset latticework.
  for(let i=0;i<2;i++){
    const x=-w/2+1.49+i*2.69
    b.add('ogive',0x433426,x,1.96,.182,2.39,2.954,.082)
    b.add('wood',wood,x+.31,1.849,.229,1.053,2.229,.066)
    b.add('arch',0xe5b954,x,2.575,.259,2.516,1.944,.394)
    for(const s of [-1,1])b.box(cream,x+s*1.261,1.552,.319,.198,2.117,.509)
    const shift=i?-.431:0,span=i?1.48:2.432
    b.box(cream,x+shift,.982,.454,span,1.042,.308)
    b.box(wood,x+shift,1.522,.49,span+.09,.11,.406)
    b.box(0x372e27,x+shift,1.044,.629,span-.201,.44,.052)
    if(close)for(let j=0;j<span-.54;j+=.22)for(const s of [-1,1])
      b.box(0x73523b,x+shift-span/2+.31+j,1.046,.671,.024,.575,.028,0,s*.745)
  }
  for(let i=0;i<3;i++)b.box(0x9d6644,-w/2+5.047,.051+i*.09,.687-i*.182,1.038,.224,.23)
  for(const x of [w*.121,w*.326]){
    b.add('wood',wood,x,2.414,.213,1.432,2.102,.138)
    for(const s of [-1,1]){
      const u=x+s*.322
      b.box(0xb58d68,u,2.411,.306,.591,1.983,.073)
      if(close)for(const j of [-1,0,1])for(const a of [-1,1])
        b.box(wood,u,2.414+j*.644,.375,.041,.843,.041,0,a*.763)
    }
    b.box(wood,x,1.347,.263,1.517,.126,.493)
  }
  b.add('roof',0xba6443,0,h+.341,-1.242,w+.17,.138,3.436,0,0,.284)
  b.add('wood',wood,0,h-.163,.318,w+.17,.123,.162)
}

function bakery(b:Batch,w:number,h:number,close:boolean){
  const dark=0x312f31
  b.box(dark,0,h/2-.06,.137,w,h+.21,.245)
  b.add('window',0x3d413f,.615,1.974,.284,w-1.88,3.04,.123)
  b.add('wood',0x845035,-w*.325,1.639,.273,1.318,2.447,.129)
  const trim=0xae764c
  for(const v of [-.467,-.183,.163,.467])b.add('wood',trim,w*v,1.961,.379,.096,3.172,.112)
  for(const x of [-w*.321,w*.313]){
    b.add('window',0x303639,x,3.016,.321,w*.265,.931,.108)
    for(const y of [2.593,3.114,3.542])b.box(wood,x,y,.414,w*.294,.054,.082)
    for(const s of [-1,0,1])b.box(trim,x+s*.332,3.03,.413,.046,.97,.084)
  }
  if(close){
    for(let i=-3;i<=3;i++)b.box(wood,-w*.322+i*.172,1.561,.352,.022,2.073,.029)
    b.add('brass',0xd4a052,-w*.373,1.509,.387,.049,.251,.067)
    for(let i=0;i<7;i++)b.box(0x454346,0,3.681+i*.139,.277,w-.084,.016,.056)
  }
  b.letters('SABOR NO PÃO',white,0,4.01,.31,w*.721,.535)
  b.box(0x49474a,0,h+.01,.318,w+.089,.158,.532)
  for(let i=0;i<3;i++)b.box(0xaca797,-w*.326,.065+i*.127,.835-i*.195,1.629,.166,.24)
  b.add('roof',0x9a5133,0,h+.305,-1.814,w+.02,.134,3.13,0,0,.242)
}

export function westVeranda(b:Batch,w:number,h:number,close:boolean,ground:Ground){
  const left=-w/2
  const low=atGrade(b,left+1.642,ground)
  low.box(0xf4f2e8,0,1.799,.114,3.286,4.105,.181)
  low.box(ink,0,1.149,.246,2.59,2.568,.143)
  if(close)for(let j=0;j<20;j++)low.box(0x555561,0,.02+j*.119,.321,2.51,.081,.037)
  const plates=atGrade(b,left+4.1,ground)
  plates.box(white,0,2.239,.138,1.645,4.709,.171)
  plates.add('window',0x536074,0,1.403,.215,1.321,2.644,.122)
  plates.box(0x243f72,0,1.113,.294,1.427,.121,.07)
  plates.box(white,0,3.446,.26,1.689,1.379,.231)
  plates.letters('WL PLACAS',ink,0,3.373,.398,1.36,.34)
  plates.box(ink,0,4.264,.26,1.699,.721,.261)
  plates.letters('PLACAS VEICULARES',white,0,4.266,.41,1.495,.301)
  bakery(atGrade(b,left+7.608,ground),5.393,h,close)
  const width=w-10.313
  veranda(atGrade(b,w/2-width/2,ground),width,h,close)
}

export function vimais(b:Batch,w:number,h:number,close:boolean){
  const green=0x207152
  b.box(green,0,.36,.112,w,.92,.228)
  b.box(green,0,h-.158,.157,w+.132,.172,.424)
  for(const x of [-w*.302,.23]){
    b.add('ogive',green,x,1.411,.212,w*.303,2.99,.094)
    b.add('ogive',0x31413b,x,1.371,.271,w*.27,2.825,.072)
    b.add('arch',green,x,1.892,.304,w*.302,1.881,.761)
  }
  b.add('gable',white,w*.171,h-.064,.314,w*.631,1.043,.309)
  for(const s of [-1,1])b.box(green,w*.171+s*w*.157,h-.025,.492,w*.349,.095,.084,0,-s*.291)
  // The rail sits well in front of the tiled porch. A tall sliding
  // gate covers the driveway and a second narrower one covers the path.
  const fence=b.at(0,0,2.739)
  for(const [x,span] of [[-.106,.255],[.326,.326]]){
    fence.box(green,w*x,.372,0,w*span,.948,.173)
    fence.box(white,w*x,.834,0,w*span,.062,.22)
  }
  for(const x of [-.491,-.235,.022,.164,.319,.491])
    fence.box(white,w*x,1.11,.043,.091,2.277,.09)
  for(let j=0;j<=22;j++){
    const y=.114+j*.095
    if(y>.85)fence.box(white,0,y,0,w*.99,.035,.056)
    else for(const [x,span] of [[-.362,.252],[.093,.144]])fence.box(white,w*x,y,0,w*span,.036,.056)
  }
  b.box(white,-w*.334,3.279,2.363,2.3,.804,.137)
  b.letters('VIMAIS',green,-w*.334,3.303,2.441,1.751,.414)
  if(close){
    b.box(green,w*.341,2.177,.331,w*.263,2.357,.148)
    b.letters('VIMAIS',white,w*.341,2.82,.413,1.868,.406)
    for(let i=0;i<4;i++)b.box(0xaccfa1,w*.341,2.397-i*.272,.423,1.676,.047,.047)
  }
}

export function blueShop(b:Batch,w:number,h:number,close:boolean){
  const grey=0x9aacaa
  // Three openings at street level and a shallow tile awning.
  b.box(0x768985,0,1.749,.104,w,3.801,.218)
  const left=-w*.298
  b.box(white,left,1.494,.224,w*.275,3.122,.165)
  b.add('window',0x273332,left,2.102,.354,w*.259,1.73,.119)
  for(let j=-3;j<=3;j++)b.box(white,left+j*w*.0334,2.097,.446,.061,1.833,.052)
  for(let j=-1;j<=1;j++)b.box(white,left,2.09+j*.428,.452,w*.259,.064,.047)
  b.add('window',0x212822,.468,1.439,.226,3.204,3.139,.121)
  b.box(ink,w*.339,1.396,.246,2.42,3.19,.097)
  for(let i=-2;i<=2;i++)b.box(white,w*.339+i*.459,1.412,.32,.251,3.16,.088)
  b.add('roof',0xe5bf8b,0,3.56,.619,w+.226,.179,1.416,0,0,.421)
  if(close){
    // Paint cans stacked by the open doorway.
    for(let i=0;i<3;i++)for(let j=0;j<4-i;j++){
      b.add('post',[0xdaa129,0x3689ad,0xf3e6ca][(i+j)%3],1.78-i*.336,.158+j*.32,.552,.312,.306,.312)
      b.add('post',white,1.78-i*.336,.281+j*.32,.552,.327,.036,.327)
    }
  }
  for(let i=0;i<2;i++){
    const base=3.923+i*3.121
    b.box(0x425453,0,base+1.28,.152,w*.824,2.626,.243)
    for(let j=-1;j<=1;j++)b.add('window',0x324740,j*w*.257,base+1.279,.293,w*.221,2.264,.073)
    b.box(white,0,base,.571,w*.894,.179,1.292)
    for(const y of [.156,.917])b.box(white,0,base+y,1.131,w*.862,.117,.147)
    for(let j=-1.5;j<=1.5;j++)b.box(grey,j*w*.282,base+1.485,.976,.226,3.024,.413)
    const n=close?34:20
    for(let j=0;j<n;j++)b.box(white,w*.819*(j/(n-1)-.5),base+.523,1.129,.087,.771,.096)
    b.box(grey,0,base+2.81,.582,w*.898,.24,1.193)
  }
  b.box(0x565451,0,h+.041,.619,w+.542,.165,1.813)
  if(close)for(let j=0;j<22;j++)b.box(0x473930,w*((j+.5)/22-.5),h-.048,.649,.076,.122,1.62)
}
