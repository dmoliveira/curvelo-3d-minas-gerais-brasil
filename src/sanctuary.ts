import {Batch,pi,Walls} from './kit'
import {barrier} from './rooms'
import {basilicaFrame,bellTower,conventWings} from './placement'

const ivory=0xfff3d2,trim=0x729075,shutter=0x51463a,clay=0xf6b589
const signs=[-1,1]

// The square campanile occupies the projection on the east aisle. The rear
// gable belongs to the nave and must remain visible behind the two pinnacles.
export function sanctuary(b:Batch,walls:Walls){
  const block=barrier(walls,basilicaFrame)
  const [cx,cz]=bellTower
  const tower=b.at(cx,0,cz)
  tower.box(ivory,.62,4.06,0,4.25,8.12,5.57)
  tower.box(ivory,0,16.14,0,5.54,16.14,5.56)
  block(cx+.62,cz,4.25,5.57)
  for(const h of [7.97,14.97,19.4,19.78,24.13])
    tower.box(trim,0,h,0,5.92,.24,5.92)
  for(let j=0;j<4;j++){
    const wall=tower.at(0,0,0,j*pi/2).at(0,0,2.79)
    for(const s of signs){
      wall.box(trim,s*2.57,16,0,.31,16,.22)
      for(const [h,height] of [[9.5,3.63],[15.4,2.89],[20.11,2.88]]){
        const x=s*.94
        wall.box(trim,x,h+height/2,.064,1.39,height,.18)
        wall.box(0x352f28,x,h+height/2,.161,1.02,height,.083)
        wall.add('fanlight',0x302b27,x,h+height,.19,1.08,1.26,1)
        wall.add('arch',trim,x,h+height,.21,1.38,1.59,1)
        wall.box(ivory,x,h,.16,1.52,.13,.31)
        if(h<20)for(let n=0;n<12;n++)
          wall.box(shutter,x,h+height*(n+.5)/12,.23,1.01,.09,.081,0,0,.26)
      }
    }
    wall.add('gable',ivory,0,25.43,0,5.65,2.62,.21)
    wall.add('disk',shutter,0,25.04,.13,1.04,1.04,1)
    wall.add('ring',trim,0,25.04,.2,1.17,1.17,.8)
    for(const s of signs)wall.box(trim,1.39*s,25.44,.12,4.04,.2,.32,0,-s*.747)
  }
  tower.add('spire',ivory,0,28.19,0,7.88,8.17,7.88,pi/8)
  tower.add('ball',0xdeae61,0,32.39,0,.43,.43,.43)
  tower.box(shutter,0,33,0,.09,1.33,.09)
  tower.box(shutter,0,33.21,0,.85,.082,.09)
  // Side return, choir and connecting wings. Roof ridges follow the long
  // direction of each section instead of spanning the open courtyard.
  for(const [x,z,w,d,h,angle] of conventWings){
    const wing=b.at(x,0,z,angle)
    const rear=x<4
    const paint=rear?ivory:0xfff3e0,band=rear?trim:0xe5c5a4
    wing.add('wall',paint,0,h/2-.27,0,w,h+.54,d)
    block(x,z,w,d,angle)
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
          side.box(shutter,u,y,.21,.062,2.09,.06)
          side.box(shutter,u,y+.47,.21,1.27,.049,.079)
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
