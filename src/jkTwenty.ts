import type {Batch} from './kit'

const stone=0x363238,steel=0xcaccc7,pearl=0xffe8cb,grape=0x694640,shadow=0x4a4a47
const sides=[-1,1],floor=.283,terrace=3.622,balcony=6.792

function rails(b:Batch,w:number,d:number,n:number){
  for(let j=0;j<=n;j++)b.add('post',steel,w*(j/n-.5),.527,d,.033,1.114,.033)
  for(const h of [.196,.408,.618,.833,1.061]){
    const r=h>1?.045:.019
    b.box(steel,0,h,d,w+.028,r,r)
    for(const s of sides)b.box(steel,s*w/2,h,d/2,r,r,d)
  }
}

function slider(b:Batch,y:number,close:boolean){
  const x=-1.069,w=2.184,h=2.47
  const door=b.at(x,y,.168)
  door.box(0x7f7568,0,h/2,0,w+.173,h+.122,.032)
  door.box(0xece7d5,0,h/2,.024,w,h,.033)
  if(close)for(let i=0;i<22;i++)
    door.box(i%2?0xd9d8ce:0xfff6de,(i-10.5)*.097,h/2,.052,i%2?.043:.071,h-.061,.044,i%2?.321:-.321)
  for(const s of sides)door.add('balcony',0x739091,s*w/4,h/2,.132+s*.012,w/2,h,.014)
  for(const s of [-1,0,1])door.box(steel,s*w/2,h/2,.157,.062,h,.04)
  door.box(steel,0,h-.194,.158,w,.051,.043)
  door.box(steel,0,h+.018,.137,w+.091,.058,.117)
  door.box(shadow,.059,1.076,.189,.031,.199,.022)
}

// Only the areas visible through the street doors are modelled. The
// reception window and stairwell stay separate, with a continuous collider.
function reception(b:Batch){
  const wood=0x342821
  b.add('wall',0xe6dccc,-1.49,1.449,-4.57,4.31,3.392,.244)
  b.add('wall',0xb1bdb7,-3.284,1.42,-2.239,.163,3.411,4.527)
  b.box(0x6897a7,-.649,.503,-3.804,2.572,1.007,.65)
  b.box(0xddd9c7,-.593,1.051,-3.804,2.737,.098,.763)
  b.box(0x423e38,-.347,1.243,-3.751,.446,.344,.078)
  for(const s of sides){
    const chair=b.at(-1.697+s*.493,0,-2.618)
    chair.add('body',wood,0,.413,0,.886,.186,.661)
    chair.add('body',wood,0,.771,-.283,.856,.713,.126)
    chair.box(0x775036,0,.789,-.208,.7,.493,.047)
    for(let i=0;i<9;i++)chair.add('disk',0xe0ba73,i%3*.192-.175,.644+Math.floor(i/3)*.133,-.18,.045,.075,1,.056,i*.68)
    for(const k of sides){
      chair.box(wood,k*.405,.643,.023,.073,.074,.627)
      for(const d of sides)chair.box(wood,k*.393,.324,d*.229,.056,.681,.057)
    }
  }
}

function landing(b:Batch){
  b.add('wall',pearl,2.725,1.57,-4.28,2.633,3.49,.164)
  b.box(stone,2.723,.116,-4.116,2.612,.244,.113)
  const length=.283,rise=.169
  for(let j=0;j<11;j++){
    const h=(j+1)*rise,z=-.938-j*length
    b.add('marble',0xdaceb6,3.246,h*.5,z,1.205,h,length+.006)
    b.box(stone,3.246,h,z+.139,1.223,.037,.046)
    if(j%2===0)b.add('post',stone,2.661,h+.428,z,.031,.878,.031)
  }
  for(const y of [.371,.586,1.059])
    b.box(stone,2.661,y+rise*5,-.938-length*5,.042,.042,10.19*Math.hypot(rise,length),0,0,Math.atan2(rise,length))
}

