import {random,type Batch} from './kit'
import {streetFrame} from './placement'
import {mannequin} from './tok'
import {rack} from './bras'

const ivory=0xfffcf4,steel=0xa2a6a5,graphite=0x34383a,red=0xc52427
const sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

// Across the two shop fascias and the gate the white upper floors
// have one shared rhythm. The middle sills project in two shallow Vs.
function upper(b:Batch,w:number,h:number,close:boolean){
  const span=6.23,inner=span/2,outer=w/2-1.444
  const from=4.395,step=(h-from-.74)/2
  const rng=random(568)
  b.box(0xe2e2dd,0,from,.212,w,.203,.68)
  b.box(0x858580,0,h+.042,.158,w+.112,.097,.514)
  for(const s of sides){
    const start=inner+1.916,x=s*(outer+start)/2
    b.add('wall',0xf7f0e8,x,(from+h)/2+.203,.255,outer-start,h-from+.503,.611)
    b.box(0xb6b5ae,x,h+.468,.214,outer-start+.106,.101,.756)
  }
  for(let i=0;i<2;i++)for(const s of sides){
    const y=from+i*step+.539
    for(const [dx,width,count] of [[inner/2,inner-.197,4],[inner+.955,1.551,3],[outer+.735,1.092,2]]){
      const a=b.at(s*dx,y,0),narrow=dx>inner
      const height=narrow?1.853:1.976
      a.box(steel,0,height/2,.129,width+.091,height+.12,.086)
      a.add('window',0x354447,0,height/2,.193,width,height,.069)
      a.box(ivory,0,-.039,.214,width+.183,.108,.28)
      if(!i&&dx<outer&&(s<0||narrow)){
        const fabric=narrow&&s<0?0xb26946:0xbebfb6
        for(const sign of sides){
          const cw=narrow?width/2-.064:width*.343
          const x=sign*(width/2-cw/2-.031)
          a.box(fabric,x,.91,.232,cw,1.736,.026)
          if(close)for(let j=-2;j<=2;j++)a.box(0xa19481,x+j*cw/5,.901,.25,.012,1.68,.015)
        }
      }
      a.box(steel,0,height-.331,.276,width,.055,.062)
      if(close)for(let j=1;j<count;j++)a.box(steel,width*(j/count-.5),height/2,.272,.047,height,.059)
    }
    for(let j=0;j<2;j++){
      const x=s*(j+.5)*inner/2,angle=s*(j?1:-1)*.197
      b.box(0xf3f1df,x,y-.153,.41,inner/2+.11,.256,.743,angle)
      b.box(0xa9a399,x,y-.231,.727,inner/2+.08,.075,.163,angle)
      if(i)b.box(ivory,x,h-.697,.371,inner/2+.079,.151,.87,angle)
      if(!close||(!i&&s<0))continue
      const planter=b.at(x,y+.016,.575,angle)
      for(let k=-2;k<=2;k++){
        const plant=planter.at(k*.305,0,rng()*.097)
        const size=.25+rng()*(i?.58:.29)
        plant.add('produce',i?0x435433:0x594643,0,size*.158,0,.461,size*.618,.358)
        plant.add('blade',i?0x607144:0x823e52,.106,size*.396,.119,.279,size,.266,rng()*3,rng()-.52)
        if(rng()>.6)plant.add('blade',0x52673a,-.04,-.163,.264,.181,.626,.152,0,.293)
      }
    }
  }
}

