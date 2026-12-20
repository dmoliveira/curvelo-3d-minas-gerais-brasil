import {ExtrudeGeometry,Matrix4,Shape} from 'three'
import type {Batch} from './kit'

const blue=0x273b67,ink=0x252329,orange=0xea7142,red=0xb52c32,rose=0xbe6056
const ivory=0xece2c7,white=0xfff8e9,brass=0xa48a57,grey=0x828584
const sides=[-1,1],pi=Math.PI

// Clip the inclined stripes at both ends of the fascia. Its right end
// extends over the display below the adjoining two-storey building.
export function caboclaStripes(){
  const rects:Shape[]=[]
  const width=13.674,height=1.613
  const run=1.227,step=.798
  for(let i=-2;i<=17;i++){
    const u=i*step
    const points=[[u,0],[u+step/2,0],[u+run+step/2,height],[u+run,height]]
    let clipped=points
    for(const edge of [0,width]){
      const inside=(x:number)=>edge===0?x>0:x<width
      const next:number[][]=[]
      for(let j=0;j<clipped.length;j++){
        const [a,b]=clipped[j],[c,d]=clipped[(j+1)%clipped.length]
        if(inside(a))next.push([a,b])
        if(inside(a)!==inside(c))next.push([edge,b+(d-b)*(edge-a)/(c-a)])
      }
      clipped=next
    }
    if(clipped.length<3)continue
    const shape=new Shape()
    for(const [j,[x,y]] of clipped.entries()){
      const a=x-width/2,b=y-height/2
      if(!j)shape.moveTo(a,b)
      else shape.lineTo(a,b)
    }
    shape.closePath()
    rects.push(shape)
  }
  return new ExtrudeGeometry(rects,{bevelEnabled:false,depth:.019})
}

function hotelGlass(b:Batch,w:number,y:number,tilt:boolean,n:number,close:boolean){
  b.box(0xdfd6be,0,y,.083,w+.11,1.329,.094)
  b.add('window',0x35383c,0,y,.134,w,1.229,.07)
  b.box(white,0,y+.349,.18,w,.041,.047)
  if(!close)return
  for(let i=0;i<=n;i++)b.box(white,w*(i/n-.5),y,.179,.032,1.309,.063)
  if(!tilt)return
  for(let k=0;k<n;k++){
    const sash=b.at(w*((k+.5)/n-.5),y-.079,.37)
    sash.transform.multiply(new Matrix4().makeRotationX(-.433))
    sash.add('window',0x46535d,0,0,0,w/n-.029,.916,.029)
    for(const t of sides){
      sash.box(white,t*w/n*.476,0,.012,.035,.918,.039)
      sash.box(white,0,t*.456,.016,w/n,.038,.038)
    }
  }
}

function hotel(b:Batch,w:number,close:boolean){
  const front=b.at(-w/2,0,0)
  front.add('azulejo',rose,5.772,7.267,.077,11.547,6.833,.046)
  front.box(0x8e5a4e,5.774,10.757,.108,11.599,.115,.352)
  for(const [k,x] of [1.078,3.482,5.842,9.271].entries()){
    const bay=front.at(x,0,0)
    if(k===1){
      bay.box(ink,-.411,5.299,.138,.719,.597,.091)
      for(const s of [-1,0,1])bay.box(grey,-.411,5.286+s*.169,.215,.728,.046,.063)
    }else hotelGlass(bay,k?1.588:1.071,5.327,k!==3,k?3:2,close)
    hotelGlass(bay,k?1.587:1.072,8.57,k>=2,k?3:2,close)
  }
  front.add('body',0xd2c6aa,.279,5.168,.336,.463,.469,.598)
  front.add('disk',grey,.293,5.168,.638,.323,.328,1)
  front.letters('HOTEL',white,6.923,6.903,.174,4.14,1.633)
  const flag=front.at(9.222,7.503,.175)
  flag.box(0x21339a,0,0,0,1.251,.914,.071)
  flag.add('ring',ivory,0,-.042,.041,.549,.549,.256)
  for(let i=0;i<5;i++)flag.add('disk',brass,(i-2)*.09,.294-Math.abs(i-2)*.036,.055,.058,.058,1)
  const slope=b.at(0,3.468,.886)
  slope.transform.multiply(new Matrix4().makeRotationX(.577))
  slope.box(red,0,0,0,w+.245,1.51,.416)
  slope.box(0x901e27,0,.68,-.073,w+.351,.211,.726)
  slope.letters('HOTEL',white,0,.148,.219,w*.662,.571)
  slope.letters('CHALÉ CENTRO',white,0,-.299,.218,w-.667,.336)
  for(const t of sides)b.box(red,t*(w/2-.226),1.324,.189,.464,2.898,.272)
  b.letters('35',white,-w/2+.229,2.387,.331,.355,.37)
}

