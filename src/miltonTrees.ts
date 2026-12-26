import {random,type Batch} from './kit'

// The three crowns around the fork are trimmed back each year. The small
// lower lobes hang over the kerb, with a continuous opening underneath.
// A separate taller habit stands in front of the two gates down the hill.
export function pollard(b:Batch,h:number,d:number,seed:number,close=true){
  const rng=random(seed),tall=h/d>1.28,slender=Math.min(d*.084,.453)
  const base=tall?2.45:Math.max(2.13,h*.426)
  b.add('streetWood',0xc1b5ae,0,0,0,slender,base/2.966,slender,seed)
  b.add('shade',0x4b4236,0,.031,0,d*.75,1,d*.69)
  const levels=close?4:2
  for(let level=0;level<levels;level++){
    const k=(level+.5)/levels
    const spread=d*(.373-.261*k*k)
    const n=close?11-level*2:7-level*3
    for(let j=0;j<n;j++){
      const a=(j+rng()*.39+level*.427)*2*Math.PI/n
      const r=spread*(.88+.144*rng())
      const y=base+(h-base)*(.132+k*.737)+.216*(rng()-.5)
      const x=Math.cos(a)*r,z=Math.sin(a)*r*.938
      const tuft=b.at(x,y,z,seed-a)
      const span=d*(close?.349:.51)*(.86+rng()*.347)
      const extent=(h-base)*(close?.488:.777)*(.86+rng()*.288)
      const green=[0x405835,0x4f713b,0x658347,0x8e9b4b]
      const shade=Math.round(Math.min(3,Math.max(0,k*3+rng()-.56)))
      for(let l=0;l<3;l++)
        tuft.add('leaf',green[shade],0,0,0,span,extent,1,l*1.115,(rng()-.5)*.541,(rng()-.5)*.743)
      if(close&&level===0)
        tuft.add('leaf',0x395338,0,-.115,.094,span*.812,extent*.771,1,a+.71,.149,.497)
    }
  }
  for(let i=0;i<6;i++)b.add('leaf',0x517540,0,base+(h-base)*.485,0,d*.735,h-base,1,i*.717,.139,.247)
}
