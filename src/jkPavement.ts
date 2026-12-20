import type {Batch} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {basilicaFrame as f} from './placement'
import {markings} from './pedroStreet'
import {lip} from './eastCorner'
import {jkKerb,northCurb} from './jkPlan'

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
  for(const s of [-1,1])for(let i=0;i<14;i++){
    const x=86.573+i*3.752,z=27.674+s*.127+(x-85.12)*.058
    line(x,z,x+2.397,z+.139,.112,amber)
  }
  for(const s of [-1,1])
    line(138.21,30.754+s*.127,166.43,32.391+s*.127,.107,amber)
  line(19.288,22.667,20.716,22.661)
  line(23.776,22.662,45.087,jkKerb(45.087)+.34)
  line(45.087,jkKerb(45.087)+.34,51.155,jkKerb(51.155)+1.933)
  for(let j=0;j<7;j++){
    const x=51.155+j*3.533
    line(x,jkKerb(x)+1.933,x+1.67,jkKerb(x+1.67)+1.933)
  }
  line(74.023,jkKerb(74.023)+1.933,78.232,jkKerb(78.232)+.365)

  // The return and the broader sidewalk serve two garages and a café.
  // Raise only the strip that covers the old straight northern shoulder.
  const edge=(x:number)=>f.world(x,northCurb(x))
  const bend=[f.world(91.457,18.517),f.world(92.425,22.173),f.world(92.841,23.065),f.world(93.71,23.846),edge(94.916)]
  const points=[...bend,edge(166.94),f.world(166.94,23.914),f.world(136.65,22.6),f.world(112,21.329),f.world(96.902,21.312),f.world(93.706,18.281)]
  walk.patch(points.map(([x,z])=>[100*x,100*z]),ground,.032,1.018)
  for(let i=1;i<bend.length;i++)lip(b,ground,bend[i],bend[i-1],true,i===1)
  const cuts=[94.916,100.633,103.392,109.501,112.617,130.313,136.61,146.274,149.489,150.903,157.467,166.94]
  for(let k=1;k<cuts.length;k++)
    lip(b,ground,edge(cuts[k]),edge(cuts[k-1]),k<6,k<=10&&k%2===0)
  line(92.169,23.386,92.652,24.509)
  line(92.652,24.509,93.594,25.442)
  line(93.594,25.442,95.48,25.915)
  for(let k=0;k<17;k++){
    const x=95.48+k*4.15
    line(x,northCurb(x)+1.702,x+1.764,northCurb(x+1.764)+1.702,.099)
  }
}
