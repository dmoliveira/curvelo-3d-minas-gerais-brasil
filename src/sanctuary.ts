import {Batch,pi,Walls} from './kit'
import {barrier} from './rooms'
import {chancelWest,roundChancel} from './roundedApse'
import {finial} from './basilicaFront'
import {cream,shadow,wood,iron,shutter as louvre} from './geraldoDetails'
import {basilicaFrame,bellTower,conventWings} from './placement'

const ivory=0xfff3d2,trim=0x6b875e,clay=0xf6b589
const signs=[-1,1]

// The square campanile occupies the projection on the east aisle.
// The sanctuary curves away from the nave under a half-conical roof.
export function sanctuary(b:Batch,walls:Walls){
  const block=barrier(walls,basilicaFrame)
  roundChancel(b);chancelWest(b)
  const [cx,cz]=bellTower
  const tower=b.at(cx,0,cz)
  tower.add('wall',cream,.62,4.06,0,4.25,8.12,5.57)
  tower.add('wall',cream,0,13.911,0,5.54,11.693,5.56)
  block(cx+.62,cz,4.25,5.57)
  for(const h of [7.97,14.97,19.4,19.78,24.13]){
    tower.box(shadow,0,h-.118,0,5.783,.098,5.783)
    tower.box(trim,0,h,0,5.92,.18,5.92)
    tower.box(0x97a979,0,h+.119,0,6.001,.073,6.001)
  }
  tower.box(wood,0,23.836,0,5.242,.136,5.258)
  for(let j=0;j<4;j++){
    const wall=tower.at(0,0,0,j*pi/2).at(0,0,2.79)
    for(const s of signs){
      wall.box(trim,s*2.484,16,0,.637,16,.227)
      for(const [h,height] of [[9.5,3.63],[15.66,2.493]]){
        const x=s*.94
        louvre(wall.at(x,h,.003),.941,height)
        wall.add('arch',ivory,x,h+height,.197,1.186,1.293,1.139)
        wall.box(ivory,x,h,.16,1.31,.124,.31)
      }
    }
    // The sky is visible through both openings on every face. Suspend
    // the bells behind the reveals so their rims also read from below.
    wall.add('wall',cream,0,23.459,-.174,4.198,1.167,.341)
    wall.add('arch',0xd3ae84,0,21.809,.035,3.746,3.216,1.852)
    wall.box(cream,0,21.106,-.174,.375,2.416,.341)
    wall.box(ivory,0,21.928,-.154,.493,.203,.407)
    for(const s of signs){
      wall.box(trim,s*2.253,21.851,-.151,1.091,4.117,.461)
      wall.add('wall',cream,s*1.657,21.417,-.168,.219,3.249,.334)
      const opening=wall.at(.859*s,0,0)
      opening.add('vault',cream,0,22.023,-.176,1.351,.884,.353)
      opening.add('arch',ivory,0,22.023,.012,1.473,1.693,1.192)
      const bell=opening.at(0,20.422,-.798)
      bell.box(wood,0,.89,0,1.329,.184,.287)
      for(const k of signs)bell.box(iron,k*.531,.327,0,.044,1.722,.087)
      bell.add('post',iron,0,1.496,0,.094,1.19,.094)
      bell.add('bell',0x8a643c,0,0,0,1.563,1.842,1.563)
      bell.add('post',iron,0,.08,0,.063,.469,.063)
      bell.add('ball',0x745037,0,-.127,0,.192,.176,.192)
    }
    for(const y of [14.925,23.985]){
      wall.box(trim,0,y-.111,.054,4.43,.264,.119)
      for(let i=-3;i<=3;i++){
        const x=i*.605
        wall.add('fanlight',cream,x,y-.401,.122,.414,.496,1)
        wall.box(trim,x+.302,y-.316,.055,.188,.329,.124)
      }
    }
    wall.add('gable',ivory,0,25.647,-.047,5.74,3.093,.376)
    wall.add('gable',trim,0,25.636,.161,5.732,3.111,.121)
    for(let i=-2;i<=2;i++){
      const y=26.093-Math.abs(i)*.531
      wall.box(cream,i*.577,(y+24.231)/2,.214,.586,y-24.231,.047)
      wall.add('fanlight',cream,i*.577,y,.247,.573,.655,1)
    }
    wall.add('disk',iron,0,25.021,.26,.842,.842,1)
    wall.add('ring',0xcfa476,0,25.021,.268,.967,.967,1.127)
    for(const s of signs)wall.box(trim,1.444*s,25.631,.215,4.281,.186,.233,0,-s*.81)
  }
  tower.add('belfry',ivory,0,24.109,0,6.083,8.168,6.083)
  finial(tower.at(0,32.124,0))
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
