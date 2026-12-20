import type {Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {basilicaFrame as f} from './placement'
import {markings} from './pedroStreet'
import {jkKerb} from './jkPlan'

// Nine stripes and a single holding line on the way uphill. The shoulder
// opens out for parking just past the bus stop on the north footway.
export function jkPavement(b:Batch,ground:Ground,walk:Surface){
  const white=0xf7efdd,amber=0xeeb440,mark=markings(b,ground)
  const line=(x:number,z:number,u:number,v:number,w=.124,c=white)=>
    mark(...f.world(x,z),...f.world(u,v),w,c,.039)
  walk.grid(...f.world(47,jkKerb(47)-1.197),66.22,2.464,f.yaw-.0068,-.011,ground,1.31)
  line(14,23.56,18.734,22.962,.126,amber)
  for(let i=-4;i<=4;i++){
    const z=27.547+i*1.011
    line(20.944,z,23.628,z+.019,.418)
  }
  line(25.041,22.64,25.041,26.697,.245)
  for(const s of [-1,1])
    line(23.713,jkKerb(23.713)+4.435+s*.127,85.12,jkKerb(85.12)+4.435+s*.127,.103,amber)
  // At the bend the double yellow breaks into paired dashes.
  for(const s of [-1,1])for(let i=0;i<8;i++){
    const x=86.573+i*3.752,z=jkKerb(x)+4.435+s*.127+(x-85.12)*.014
    line(x,z,x+2.397,z+.0498,.112,amber)
  }
  line(19.288,22.667,20.716,22.661)
  line(23.776,22.662,45.087,jkKerb(45.087)+.34)
  line(45.087,jkKerb(45.087)+.34,51.155,jkKerb(51.155)+1.933)
  for(let j=0;j<7;j++){
    const x=51.155+j*3.533
    line(x,jkKerb(x)+1.933,x+1.67,jkKerb(x+1.67)+1.933)
  }
  line(74.023,jkKerb(74.023)+1.933,78.232,jkKerb(78.232)+.365)
}
