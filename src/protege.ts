import type {Batch} from './kit'
import {trafficCone} from './fleuryCrossing'
import {mannequin} from './tok'
import {shoe} from './dinizShops'

type Block=(x:number,z:number,w:number,d:number)=>void
const blue=0x202e54,indigo=0x263974,green=0x54cf7c,brass=0xe5b84b
const cream=0xf6eddc,black=0x292729,grey=0xaab3ba
const offset=-3.271,side=[-1,1],pi=Math.PI

function balcony(b:Batch,h:number){
  // The glass rail starts at the right edge of the solid window bay.
  // Its slab also shelters the door to the flats and the roller shutter.
  const low=4.049
  b.box(cream,1.985,(h+low)/2,.092,9.871,h-low,.256)
  b.box(cream,1.986,h-.383,1.032,9.969,.342,2.121)
  for(let i=0;i<4;i++){
    const x=-1.807+2.487*i
    b.add('globe',0xfff7d5,x,h-.532,1.343,.189,.053,.19)
  }
  b.add('wood',0x523c33,-.576,5.482,.292,1.528,2.404,.141)
  b.add('window',0x475261,1.381,5.685,.26,1.171,.531,.138)
  b.add('window',0x414e55,4.481,5.782,.244,3.456,1.685,.148)
  for(let i=0;i<4;i++)b.box(0x70534a,2.803+i*1.112,5.781,.343,.061,1.719,.048)
  b.box(blue,-4.962,(low+h)/2,1.047,4.017,h-low,2.157)
  b.add('window',0x443738,-4.972,5.894,2.153,1.773,1.656,.16)
  for(let i=-3;i<=3;i++)b.add('wood',0x8b643e,-4.972+.291*i,5.894,2.269,i%3?.041:.097,1.697,.091)
  for(let i=-2;i<=2;i++)b.add('wood',0x795542,-4.972,5.894+.394*i,2.273,1.819,.049,.088)
  b.box(blue,0,low,1.019,14.139,.435,2.204)
  b.box(0x686969,0,h-.068,1.131,14.256,.232,2.322)
  for(let i=0;i<=7;i++){
    const x=-2.95+i*1.406
    b.box(grey,x,4.768,2.11,.063,1.036,.087)
    if(i<7)b.add('balcony',0x689aa2,x+.697,4.751,2.106,1.34,.957,.052)
  }
  b.box(grey,1.972,5.269,2.123,9.952,.063,.079)
}

function sideDoors(b:Batch,close:boolean){
  b.box(cream,-2.072,3.419,.124,9.931,.923,.119)
  for(const [x,w] of [[-5.067,2.811],[-1.437,2.688],[1.464,.983],[4.638,3.633]]){
    b.add('body',0x575747,x,3.392,.182,w,.417,.143)
    if(close)for(let i=1;i<Math.ceil(w/.161);i++)b.box(black,x-w/2+.161*i,3.396,.261,.021,.362,.035)
  }
  b.add('window',0x858b72,1.464,1.273,.084,1.097,2.282,.123)
  b.add('fanlight',0x737c5e,1.464,2.414,.156,1.098,1.098,1)
  b.add('arch',indigo,1.464,2.414,.19,1.176,1.176,.741)
  for(const i of [-1,0,1])b.box(indigo,1.464+.531*i,1.273,.205,.055,2.341,.094)
  for(const h of [.123,1.232,2.414])b.box(indigo,1.464,h,.208,1.093,.066,.093)
  if(close)for(const s of side){
    b.box(indigo,1.464+s*.199,2.614,.206,.033,.553,.076,0,-s*.775)
    for(const angle of [-.402,.402])for(const h of [.697,1.823])
      b.box(black,1.464+.264*s,h,.203,.023,1.167,.036,0,angle)
  }
  b.letters('101',cream,2.302,2.328,.104,.236,.155)
  b.letters('102',cream,2.636,2.328,.104,.236,.155)
  b.box(indigo,4.827,1.523,.106,3.806,2.892,.143)
  b.box(blue,4.827,1.523,.185,.07,2.901,.041)
  if(close)for(let j=0;j<26;j++)b.box(blue,4.827,.173+j*.109,.189,3.781,.037,.052)
}

