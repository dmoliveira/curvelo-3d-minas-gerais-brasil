import type {Batch} from './kit'

const sky=0x2864a4,corn=0xf6ce71,white=0xfff8eb,ink=0x28242b,oats=0xe3b750,wood=0x75503b
const sides=[-1,1],pi=Math.PI
type Block=(x:number,z:number,w:number,d:number)=>void

function lantern(b:Batch,x:number,y:number){
  b.box(ink,x,y,.322,.069,.191,.195)
  b.add('pyramid',ink,x,y+.108,.429,.171,.091,.174)
  b.add('globe',0xffe7bb,x,y-.015,.418,.131,.173,.132)
  b.add('post',ink,x,y-.119,.416,.117,.066,.117)
}

function grille(b:Batch,x:number,w:number,tall:boolean,frame:number,solid:boolean,close:boolean){
  const h=tall?1.574:1.278
  b.box(frame,x,1.984,.247,w+.258,h+.239,.17)
  if(solid){
    b.add('wood',0xdacbb5,x,1.987,.343,w,h,.081)
  }else b.add('window',0x48545a,x,1.986,.338,w,h,.083)
  b.box(white,x,1.984,.396,.042,h,.042)
  for(const s of sides)b.box(white,x,1.984+h*.347*s,.403,w,.049,.057)
  if(close){
    for(const s of sides)for(const k of sides){
      const at=1.983+s*h*.173
      for(const a of sides)
        b.box(white,x+k*w*.249,at,.406,.012,Math.hypot(w*.49,h*.346),.014,0,a*Math.atan(w*.49/(h*.346)))
    }
  }
}

// Small paired tracks continue round the corner below the windows.
function prints(b:Batch,x:number,y:number,turn:number){
  b.add('disk',ink,x,y,.263,.112,.082,1)
  for(let i=0;i<4;i++){
    const a=i*.749+turn-.93
    b.add('disk',ink,x+.09*Math.sin(a),y+.083*Math.cos(a),.264,.041,.05,1)
  }
  for(const a of [-.684,0,.684]){
    const dx=Math.sin(a+turn),dy=Math.cos(a+turn)
    b.box(ink,x+.159+dx*.067,.371+dy*.066,.268,.026,.159,.023,0,-a-turn)
  }
}

function front(b:Batch,h:number,close:boolean){
  for(const [a,c] of [[-4.463,1.198],[2.621,4.463]]){
    b.add('wall',corn,(a+c)/2,1.135,.183,c-a,2.922,.118)
    b.box(white,(a+c)/2,-.058,.211,c-a,.537,.084)
  }
  for(const x of [-2.581,3.394])grille(b,x,x<0?1.082:.779,true,white,false,close)
  const sign=b.at(-.548,0,.254)
  sign.add('wood',0x976a4b,0,h/2,0,1.697,h,.082)
  sign.letters('RC',oats,0,2.171,.048,1.148,1.141)
  sign.letters('AGRO PET CENTER',white,0,1.665,.048,1.189,.149)
  sign.letters('ASSISTÊNCIA VETERINÁRIA',white,0,1.539,.048,1.198,.105)
  for(const s of sides){
    lantern(sign,1.146*s,2.966)
    b.box(0x877e69,1.91+.739*s,1.343,.219,.041,2.436,.136)
    b.box(0xddd7c8,1.91+.792*s,1.172,.291,.031,.367,.067)
  }
  if(close)for(const [i,x] of [-4.176,-3.729,-3.466,-3.028,-2.563,-2.212,-1.698,.442,.895,2.976,3.845].entries())
    prints(b,x,.718+.218*Math.cos(i*1.125),-.412+i%3*.148)
  b.box(0x8f805c,3.218,.672,.257,.423,.224,.041)
  if(close)for(let k=-2;k<=2;k++)b.box(ink,3.218,.677+k*.033,.284,.374,.012,.021)
}

