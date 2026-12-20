import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Lettering} from './lettering'
import {mannequin} from './tok'
import {bicycle} from './squareLane'
import {rack} from './bras'
import {shoe} from './dinizShops'

const blue=0x273b67,ink=0x252329,orange=0xea7142,red=0xb52c32,rose=0xbe6056
const ivory=0xece2c7,white=0xfff8e9,brass=0xa48a57,grey=0x828584
const sides=[-1,1],pi=Math.PI
type Block=(x:number,z:number,w:number,d:number)=>void

function casework(b:Batch,w:number){
  b.add('body',0x969e93,0,.453,0,w,.926,.664)
  b.box(ivory,0,.593,.331,w-.19,.484,.04)
  b.box(red,0,.651,.36,w-.146,.066,.027)
  b.box(0xdfdfd4,0,.921,0,w-.168,.094,.581)
  b.add('balcony',0xb4d4d0,0,1.161,.271,w-.186,.52,.053,0,0,-.301)
  b.box(grey,0,1.427,.179,w-.106,.061,.147)
  for(let i=-3;i<=3;i++){
    const x=w*i/7.7
    b.box(white,x,1.027,-.013,w/8.4,.103,.476)
    b.add('produce',i%3?0x965238:0xbc795a,x,1.096,-.016,w/9.5,.178,.434)
  }
  for(const s of sides)b.box(ink,s*(w/2-.094),1.163,.278,.046,.526,.046,0,0,-.301)
}

function butcherRoom(b:Batch,table:Batch,y:number,block:Block){
  for(let i=-2;i<=2;i++){
    const x=4.634*i
    block(x,.084,.996,.412)
    if(i<2)block(x+.072,.589,.557,.51)
  }
  for(const s of sides){
    const x=6.951*s
    block(x,.049,3.779,.158)
    b.add('balcony',0xbfc3b1,x,1.593,.138,3.376,2.974,.041)
    for(const k of [-1,0,1]){
      b.add('post',grey,x+k*1.627,.539,.204,.046,1.026,.046)
      b.box(grey,x,.99+k*.411,.198,3.271,.045,.048)
    }
    casework(b.at(x,y,-1.273),3.612)
    block(x,-1.273,3.612,.717)
    const side=b.at(x,y,-3.792,s*pi/2)
    casework(side,3.129)
    block(x,-3.792,.731,3.152)
  }
  for(const s of sides){
    const wall=b.at(s*9.06,y,-3.251,-s*pi/2)
    wall.add('azulejo',ivory,0,1.596,0,6.514,3.204,.097)
    for(const t of sides)wall.box(t>0?blue:red,0,2.436+t*.099,.073,6.493,.115,.077)
  }
  for(let j=-2;j<=2;j++){
    const x=3.581*j
    casework(table.at(x,0,.226),3.567)
    table.box(red,x,2.797,-.866,3.54,.767,.119)
    table.box(grey,x,2.261,-.529,3.614,.044,.042)
    for(let i=-3;i<=3;i++){
      const t=x+.433*i
      table.add('post',ink,t,2.123,-.512,.024,.313,.024)
      table.add('body',i%2?0x884525:0xbc7041,t,1.767,-.497,.291,.571,.242)
      table.box(white,t,1.813,-.372,.266,.154,.023)
    }
    if(j%2!==0){
      const clock=table.at(x,2.764,-.782)
      clock.add('disk',ink,0,0,0,.563,.563,1)
      clock.add('disk',white,0,0,.012,.517,.517,1)
      clock.box(ink,0,.081,.027,.026,.184,.014)
      clock.box(ink,-.062,-.032,.031,.146,.022,.016,0,.451)
      for(const k of sides)for(let t=0;t<3;t++)clock.box(ivory,k*1.038,(t-1)*.128,0,1.158-t*.133,.039,.042)
    }else table.letters(j?'FRIGORÍFICO':'MEGA BEEF',white,x,2.809,-.783,3.041,.653)
  }
}

