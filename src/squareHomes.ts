import {Matrix4,Vector2} from 'three'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {car} from './motor'
import {frontage} from './placement'
import type {Roofs} from './roofs'

const cream=0xe3c8a0,brown=0x674531,offWhite=0xffefd2
export const greyTile=0x7cacc5

// Across from the Basílica the one-storey house has a second roof over
// the driveway. Its ridge runs towards the square, below the main eaves.
export function carport(b:Batch,walls:Walls,tiles:Roofs,ground:Ground,detail:boolean,house:Vector2[]){
  const f=frontage(house[4].toArray(),house[5].toArray(),0,0)
  const center=7.956,out=3.09
  const [u,v]=f.world(center,out)
  const y=ground(u,v)
  const frame=b.at(u,y,v,f.yaw)
  const w=13.464,d=6.477
  const rectangle=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,z])=>new Vector2(...f.world(center+x*w/2,out+z*d/2)))
  const rise=tiles.cover(rectangle,y+4.667,.966,0,0,6452,detail,undefined,greyTile)
  const low=4.667-rise
  frame.box(brown,0,low-.073,0,w,.15,d)
  frame.box(offWhite,0,low-.163,0,w-.186,.088,d-.203)
  frame.add('marble',0xcebea3,0,.014,0,w-.851,.133,d-.332)
  for(const x of [-5.792,-2.024,5.731]){
    const z=2.762
    frame.add('wall',cream,x,low*.5-.17,z,.309,low,.379)
    frame.box(0xbd9c69,x,.31,z,.381,.807,.434)
    frame.box(offWhite,x,low-.27,z,.416,.18,.493)
    walls.add(...f.world(center+x,out+z),.381,.434,f.yaw)
  }
  if(!detail)return
  const parked=frame.at(.443,.081,.022)
  parked.transform.multiply(new Matrix4().makeScale(.96,.965,.936))
  car(parked,0xb7b2a8,false)
  walls.add(...f.world(center+.443,out+.022),1.833,3.898,f.yaw)
  for(let j=-37;j<=37;j++)
    frame.add('post',0x5c5547,j*.181,low+.018,d/2,.136,.211,.136,0,0,1.753)
}

export function cornerHouse(b:Batch,w:number,h:number,edge:number,close:boolean){
  b.box(brown,0,h-.074,.095,w+.22,.171,.48)
  b.box(offWhite,0,h-.177,.12,w+.21,.054,.457)
  if(edge===4){
    for(const x of [-5.768,-1.859,2.666,6.066]){
      const door=x===2.666
      b.box(brown,x,door?1.183:1.689,.118,door?1.494:2.034,door?2.551:1.643,.15)
      b.add(door?'wood':'window',door?0x8a634b:0x6b7166,x,door?1.195:1.688,.211,door?1.32:1.881,door?2.41:1.467,.076)
      if(!door&&close)for(let j=-2;j<=2;j++)b.box(brown,x+j*.315,1.693,.254,.043,1.469,.057)
    }
  }else if(edge===3){
    // Two small high panes are visible through the downhill grilles.
    // They sit well below the deep timber soffit and the tiled overhang.
    for(const x of [-w/2+1.693,-w/2+8.808]){
      b.box(0x70594b,x,h-2.076,.067,1.446,.924,.122)
      b.add('window',0x4f5e54,x,h-2.076,.142,1.284,.792,.047)
      b.box(offWhite,x,h-2.566,.125,1.502,.079,.254)
      for(let j=-2;j<=2;j++)b.box(brown,x+j*.257,h-2.076,.179,.021,.853,.025)
    }
    b.add('wood',0x4b362d,0,h-.136,.302,w+.75,.177,.734)
    b.add('roof',greyTile,0,h-.038,.383,w+1.016,.098,.861,0,0,.124)
    if(close)for(let i=-54;i<=54;i++)
      b.add('post',0x625c48,i*w/106,h-.079,.792,.119,.176,.115,0,0,1.689)
  }
}

// A second long terracotta awning visible above the grille at the bus stop.
export function shelterHouse(b:Batch,w:number,h:number,close:boolean){
  const fall=.491,d=2.321
  b.add('roof',0xd5b39c,0,h-.018,d/2-.075,w-.068,.132,Math.hypot(d,fall),0,0,Math.atan2(fall,d))
  b.add('wood',brown,0,h-.329,d-.134,w-.09,.186,.169)
  for(let i=-2;i<=2;i++)b.box(brown,w*i/4.18,h-.479,d/2,.094,.125,d-.32,0,0,.191)
  if(close)for(let i=-42;i<=42;i++)b.add('post',0xb96340,i*w/86,h-.236,d-.071,.161,.217,.163,0,0,1.773)
}
