import type {Batch} from './kit'

const honey=0xf4cd72,metal=0x383c40,sky=0x93c6ee,glass=0x343a43

function grating(b:Batch,x:number,y:number,w:number,h:number,close:boolean){
  b.add('window',glass,x,y,.16,w,h,.117)
  for(const s of [-1,1]){
    b.box(metal,x+s*w/2,y,.233,.058,h,.076)
    b.box(metal,x,y+s*h/2,.233,w+.038,.069,.076)
  }
  for(let i=-1;i<=1;i++)b.box(metal,x+i*w*.25,y,.226,.037,h,.048)
  for(const s of [-.131,.327])b.box(metal,x,y+h*s,.224,w,.048,.061)
  if(close){
    for(const i of [-1,0,1])b.box(0x575d68,x+i*w*.274,y+h*.437,.287,w*.261,h*.149,.052,0,0,-.29)
  }
}

function terrace(b:Batch,close:boolean){
  // The two iron gates interrupt the painted dwarf wall. Leave
  // all the seating on the sheltered side of the rail.
  b.add('marble',0xe3e1cd,-1.099,.074,1.023,15.132,1.317,1.957)
  b.box(0xb8cee5,-7.635,.829,.121,2.197,2.24,.203)
  b.add('roof',0xc06448,-7.637,1.963,.125,2.228,.076,.374,0,0,.216)
  for(const x of [-4.53,-2.627]){
    const bench=b.at(x,.758,.831)
    for(let k=0;k<5;k++){
      bench.add('wood',0xd29d58,0,.464,(k-2)*.092,1.747,.052,.085)
      bench.add('wood',0xd29d58,0,.583+k*.083,-.176-k*.02,1.746,.072,.041,0,0,-.129)
    }
    for(const s of [-1,1]){
      bench.box(metal,.695*s,.476,-.189,.054,.936,.068,0,0,-.157)
      bench.box(metal,.695*s,.229,.111,.057,.493,.074)
    }
  }
  for(const [x,w] of [[-5.857,5.557],[2.141,5.118]]){
    b.add('flowers',0xffffff,x,.372,2.013,w,.694,1)
  }
  for(const x of [-1.748,5.567])b.box(metal,x,.421,2.029,x<0?2.635:1.765,.772,.114)
  for(const x of [-8.648,-3.067,-.422,4.719,6.484])b.box(metal,x,.971,1.992,.071,1.943,.117)
  for(const y of [.813,1.911])b.box(metal,-1.086,y,1.995,15.169,.063,.093)
  for(let i=0;i<8;i++){
    const x=-7.73+i*1.893
    b.box(metal,x,1.329,2.015,1.704,.037,.042)
    for(const s of [-1,1]){
      b.box(metal,x+s*.84,1.356,2.015,.04,.755,.055)
      b.box(metal,x,1.356+.384*s,2.015,1.739,.033,.035)
      if(close){
        for(let j=-1;j<=1;j++)b.add('ring',metal,x+j*.557,1.357+s*.461,2.017,.153,.146,.199)
      }
    }
    if(close)for(let j=-6;j<=6;j++)b.box(metal,x+j*.123,1.349,2.016,.014,.741,.015)
  }
}

export function casaDosIdosos(b:Batch,w:number,h:number,close:boolean){
  b.add('paintedHome',0xffffff,0,3.95,.069,w,6.578,1)
  for(const s of [-1,1])b.box(honey,s*(w/2-.061),h*.5,.152,.146,h,.259)
  b.box(honey,0,h-.11,.145,w,.163,.236)
  b.add('gable',sky,0,h+.211,.068,6.117,.774,.171)
  for(const s of [-1,1])b.box(honey,s*1.575,h+.222,.199,3.334,.149,.184,0,-s*.234)
  b.box(honey,0,4.031,.163,w,.117,.212)
  for(const y of [4.453,6.523])b.box(honey,.038,y,.095,9.843,.123,.061)
  for(const s of [-1,1])b.box(honey,.038+s*4.855,5.481,.091,.126,2.171,.066)
  for(const x of [-3.416,.038,3.496])grating(b,x,5.483,2.731,1.977,close)
  b.box(honey,-.251,2.253,.127,3.911,2.986,.143)
  grating(b,-1.638,2.197,.913,2.864,false)
  grating(b,.239,2.519,2.466,1.74,false)
  grating(b,3.753,2.54,2.725,1.739,false)
  b.box(0xb7dbdb,5.833,2.362,.133,1.044,3.155,.117)
  for(let i=-3;i<=3;i++)b.box(metal,5.843+i*.154,2.019,.217,.021,2.507,.035)
  b.box(0xf6f4ec,-1.632,3.411,.275,.806,.259,.058)
  b.letters('SSVP',0x284982,-1.632,3.411,.319,.656,.178)
  const hood=b.at(-1.572,3.847,.777)
  hood.box(sky,0,0,-.194,5.442,.993,1.241)
  hood.box(honey,0,-.491,-.161,5.484,.067,1.276)
  hood.letters('Casa dos Idosos',0x202a39,0,.011,.434,5.198,.951)
  terrace(b,close)
  b.box(sky,6.432,1.021,1.99,.162,2.04,.249)
  b.letters('39',metal,6.331,1.883,2.13,.252,.196)
}