function fanGate(b:Batch,w:number,close:boolean){
  const span=w-.137,y=2.644,rise=1.116
  b.box(0x2d3030,0,y/2,.096,span,y,.084)
  b.add('fanlight',0x292e2e,0,y,.159,span,rise*2,1)
  b.add('arch',0xe6e5da,0,y,.211,span+.1,rise*2+.086,.812)
  b.box(0xf2ede2,0,.097,.218,span,.736,.136)
  b.box(ivory,0,y,.221,span,.067,.112)
  for(const x of [-span/2,-span*.235,span/2])b.box(ivory,x,1.523,.222,.096,2.34,.131)
  for(let j=-18;j<=18;j++)b.box(0xe7e3d6,j*span/38,1.549,.198,.025,2.201,.048)
  for(const v of [.832,1.728,2.31])b.box(ivory,0,v,.218,span,.034,.071)
  for(let j=1;j<12;j++){
    const u=span/2*Math.cos(j*Math.PI/12),v=rise*Math.sin(j*Math.PI/12)
    b.box(ivory,u/2,y+v/2,.209,Math.hypot(u,v),.028,.04,0,Math.atan2(v,u))
  }
  b.add('fanlight',ivory,0,y,.236,.326,.326,1)
  if(!close)return
  for(let j=-1;j<=1;j++)for(const s of sides)
    b.add('ring',steel,-span*.366+s*.087,1.308+j*.462,.239,.182,.37,.317,0,-s*.16)
  b.box(graphite,-span*.255,1.357,.286,.106,.22,.092)
  b.box(0xb5985f,.619,.978,.277,1.023,.147,.071)
  b.letters('GARAGEM',graphite,.619,.972,.317,.827,.142)
}

function agency(b:Batch,w:number,close:boolean){
  // The canopy folds down towards the left hand door.
  b.box(0xedede7,0,3.846,.818,w,.408,1.912)
  b.box(0xc82132,0,4.014,1.729,w,.757,.197)
  b.letters('Bradesco',ivory,-.716,3.992,1.841,3.431,.678)
  const silver=0x929da0
  b.box(silver,w/2-.675,4.014,1.841,1.35,.757,.049)
  b.add('ramp',silver,w/2-1.737,4.014,1.841,.778,.757,.049)
  for(const [x,angle,length] of [[-2.244,-.116,3.089],[1.547,.079,4.484]]){
    b.box(0xa6b2b1,x,3.493,1.237,length,.335,1.23,0,angle)
    b.box(ivory,x,3.32,1.24,length,.06,1.243,0,angle)
  }
  b.box(ivory,-.552,1.252,.105,.304,2.881,.312)
  b.box(ivory,3.108,1.311,.127,1.373,2.776,.319)
  b.box(0xc1c6c2,-1.972,2.28,.117,2.681,.055,.099)
  b.add('window',0x384449,-1.574,2.452,.113,1.549,.304,.073)
  b.box(steel,-1.595,2.256,.178,1.665,.07,.064)
  b.box(steel,.901,1.367,.146,.066,2.54,.08)
  b.box(0xabab9f,2.045,1.397,.136,.77,2.584,.064)
  b.box(0x3b3d40,3.334,2.246,.321,.551,.215,.041)
  b.letters('568',ivory,3.334,2.246,.345,.398,.244)
  b.box(0xc7232f,-3.469,2.873,.641,.094,.581,.679)
  if(!close)return
  for(let j=0;j<6;j++)b.box(steel,2.738,2.042+j*.065,.293,.487,.047,.075,0,0,.23)
  for(let j=-3;j<=3;j++)b.box(0x8d8f89,2.046+j*.097,1.379,.185,.017,2.486,.011)
  for(const x of [-2.134,1.122])b.add('light',0xfff5dd,x,3.193,1.061,.239,.087,.857)
}

function shop(b:Batch,w:number,close:boolean){
  b.box(red,0,3.723,.438,w-.033,1.506,.947)
  b.box(0x782324,0,2.995,.471,w,.088,1.019)
  b.letters('lojas Carvalho',ivory,.035,3.881,.927,w*.746,.977)
  b.letters('MODA PARA TODA A FAMÍLIA',ivory,.912,3.271,.927,3.689,.227)
  for(const [x,width] of [[-w/2+.434,.859],[-.045,.464],[2.164,.357],[w/2-.246,.503]]){
    b.box(red,x,1.414,.163,width,3.113,.387)
    for(const h of [.942,1.96,2.911])b.box(0x7a2128,x,h,.363,width,.022,.02)
  }
  b.box(0x363d44,-1.728,1.561,.133,.041,2.872,.053)
  if(!close)return
  for(let i=-4;i<=4;i++){
    const x=i*w/9
    b.box(graphite,x,4.576,.689,.051,.101,1.06)
    b.add('body',graphite,x,4.539,1.15,.172,.213,.184,0,0,.752)
    b.add('light',ivory,x,4.471,1.079,.126,.106,.117)
  }
}

