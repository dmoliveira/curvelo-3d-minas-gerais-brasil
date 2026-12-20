import type {Batch} from './kit'

const sides=[-1,1],cream=0xf1e5cf,white=0xfcf8f1,black=0x242631,blue=0x293e6b,navy=0x29324a
const granite=0x898480,stone=0xe3ceba,orange=0xd9904f,steel=0x6e7374,silver=0xb8b9b6

// Three distinct window rows. The courses above the projecting ledges
// are five panes across with light diamond-pattern security screens.
function casement(b:Batch,width:number,open:boolean,close:boolean){
  const bay=width/5
  b.box(steel,0,0,.116,width+.178,2.286,.242)
  for(let j=-2;j<=2;j++){
    const x=j*bay
    const pane=b.at(x,0,.246)
    pane.add('window',open?0x57656a:j<0?0x788797:0xb4bdc1,0,0,0,bay-.054,2.168,.081)
    for(const y of [-.487,.453])pane.box(silver,0,y,.075,bay,.049,.055)
    if(!close)continue
    if(open&&j%2===0){
      pane.box(steel,0,-.002,.29,bay,.978,.065,0,0,-.53)
      pane.add('glass',0x799092,0,.01,.327,bay-.074,.903,.038,0,0,-.53)
    }else{
      for(let k=-1;k<=1;k++)for(const s of sides){
        const y=k*.702
        pane.box(granite,0,y,.102,Math.hypot(bay,.634),.016,.023,0,s*Math.atan2(.634,bay))
      }
    }
  }
  if(open)for(const s of sides){
    const unit=b.at(s*bay,.785,.585)
    unit.box(granite,0,0,0,.768,.518,.632)
    unit.box(silver,0,0,.329,.741,.485,.039)
    unit.add('disk',steel,-.119,0,.361,.413,.413,1)
    if(close)for(let j=-3;j<=3;j++)unit.box(granite,0,j*.053,.379,.635,.021,.033)
  }
}

// Number 41. Leave the orange overhang and tile bands, without a
// present-day pin for the training centre that moved in March 2026.
export function formerSchool(b:Batch,w:number,h:number,close:boolean){
  b.add('azulejo',cream,0,1.873,.041,w,4.587,.138)
  b.add('wall',white,0,(h+4.04)/2,.093,w,h-3.965,.246)
  for(const [y,height,tint] of [[1.223,.189,orange],[1.526,.419,blue]]){
    b.add('azulejo',tint,0,y,.132,w,height,.076)
  }
  for(let j=0;j<3;j++){
    const y=4.136+j*3.107
    casement(b.at(0,y+1.393,.141),w-1.06,j===0,close)
    b.box(white,0,y+2.886,.368,w+.027,.218,.824)
    b.box(steel,0,y+2.945,.776,w,.086,.035)
    for(const x of sides)b.box(white,x*(w/2-.227),y+1.178,.276,.448,2.844,.262)
  }
  b.box(white,0,h-.425,.427,w,.867,.918)
  const awning=b.at(0,3.933,.246)
  awning.box(cream,0,-.358,.526,w+.079,.213,1.222)
  awning.box(orange,0,.233,1.068,w,.936,.167)
  awning.box(silver,w/2-.498,.249,1.167,1.013,.994,.152)
  awning.letters('41',navy,w/2-.507,.25,1.255,.468,.487)
  for(const s of sides){
    awning.box(orange,s*(w/2-.052),.226,.481,.116,.923,1.127)
    awning.box(black,s*w*.288,-.517,.675,1.263,.098,.155)
    awning.add('light',white,s*w*.288,-.562,.675,1.127,.023,.082)
  }
  b.box(navy,0,2.971,.175,w-.941,.436,.114)
  b.box(steel,0,1.319,.193,w-.952,2.761,.154)
  b.add('window',0x304350,0,1.321,.272,w-1.045,2.697,.055)
  for(const s of sides){
    b.box(silver,s*.97,1.31,.302,.058,2.707,.074)
    b.add('glass',0x819697,s*1.502,1.256,.329,1.024,2.619,.057)
    b.box(silver,s*.154,1.235,.377,.038,.638,.058)
  }
}

function windows(b:Batch,pos:number,lower:boolean,close:boolean){
  const x=pos*3.738
  b.box(granite,x,0,.181,2.518,1.465,.241)
  b.add('window',lower?0x717b82:0x8494a0,x,-.046,.28,2.417,1.331,.123)
  b.box(steel,x,0,.35,.073,1.37,.086)
  b.box(silver,x,-.712,.292,2.594,.077,.321)
  if(lower&&close)for(let i=-7;i<=7;i++)b.box(silver,x+i*.164,0,.386,.031,1.38,.033)
  b.box(granite,pos*1.063,.158,.186,.789,.727,.212)
  b.add('glass',lower?0x9ea9ae:0x535762,pos*1.063,.162,.262,.652,.531,.087)
  if(!lower)b.box(black,pos*1.063,.086,.32,.647,.361,.053)
}

