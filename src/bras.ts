import type {Batch} from './kit'

const ivory=0xf3f1e5,white=0xfffdf4,carbon=0x262729,red=0xc23424,steel=0x999c9a,blue=0x244b81
const sides=[-1,1]

function slidingPanel(b:Batch,x:number,y:number,drop:number,close:boolean){
  const glass=b.at(x,y,0)
  glass.add('window',0x5b5752,0,1.266,.175,2.286,2.444,.124)
  glass.box(0x4d4942,0,2.498,.294,2.313,.107,.361)
  for(const u of [-1.119,0,1.119])glass.box(0xb4aea4,u,1.254,.257,.058,2.441,.048)
  glass.box(0xe1dfd7,0,2.459-drop*.5,.328,2.247,drop,.086)
  glass.box(steel,0,2.458-drop,.381,2.26,.072,.105)
  if(close)for(let i=.073;i<drop;i+=.108)glass.box(ivory,0,2.466-i,.375,2.239,.032,.023)
}

// Both tenants share the grey mezzanine. The two balconies occupy
// only the middle bays and the depth of the side piers is visible
// when looking back north from the taxi island.
export function apartment(b:Batch,w:number,h:number,close:boolean){
  const first=5.417,level=(h-first)/2,pillar=(w-4.692)/2
  b.box(0x444445,0,4.536,.214,w-.043,1.722,.206)
  for(let i=-3;i<=3;i++){
    const x=i*w/7
    b.add('window',0x72716e,x,4.614,.335,w/7-.103,1.31,.103)
    b.box(0xc0baac,x,4.701,.403,.047,1.389,.063)
  }
  for(const y of [3.963,5.232])b.box(0xb3b1a8,0,y,.392,w-.061,.075,.136)
  b.box(0xd7cec2,0,first-.081,.686,w,.256,1.398)
  for(const s of sides){
    const x=s*(w-pillar)/2
    b.add('wall',ivory,x,(h+first+.786)/2,.601,pillar,h-first+.786,1.105)
    b.box(0xe2ded5,x,h+.753,.62,pillar+.085,.091,1.167)
    for(const y of [first+1.639,first+level+1.638]){
      const u=s*(w*.5-.899)
      b.box(0x9c998f,u,y,1.189,.985,.992,.144)
      b.add('window',0x363d44,u,y,1.27,.853,.832,.095)
      b.box(0x797b7b,u,y+.047,1.354,.896,.064,.106)
      b.box(ivory,u,y-.457,1.311,1.018,.094,.223)
    }
  }
  for(let i=0;i<2;i++){
    const y=first+i*level
    b.box(ivory,0,y,.783,6.077,.217,1.475)
    b.add('wall',ivory,0,y+level-.312,.644,4.719,.64,1.054)
    b.box(ivory,0,y+1.312,.622,.161,2.662,1.101)
    slidingPanel(b,-1.164,y,2.317,close)
    slidingPanel(b,1.164,y,i?1.813:.712,close)
    for(const s of sides)b.add('balcony',0x8db3c8,s*1.491,y+.608,1.51,2.962,1.017,.049)
    for(const j of [-1,0,1])b.box(0xcfd2d2,j*2.991,y+.61,1.542,.058,1.117,.076)
    for(const v of [.131,1.132])b.box(white,0,y+v,1.528,6.18,.081,.113)
  }
  b.add('parapet',ivory,0,h,1.037,1,1,.29)
  b.box(0xb7b5ae,0,h+.129,1.199,.185,.333,.074)
  for(const s of sides)b.box(0x89857d,s*1.542,h+1.597,1.071,3.502,.066,.385,0,-s*.47)
}