function cabocla(b:Batch,w:number){
  const marquee=b.at(1.895,3.915,1.26)
  marquee.box(ivory,0,0,-.605,13.674,1.633,1.278)
  marquee.add('stripes',0xd55853,0,0,.041,1,1,1)
  const panel=marquee.at(-.46,-.026,.122)
  panel.add('body',white,0,.021,0,4.246,1.289,.086)
  panel.add('body',blue,0,-.016,.046,4.126,1.216,.075)
  panel.letters('Cabocla',white,-.092,.117,.104,3.958,1.411)
  panel.letters('Modas',ivory,1.315,-.406,.107,1.133,.291)
  const width=12.981/13
  for(let i=-6;i<=6;i++){
    const valance=marquee.at(i*width,-.975,-.062)
    valance.box(i%2?ivory:red,0,0,0,width+.006,.392,.174)
    if(i%2)valance.letters('Cabocla',blue,0,.015,.095,.765,.251)
  }
  b.box(ink,w/2-.235,1.443,.155,.306,2.887,.199)
}

function hFashion(b:Batch,w:number,close:boolean){
  for(const s of sides)b.box(ink,(w/2-.3)*s,1.587,.141,.593,3.345,.269)
  b.box(ink,0,3.302,.181,w,.64,.301)
  b.box(0x343334,0,3.791,.593,w+.473,.504,1.27)
  b.letters('H fashion',ivory,-.123,3.222,.347,2.217,.485)
  b.box(white,1.321,3.252,.352,.738,.188,.024)
  b.letters('HERING',ink,1.321,3.245,.371,.634,.15)
  b.letters('35',white,w/2-.316,2.836,.294,.255,.254)
  // The upper recess spans the end of Cabocla and H Fashion.
  const upper=b.at(-w/2,0,0)
  for(const s of sides)upper.box(0x9c907a,-.1,5.446+s*.825,.193,8.359,.136,.236)
  for(const [i,t] of [-3.106,-.905,2.585].entries()){
    const width=i?1.364:.665
    upper.add('window',0x3a4041,t,5.438,.111,width,1.398,.098)
    if(i)upper.box(grey,t,5.439,.188,.046,1.414,.053)
    if(close&&i===0)for(const j of [-1,0,1])upper.box(ink,t,5.45+j*.269,.163,width,.043,.062)
  }
}

function bsw(b:Batch,w:number,close:boolean){
  const top=b.at(0,3.052,0)
  top.box(ivory,0,1.401,.129,w,2.754,.196)
  top.box(white,0,.092,.927,w+.202,.208,1.983)
  top.add('window',0x82948b,0,.466,.234,w-.716,.452,.066)
  top.letters('CALÇADOS & ACESSÓRIOS',ink,0,.956,.247,w-1.263,.366)
  const oval=top.at(0,1.832,.251)
  oval.transform.multiply(new Matrix4().makeRotationZ(-.077))
  oval.add('ball',ink,0,0,0,3.845,1.437,.193)
  oval.add('ball',0xb72325,0,0,.051,3.772,1.364,.218)
  oval.letters('BSW',ink,.028,-.034,.18,2.692,1.467)
  oval.letters('BSW',white,-.012,.032,.193,2.685,1.467)
  if(close)for(const s of sides){
    const blade=b.at(w/2-.177,2.831,.749,s*pi/2)
    blade.add('disk',red,0,0,.035,.946,.37,1)
    blade.letters('BSW',white,0,0,.047,.708,.337)
  }
}

