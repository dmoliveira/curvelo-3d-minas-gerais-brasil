import {Matrix4} from 'three'
import {pi,type Batch} from './kit'

export const cream=0xf3dfb1,trim=0x6b875e,shadow=0x465b41,pale=0xdac99d
export const wood=0x512f24,iron=0x342e31,sides=[-1,1]

// Three lights within a round head. The two arches meet at a mullion.
// Reuse the same tracery at the portals, the outside windows and the
// interior face. The dimensions below are relative to a 2.20 m opening.
export function fanlight(b:Batch,width:number,inside=false){
  const scale=width/2.2
  b.transform.multiply(new Matrix4().makeScale(scale,scale,1))
  const frame=inside?0xdfb568:0xf6e3bb
  const pane=inside?0x629ca5:0x28272c
  b.add('fanlight',iron,0,0,.018,2.214,2.214,1)
  b.add('arch',frame,0,0,.045,2.392,2.392,1.327)
  for(const k of sides){
    b.add('fanlight',pane,k*.548,0,.038,.936,.936,1)
    b.add('arch',frame,k*.544,0,.073,1.154,1.151,1.168)
    b.box(wood,k*.538,.196,.068,.022,.393,.037)
    b.box(iron,k*.538,.226,.067,.764,.028,.042)
  }
  b.add('disk',inside?0x379099:0x233140,0,.663,.048,.592,.592,1)
  b.add('ring',frame,0,.671,.08,.759,.749,1.241)
  b.box(frame,0,.216,.084,.151,.42,.097)
  b.box(frame,0,.043,.073,.226,.119,.122)
}

export function cornice(b:Batch,w:number,y:number,offset=0){
  for(const [rise,depth,height,color] of [[-.116,.163,.097,shadow],[-.049,.204,.077,trim],
    [.036,.256,.113,trim],[.111,.289,.048,0x8fa075]])
    b.box(color,0,y+rise,offset+depth/2,w+depth*.132,height,depth)
}

// Narrow, recessed shutters in the towers. The slats are angled
// downward so the repeated openings catch a thin rim of light.
export function shutter(b:Batch,w:number,h:number,round=true){
  b.box(pale,0,h/2,.047,w+.137,h+.12,.101)
  b.add('glass',iron,0,h/2,.107,w,h,.047)
  if(round){
    b.add('arch',pale,0,h,.079,w+.165,w+.165,1.684)
    b.add('fanlight',iron,0,h,.133,w,w,1)
  }
  const n=Math.ceil(h/.094)
  for(let j=0;j<n;j++)b.box(wood,0,h*(j+.5)/n,.134,w,.053,.043,0,0,.367)
  b.box(trim,0,-.056,.123,w+.23,.093,.324)
}

export function leaves(b:Batch,w:number,h:number){
  for(const s of sides){
    b.box(wood,s*(w/2+.071),h/2,-.094,.143,h,.432)
    b.box(0x84553a,s*(w/2+.029),h/2,.132,.066,h,.053)
    const panel=b.at(s*(w/2+.014),0,-.296-w*.25,-s*pi/2)
    panel.add('wood',wood,0,h/2,0,w/2,h,.077)
    for(let i=0;i<3;i++)for(const t of sides){
      const tile=panel.at(t*w/8,(i+.5)*h/3,0)
      tile.add('wood',0x6e4229,0,0,.032,w/4-.119,h/3-.186,.052)
      tile.add('wood',wood,0,0,.057,w/4-.18,h/3-.277,.044)
    }
    panel.add('brass',0xe5b868,-s*w*.192,1.134,.119,.043,.427,.074)
  }
  b.box(wood,0,h+.026,-.126,w+.266,.132,.493)
}
