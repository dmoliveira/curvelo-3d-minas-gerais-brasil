import {Matrix4} from 'three'
import type {Batch} from './kit'
import {tent} from './tent'
import {rack} from './bras'
import {mannequin} from './tok'
import {bicycle} from './squareLane'
import {shoe} from './dinizShops'

type Block=(x:number,z:number,w:number,d:number)=>void
const green=0x288366,grey=0x8d918f,white=0xfff8e9,ink=0x302d32,red=0xb4313b
const orange=0xd67f42,blue=0x2e4978,pink=0xcf8d89,cream=0xe9d7b7
const sides=[-1,1],pi=Math.PI

function fluorescent(b:Batch,y:number,width:number){
  for(let i=-2;i<=2;i++){
    const row=b.at(i*width/5,y,0)
    for(let j=0;j<12;j++){
      const z=-.449-j*.81
      row.box(grey,0,0,z,2.045,.078,.132)
      for(const s of sides)row.add('light',0xf6fbf6,0,-.036,z+s*.043,1.949,.046,.046)
    }
  }
}

function ride(b:Batch,color:number){
  for(const t of sides)for(const s of sides){
    b.add('rubber',ink,s*.228,.096,t*.244,.389,.29,.29)
    b.add('rim',grey,s*.255,.096,t*.244,1.725,.319,.319)
    b.add('body',s===1?cream:red,t*.122,.222,s*.354,.122,.044,.056)
  }
  b.add('body',color,0,.204,0,.456,.192,.744)
  b.add('body',ink,0,.299,-.143,.321,.132,.301)
  b.add('body',ink,0,.386,-.238,.356,.226,.092)
  b.box(ink,0,.337,.104,.038,.142,.038,0,0,-.356)
  b.add('ring',ink,0,.418,.079,.147,.147,.224,0,0,-.711)
}

function modas(b:Batch,table:Batch,block:Block,width:number){
  fluorescent(b,2.847,width)
  tent(b.at(-5.004,-.053,1.349,-.112))
  block(-5.004,1.349,1.652,1.747)
  b.box(0xdaa747,4.411,-.057,.856,2.212,.027,.918)
  for(let i=-6;i<=6;i++)b.box(0xecbd52,4.411+i*.155,-.034,.822,.037,.023,.771)
  for(const [i,[x,z,shirt,skirt]] of [[-5.987,.398,pink,white],[-1.937,.461,pink,pink],[-1.237,.469,cream,cream],
     [1.437,-.328,white,cream],[2.098,-.418,red,white],[5.834,.406,white,red]].entries()){
    const figure=b.at(x,0,z,Math.sin(i)*.319)
    figure.box(white,0,0,0,.48,.043,.473)
    mannequin(figure,shirt,skirt,i>0&&i<5)
    block(x,z,.558,.454)
  }
  // Park the display bikes diagonally, separate from the customers'
  // bicycles outside the curbside planter.
  for(let i=0;i<3;i++){
    const bike=b.at(-.391+i*.716,.026,.655,.714)
    bike.transform.multiply(new Matrix4().makeScale(.804,.804,.804))
    bicycle(bike,[ink,0x3b9e37,red][i])
  }
  block(.367,.649,2.603,1.324)
  block(.388,.023,5.462,.134)
  for(let j=0;j<2;j++)ride(b.at(2.126+.642*j,.027,.411,.14),j?red:white)
  block(2.465,.42,1.193,.772)
  for(const s of sides){
    for(let j=0;j<4;j++){
      const x=s*(j===3?5.404:5.731),z=-2.845-1.539*j
      if(j===3){
        mannequin(b.at(x,.183,z,-s*.662),s>0?green:cream,s<0?green:cream,true)
        b.add('post',white,x,.085,z,.691,.164,.691)
      }else rack(b.at(x,0,z,-s*pi/2))
      block(x,z,j===3?.72:.597,1.249)
    }
    rack(b.at(1.156*s,0,-4.237,s*pi/2))
    block(1.156*s,-4.237,.585,1.259)
  }
  table.box(green,0,.499,.344,width-.529,.904,.064)
  table.letters('A Ideal',white,0,.516,.392,2.781,.893)
  for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
    const row=table.at(i*2.316,1.301+.49*j,-.756)
    row.box(0xa89269,0,-.059,0,2.28,.078,.446)
    for(let k=-2;k<=2;k++)shoe(row.at(k*.461,0,.033,.28),[ink,white,red,orange,blue][(6+k+i+j)%5],j===1)
  }
}