function west(b:Batch,w:number,h:number,close:boolean){
  const split=1.119,end=w/2
  for(const [a,c,color] of [[-end,split,sky],[split,end,corn]]){
    b.add('wall',color,(a+c)/2,h*.5-.161,.108,c-a,h+.356,.189)
    b.box(color===sky?0x24508f:white,(a+c)/2,.018,.17,c-a,.683,.146)
  }
  for(const x of [-4.78,-2.794])grille(b,x,.715,true,corn,true,close)
  const door=b.at(-.068,0,.236)
  door.box(corn,0,1.639,0,1.21,2.778,.117)
  door.box(white,0,1.56,.059,.962,2.597,.117)
  door.box(0x9f9487,0,1.573,.138,.016,2.568,.016)
  for(const s of sides)for(let k=0;k<3;k++){
    door.box(0xe0d4be,s*.236,.691+k*.84,.117,.364,.664,.032)
    door.box(white,s*.236,.695+k*.84,.138,.329,.621,.023)
  }
  door.add('marble',0xc8b088,0,.205,.189,1.072,.294,.521)
  door.box(sky,0,.067,.421,1.094,.153,.381)
  b.letters('134',white,-1.368,2.184,.232,.462,.206)
  for(const x of [2.146,4.713])grille(b,x,1.002,false,white,false,close)
  b.letters('132',white,3.45,2.156,.229,.513,.249)
  lantern(b,3.45,3.027)
  const lines=['MÉDICO VETERINÁRIO','ACESSÓRIOS','RAÇÕES','VACINAS'] as const
  lines.forEach((text,i)=>{
    const width=[1.111,.931,.714,.723][i]
    b.letters(text,ink,2.813+width/2,1.688-.154*i,.223,width,.159)
  })
  if(close)for(let i=0;i<9;i++)prints(b,1.346+i*.517,.734+.235*Math.sin(i*1.773),i%2?.397:-.43)
}

function shelter(b:Batch,close:boolean){
  const gate=b.at(6.162,0,-.071)
  for(let i=0;i<4;i++)gate.box(wood,0,3.064,-.351-i*3.382,3.511,.124,.096)
  gate.add('roof',0xb96943,0,3.102,-5.408,3.719,.139,11.702,0,-.172)
  for(const sign of sides){
    gate.box(white,1.533*sign,.985,.028,.131,2.253,.127)
    gate.box(white,1.619*sign,1.435,-5.51,.159,3.172,11.351)
  }
  for(const y of [.303,1.421,1.701])gate.box(white,0,y,0,3.223,.047,.061)
  for(let i=-11;i<=11;i++){
    gate.box(white,.13*i,.897,.017,.042,1.867,.047)
    if(close)gate.add('pyramid',white,.13*i,1.883,.017,.079,.119,.067)
  }
}

export function agroPet(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===1)west(b,w,h,close)
  else if(edge===2){
    front(b,h,close)
    shelter(b,close)
  }else return
  b.add('wood',wood,0,h-.077,.359,w+.513,.113,.209)
  b.add('roof',0xbc6341,0,h+.021,.181,w+.822,.144,.814,0,0,.209)
  if(close)for(let i=0;i<w/.469;i++)b.box(wood,-w*.5+.238+i*.469,h-.166,.271,.061,.081,.542,0,0,.226)
}

export function petCounter(b:Batch,table:Batch,y:number,block:Block){
  const hues=[0xab4735,sky,0x68905f,oats]
  table.box(0xbd8d54,0,.517,.346,3.911,.997,.063)
  table.letters('AGRO PET CENTER',white,0,.571,.394,3.187,.446)
  table.box(ink,-1.692,1.282,.097,.541,.352,.188)
  table.box(ink,-1.692,1.156,.014,.111,.313,.118)
  for(const s of sides){
    const x=s*3.461
    const rack=b.at(x,y,-2.142,-s*pi/2)
    block(x,-2.142,.72,3.227)
    for(const t of sides)rack.box(white,t*1.61,1.032,0,.079,2.151,.638)
    for(let i=0;i<3;i++){
      const shelf=rack.at(0,.196+.683*i,0)
      shelf.box(wood,0,0,0,3.212,.067,.653)
      for(let j=0;j<6;j++){
        const bag=shelf.at((j-2.5)*.511,0,0)
        bag.add('body',hues[(i+j)%4],0,.318,0,.462,.542,.314)
        bag.box(white,0,.472,.158,.403,.061,.014)
        bag.add('disk',0xffefce,0,.263,.164,.108,.087,1)
        for(let t=-1;t<=1;t++)bag.add('disk',white,.056*t,.351-Math.abs(t)*.025,.166,.024,.047,1)
      }
    }
    table.add('wood',0x845d47,2.687*s,1.708,-.927,1.474,.939,.088)
    table.box(corn,2.687*s,1.708,-.874,1.402,.884,.038)
    table.letters(s<0?'ACESSÓRIOS':'RAÇÕES',ink,2.687*s,1.751,-.833,1.261,.238)
  }
}
