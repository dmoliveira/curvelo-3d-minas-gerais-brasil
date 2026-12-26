import {pi,type Batch} from './kit'
import {rod} from './playTowers'

const lime=0x9ecb3d,paint=0x4f773c,dark=0x224337,black=0x353a36,steel=0xbebdb2
const sides=[-1,1]

function pillar(p:Batch,h:number){
  p.add('post',dark,0,h/2,0,.124,h+.089,.124)
  p.add('post',black,0,.048,0,.277,.103,.277)
  p.add('post',lime,0,h,0,.134,.053,.134)
}
function backrest(p:Batch,colour:number){
  p.add('body',colour,0,.398,0,.379,.081,.331)
  rod(p,dark,.052,0,.338,-.129,0,.747,-.231)
  p.add('body',colour,0,.722,-.188,.362,.311,.062,0,0,-.207)
}
function press(p:Batch,light:boolean){
  pillar(p,1.313)
  for(const s of sides){
    const arm=p.at(0,0,0,s>0?pi:0)
    const colour=light?lime:black
    rod(arm,dark,.054,0,1.316,0,0,1.316,-.292)
    rod(arm,dark,.071,0,1.316,-.292,0,.097,-.472)
    rod(arm,dark,.062,0,.089,-.475,0,.35,-.731)
    backrest(arm.at(0,0,-.733),colour)
    if(light)arm.box(lime,0,.243,-.127,.414,.327,.027,0,0,.368)
    else for(const k of sides){
      rod(arm,lime,.04,.152*k,.318,-.623,.242*k,.945,-.427)
      arm.add('post',black,k*.243,.981,-.488,.046,.221,.046,0,0,pi/2)
    }
    arm.add('post',steel,0,1.312,-.292,.111,.183,.111,0,pi/2)
  }
}
function rotors(p:Batch,high:boolean){
  pillar(p,1.344)
  for(const s of sides){
    const arm=p.at(0,0,0,s>0?pi:0)
    rod(arm,paint,.062,0,.093,0,0,.102,.547)
    if(!high){
      arm.add('post',lime,0,.149,.55,.432,.086,.432)
      for(const k of sides)arm.add('post',dark,.081*k,.193,.557,.067,.019,.137)
      arm.add('post',lime,0,1.066,.121,.044,.592,.044,0,pi/2)
      rod(arm,paint,.038,0,1.067,0,0,1.067,.122)
    }else{
      rod(arm,dark,.052,0,1.218,0,0,1.218,.192)
      arm.add('ring',lime,0,1.217,.186,.614,.614,.578)
      for(let i=0;i<3;i++){
        const x=.279*Math.cos(i*2*pi/3),y=1.217+.279*Math.sin(i*2*pi/3)
        rod(arm,paint,.035,0,1.217,.186,x,y,.186)
        arm.add('post',dark,x,y,.238,.049,.129,.049,0,0,pi/2)
      }
    }
  }
}
function balance(p:Batch){
  pillar(p,.595)
  p.add('post',dark,0,.581,0,.186,.341,.186,0,0,pi/2)
  p.box(0x76aa33,0,.574,0,2.381,.09,.117,0,.14)
  for(const s of sides){
    const end=p.at(1.073*s,.633+s*.151,0)
    end.add('body',lime,0,0,0,.329,.079,.326)
    rod(end,dark,.043,-s*.352,0,0,-s*.352,.335,0)
    end.add('post',lime,-s*.352,.335,0,.047,.375,.047,0,0,pi/2)
    end.add('post',black,0,-.162,0,.141,.309,.141)
  }
}
function cycle(p:Batch){
  const q=p.at(0,0,0,pi/2)
  pillar(q,.423)
  rod(q,dark,.068,0,.188,0,0,.703,-.43)
  rod(q,paint,.081,0,.167,0,0,.231,.371)
  rod(q,dark,.063,0,.194,.345,0,1.112,.547)
  q.add('body',black,0,.747,-.426,.295,.108,.269)
  q.add('post',lime,0,1.102,.547,.051,.627,.051,0,pi/2)
  q.add('post',lime,0,.312,.213,.353,.22,.353,0,pi/2)
  for(const k of sides){
    rod(q,black,.037,k*.151,.312,.213,k*.151,.312+.171*k,.249)
    q.box(steel,k*.224,.312+.171*k,.249,.173,.053,.089)
  }
}
function walker(p:Batch,elliptical:boolean){
  for(const k of sides){
    p.add('post',dark,k*.47,.534,0,.086,1.15,.086)
    p.add('post',black,k*.47,.041,0,.193,.091,.193)
    const z=.279*k
    rod(p,lime,.068,k*.394,.953,0,k*.231,.191,z)
    p.add('body',lime,k*.174,.187,z,.219,.076,.474)
    rod(p,steel,.067,k*.206,.955,0,k*.526,.955,0)
    if(elliptical)rod(p,lime,.061,k*.394,.953,0,k*.406,1.533,-z)
  }
  if(!elliptical)p.add('post',lime,0,1.107,0,.053,.945,.053,0,pi/2)
}

export function outdoorGym(p:Batch,index:number){
  p.add('shade',0x3d382a,0,.018,0,1.183,1,1.463)
  if(index===0||index===2)press(p,index===0)
  if(index===1||index===3)rotors(p,index===3)
  if(index===4)balance(p)
  if(index===5)cycle(p)
  if(index===6||index===7)walker(p,index===6)
  if(index===8){
    for(const k of sides)p.add('post',paint,k*.673,1.107,0,.077,2.293,.077)
    for(let i=0;i<8;i++)p.add('post',i%2?lime:paint,0,.37+i*.264,0,.049,1.355,.049,0,pi/2)
  }
}
