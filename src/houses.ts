import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {homeBays,type HomeFront} from './footprints'

const paint=[0xf7e5c7,0xcfdece,0xedd598,0xe3ac89,0xc6dada,0xe4d2b7]
const enamel=[0x2f6261,0x465261,0x7f463b,0x606c4a,0x566f80]
const lime=0xfff2da

// Use the survey to choose a wall and divide a shared roof. Paint, grilles,
// gates and window styles are local motifs, not inferred personal details.
export function houseFront(side:Batch,width:number,step:number,ground:Ground,
                           front:HomeFront,seed:number,close:boolean,apartment:boolean){
  const m=side.transform.elements
  const foot=(x:number)=>ground(m[12]+m[0]*x,m[14]+m[2]*x)-m[13]-.06
  const bays=homeBays(width,front)
  for(const [i,{x,span,door}] of bays.entries()){
    const b=side.at(x,0,0),s=seed+i*13,trim=enamel[s%enamel.length]
    const screen=!apartment&&s%4===1,metal=!apartment&&s%2===0
    const paintDoor=metal||screen
    const bottom=foot(x+door),h=Math.min(2.36,step-.34-bottom)
    const lintel=bottom+h,base=Math.min(bottom,foot(x-span/2),foot(x+span/2))-.28
    const w=apartment?1.4:1.08
    if(bays.length>1){
      b.add('wall',paint[s%paint.length],0,(base+step)/2,.035,span-.02,step-base,.04)
      b.box(lime,-span/2+.065,(base+step)/2,.082,.135,step-base,.13)
    }
    b.box(trim,0,step-.14,.11,span,.15,.31)
    const plinth=bottom+(metal?.69:.43)
    b.box(s%4===0?0xa99b85:trim,0,(base+plinth)/2,.075,span,plinth-base,.074)
    b.box(lime,door,bottom+h/2,.13,w+.25,h+.13,.24)
    b.add(apartment?'window':paintDoor?'box':'wood',apartment?0x526d76:paintDoor?trim:0x8e5b3b,door,bottom+h/2,.26,w,h,.09)
    if(screen){
      b.add('roof',0xd37954,door,lintel+.12,.42,w+.72,.14,.96,0,0,.2)
      b.box(0x744c34,door,lintel+.025,.862,w+.73,.106,.102)
    }else b.box(lime,door,lintel+.09,.31,w+.55,.135,.78)
    if(close){
      b.box(trim,door,lintel-.25,.33,w,.056,.065)
      for(const dir of [-1,1]){
        const dx=door+dir*w*.25
        b.add('window',0x486363,dx,lintel-.121,.309,w*.45,.201,.05)
        if(!apartment&&!paintDoor)for(const t of [.24,.67])b.box(0xa27048,dx,bottom+h*t,.31,w*.39,h*.35,.047)
      }
      if(paintDoor){
        for(let k=-3;k<=3;k++)b.box(0x364944,door+k*.135,bottom+h*.44,.317,.022,h*.85,.04)
        for(let k=0;k<3;k++)b.box(trim,door,bottom+h*(.09+.36*k),.333,w,.068,.063)
      }
      b.add('brass',0xe7bf77,door+w*.32,bottom+1.06,.364,.051,.28,.062)
      b.box(0x989081,door,bottom+.071,.27,w+.29,.14,.55)
    }
    // Only use the space left on either side of the matched doorway.
    for(const dir of [-1,1]){
      const offset=door+dir*(w/2+.25)
      const run=span/2-dir*offset
      if(run<1.4)continue
      const gate=!apartment&&(metal||s%3===0)&&run>=3.3&&dir*door<0
      const n=gate?1:Math.max(1,Math.round(run/3.7)),bay=run/n
      for(let j=0;j<n;j++){
        const u=offset+dir*(j+.5)*bay
        const size=Math.min(gate?4.4:2.08,bay-.51)
        const sill=gate?foot(x+u):lintel-(screen?.84:1.27)
        const tall=lintel-sill,mid=lintel-tall/2
        b.box(lime,u,mid,.13,size+.23,tall+.18,.21)
        b.add(gate?'box':'window',gate?trim:0x6b929e,u,mid,.227,size,tall,.074)
        b.box(trim,u,mid,.286,.05,tall,.067)
        if(!gate)b.box(lime,u,sill-.05,.237,size+.33,.107,.48)
        if(!close)continue
        if(screen&&!gate){
          b.add('cobogo',s%3===0?0xe6c58a:lime,u,mid,.29,size,tall,.134)
          continue
        }
        const bars=Math.ceil(size/(gate?.21:.18))
        for(let k=1;k<bars;k++)b.box(gate?0x374644:trim,u+size*(k/bars-.5),mid,.29,.026,tall,.04)
        for(const y of [-1,1])b.box(trim,u,mid+y*tall*.31,.302,size,.046,.047)
      }
    }
  }
}
