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

// The two trees over the narrow door and the white garage grow up in
// forks. The foliage is widest midway up the shafts. Leaving the notch
// between these two crowns matters when looking uphill from Policena.
export function gateTree(b:Batch,h:number,d:number,tall:boolean,close:boolean){
  const rng=random(tall?735:191),stem=tall?.434:.533
  b.add('streetWood',0xb2a498,0,0,0,stem,.894,stem,2.12)
  if(!tall)b.add('streetWood',0xa79e8d,-.196,0,.049,.417,.863,.425,-1.541)
  b.add('shade',0x393725,0,.055,0,d*.792,1,d*.712)
  const green=[0x334a30,0x3c5b31,0x547538,0x728544,0x87934f]
  const sprays=(x:number,y:number,z:number,w:number,t:number,j:number)=>{
    for(let k=0;k<(close?3:2);k++)
      b.add('leaf',green[j],x,y,z,w,t,1,(rng()+k)*1.36,rng()*.443-.219,rng()*.422-.211)
  }
  const levels=close?5:3,foot=tall?2.062:1.853
  for(let i=0;i<levels;i++){
    const k=(i+.5)/levels
    const count=close?7:5
    const span=Math.sin(Math.PI*k*(tall?.958:.792))
    for(let j=0;j<count;j++){
      const theta=(j+.4*rng()+.477*i)*2*Math.PI/count
      const r=d*(.068+.255*span)*(.79+.324*rng())
      const height=foot+(h-foot)*k*(tall?.761:.901)
      const iy=(rng()-.5)*.47
      const w=d*(.186+.196*span)
      const bow=tall?.553*k:-.26-.169*k
      sprays(Math.sin(theta)*r+bow,height+iy,Math.cos(theta)*r,w,
        (h-foot)*(.22+rng()*.12)*(close?1:1.393),Math.floor(k*3.7+rng()*.98))
    }
  }
  for(let i=0;i<4;i++)b.add('leaf',0x3a572d,tall?.149:-.18,(h+foot)*.492,0,d*.408,(h-foot)*.814,1,i*.842)
  if(!close)return
  if(tall){
    // Upright shoots above the pruning line.
    for(const [x,z,y] of [[-.992,.401,5.927],[.312,-.695,6.498],[1.407,.105,6.212]]){
      b.add('trunk',0x534637,x*.799,y-1.061,z*.784,.081,2.266,.081,0,-x*.217)
      sprays(x,y,z,.973,1.519,3)
    }
    sprays(.416,6.845,-.691,.73,.681,4)
  }
  for(let i=0;i<9;i++){
    const x=.92*rng()-.54,z=.67*rng()-.337
    b.add('tuft',i%2?0x6b8133:0x70893f,x,.049,z,.378,.193+rng()*.173,.276,7*i)
  }
}
