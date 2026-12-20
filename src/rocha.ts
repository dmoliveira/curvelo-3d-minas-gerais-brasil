import {atGrade} from './fleury'
import {pi,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'

const white=0xfff9e9,cream=0xf3e2cb,ash=0x7b7975,stone=0x434440,ink=0x282727
const sides=[-1,1]

function sliding(b:Batch,x:number,y:number,z:number,close:boolean,shut:boolean){
  b.box(0x999995,x,y,z,1.37,1.35,.13)
  b.add('window',0x728894,x,y,z+.068,1.254,1.239,.047)
  const w=shut?1.24:.628
  const u=shut?x:x-.309
  b.box(0xb2b2a9,u,y,z+.097,w,1.24,.056)
  b.box(white,x,y,z+.13,.053,1.24,.081)
  if(close)for(let i=-5;i<=5;i++)b.box(white,u,y+.105*i,z+.137,w,.063,.031)
  b.box(white,x,y-.692,z+.06,1.413,.065,.231)
}

// Five upper floors. Dark, projecting stone walls carry the paired
// awning windows, separate from the larger white shuttered windows.
export function agata(b:Batch,edge:number,w:number,h:number,close:boolean){
  const base=3.23,step=(h-base-.213)/5
  if(edge===7){
    // Return visible over the lower workshop from the alley mouth.
    for(let i=0;i<5;i++)for(const x of [2.89,5.21,7.514,10.71,13.44])
      sliding(b,x,base+(i+.55)*step,.075,false,!!((i+Math.floor(x))%3))
    return
  }
  const u=1.46
  b.box(0xb09f88,0,base/2-.312,.067,w,base+.638,.143)
  b.box(0x8f806d,0,base-.129,.161,w,.343,.381)
  b.box(0x736657,0,.139,.128,w,.431,.17)
  b.box(stone,u,base+(h-base)/2,.144,.193,h-base,.362)
  b.box(stone,u,h-.243,.443,14.413,.639,1.053)
  for(const s of sides){
    const dark=b.at(u+s*5.326,0,0)
    dark.box(stone,0,(h+base)/2,.415,3.714,h-base+.157,1.064)
    if(close)for(let i=0;i<4;i++)dark.box(0x605c56,i*.91-1.36,(h+base)/2,.949,.011,h-base,.01)
    for(let i=0;i<5;i++){
      const y=base+(i+.565)*step
      if(close)dark.box(0x5a5955,0,y-.82,.949,3.714,.012,.016)
      for(const k of sides){
        const x=k*.83
        dark.box(ink,x,y,.954,.873,.801,.064)
        dark.add('glass',0x68898d,x,y,.993,.714,.677,.042)
        if((i*2+k+s)%3!==0){
          dark.add('glass',0x689192,x,y+.019,1.138,.681,.464,.051,0,0,-.691)
          dark.box(white,x,y-.154,1.288,.728,.046,.048)
        }
      }
      sliding(b,u+s*2.279,y,.067,close,(i+s)%3===0)
      if(i>1||s<0&&!i){
        const unit=b.at(u+s*.642,y-.081,.323)
        unit.box(0xe0dbcd,0,0,0,.787,.558,.443)
        unit.add('disk',0x857f77,0,0,.224,.435,.435,1)
        if(close)for(let j=1;j<4;j++)unit.add('ring',white,0,0,.228,j*.12,j*.12,.149)
      }
    }
  }
  for(let i=0;i<5;i++)sliding(b,-7.25,base+(i+.542)*step,.063,close,i%2===1)
  b.box(0xd5c0a1,u,1.488,.195,3.027,2.865,.192)
  b.letters('ED. ÁGATA',ink,u,2.316,.308,1.481,.322)
  b.letters('261',ink,u,1.952,.308,.741,.337)
  b.box(0xa3937c,u,1.087,.293,1.482,.266,.08)
  b.box(ink,-2.153,1.404,.173,3.842,2.831,.152)
  if(close)for(let j=0;j<32;j++)b.box(0x454342,-2.153,.058+j*.086,.262,3.831,.039,.024)
  b.add('glass',0x304741,u+2.831,1.432,.177,2.275,2.901,.135)
  b.box(stone,u+2.759,1.424,.269,.093,2.859,.073)
  for(const x of [-7.863,-6.547,-5.254,6.053,7.256,8.347])b.add('glass',0x3a413b,x,1.875,.163,.761,.979,.084)
  for(const [x,width] of [[-6.63,4.228],[7.174,3.117]]){
    b.box(0x8d8174,x,.07,.419,width,.329,.514)
    b.box(0x778439,x,.342,.419,width,.404,.423)
    if(close)for(let j=1;j<width*4;j++)b.add('produce',j%3?0x8a963a:0x768436,x-width/2+j*.247,.531,.42,.411,.247,.392)
  }
}

export function workshop(b:Batch,w:number,h:number,close:boolean){
  const zinc=0xb2bbb9
  b.add('wall',0xe1c2a1,0,1.563,.113,w,3.58,.184)
  b.box(zinc,0,(h+3.334)/2,.129,w,h-3.334,.312)
  b.add('gable',zinc,-w*.219,h+.452,.083,w*.562,1.037,.259)
  b.box(zinc,w*.131,h+.44,.087,w*.737,.943,.216)
  b.box(0xf5e9d7,w*.138,h+.943,.147,w*.75,.137,.466)
  b.box(0xd1d5cb,-w*.36,h+.45,.186,w*.318,.146,.44,0,.316)
  if(close)for(let x=-w/2;x<w/2;x+=.181){
    const high=h+.912-Math.max(0,-x-w*.22)*.323
    b.box(0xcfd7db,x,(high+3.34)/2,.283,.072,high-3.34,.072)
  }
  b.box(0x73594d,-.533,1.631,.218,3.85,3.334,.138)
  b.add('glass',0x222423,-.533,1.59,.291,3.548,3.253,.071)
  b.box(white,3.304,1.943,.241,3.189,2.671,.09)
  b.letters('Micro',stone,3.304,1.988,.293,1.927,.631)
  b.letters('INTERNET FIBRA ÓPTICA',stone,3.304,1.451,.295,2.746,.237)
  b.letters('225',stone,-3.172,2.831,.229,.522,.256)
}

function ironWindow(b:Batch,x:number,h:number,w:number,paint:number){
  b.box(paint,x,h,.085,w+.219,1.768,.206)
  b.add('glass',0x35434b,x,h,.207,w,1.512,.049)
  for(let i=0;i<=7;i++)b.box(ink,x+w*(i/7-.5),h,.258,.033,1.523,.067)
  for(const y of [-.34,.05,.398])b.box(ink,x,h+y,.253,w,.039,.046)
  b.box(paint,x,h-.811,.187,w+.152,.162,.317)
}
function planter(b:Batch){
  b.add('trunk',0xb19271,0,.24,0,.539,.457,.539,0,0,pi)
  b.add('post',0xdbbf97,0,.438,0,.58,.098,.58)
  for(let j=0;j<8;j++){
    const t=j*2.4
    b.add('ball',j%2?0x6f882f:0x63823a,.19*Math.cos(t),.61+.064*Math.sin(3*t),.19*Math.sin(t),.332,.312,.331)
  }
}
export function rochaFront(b:Batch,id:number,edge:number,w:number,h:number,ground:Ground,close:boolean){
  if(id===-9285){
    b.box(ash,0,.061,.05,w,.579,.124)
    if(edge===0){
      for(const s of sides){
        const x=s*2.769
        b.add('glass',ink,x,1.974,.082,1.351,.963,.12)
        for(let j=-4;j<=4;j++)b.box(ash,x,1.974+j*.108,.162,1.341,.049,.052)
      }
      b.box(0xfff4de,0,h-.049,.059,w,.15,.638)
      if(close)for(let j=-9;j<=9;j++)b.box(0x795436,j*.558,h-.176,.168,.076,.11,.433)
      return
    }
    const door=atGrade(b,-1.532,ground)
    door.box(ash,0,1.51,.103,1.649,2.802,.257)
    door.add('glass',0x55554d,0,2.606,.239,1.323,.374,.075)
    door.box(white,0,2.366,.272,1.343,.079,.039)
    for(const s of sides){
      door.add('wood',0xa39d92,s*.342,1.283,.247,.678,2.185,.089)
      for(let j=0;j<3;j++)door.box(0x8e8a83,s*.341,.626+j*.668,.312,.49,.56,.051)
      door.box(ink,.063*s,1.099,.36,.056,.274,.065)
      if(close)planter(door.at(1.177*s,0,.39))
    }
    for(let i=0;i<3;i++)door.letters((['2','4','0'] as const)[i],white,-.742,2.012-i*.216,.244,.171,.272)
    door.box(0xb7a896,0,.032,.443,1.751,.138,.703)
    door.box(cream,0,.126,.267,1.592,.118,.519)
    ironWindow(b,2.34,1.796,1.51,ash)
  }else{
    // Two low adjoining units. Only the western bay is painted pink.
    const x=-w/2+3.176
    b.add('wall',0xb84e80,x,h/2-.181,.097,6.353,h+.437,.12)
    ironWindow(b,x-1.37,1.976,1.421,0x782c56)
    b.box(0x562b42,x+.903,1.277,.16,1.268,2.647,.19)
    b.add('wood',0x57343a,x+.904,1.281,.28,1.104,2.501,.11)
    b.box(white,x+2.183,2.106,.187,.804,.784,.034)
    b.box(0x814d58,x+2.183,2.123,.208,.592,.08,.028)
    b.box(0xc5b595,w*.201,.272,.101,w*.585,.953,.169)
    for(const s of sides)ironWindow(b,w*.207+s*2.331,1.933,1.569,ash)
  }
}

// The white perimeter turns into the alley at the west end. Follow the
// sampled slope in short, joined panels without making a second building.
export function schoolWall(b:Batch,walls:Walls,ground:Ground){
  const span=([x,z]:Pair,[u,v]:Pair,n:number)=>{
    const dx=(u-x)/n,dz=(v-z)/n,width=Math.hypot(dx,dz),a=Math.atan2(-dz,dx)
    for(let i=0;i<n;i++){
      const px=x+(i+.5)*dx,pz=z+(i+.5)*dz
      const panel=b.at(px,ground(px,pz),pz,a)
      panel.add('wall',0xf4eadb,0,1.186,0,width+.023,3.247,.192)
      panel.box(0xc9b8a6,0,.284,.019,width+.022,.783,.231)
      panel.box(white,0,2.778,0,width+.07,.181,.253)
      panel.box(0xe1d6c9,-width/2,1.208,0,.218,3.241,.262)
      if(i===0||i===n-1)panel.box(white,width/2,1.208,0,.203,3.221,.26)
      walls.add(px,pz,width,.208,a)
    }
  }
  span([93.92,-445.32],[131.11,-447.478],13)
  span([93.92,-445.32],[99.26,-412.721],12)
  span([99.26,-412.721],[104.68,-413.411],2)
}