function display(b:Batch,table:Batch,w:number,y:number,block:Block,balls:boolean){
  const wall=b.at(0,y,0)
  const label:Lettering=balls?'Cabocla':'H fashion'
  if(balls){
    wall.box(0xc89d79,2.633,1.282,-.638,3.339,2.595,.116)
    for(let j=-9;j<=9;j++)wall.box(0xb28163,2.641+.172*j,1.282,-.564,.039,2.559,.032)
    for(let i=0;i<5;i++){
      const x=1.561+i*.536
      const set=wall.at(x,0,-.44)
      set.add('ring',[orange,red,blue,0xb04372,0x218481][i],0,1.541,0,.491,.491,1.25)
      set.add('produce',i%2?ivory:0xd9bd55,0,1.539,0,.259,.26,.255)
      const bike=wall.at(x,0,.237,.111)
      bike.transform.multiply(new Matrix4().makeScale(.496,.496,.496))
      bicycle(bike,[ink,0xb54278,blue,red,ink][i])
    }
    block(2.633,-.145,3.31,1.142)
    for(let j=0;j<3;j++){
      const x=-1.509-j*.889
      const bag=wall.at(x,1.699,-.507)
      bag.add('body',j===1?rose:ink,0,0,0,.689,.966,.246)
      bag.add('ring',brass,0,.467,.029,.389,.263,.315)
      bag.add('body',0xb76942,0,-.278,.131,.587,.267,.086)
      for(const t of sides)bag.add('ball',0xf6b855,.156*t,.911,.023,.149,.149,.148)
      bag.add('ball',0xf0c154,0,.757,.047,.401,.328,.277)
      bag.add('ball',0xffca71,0,.509,.035,.284,.411,.248)
    }
    const hanger=wall.at(-2.453,0,-.509)
    hanger.box(grey,0,2.234,0,2.64,.042,.044)
    for(const s of sides){
      hanger.box(grey,s*1.256,2.426,0,.046,.462,.046)
      hanger.box(ink,s*1.256,2.613,0,.113,.059,.137)
    }
    for(let j=-3;j<=3;j++){
      const shelf=table.at(j*1.172,1.074,-.715)
      shelf.add('wood',0xad8053,0,.798,-.158,1.155,1.518,.08)
      for(let k=0;k<3;k++){
        const row=shelf.at(0,.069+.493*k,0)
        row.box(white,0,0,0,1.173,.052,.324)
        const colors=[red,blue,orange,ivory,0x537f7c,0xb89d52]
        for(let i=-1;i<=1;i++){
          const tint=colors[(7+j+2*i+k)%colors.length]
          if(k===2){
            row.add('produce',tint,.367*i,.198,.115,.354,.352,.343)
            row.box(ivory,.367*i,.052,.221,.249,.039,.093)
          }else{
            row.add('body',tint,.364*i,.214,.016,.319,.375,.246)
            row.add('ring',ink,.364*i,.396,.031,.161,.147,.218)
            row.box(k?ivory:orange,.364*i,.167,.136,.264,.135,.037)
          }
        }
      }
    }
    block(-2.445,-.503,2.659,.459)
    for(const s of sides){
      const x=s*(w/2-1.113)
      rack(wall.at(x,0,-4.728,s*pi/2))
      block(x,-4.728,.583,1.214)
    }
  }else{
    for(const s of sides){
      for(let i=0;i<2;i++)mannequin(wall.at(s*(1.114+i*.616),.181,-.627,.267*s),ivory,i?0xccac88:0xafb3aa,i===0)
      wall.box(white,1.44*s,.089,-.667,1.183,.185,.958)
      block(1.44*s,-.667,1.196,.963)
      rack(wall.at(s*1.689,0,-3.118,s*pi/2))
      block(s*1.689,-3.118,.561,1.265)
    }
  }
  table.box(balls?red:ink,0,.494,.326,w-.466,.792,.062)
  table.letters(label,white,0,.537,.365,Math.min(w-1.072,3.673),.873)
}

function pharmacy(table:Batch,block:Block){
  const green=0x396349
  table.box(green,0,.502,.357,8.497,.853,.117)
  table.box(orange,0,.236,.42,8.481,.069,.033)
  table.letters('Monfarma',white,0,.641,.43,2.987,.729)
  table.box(ivory,0,2.561,-.834,8.529,.487,.16)
  table.letters('FARMÁCIA',green,-1.38,2.538,-.727,2.014,.468)
  table.letters('DE MANIPULAÇÃO',green,1.079,2.538,-.727,2.665,.468)
  for(let i=-2;i<=2;i++){
    const cabinet=table.at(i*1.604,0,-.681)
    cabinet.box(green,0,1.727,-.161,1.601,1.249,.078)
    for(let j=0;j<4;j++){
      const level=cabinet.at(0,1.122+j*.302,0)
      level.box(ivory,0,0,0,1.609,.036,.366)
      for(let k=-3;k<=3;k++){
        const x=k*.211,c=[green,blue,rose,orange][(k+5+j+i)%4]
        if(j===1||j===3){
          level.add('post',ivory,x,.112,0,.131,.172,.131)
          level.add('post',c,x,.196,0,.123,.035,.123)
        }else{
          level.box(white,x,.128,0,.168,.206,.127)
          level.box(c,x,.168,.071,.157,.046,.023)
        }
      }
    }
  }
  // The poster panel projects farther than the sliding glass.
  block(.09,.167,.763,.222)
  block(1.919,.172,3.363,.225)
  block(-.882,-.123,.815,.039)
}

