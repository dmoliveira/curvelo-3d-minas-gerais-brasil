import {Matrix4} from 'three'
import {pi,type Batch} from './kit'
import {belfry} from './basilicaPlan'
import {finial} from './basilicaFront'
import {cream,trim,shadow,iron,wood,sides,shutter} from './geraldoDetails'

const ivory=0xfff3d2

// A single frame carries four bronze bells, seen through all eight
// openings. Leave space around the clappers and between the two beams.
function bells(b:Batch){
  for(const z of [-.972,.972]){
    b.box(iron,0,2.774,z,4.856,.187,.184)
    for(const x of [-.904,.904]){
      const bell=b.at(x,0,z)
      const scale=1+(x>0?.127:-.094)+(z>0?.064:-.059)
      const y=2.713-.837*scale
      bell.box(wood,0,2.734,0,1.327,.254,.264)
      bell.add('bell',0x946839,0,y,0,1.844*scale,1.967*scale,1.844*scale)
      bell.add('post',iron,0,y+.087,0,.071,.592,.071)
      bell.add('ball',0x604431,0,y-.151,0,.178,.213,.178)
      for(const k of sides){
        bell.box(iron,k*.456,2.735,0,.064,.307,.298)
        bell.add('post',iron,k*.664,2.023,0,.061,3.918,.061)
      }
    }
  }
}

function openChamber(wall:Batch,height:number){
  const top=wall.at(0,height,0)
  top.add('wall',cream,0,-.671,-.174,4.198,1.167,.341)
  top.add('arch',0xd3ae84,0,-2.321,.035,3.746,3.216,1.852)
  wall.box(cream,0,(height-2.09)/2,-.174,.375,height-2.09,.341)
  top.box(ivory,0,-2.202,-.154,.493,.203,.407)
  for(const s of sides){
    wall.box(trim,s*2.253,height/2,-.151,1.091,height,.461)
    wall.add('wall',cream,s*1.657,(height-1.088)/2,-.168,.219,height-1.088,.334)
    const opening=top.at(.859*s,-2.107,0)
    opening.add('vault',cream,0,0,-.176,1.351,.884,.353)
    opening.add('arch',ivory,0,0,.012,1.473,1.693,1.192)
    wall.box(ivory,s*.872,.078,-.122,1.367,.156,.493)
  }
  top.add('gable',ivory,0,1.517,-.047,5.74,3.093,.376)
  top.add('gable',trim,0,1.506,.161,5.732,3.111,.121)
  for(let i=-2;i<=2;i++){
    const y=1.963-Math.abs(i)*.531
    top.box(cream,i*.577,(y+.101)/2,.214,.586,y-.101,.047)
    top.add('fanlight',cream,i*.577,y,.247,.573,.655,1)
  }
  top.add('disk',iron,0,.891,.26,.842,.842,1)
  top.add('ring',0xcfa476,0,.891,.268,.967,.967,1.127)
  for(const s of sides)top.box(trim,1.444*s,1.501,.215,4.281,.186,.233,0,-s*.81)
}

export function campanile(b:Batch){
  const {x,z,eaves,rise,ratio}=belfry
  const tower=b.at(x,0,z),deck=19.918
  tower.transform.multiply(new Matrix4().makeScale(ratio,1,ratio))
  // Bridge over the existing sanctuary ceiling. Keep the floor and
  // the side aisle free below, including the last painted arches.
  tower.add('wall',cream,0,(deck+7.984)/2,0,5.54,deck-7.984,5.56)
  for(const h of [7.97,13.984,19.49,deck,eaves]){
    tower.box(shadow,0,h-.118,0,5.783,.098,5.783)
    tower.box(trim,0,h,0,5.92,.18,5.92)
    tower.box(0x97a979,0,h+.119,0,6.001,.073,6.001)
  }
  tower.box(wood,0,eaves-.294,0,5.242,.136,5.258)
  bells(tower.at(0,deck,0))
  for(let j=0;j<4;j++){
    const wall=tower.at(0,0,0,j*pi/2).at(0,0,2.79)
    for(const s of sides){
      wall.box(trim,s*2.484,(deck+8)/2,0,.637,deck-8,.227)
      for(const [h,height] of [[9.12,3.464],[14.772,3.421]]){
        const slot=s*.94
        shutter(wall.at(slot,h,.003),.941,height)
        wall.add('arch',ivory,slot,h+height,.197,1.186,1.293,1.139)
        wall.box(ivory,slot,h,.16,1.31,.124,.31)
      }
    }
    openChamber(wall.at(0,deck,0),eaves-deck)
    for(const y of [13.939,eaves-.145]){
      wall.box(trim,0,y-.111,.054,4.43,.264,.119)
      for(let i=-3;i<=3;i++){
        const u=i*.605
        wall.add('fanlight',cream,u,y-.401,.122,.414,.496,1)
        wall.box(trim,u+.302,y-.316,.055,.188,.329,.124)
      }
    }
  }
  tower.add('belfry',ivory,0,eaves-.021,0,6.083,rise,6.083)
  const top=tower.at(0,eaves+rise-.153,0)
  const shaft=belfry.tip-1.393
  top.add('post',shadow,0,shaft/2,0,.092,shaft+.128,.092)
  top.add('ball',trim,0,.394,0,.458,.417,.458)
  top.add('ball',trim,0,.653,0,.284,.237,.284)
  finial(top.at(0,belfry.tip-1.464,0))
}
