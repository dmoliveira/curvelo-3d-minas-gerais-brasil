import {Batch,pi,Walls} from './kit'
import {barrier} from './rooms'
import {chancelWest,roundChancel} from './roundedApse'
import {campanile} from './campanile'
import {cream,wood} from './geraldoDetails'
import {basilicaFrame,eastBay,conventWings} from './placement'

const ivory=0xfff3d2,trim=0x6b875e,clay=0xf6b589
const signs=[-1,1]

// The sanctuary curves away from the nave under a half-conical roof.
export function sanctuary(b:Batch,walls:Walls){
  const block=barrier(walls,basilicaFrame)
  roundChancel(b);chancelWest(b)
  campanile(b)
  const [cx,cz]=eastBay
  const bay=b.at(cx+.62,0,cz)
  bay.add('wall',cream,0,4.06,0,4.25,8.12,5.57)
  bay.box(trim,0,7.979,0,4.421,.216,5.718)
  for(const s of signs)bay.add('roof',clay,s*1.087,8.606,0,2.542,.161,5.884,0,-s*.421)
  bay.add('gable',cream,0,8.562,0,4.249,.973,5.561)
  block(cx+.62,cz,4.25,5.57)
  // Side return, choir and connecting wings. Roof ridges follow the long
  // direction of each section instead of spanning the open courtyard.
  for(const [x,z,w,d,h,angle] of conventWings){
    const wing=b.at(x,0,z,angle)
    const rear=x<4
    const paint=rear?cream:0xfff3e0,band=0xe5c5a4
    wing.add('wall',paint,0,h/2-.27,0,w,h+.54,d)
    block(x,z,w,d,angle)
    if(rear){
      wing.add('roof',clay,3.84,h-.007,0,w-7.405,.112,d)
      continue
    }
    const roof=w<d?wing:wing.at(0,0,0,pi/2)
    const wide=Math.min(w,d),long=Math.max(w,d),rise=wide*.226
    roof.add('gable',paint,0,h+rise/2,0,wide,rise,long)
    for(const s of signs){
      roof.add('roof',clay,s*wide*.25,h+rise/2,0,wide*.55+.78,.16,long+.73,0,-s*Math.atan(.452))
      roof.box(band,s*wide*.5,h-.11,0,.31,.24,long+.37)
    }
    for(let j=0;j<4;j++){
      const len=j%2?d:w,half=j%2?w/2:d/2
      const side=wing.at(0,0,0,j*pi/2).at(0,0,half)
      const count=Math.max(1,Math.floor(len/2.89))
      side.box(band,0,.48,0,len,.93,.13)
      side.box(band,0,h-.34,0,len,.2,.26)
      for(let k=0;k<count;k++){
        const u=len*((k+.5)/count-.5)
        for(const y of [2.23,h-2.05]){
          side.box(band,u,y,.063,1.51,2.32,.13)
          side.add('window',0x526065,u,y,.151,1.28,2.09,.083)
          side.box(wood,u,y,.21,.062,2.09,.06)
          side.box(wood,u,y+.47,.21,1.27,.049,.079)
          side.box(ivory,u,y-1.14,.16,1.66,.12,.42)
        }
      }
    }
  }
  // Low wall with capped piers along Av. Juscelino Kubitschek.
  const boundary=b.at(11.57,0,20.51,.025)
  boundary.box(0xe1daa4,16.1,1.09,0,32.2,2.29,.28)
  boundary.box(trim,16.1,2.23,0,32.2,.135,.37)
  for(let i=0;i<=9;i++){
    boundary.box(trim,i*3.57,1.22,0,.43,2.59,.44)
    boundary.box(ivory,i*3.57,2.56,0,.54,.136,.56)
  }
  block(27.66,20.11,32.2,.36,.025)
}
