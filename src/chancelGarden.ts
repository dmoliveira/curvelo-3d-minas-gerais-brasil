import {pi,type Batch} from './kit'
import {cream,trim,shadow,iron,wood,sides} from './geraldoDetails'

const caps=0xfff1d7

function garage(b:Batch){
  b.add('wall',cream,0,1.934,-.118,3.776,4.02,.349)
  b.box(trim,0,3.524,.057,3.862,.091,.17)
  b.add('gable',cream,0,4.273,-.113,3.767,.752,.331)
  b.add('ring',trim,0,3.992,.087,.514,.514,1.019)
  b.add('wood',wood,0,1.351,.058,2.844,2.703,.089)
  for(let i=-9;i<=9;i++)b.box(0x694435,.148*i,1.343,.116,.123,2.575,.062)
  for(const s of sides){
    b.box(trim,.938*s,4.294,.018,2.037,.114,.549,0,-s*.389)
    b.box(cream,s*1.809,2.054,0,.321,4.226,.261)
    b.box(trim,s*1.811,4.14,0,.369,.126,.395)
    b.box(0xa68157,s*1.443,1.379,.129,.072,2.817,.139)
  }
  b.add('wall',cream,.411,1.804,-5.815,4.668,3.668,.218)
  b.add('wall',cream,1.807,1.823,-3.011,.171,3.913,6.057)
  b.box(trim,1.805,3.781,-3.016,.309,.111,6.062)
}

// The two groups of seats flank a little arched tunnel from the footway
// to a closed door. Leave clear sky between the slender iron uprights.
function passage(b:Batch,close:boolean){
  b.add('wood',wood,0,.393,0,1.416,.777,.059)
  b.box(iron,0,1.39,0,1.424,.041,.038)
  for(const s of sides){
    b.box(trim,s*.917,1.284,0,.488,2.579,.503)
    b.box(caps,s*.917,2.592,0,.537,.131,.554)
    b.box(shadow,s*.917,2.519,0,.521,.044,.551)
    b.box(iron,.723*s,.944,-1.914,.037,.049,3.786)
    b.box(iron,.723*s,2.575,-1.871,.05,.058,4.122)
    for(let i=0;i<19;i++)b.box(iron,.723*s,.502,-.169-i*.189,.021,.923,.022)
  }
  b.add('brass',0xac8f5a,.934,1.883,.266,.373,.309,.029)
  for(let i=0;i<=12;i++){
    const x=.11*(i-6)
    b.add('post',iron,x,1.221,0,.019,.958,.019)
    b.add('spire',iron,x,1.707,0,.043,.07,.042)
    if(i%3===1)b.add('arch',iron,x,1.598,.014,.228,.398,.32)
  }
  for(let i=0;i<14;i++){
    const a=(i+.5)*pi/14,x=1.026*Math.cos(a),y=2.627+.679*Math.sin(a)
    const w=pi*Math.hypot(1.026*Math.sin(a),.679*Math.cos(a))/14
    const roll=Math.atan2(-.679*Math.cos(a),1.026*Math.sin(a))
    b.add('balcony',0xb8ccd2,x,y,-1.792,w+.006,.039,4.133,0,roll)
    if(close&&i%2===0)b.box(0x777275,x,y,-1.792,.027,.039,4.13,0,roll)
  }
  for(let i=0;i<8;i++){
    const z=.23-i*.567
    b.add('arch',i?0x716962:0xb69667,0,2.627,z,2.198,1.492,i?.52:.96)
  }
  b.add('marble',0xe0cfb2,0,.029,-1.826,1.477,.142,4.072)
}

function cypress(b:Batch,h:number,close:boolean){
  b.add('trunk',0x614532,0,.97,0,.136,1.94,.132)
  b.add('ball',0x283f30,0,h*.521,0,.396,h*.808,.417)
  b.add('spire',0x324f2d,0,h*.682,0,.46,h*.614,.463)
  if(!close)return
  for(let j=0;j<8;j++)for(let k=0;k<2;k++){
    const w=.88-j*.057
    b.add('leaf',j%2?0x687f48:0x5d704c,0,h*(.194+j*.105),0,w,h*.309,1,1.65*k+.827*j)
  }
  for(let i=0;i<25;i++){
    const y=i/25,r=.213*(1-y*y)
    const color=[0x46582d,0x21392c,0x344b26,0x506639][i%4]
    b.at(0,h*(.191+y*.764),0,i*2.4).add('blade',color,r,0,0,r+.121,.988*(1-.51*y),r+.131,0,.092)
  }
}

function cordyline(b:Batch){
  for(let j=0;j<4;j++){
    const plant=b.at(Math.sin(j*11)*.39,0,Math.cos(j*11)*.23,1.529*j)
    const h=1.122+j*.428
    plant.add('trunk',0x725034,0,h/2,0,.058,h,.058)
    for(let k=0;k<16;k++){
      const a=.84-k*.11
      const color=[0x6f7537,0x874438,0xac6543,0x663c2c,0x9c8632][k%5]
      plant.at(0,h-.043*k,0,k*2.399).add('blade',color,.282*Math.cos(a),.267*Math.sin(a),0,.63,.044,.127,0,a)
    }
  }
}

function fence(b:Batch,start:number,end:number){
  const w=(end-start)/3
  for(let i=0;i<3;i++){
    const bay=b.at(start+(i+.5)*w,0,0)
    bay.add('wall',trim,0,.461,0,w,.967,.258)
    bay.box(caps,0,.957,0,w,.137,.363)
    bay.box(iron,0,1.619,0,w,.021,.028)
    for(let j=0;j<16;j++){
      const x=w*((j+.5)/16-.5)
      bay.add('post',iron,x,1.381,0,.014,.74,.014)
      if(j%4===1)bay.add('arch',iron,x,1.673,.016,.271,.346,.276)
    }
  }
  for(let i=0;i<3;i++){
    const pier=b.at(start+i*w,0,0)
    pier.box(trim,0,.536,0,.379,1.129,.411)
    pier.add('pyramid',caps,0,1.188,0,.388,.211,.41)
    pier.box(trim,0,1.624,0,.215,.911,.211)
    pier.add('pyramid',caps,0,2.139,0,.307,.145,.307)
  }
}

// x runs south from the intersection. +z points towards the square.
export function chancelGarden(b:Batch,close:boolean){
  garage(b.at(25.316,0,0))
  passage(b.at(35.115,0,0),close)
  fence(b,27.156,34.23)
  fence(b,36.021,44.156)
  for(const s of sides){
    const bed=b.at(35.462+s*4.737,.061,-2.03)
    bed.box(0x777939,0,0,0,7.489,.117,3.822)
    for(let i=-3;i<4;i++)bed.add('tuft',i%2?0x70813e:0x4a642c,i,.006,1.135,1.066,.83,1.027,i*4.718)
  }
  for(const [x,h] of [[28.16,3.468],[30.833,5.981],[33.705,6.83],[36.748,6.722],[39.186,7.462],[41.856,7.698]])
    cypress(b.at(x,0,-2.58),h,close)
  for(const x of [27.71,43.089])cordyline(b.at(x,0,-1.18))
  for(const x of [30.755,37.566]){
    const crown=b.at(x,1.031,-1.576)
    crown.add('trunk',0x6a4727,0,-.527,0,.358,1.187,.356)
    for(let i=0;i<10;i++)crown.add('frond',i%2?0x697d30:0x536224,0,0,0,.412,.444,.373,2.4*i,.247+.13*Math.sin(i*3),.35)
  }
}