export function carvalhoBlock(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===0)agency(b,w,close)
  if(edge===1){
    const left=streetFrame(-28431,0).width,right=streetFrame(-28431,2).width
    upper(b.at((right-left)/2,0,0),w+left+right,h,close)
    fanGate(b,w,close)
  }
  if(edge===2)shop(b,w,close)
}

export function carvalhoRoom(b:Batch,desk:Batch,block:Block,y:number,bank:boolean){
  if(bank){
    desk.box(0xcd243c,0,.437,.326,6.975,.871,.065)
    desk.letters('Bradesco',ivory,0,.423,.364,2.143,.462)
    b.box(graphite,0,1.953,-5.01,6.843,1.514,.128)
    for(const x of [-2.254,0,2.254]){
      desk.box(graphite,x,1.257,.043,.426,.319,.092)
      desk.box(steel,x,1.125,0,.113,.184,.056)
      b.box(0x546971,x,1.913,-4.92,1.694,1.018,.087)
      b.add('light',ivory,x,2.588,-1.219,1.117,.102,.081)
      b.letters('ATENDIMENTO',ivory,x,2.168,-4.864,1.322,.226)
    }
    for(let j=0;j<3;j++){
      const x=.65+j*.706
      b.add('body',0xa02938,x,.529,-1.087,.651,.126,.556)
      b.add('body',0xa43947,x,.834,-.847,.651,.537,.126,0,0,.087)
      for(const s of sides)b.box(steel,x+s*.222,.298,-1.111,.056,.396,.344)
    }
    block(1.354,-1.078,2.091,.639)
    return
  }
  const shades=[0xd7ab69,0x9a6c58,0x586c67,0x86494b,0x9c967b,0x4e5366]
  desk.add('wood',0x9a6851,0,1.9,-.909,7.54,1.942,.146)
  desk.box(0xf7e6c7,0,1.918,-.822,7.48,1.823,.062)
  for(const s of sides){
    // Folded clothes above the counter and rounded enamel pendants.
    for(let i=0;i<3;i++){
      const x=s*(1.318+i*.882)
      desk.add('wood',0x6a4a3c,x,1.62,-.552,.89,.064,.499)
      for(let j=0;j<=i+2;j++)desk.add('body',shades[(i+j)%6],x,1.696+.106*j,-.586,.606,.105,.374)
    }
    desk.box(graphite,s*1.31,2.656,.133,.014,.422,.022)
    desk.add('trunk',red,s*1.31,2.343,.133,.378,.231,.378)
    desk.add('globe',ivory,s*1.31,2.239,.133,.17,.14,.17)
  }
  desk.box(red,0,1.919,-.775,1.437,.728,.071)
  desk.letters('CAIXA',ivory,0,1.924,-.732,1.119,.457)
  desk.box(graphite,-.73,1.323,0,.459,.313,.084)
  desk.box(graphite,-.73,1.164,0,.164,.249,.074)
  desk.box(red,0,.468,.314,7.44,.873,.079)
  desk.letters('lojas Carvalho',ivory,0,.463,.362,2.819,.572)
  for(const [x,width] of [[-1.764,3.182],[3.013,1.171]]){
    b.box(0xd0c9b8,x,y+.098,-.502,width,.193,.928)
    block(x,-.502,width,.928)
  }
  const outfits=[[0xffedda,0x38597a],[0x738c79,0x648568],[0xe3c4b2,0x9b544d],[0x704a36,0x564e4c]]
  for(const [i,x] of [-2.822,-1.816,-.771,3.014].entries()){
    const [top,skirt]=outfits[i]
    mannequin(b.at(x,y+.195,-.47,i*.21-.289),top,skirt,i!==0)
    b.add('light',ivory,x,2.982,-.539,.236,.093,.257)
  }
  for(const s of sides){
    const x=s*3.321
    for(let i=0;i<2;i++)rack(b.at(x,y,-2.138-i*1.629,s*Math.PI/2))
    block(x,-2.956,.741,2.937)
    const pile=desk.at(s*2.412,1.107,0)
    for(let i=0;i<4;i++)pile.add('body',outfits[i][s<0?0:1],0,.077*i,0,.572,.081,.419,.034*i)
  }
}