function shopfront(b:Batch,w:number,close:boolean){
  const top=terrace-floor
  b.add('marble',0xd5d5c7,0,-.136,-2.343,w,.269,4.764)
  b.box(0xe3dec7,0,top-.176,-2.349,w,.153,4.765)
  b.add('light',0xffefc5,-1.317,top-.255,-1.761,1.298,.027,.188)
  b.box(0xc4bdaf,1.016,1.496,-2.38,.738,3.185,4.786)
  if(close){
    reception(b)
    landing(b)
  }else b.box(0x7b7d70,0,1.33,-2.14,w,3.084,.12)
  const left=-3.088,centre=.562,right=1.488,end=3.814
  for(const [a,c] of [[-w/2,left],[centre,right],[end,w/2]]){
    b.add('marble',stone,(a+c)/2,1.137,.039,c-a,4.085,.253)
    for(let j=1;j<=3;j++)b.box(0x605b5c,(a+c)/2,j*.856,.169,c-a,.011,.015)
  }
  for(const [a,c,h] of [[left,centre,2.745],[right,end,2.272]]){
    const door=b.at((a+c)/2,0,.033),width=c-a
    door.add('marble',stone,0,(top+h)/2,0,width,top-h,.266)
    door.add('marble',stone,0,-.402,.021,width,1.003,.287)
    const n=a===left?3:2
    for(let i=0;i<n;i++){
      const x=width*((i+.5)/n-.5)
      door.add('balcony',0x788d89,x,h/2,.099+.031*(i%2),width/n,h-.121,.018)
      door.box(0x676660,x+width/(2*n),h/2,.117,.027,h,.039)
    }
    for(const y of [.118,h])door.box(steel,0,y,.123,width,.051,.068)
    if(n===3)door.box(steel,0,h-.54,.139,width,.089,.099)
    door.box(steel,.114,1.036,.165,.025,.241,.041)
  }
  b.box(shadow,1.074,.541,.172,.619,1.111,.044)
  for(let j=-5;j<=5;j++)b.box(steel,1.073+j*.054,.538,.196,.016,1.084,.016)
  b.letters('20',0xf1e3ce,2.653,2.598,.178,.362,.241)
  b.box(0xb6aea1,1.056,2.317,.201,.206,.077,.087)
  b.box(0x241f22,4,1.326,.201,.108,.238,.064)
}

export function twenty(b:Batch,w:number,h:number,close:boolean){
  const joint=1.414
  shopfront(b.at(0,floor,0),w,close)
  b.add('wall',pearl,0,(h+terrace)/2,-.103,w,h-terrace,.294)
  b.add('azulejo',pearl,(joint-w/2)/2,(h+terrace)/2,.078,w/2+joint,h-terrace,.136)
  // The burgundy strip rises above the curtain wall and turns white
  // at the side. The smaller balcony sits over the left-hand glazing.
  const tower=(w/2+joint)/2,width=w/2-joint
  b.add('wall',0xfff7e7,tower,h+.56,-2.676,width,1.266,5.53)
  b.add('lozenge',grape,tower,(h+terrace+1.217)/2,.149,width,h-terrace+1.217,.182)
  b.add('marble',0x3c3732,0,terrace-.106,.733,w-.481,.213,1.57)
  b.box(0xf6efda,0,terrace-.225,.723,w-.509,.052,1.526)
  for(const x of [-3.302,-1.02,1.427,3.519])b.add('disk',0xeeeadd,x,terrace-.257,1.296,.143,.143,1,0,0,Math.PI/2)
  rails(b.at(0,terrace,0),w-.625,1.456,8)
  for(const y of [balcony,h-.386]){
    b.box(pearl,-1.084,y-.085,.542,2.818,.17,1.186)
    b.add('azulejo',0xefdfcb,-1.084,y-.082,1.142,2.833,.181,.036)
  }
  rails(b.at(-1.084,balcony,0),2.716,1.096,2)
  for(const y of [terrace,balcony])slider(b,y,close)
  if(!close)return
  const pot=b.at(.659,terrace,1.228)
  pot.add('pot',0x594138,0,0,0,.488,.503,.511)
  for(let j=0;j<11;j++){
    const twig=pot.at(0,.439,0,j*2.39)
    const y=.359+.144*Math.sin(j*3.773)
    twig.add('post',0x55462e,.075,y/2,0,.018,y+.049,.018,0,-.398)
    twig.add('leaf',j%2?0x5f7e46:0x496346,.149,y,0,.234,.29,1,j*.81)
  }
}