function lobby(b:Batch,table:Batch,y:number,block:Block){
  for(const s of sides){
    block(s*1.153,.189,.464,.275)
    b.add('wood',0x89523c,s*1.163,.474+y,-3.436,.064,.943,6.84)
    b.box(brass,s*1.117,.95+y,-3.454,.047,.062,6.764)
    for(let j=0;j<3;j++){
      const art=b.at(s*1.135,1.771+y,-1.367-j*2.053,-s*pi/2)
      art.box(brass,0,0,0,.749,.572,.076)
      art.box(ivory,0,0,.043,.692,.516,.013)
      art.box([0x72afba,0xc88b73,0x566990][j],0,0,.052,.611,.413,.014)
      art.add('disk',j===2?ivory:0xefbb5b,s*.166,.097,.063,.135,.135,1)
      const frame=art.at(-s*.125,0,.075)
      if(j===0){
        frame.add('wall',white,0,-.059,0,.176,.136,.01)
        frame.add('gable',rose,0,.035,.004,.2,.063,.012)
        for(const k of sides)frame.box(blue,k*.043,-.046,.013,.025,.039,.012)
      }else if(j===1){
        frame.box(0x422f30,0,-.048,0,.027,.168,.01)
        frame.add('disk',0xb44353,0,.024,.011,.154,.129,1)
      }else for(let i=0;i<5;i++)art.add('disk',ivory,i*.064-.129,.14-.035*(i%3),.071,.012,.012,1)
      for(let k=-1;k<=1;k++)art.add('fanlight',k?0x578060:0x47736a,k*.164,-.206,.067+k*.001,.281,k?.324:.497,1)
    }
  }
  b.box(0x9d4342,0,y+.006,-3.403,1.511,.014,6.751)
  for(const s of sides)b.box(0xe6b266,s*.676,y+.016,-3.436,.031,.011,6.614)
  table.box(rose,0,.49,.339,2.15,.787,.044)
  table.letters('CHALÉ CENTRO',ivory,0,.537,.372,1.796,.386)
  table.box(blue,0,2.307,-.841,1.846,.621,.115)
  table.letters('HOTEL',white,0,2.329,-.774,1.427,.721)
  table.add('post',ink,.59,1.071,.072,.218,.046,.219)
  table.add('ball',brass,.59,1.119,.072,.187,.168,.187)
  table.add('post',ink,.59,1.211,.072,.058,.038,.058)
  for(let j=0;j<3;j++)for(let k=-3;k<=3;k++){
    const key=table.at(k*.248,1.249+.263*j,-.798)
    key.add('wood',0x674934,0,0,0,.239,.253,.133)
    key.add('ring',brass,0,.041,.089,.086,.089,.213)
    key.box(ivory,0,-.045,.082,.079,.115,.027)
  }
  for(let j=0;j<2;j++){
    const bag=b.at(.862,.275+y,-4.939-.749*j,-1.438)
    bag.add('body',j?0x7d3b28:blue,0,0,0,.622,.541,.357)
    bag.add('ring',brass,0,.274,0,.174,.185,.317)
    for(const s of sides)bag.box(0x9a774c,.207*s,0,0,.032,.545,.361)
  }
  block(.861,-5.314,.368,1.413)
}

function shoeRack(b:Batch,heels:boolean){
  const n=6,w=n*.419+.042
  b.add('wood',0x764534,0,1.225,-.147,w,2.449,.116)
  for(let i=0;i<=5;i++){
    const y=.297+i*.39
    b.box(ivory,0,y,0,w,.042,.295)
    for(let j=0;j<n;j++){
      const x=(j-(n-1)/2)*.419
      shoe(b.at(x,y+.022,.022,.158),[ink,red,0xc98858,blue,white][(i+j)%5],heels&&i%2===0)
    }
  }
}

function shoeRoom(b:Batch,table:Batch,y:number,block:Block,w:number,passo:boolean){
  if(passo){
    block(0,.083,1.778,.294)
    for(const s of sides){
      for(const k of sides)block(s*2.566+k*1.382,.279,.414,.434)
      const x=s*(w/2-.436)
      shoeRack(b.at(x,y,-1.795,-s*pi/2),s<0)
      block(x,-1.795,.365,2.589)
    }
  }else{
    shoeRack(b.at(1.041,y,-.516),true)
    block(1.041,-.522,2.551,.361)
    for(const s of sides){
      const x=s*(w/2-.438)
      shoeRack(b.at(x,y,-2.76,-s*pi/2),s>0)
      block(x,-2.76,.381,2.567)
    }
  }
  const color=passo?blue:red
  table.box(color,0,.489,.32,w-.477,.89,.048)
  table.letters(passo?'Passo Certo':'BSW',white,0,.524,.355,passo?3.517:1.817,.779)
  table.box(ivory,0,1.943,-.795,w-.472,1.115,.119)
  table.letters('CALÇADOS & ACESSÓRIOS',color,0,1.979,-.704,Math.min(w-.78,4.386),.46)
  for(const s of sides)shoe(table.at(s*(w/2-.813),1.049,0,.454*s),s===1?ink:rose,s===1)
}

// These are public-facing interpretations. The rear counter ends each visit.
export function felicioRoom(b:Batch,table:Batch,id:number,edge:number,w:number,y:number,block:Block){
  if(id===14683){
    if(edge===3)return butcherRoom(b,table,y,block)
    return pharmacy(table,block)
  }
  if(id===10040&&edge===0)return lobby(b,table,y,block)
  if(id===-10189||id===-12339)return shoeRoom(b,table,y,block,w,id===-10189)
  return display(b,table,w,y,block,id===10040)
}