function bag(b:Batch,color:number){
  b.add('body',color,0,0,0,.362,.474,.167)
  b.add('body',0xdfbf93,0,-.068,.092,.334,.16,.065)
  b.add('ring',carbon,0,.235,0,.152,.165,.217)
  b.box(white,0,.075,.093,.115,.048,.015)
}
export function rack(b:Batch){
  for(const x of [-.541,.541]){
    b.box(steel,x,.831,0,.033,1.673,.033)
    b.box(steel,x,.04,0,.044,.071,.558)
  }
  b.box(steel,0,1.66,0,1.235,.052,.056)
  const palette=[0xa95f5e,0x3a6786,0xe99754,0x786089,0x51827b,0xf1d5bb,0xd69da8]
  for(let j=0;j<7;j++){
    const shirt=b.at(.149*(j-3),1.223,0,j?1.339:.786)
    const tone=palette[6-j]
    shirt.add('ring',steel,0,.393,0,.085,.096,.271)
    shirt.box(tone,0,0,0,.336,.682,.051)
    for(const s of sides)shirt.box(tone,.218*s,.189,0,.152,.284,.052,0,s*.54)
    shirt.add('fanlight',0x302e2a,0,.344,.029,.136,.181,1,0,Math.PI)
    if(j%3===1)for(let i=-3;i<4;i++)shirt.box(ivory,i*.047,0,.028,.021,.677,.01)
  }
}
export function clothing(b:Batch,t:Batch,w:number){
  b.box(red,0,3.588,.621,w,1.32,1.274)
  b.box(0x7e2a25,0,2.958,.696,w,.076,1.477)
  b.letters('ATACADÃO DO BRÁS',white,0,3.806,1.264,w-.28,.552)
  b.letters('DIRETO DE SÃO PAULO',0xffdb7d,0,3.404,1.267,w-1.166,.22)
  b.letters('CONFECÇÕES',white,0,3.127,1.268,w-2.691,.141)
  for(const s of sides)b.box(red,s*(w*.5-.113),1.476,.271,.224,3.275,.221)
  b.letters('650',white,w*.5-.119,2.294,.413,.177,.147)
  const colours=[0xc6923a,0x53435d,0xc36352,0xb5925b,0x786593,0x2b4772,0x585747,0xb94724]
  for(const x of [-1.841,-1.313,-.79,.793,1.329,1.864]){
    const i=Math.round((x+1.841)*1.976)
    b.box(0x494338,x,2.766,1.064,.021,.312,.032)
    bag(b.at(x,2.426,1.044),colours[i])
  }
  rack(b.at(-1.449,.017,1.006))
  rack(b.at(1.387,.017,-.717,-1.573))
  for(const s of sides){
    b.box(steel,s*1.821,1.593,-2.253,.042,2.712,.063)
    for(let j=0;j<3;j++){
      b.box(white,s*1.819,.851+j*.586,-2.247,.566,.063,1.185)
      for(let i=0;i<4;i++)b.box(colours[i+j],s*1.82,.927+.108*i+j*.586,-2.187,.497,.095,.651)
    }
  }
  t.add('wood',0xd5b378,0,.557,.344,w-.451,.847,.083)
  b.add('wood',0x604738,0,1.934,-3.898,3.659,1.823,.116)
  for(let j=0;j<2;j++){
    b.box(white,0,1.359+j*.731,-3.663,3.693,.063,.374)
    for(let i=-3;i<=3;i++)bag(b.at(i*.491,1.625+j*.731,-3.656),colours[i+j+3])
  }
}

function paw(b:Batch,tone:number){
  b.add('produce',tone,0,-.087,0,.436,.316,.127)
  for(let i=-1.5;i<=1.5;i++){
    b.add('produce',tone,i*.139,.19-.055*i*i,0,.118,.166,.067,0,-i*.261)
  }
}
export function petShop(b:Batch,t:Batch,w:number){
  b.box(0x47484d,0,3.672,.538,w,1.194,1.092)
  b.box(blue,0,3.274,1.016,w,.529,.593,0,0,.122)
  for(let j=0;j<26;j++)
    b.add('fanlight',blue,w*((j+.5)/26-.5),3.067,1.324,w/26,.206,1,0,Math.PI)
  b.letters('Sítios e Quintais',ivory,.217,3.347,1.333,3.535,.319)
  const u=-w*.5+.926
  b.box(0x535155,u,1.421,.144,1.914,3.123,.284)
  b.box(0xfff2da,u,1.995,.291,1.712,1.741,.073)
  b.letters('Petshop',0x163447,u,2.573,.338,1.535,.431)
  paw(b.at(u-.323,1.985,.364),0xdc9536)
  paw(b.at(u+.323,1.985,.364),0x32465c)
  b.box(0x91ae47,u,1.39,.35,1.692,.411,.054)
  b.letters('Sítios e Quintais',white,u,1.389,.384,1.589,.229)
  b.letters('662',white,u,.776,.317,.42,.262)
  for(const s of sides){
    const shelf=b.at(s*(w*.5-.413),0,-1.526,-s*Math.PI*.5)
    for(let j=0;j<4;j++){
      shelf.box(steel,0,.472+j*.597,0,2.741,.064,.572)
      for(let i=0;i<6;i++){
        const x=(i-2.5)*.435,y=.731+.597*j
        shelf.add('body',[0xcf7531,blue,0xb8382f,0x3d8272][(i+j)%4],x,y,0,.401,.491,.386)
        shelf.box(ivory,x,y-.03,.197,.386,.183,.021)
      }
    }
    t.add('body',s>0?blue:0x5b9e4e,s*1.374,1.258,0,1.114,.456,.453)
  }
  t.box(blue,0,.518,.301,w-.477,.842,.063)
  paw(t.at(0,.573,.356),ivory)
  b.box(0x43542a,0,2.126,-3.83,4.234,.886,.128)
  b.letters('Sítios e Quintais',white,0,2.129,-3.752,3.829,.556)
}