export function safetyFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===2){
    b.add('brick',0xc27858,0,h*.667,.067,w-.163,h*.643,.099)
    for(let i=-2;i<=2;i++)b.box(0xa2968f,w*.19*i,h*.651,.151,.121,h*.666,.071)
    return
  }
  if(edge!==1)return
  for(const s of side){
    b.add('wall',blue,s*(w/2-.139),h/2-.147,1.015,.283,h+.347,2.174)
    b.add('post',cream,s*(w/2-.082),h*.597,2.172,.089,h*.744,.087)
    b.add('post',cream,s*(w/2-.082),1.013,2.402,.103,2.21,.102)
    b.add('post',cream,s*(w/2-.082),1.978,2.295,.101,.302,.106,0,0,-1.198)
  }
  balcony(b,h)
  sideDoors(b,close)
  b.add('wall',blue,offset,1.467,.111,.881,3.166,.387)
  b.letters('49',cream,offset,1.788,.322,.196,.198)
  for(const x of [-1.869,1.869]){
    b.box(brass,offset+x,1.524,.166,.057,2.933,.089)
    b.box(brass,offset+x,2.938,.219,2.981,.074,.109)
  }
  const board=b.at(-2.614,3.366,2.141)
  board.box(blue,0,0,0,8.883,1.767,.155)
  board.letters('PROTEGE JP',green,0,.277,.083,4.329,.688)
  board.box(green,0,-.065,.088,4.234,.022,.03)
  board.letters('EQUIPAMENTOS DE PROTEÇÃO INDIVIDUAL',green,0,-.328,.085,4.298,.309)
  // Plain lettering for the small names on the street board.
  board.letters('KALIPSO',cream,-3.841,.194,.092,.839,.269)
  board.letters('3M',0xec4737,-2.918,.269,.092,.695,.472)
  board.letters('VOLK',cream,-3.293,-.269,.092,.616,.246)
  board.letters('MARLUVAS',cream,2.895,.135,.092,1.011,.244)
  board.letters('sayro',0xff6436,3.886,.188,.092,.762,.346)
  for(const s of side){
    if(close){
      const boxes=b.at(s*(w/2-.309),0,1.155,-s*pi/2)
      for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
        boxes.box(0x596183,i*.512,.569+j*.487,.042,.483,.455,.068)
        boxes.box(blue,i*.512,.569+j*.487,.071,.454,.433,.036)
        boxes.box(black,i*.512,.661+j*.487,.097,.173,.122,.021)
      }
    }
    for(let i=0;i<2;i++){
      board.box(black,s*(.993+i*2.343),.933,.404,.039,.044,.781)
      board.add('body',black,s*(.993+i*2.343),.887,.778,.179,.122,.156,0,0,-.638)
    }
  }
}

function hardHat(b:Batch,hue:number){
  b.add('ball',hue,0,.064,0,.216,.196,.252)
  b.add('body',hue,0,.166,-.013,.079,.033,.213)
  b.add('body',hue,0,.032,.039,.237,.029,.284)
  b.add('body',black,0,.021,.027,.241,.023,.243)
}

export function safetyFloor(b:Batch,table:Batch,y:number,w:number,block:Block){
  block(0,.106,.884,.387)
  for(const i of side){
    block(1.869*i,.166,.065,.092)
    block(7*i-offset,1.018,.293,2.269)
  }
  const floor=b.at(0,y,0)
  block(.014,.622,1.096,.463)
  for(const x of [-.343,.371])trafficCone(floor.at(x,0,.621))
  for(let i=0;i<3;i++){
    const x=-3.026+.553*i
    floor.add('spire',black,x,.168,1.03,.293,.316,.294)
    floor.add('post',black,x,.522,1.033,.066,.788,.065)
    floor.add('post',brass,x,.639,1.031,.075,.273,.074)
    if(i)floor.box(brass,x-.269,.785,1.032,.533,.018,.027)
  }
  block(-2.455,1.039,1.464,.291)
  for(const s of side){
    const rack=floor.at(s*(w/2-.463),0,-4.223,-s*pi/2)
    block(s*(w/2-.471),-4.223,.554,4.842)
    rack.box(blue,0,1.658,-.17,4.712,2.304,.065)
    rack.letters(s<0?'BOTAS':'PROTEÇÃO',cream,0,2.55,-.123,2.732,.321)
    for(let j=0;j<4;j++){
      const y=.402+.524*j
      rack.box(grey,0,y,.166,4.729,.068,.533)
      for(let i=0;i<8;i++){
        const bay=rack.at((i-3.5)*.587,y+.047,.178)
        if(s>0&&j>1)hardHat(bay,[brass,cream,0xe56e23][(i+j)%3])
        else if(j===0)bay.box(i%2?0xbd8058:0xddab74,0,.139,0,.472,.268,.378)
        else{
          shoe(bay,j===1?black:0x895834)
          bay.add('body',j===1?black:0x895834,.063,.178,0,.143,.177,.133)
        }
      }
    }
  }
  const model=floor.at(-2.896,0,-.411,.31)
  mannequin(model,black,black,false)
  model.box(brass,0,1.279,.106,.367,.052,.027)
  hardHat(model.at(0,1.672,.012),brass)
  block(-2.896,-.411,.642,.455)
  for(let i=0;i<3;i++){
    const x=.826+.47*i
    const hue=[brass,0xcc4434,indigo][i]
    floor.add('trunk',hue,x,.404,-.378,.388,.798,.388,0,pi)
    floor.add('post',hue,x,.818,-.378,.414,.067,.412)
    hardHat(table.at(-1.61+i*.574,1.071,.087,.247),hue)
  }
  block(1.293,-.378,1.348,.412)
  table.box(indigo,0,.548,.328,3.191,.779,.076)
  table.letters('PROTEGE JP',green,0,.563,.382,2.796,.512)
  table.add('body',black,1.177,1.327,0,.639,.459,.095)
  table.box(grey,1.177,1.162,0,.088,.211,.075)
}