function shelves(b:Batch){
  const hues=[green,red,blue,0x4691a4,orange,0x675394]
  b.box(green,0,.099,0,2.157,.147,.64)
  for(let j=0;j<5;j++){
    const y=.219+j*.296
    b.box(white,0,y,0,2.154,.046,.633)
    const row=b.at(0,y+.13,.026)
    for(let k=-4;k<=4;k++){
      const x=k*.231,hue=hues[(k+6+j)%6]
      row.box(j%2?white:cream,x,0,0,.214,.206,.432)
      row.box(hue,x,.049,.216,.201,.076,.017)
    }
  }
}

function chemist(b:Batch,table:Batch,block:Block,width:number){
  fluorescent(b,2.886,width)
  block(.109,.098,.445,.24)
  for(const [x,length] of [[-4.166,3.971],[4.498,3.18]]){
    block(x,.288,length,.417)
    for(let i=0;i<2;i++){
      const level=b.at(x,.07+i*.684,-.503)
      level.box(white,0,.06,0,length-.254,.041,.712)
      for(let k=-2;k<=2;k++){
        const dx=k*(length-.477)/5
        const bag=level.at(dx,.375,0)
        bag.add('body',[blue,ink,pink,red,green][(k+3+i)%5],0,0,0,.469,.549,.323)
        bag.add('body',cream,0,-.078,.164,.364,.226,.164)
        bag.add('ring',ink,0,.27,0,.178,.185,.29)
      }
    }
    block(x,-.511,length-.24,.706)
  }
  for(const s of sides){
    b.box(ink,s*1.49,.012,-.391,2.113,.024,.637)
    const mat=b.at(s*1.49,.028,-.391)
    mat.transform.multiply(new Matrix4().makeRotationX(-pi/2))
    mat.letters('Cristina',green,0,0,0,1.234,.257)
    for(const v of [-3.271,-5.463,-7.648]){
      shelves(b.at(3.587*s,0,v,-s*pi/2))
      block(3.587*s,v,.65,2.164)
    }
  }
  for(const z of [-4.015,-6.275]){
    shelves(b.at(.084,0,z,pi/2))
    block(.084,z,.662,2.162)
  }
  b.box(0x873334,4.284,2.48,-1.969,2.669,.644,.123)
  b.letters('CONVENIÊNCIA',white,4.284,2.486,-1.887,2.493,.385)
  for(let i=0;i<3;i++){
    const z=-3.512-1.464*i
    const glass=b.at(5.349,0,z,-pi/2)
    glass.add('body',i===0?blue:grey,0,1.093,0,1.436,2.159,.633)
    glass.box(ink,0,1.113,.321,1.272,1.884,.023)
    for(let j=0;j<5;j++){
      const row=glass.at(0,.238+j*.342,.409)
      row.box(white,0,0,0,1.172,.029,.183)
      for(let k=-2;k<=2;k++){
        row.add('post',[green,red,orange,blue][(i+j+k+3)%4],.237*k,.136,0,.161,.226,.161)
        row.add('post',white,.237*k,.266,0,.069,.043,.069)
      }
    }
    glass.add('balcony',0x86bdc0,0,1.141,.553,1.233,1.834,.039)
    for(const k of sides)glass.add('light',white,.607*k,1.119,.547,.029,1.806,.041)
    block(5.257,z,1.136,1.442)
  }
  table.box(green,0,.467,.333,width-.468,.728,.053)
  table.box(red,0,.179,.368,width-.46,.079,.037)
  table.letters('Cristina',white,0,.527,.379,2.95,.764)
  table.box(white,0,2.114,-.871,width-.532,1.748,.12)
  for(const s of sides){
    table.letters('MEDICAMENTOS',green,s*2.898,2.312,-.794,4.329,.427)
    for(const t of sides){
      const pos=table.at(s*2.568+t*1.182,1.049,0)
      pos.add('post',grey,0,.211,0,.066,.419,.066)
      pos.add('body',ink,0,.438,0,.588,.365,.073)
    }
  }
}
export function idealRoom(b:Batch,table:Batch,edge:number,block:Block,y:number,w:number){
  const floor=b.at(0,y,0)
  if(edge===0)modas(floor,table,block,w)
  else chemist(floor,table,block,w)
}