// The projection is confined to the glass balustrade and its cornice.
// Each bay is tangent to the same shallow arc above the tiled wall.
function terrace(b:Batch,w:number){
  b.add('window',0x586773,0,.762,.092,w-.194,1.674,.161)
  const crown=.561,span=w/10
  const curve=(x:number)=>crown*(1-(2*x/w)**2)
  for(let i=0;i<10;i++){
    const x=(i-4.5)*span,a=curve(x-span/2),d=curve(x+span/2)
    const bay=b.at(x,0,.197+(a+d)/2,-Math.atan2(d-a,span))
    const wide=Math.hypot(span,d-a)
    bay.box(navy,0,.034,-.165,wide+.039,.249,.544)
    bay.add('balcony',0x86a6bf,0,.691,.068,wide,1.072,.068)
    bay.box(silver,0,1.214,.081,wide+.02,.056,.094)
    bay.box(silver,wide/2,.68,.093,.047,1.05,.057)
    bay.add('wall',cream,0,1.804,-.234,wide+.049,.472,.791)
    bay.box(steel,0,2.072,-.074,wide+.035,.081,.538)
  }
}

export function imaging(b:Batch,w:number,h:number,close:boolean){
  const top=h-2.075
  b.add('azulejo',stone,0,(top+4.072)/2,.062,w,top-3.92,.144)
  for(const x of [0,-w/2+.152,w/2-.152])b.add('azulejo',0x3e3443,x,(top+4.093)/2,.159,.306,top-4.092,.077)
  for(const s of sides)for(let j=0;j<2;j++)windows(b.at(0,5.18+j*3.402,0),s,j===0,close)
  terrace(b.at(0,top,0),w)
  const sign=b.at(0,3.744,.241)
  sign.box(silver,0,0,.311,w+.073,1.386,1.173)
  sign.box(white,0,0,.902,w,1.34,.055)
  sign.add('disk',blue,2.301,.341,.953,.518,.518,1)
  sign.add('disk',white,2.24,.382,.963,.296,.296,1)
  sign.letters('CENTRAL IMAGEM',black,2.313,-.135,.95,3.602,.478)
  sign.box(blue,2.313,-.395,.949,3.694,.039,.032)
  sign.letters('RADIOGRAFIA DIGITAL',black,2.314,-.526,.953,3.663,.156)
  sign.letters('TOMOGRAFIA',navy,-4.001,.187,.951,2.351,.221)
  sign.letters('ODONTOLÓGICA',navy,-3.973,-.125,.951,2.471,.231)
  for(const x of [-4.77,-2.71,1.041,3.927]){
    sign.box(steel,x,.922,1.209,.041,.047,.937,0,0,-.531)
    sign.box(black,x,1.167,1.616,.212,.08,.14)
    sign.add('light',white,x,1.113,1.616,.176,.033,.124)
  }
  b.box(granite,-2.417,1.257,.049,6.634,3.584,.129)
  b.add('marble',steel,-2.417,.106,.124,6.634,.642,.12)
  b.add('window',0x414650,-4.567,1.128,.128,1.078,2.279,.136)
  for(const s of sides){
    const x=-1.923+.621*s
    b.add('glass',0x91a3a9,x,1.327,.148,1.209,2.693,.087)
    b.box(white,x,1.075,.2,1.202,.135,.018)
  }
  b.box(granite,5.004,1.311,.059,1.53,3.475,.139)
  b.add('marble',steel,5.004,.09,.134,1.53,.689,.099)
  b.box(steel,4.759,1.447,.147,.339,.279,.118)
  b.letters('53',white,4.759,1.447,.215,.252,.166)
  const grille=b.at(3.507,1.384,.188)
  grille.box(white,0,0,.023,1.433,.177,.062)
  grille.letters('CENTRAL IMAGEM',navy,0,0,.061,1.324,.143)
  for(let j=0;j<8;j++)grille.box(silver,.688-.166*j,0,.137,.049,2.721,.043)
}

export function imagingRoom(b:Batch,desk:Batch){
  desk.box(blue,0,.498,.328,3.088,.869,.063)
  desk.box(silver,0,.158,.371,3.084,.063,.073)
  desk.letters('RECEPÇÃO',white,-.546,.553,.374,1.366,.26)
  desk.box(granite,.74,1.135,0,.118,.251,.084)
  desk.box(black,.74,1.404,0,.642,.402,.084)
  desk.box(white,-.475,1.064,.1,.317,.071,.394,.116)
  desk.box(white,0,1.832,-.831,3.189,1.374,.072)
  desk.add('disk',blue,0,2.125,-.782,.449,.449,1)
  desk.letters('CENTRAL IMAGEM',blue,0,1.667,-.777,2.483,.332)
  for(const s of sides){
    const frame=b.at(s*1.508,1.457,-1.968,-s*Math.PI/2)
    frame.add('wood',granite,0,0,0,1.242,.887,.062)
    frame.box(white,0,0,.034,1.127,.794,.042)
    frame.add('disk',0x72afbe,.073,.018,.08,.644,.644,1)
    frame.add('disk',blue,-.119,.047,.092,.416,.416,1)
  }
}
