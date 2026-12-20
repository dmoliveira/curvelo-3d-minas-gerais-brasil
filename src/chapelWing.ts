import type {Batch} from './kit'
import {cream,cornice,trim,shadow,iron,wood,sides} from './geraldoDetails'

const pale=0xf0e7ca
const smoked=0x282629

function cross(b:Batch){
  b.add('brass',0xe5ae5c,0,.317,0,.117,.758,.101)
  b.add('brass',0xe5ae5c,0,.433,0,.51,.093,.107)
  for(const [x,y] of [[-.22,.433],[.22,.433],[0,.627]])
    b.add('brass',0xe5ae5c,x,y,0,.122,.122,.116,0,.785)
}

// Double round-headed panes and a small circular light. Recess the dark
// centre behind two rings to keep the reveal visible from the pavement.
function tracery(b:Batch,close:boolean){
  b.box(trim,0,1.392,.118,2.99,2.784,.218)
  b.add('fanlight',shadow,0,2.781,.178,2.988,2.988,1)
  b.add('arch',trim,0,2.778,.273,3.144,3.117,1.908)
  b.add('fanlight',smoked,0,2.774,.21,2.443,2.443,1)
  b.add('ring',trim,0,3.617,.341,.951,.951,2.661)
  b.add('disk',shadow,0,3.611,.298,.792,.792,1)
  b.add('disk',smoked,0,3.613,.31,.523,.523,1)
  if(close)b.add('ring',shadow,0,3.617,.317,.621,.621,.884)
  for(const s of sides){
    const x=s*.626
    b.add('arch',trim,x,2.778,.326,1.522,1.546,2.481)
    b.add('arch',shadow,x,2.778,.326,1.133,1.121,1.195)
    b.add('fanlight',smoked,x,2.778,.291,1.073,1.055,1)
    b.add('window',smoked,x,1.394,.262,1.051,2.805,.066)
    b.box(trim,s*1.347,1.387,.243,.379,2.773,.355)
    b.box(trim,x,2.771,.324,1.073,.058,.068)
    if(close){
      b.box(iron,x,1.398,.316,.036,2.742,.049)
      for(const y of [.891,1.828])b.box(iron,x,y,.316,1.074,.039,.054)
    }
    for(const y of [.11,1.459,2.717])b.box(trim,s*1.549,y,.19,.199,.282,.22)
  }
  b.box(trim,0,1.437,.326,.238,2.874,.171)
  b.box(trim,0,4.273,.219,.313,.261,.214)
  b.box(trim,0,-.054,.237,3.372,.171,.522)
  b.box(pale,0,.015,.234,3.521,.064,.603)
}

export function chapelWing(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===3)return
  b.add('wall',trim,0,.34,.127,w,1.059,.284)
  b.box(pale,0,.909,.131,w,.085,.339)
  if(edge!==1){
    b.box(trim,0,h/2,0,.441,h,.212)
    b.box(0xceb791,0,h-.079,.053,w,.198,.343)
    if(edge===0){
      const x=w/2-1.487
      b.add('wood',wood,x,1.451,.112,1.427,2.933,.231)
      b.add('fanlight',wood,x,2.907,.213,1.428,1.438,1)
      b.add('arch',0x8b6e4b,x,2.903,.251,1.523,1.524,1.096)
      b.add('wood',0x653f29,x,1.331,.238,.075,2.669,.058)
      b.add('brass',0xc39449,x-.138,1.172,.263,.07,.386,.081)
    }
    return
  }
  const a=1.926
  b.add('gable',cream,0,h+a/2,-3.602,w,a,7.826)
  for(const s of sides){
    b.add('roof',0xd68059,s*w*.251,h+a/2,-3.718,w*.619,.168,7.837,0,-s*.577)
    b.box(trim,s*w*.211,h+.933,.326,3.223,.211,.284,0,-s*.64)
    const pier=b.at(s*(w/2-.361),0,.083)
    pier.box(trim,0,h/2,0,.753,h,.55)
    pier.box(trim,0,h+.329,0,.671,.707,.464)
    pier.add('gable',trim,0,h+.846,0,.671,.454,.472)
    pier.box(cream,0,h+.336,.234,.471,.531,.038)
    pier.add('gable',cream,0,h+.747,.234,.47,.31,.052)
  }
  cornice(b,w+.208,h)
  b.box(trim,0,h-.604,.094,w,.097,.266)
  b.add('ring',trim,0,h+.659,.319,.941,.941,1.901)
  b.add('disk',shadow,0,h+.66,.314,.766,.766,1)
  b.add('ring',0xcbb389,0,h+.66,.342,.569,.569,1.283)
  if(close)for(let i=-2;i<=2;i++)b.box(iron,0,h+.656+i*.073,.365,.435-i*i*.029,.047,.056)
  cross(b.at(0,h+1.907,.264))
  tracery(b.at(0,2.335,0),close)
}
