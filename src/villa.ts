import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import {streetFrame} from './placement'

const white=0xfffcf1,pale=0xe9e5d8,iron=0xdddcd1,brown=0x61402c
const depth=4.843,sides=[-1,1]

// From the avenue the garage is on the left. The third and fourth
// openings share a low veranda facing the small front garden.
export function archedVilla(b:Batch,w:number,h:number,close:boolean){
  const span=w/4,front=2.433
  b.box(white,0,3.54,1.309,w,.269,2.843)
  b.add('terracotta',0xeee2ce,0,-.017,1.319,w,.263,2.635)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*span,bay=b.at(x,0,0)
    bay.add('vault',white,0,2.227,front,span-.226,1.223,.297)
    bay.add('wall',white,-span/2,1.609,front,.307,3.709,.314)
    bay.box(pale,-span/2,2.249,front,.422,.134,.392)
    bay.box(pale,-span/2,.175,front,.403,.501,.382)
    if(i!==1){
      bay.add('roof',0xffdebc,0,3.661,2.282,span+.041,.123,1.47,0,0,.257)
      bay.box(white,0,3.432,2.944,span,.092,.186)
      if(close)for(let j=0;j<19;j++)
        bay.add('post',0xb76239,(j-9)*span/19,3.521,2.96,.153,.207,.153,0,0,1.826)
    }
    const wide=i===0,door=i===1
    bay.add(wide?'glass':'window',wide?0x293128:0x87776b,0,wide?1.315:1.652,.129,
      wide?3.493:2.534,door?2.991:wide?2.523:1.651,.153)
    if(!wide){
      for(let j=-2;j<=2;j++)bay.box(brown,.462*j,1.628,.223,.042,door?2.984:1.663,.057)
      for(let j=-1;j<=1;j++)bay.box(brown,0,1.528+.574*j,.228,2.52,.054,.071)
    }
    if(i>=2){
      bay.box(white,0,.408,front,span-.292,.61,.303)
      bay.box(0xd1bb9f,0,.769,front,span-.247,.124,.392)
    }
    bay.add('brass',0x684e37,-span/2,2.548,front+.231,.117,.307,.14)
    bay.add('light',0xffde90,-span/2,2.66,front+.298,.15,.149,.128)
    const width=i===1?2.601:1.874
    bay.box(pale,0,5.067,.078,width+.287,1.974,.239)
    bay.add('window',0x838b7b,0,5.067,.221,width,1.75,.126)
    for(const s of sides)bay.box(white,s*width/6,5.067,.311,.058,1.747,.069)
    bay.box(white,0,5.55,.32,width,.062,.074)
  }
  b.box(white,w/2-.078,1.561,front,.24,3.777,.301)
  b.box(white,0,h-.12,.137,w+.12,.226,.438)
  b.box(white,0,4.402,2.126,w,.148,.219)
  for(let i=0;i<=8;i++)b.box(white,w*(i/8-.5),3.981,2.117,.241,.91,.219)
  if(close)for(let i=0;i<48;i++){
    const x=w*((i+.5)/48-.5)
    b.add('post',white,x,3.994,2.12,.088,.722,.088)
    b.add('ball',white,x,3.955,2.12,.166,.346,.164)
  }
}

// Align the long fence to the same frame as the four arches. Its
// shallow return separates the drive from the kiosk by the hotel.
export function villaGarden(b:Batch,walls:Walls,ground:Ground,walk:Surface,lawn:Surface,close:boolean){
  const {width:w,frame:f}=streetFrame(13406,0)
  const [x,z]=f.world(0,depth),g=b.at(x,ground(x,z),z,f.yaw)
  walk.grid(...f.world(-w/4,2.42),w/2,depth,f.yaw,.021,ground)
  lawn.grid(...f.world(w/4,2.42),w/2,depth,f.yaw,-.017,ground)
  g.box(white,w/4,.098,0,w/2,.471,.212)
  for(let i=0;i<=6;i++){
    g.box(iron,w*(i/6-.5),1.107,0,.088,2.426,.103)
    if(i<6)for(const y of [.311,1.844,2.218])g.box(iron,w*((i+.5)/6-.5),y,0,w/6,.053,.078)
  }
  if(close)for(let i=0;i<108;i++){
    const u=w*((i+.5)/108-.5)
    g.box(iron,u,1.133,0,.027,i>=54?1.671:2.133,.028)
    if(i<54||i%3!==0)continue
    for(const s of sides)for(const k of sides)g.box(iron,u+.142+s*.101,2.024+k*.09,0,.027,.293,.038,0,-s*k*.827)
  }
  walls.add(x,z,w,.187,f.yaw)
  for(const s of sides){
    g.add('wall',white,s*w/2,1.103,-depth/2,.157,2.591,depth)
    walls.add(...f.world(s*w/2,depth/2),.17,depth,f.yaw)
  }
  for(const u of [1.128,2.24,4.665,7.261])for(let j=0;j<9;j++){
    const plant=g.at(u,.203,-1.203,j*2.4)
    plant.add('blade',j%2?0x8b9b4a:0x5f793c,.287,.328,0,.245,.933,.175,0,-.583-j*.068)
  }
}
