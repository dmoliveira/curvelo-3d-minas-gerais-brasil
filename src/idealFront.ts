import type {Batch} from './kit'
import {Matrix4} from 'three'
const white=0xfffaed,stone=0xdadbcf,grey=0x868682,ink=0x2e2d32,crimson=0xc33438
const green=0x23694a,teal=0x319f91,blue=0x253660,sides=[-1,1]
const pi=Math.PI

// The opening on the avenue is split at the same place as the red
// and green canopies, but the white tile course runs above both.
function upper(b:Batch,w:number,h:number,shop:boolean,close:boolean){
  b.add('azulejo',0xe6e7df,0,(h+4.414)/2,.098,w+.032,h-4.41,.147)
  b.add('azulejo',blue,0,h-.219,.136,w+.051,.432,.113)
  b.add('azulejo',0xb84641,0,h-.544,.156,w+.053,.222,.105)
  b.box(0x8c8581,0,h+.027,.104,w+.084,.061,.229)
  const y=shop?3.761:4.545,depth=shop?1.43:1.194
  const canopy=b.at(0,y,0)
  canopy.box(stone,0,0,depth/2,w+.033,.214,depth)
  canopy.box(shop?green:crimson,0,.088,depth,w+.03,shop?.458:.269,.123)
  canopy.box(grey,0,-.135,depth,w+.051,.053,.141)
  if(close){
    for(let i=-7;i<=7;i++)canopy.box(grey,w*i/15,-.113,depth/2,.029,.023,depth-.064)
    for(let i=-2;i<=2;i++)canopy.add('light',0xfff8ef,i*w/5,-.118,depth*.611,.249,.044,.248)
  }
}

function blade(b:Batch){
  const base=b.at(0,0,.076)
  base.transform.multiply(new Matrix4().makeRotationZ(pi/4))
  base.add('body',ink,0,0,0,.948,.948,.163)
  base.add('body',white,0,0,.061,.866,.866,.105)
  base.add('body',teal,0,0,.094,.817,.817,.117)
  b.letters('A Ideal',white,0,.097,.244,.828,.257)
  b.letters('MODAS',white,.068,-.117,.245,.45,.119)
}

function sports(b:Batch,w:number,close:boolean){
  b.box(0x5d372e,0,3.541,.241,w,.925,.404)
  for(const s of sides){
    b.box(0x523931,s*(w/2-.162),1.589,.179,.319,3.357,.311)
    b.box(white,s*(w/2-.474),1.532,.102,.318,3.128,.211)
    if(close){
      const knife=b.at(s*(w/2-.159),3.071,.925)
      knife.box(ink,0,0,-.384,.082,.12,.782)
      for(const k of sides){
        const sign=knife.at(0,0,0,k*pi/2)
        sign.transform.multiply(new Matrix4().makeScale(.588,.588,.588))
        blade(sign)
      }
    }
  }
  if(close)for(let i=0;i<11;i++)b.box(0x412825,0,3.115+i*.066,.453,w-.032,.026,.03)
  for(const u of [-2.291,3.014])b.box(grey,u,1.567,.039,.071,3.129,.137)
  b.add('balcony',0x7c8f97,.376,1.537,.081,5.348,3.144,.046)
  b.box(ink,0,3.03,.157,w-.412,.101,.312)
  b.letters('400',white,w/2-.576,3.294,.488,.421,.238)
  blade(b.at(.061,2.942,.491))
}

function drugstore(b:Batch,w:number,close:boolean){
  b.box(0x722937,0,3.867,.383,w,1.487,.766)
  b.box(0xc83835,0,3.878,.802,w-.104,1.331,.061)
  for(const s of sides){
    const name=b.at(s*3.517,3.849,.862)
    name.box(white,0,0,0,4.73,1.32,.086)
    name.letters('DROGARIA',crimson,.346,.367,.062,1.743,.231)
    name.letters('Cristina',green,.341,-.021,.061,3.007,.711)
    for(let i=-3;i<=3;i++){
      const n=Math.abs(i)
      name.box(crimson,-1.409+i*.098,-i*.024,.059,.063,1.039-n*.111,.026,0,-.611)
    }
    b.add('wall',white,s*(w/2-.334),1.489,.134,.697,3.47,.257)
    b.box(crimson,s*(w/2-.335),.163,.251,.698,.169,.068)
    b.box(grey,0,3.877+s*.69,.781,w+.038,.051,.176)
  }
  b.box(0xe8e6da,.109,1.568,.083,.416,3.212,.257)
  for(const y of [.163,3.072])b.box(crimson,.109,y,.182,.421,.182,.079)
  b.letters('394',white,w/2-.425,3.357,.849,.531,.199)
  for(const [x,length] of [[-4.166,3.971],[4.498,3.18]]){
    const rail=b.at(x,0,.193)
    rail.add('balcony',0x74a2a3,0,.724,.24,length,1.181,.033)
    rail.add('balcony',0x7e9b9d,0,1.59,.045,length,2.959,.036)
    for(const j of [-1,0,1])rail.box(0xd1d4c6,j*length*.5,.713,.242,.046,1.222,.059)
    for(const y of [.327,1.329])rail.box(0xc8cec9,0,y,.249,length+.056,.061,.079)
    if(close)rail.letters('Cristina',green,0,.897,.273,1.228,.363)
  }
  b.box(0x41443d,-3.171,2.747,.177,3.433,.392,.157)
  b.letters('MEDICAMENTOS',0x78e686,-3.175,2.768,.273,3.141,.329)
}

function courtyard(b:Batch,w:number,h:number,close:boolean){
  b.add('wall',0x393c44,0,(h+2.536)/2,.112,w+.044,h-2.536,.111)
  b.box(0xb0947a,0,2.521,.117,w+.039,.146,.198)
  // The fence leaves the upper windows and the three large cooling
  // units in sight from the next row of trees.
  const run=b.at(-w/2,0,0)
  for(let i=0;i<3;i++){
    const set=run.at(8.527+7.76*i,4.783,0)
    set.box(white,0,0,.352,1.876,1.288,.681)
    for(const s of sides){
      set.box(0x655a4c,s*.437,0,.712,.83,1.133,.029)
      set.box(ink,s*.437,-.721,.372,.081,.092,.768)
      set.box(ink,s*.437,-.942,.273,.085,.621,.066,0,0,.736)
    }
    const glass=set.at(3.712,0,.17)
    glass.add('window',0x52606a,0,0,0,2.167,1.749,.128)
    for(let j=-2;j<=2;j++)glass.box(ink,j*.507,0,.104,.044,1.744,.079)
    for(const y of [-.857,-.164,.857])glass.box(ink,0,y,.115,2.174,.062,.063)
    if(close)for(let j=-6;j<=6;j++)set.box(0x545257,0,j*.078,.735,1.756,.029,.046)
  }
}

export function idealFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===2)courtyard(b,w,h,close)
  if(edge>1)return
  upper(b,w,h,edge===0,close)
  if(edge===0)sports(b,w,close)
  else drugstore(b,w,close)
}