function gate(b:Batch,w:number){
  b.add('wood',ivory,0,1.369,.104,1.713,2.785,.167)
  b.box(0x665745,0,1.328,.202,.053,2.796,.058)
  for(const s of sides){
    const pane=b.at(s*.419,2.084,.216)
    pane.box(ink,0,0,0,.675,.882,.032)
    for(let i=-3;i<=3;i++)pane.box(white,0,i*.125,.036,.849,.037,.037,0,-.635*s)
  }
  b.box(grey,0,2.945,.143,w-.217,.123,.481)
  b.add('window',0x535252,0,3.439,.084,w-.818,.579,.127)
  for(let i=-2;i<=2;i++)b.box(ink,i*.345,3.424,.164,.044,.582,.043)
  b.add('window',0x413f3d,0,5.841,.127,1.313,.815,.141)
}

function passo(b:Batch,close:boolean){
  b.add('marble',0xbfb8ac,0,1.919,.104,1.774,3.909,.147)
  b.letters('Passo Certo',ink,0,2.593,.194,1.603,.351)
  b.letters('P',red,0,2.997,.217,.311,.516)
  for(const s of sides){
    const arch=b.at(s*2.566,0,.273)
    arch.box(0x5e4030,0,3.087,0,.047,.256,.057)
    arch.box(0x5e4030,0,3.125,0,.154,.039,.057)
    if(!close)continue
    for(let i=0;i<14;i++){
      const a=i*pi/13,x=Math.cos(a)*1.361,y=1.286+1.25*Math.sin(a)
      const group=arch.at(x,y,0)
      for(let j=0;j<5;j++){
        const t=j*pi*.4
        group.add('produce',i%2?orange:white,.121*Math.cos(t),.121*Math.sin(t),.017*(i%3),.211,.239,.19)
      }
      group.add('produce',i%2?white:orange,0,0,.101,.192,.199,.211)
    }
    for(const t of sides)for(let j=0;j<6;j++){
      arch.add('produce',j%2?white:orange,1.389*t,.18+j*.193,0,.411,.281,.377)
      arch.add('produce',j%2?orange:white,1.397*t,.211+j*.209,.151,.229,.251,.254)
    }
  }
}

export function hotelFront(b:Batch,id:number,edge:number,w:number,close:boolean){
  if(id===10040&&edge===0)hotel(b,w,close)
  else if(id===10040&&edge===1)cabocla(b,w)
  else if(id===14017&&edge===0){
    b.add('window',0xa6a1a0,0,1.434,.076,w-.026,2.756,.117)
    b.box(0xa68869,0,1.314,.183,w-.144,2.462,.069)
    for(let i=-4;i<=4;i++){
      const x=i*.439
      if(close)b.box(ink,x,1.297,.216,.021,2.41,.012)
      b.add('body',[blue,red,ink,0xb29569][(i+4)%4],x,1.241+.117*Math.sin(i),.235,.344,.466,.119)
      b.add('ring',ink,x,1.506+.117*Math.sin(i),.236,.209,.249,.203)
    }
    b.add('balcony',0x77909c,0,1.418,.318,w-.093,2.74,.037)
  }else if(id===14017&&edge===1)hFashion(b,w,close)
  else if(id===14017&&edge===2)gate(b,w)
  else if(id===-12339&&edge===0)bsw(b,w,close)
  else if(id===-10189&&edge===1)passo(b,close)
  else if(id===-10189&&edge===0)gate(b,w)
  else return id!==14017&&id!==-10189
  return true
}
