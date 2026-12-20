import {pi,type Batch} from './kit'
import {aisleX,base,bay,gap,halfNave,rearWest,sideCentre,westEnd,westStart} from './basilicaPlan'
import {cream,trim,shadow,iron,wood,sides,cornice,fanlight,leaves} from './geraldoDetails'
import {uberabaSteps} from './uberabaSteps'

type Block=(x:number,z:number,w:number,d:number)=>void
const top=8.052,mid=(21.22+westEnd)/2,length=21.22-westEnd

function sideDoor(b:Batch){
  const h=3.394
  leaves(b.at(0,base,.136),gap,h)
  fanlight(b.at(0,base+h+.143,.166),2.336)
  fanlight(b.at(0,base+h+.143,-.36,pi),2.336,true)
  const y=base+h
  for(const s of sides){
    const jamb=b.at(s*1.482,0,0)
    jamb.add('wall',trim,0,y/2,.102,.703,y,.398)
    cornice(jamb,.784,y,.121)
    jamb.box(shadow,-s*.317,base+h/2,.219,.106,h,.221)
    jamb.box(cream,-s*.259,base+h/2,-.351,.064,h,.184)
    jamb.box(0xc5a97a,-s*.324,base+h/2,-.351,.084,h,.179)
    b.box(trim,.882*s,6.171,.212,2.381,.216,.342,0,-s*.588)
    b.box(0x87a072,.882*s,6.298,.203,2.407,.052,.366,0,-s*.588)
  }
  b.add('wall',trim,0,y+.556,.042,3.659,1.138,.211)
  b.add('gable',trim,0,6.184,.024,3.693,1.233,.253)
  b.box(shadow,0,y,.086,2.263,.193,.219)
  b.box(cream,0,y+.022,-.336,2.323,.171,.164)
  b.box(shadow,0,y-.04,-.319,2.167,.075,.199)
}

function paired(b:Batch,inside:boolean){
  const w=1.913,h=2.161,frame=inside?0xd4a974:0xffeac5
  b.box(iron,0,h/2,.034,w,h,.086)
  fanlight(b.at(0,h,.068),w,inside)
  for(const s of sides){
    const x=s*w/4
    for(let i=0;i<6;i++){
      const y=h*(i+.5)/6
      if(inside){
        const hue=i===0?0x92c692:i===5?0x82a8bc:0xb4d6d3
        b.add('glass',hue,x,y,.086,w/2-.087,h/6-.038,.061)
        b.box(0x79634d,x,y,.13,.027,h/6,.031)
      }else b.add('window',i===0?0x2e5345:0x303747,x,y,.076,w/2-.082,h/6-.022,.078,0,0,i&&i<5?-.23:0)
      b.box(0x54433b,x,y-h/12,.156,w/2-.092,.038,.057)
    }
    b.box(frame,s*w/2,h/2,.115,.137,h+.073,.219)
  }
  b.box(frame,0,h/2,.115,.176,h+.147,.231)
  b.box(trim,0,0,.109,w+.314,.134,.396)
  b.box(shadow,0,-.062,.109,w+.283,.051,.356)
}

function scallops(b:Batch,w:number,n:number,y:number){
  const d=w/n
  b.box(trim,0,y-.153,.038,w,.303,.089)
  for(let j=0;j<n;j++){
    const x=d*(j+.5)-w/2
    b.add('fanlight',cream,x,y-.397,.092,d*.691,d*.749,1)
    if(j)b.box(trim,x-d/2,y-.363,.053,d*.303,.252,.086)
  }
}

function lower(b:Batch,s:number,block:Block){
  const x=halfNave*s
  // Side measurements are kept in church coordinates. The exterior
  // frame looks out of the nave. The wall itself sits just inside it.
  const west=s===-1
  const run=(a:number,c:number)=>{
    const width=c-a,centre=(c+a)/2
    const side=b.at(x,0,centre,s*pi/2)
    side.add('wall',cream,0,top/2-.081,-.16,width+.009,top+.161,.324)
    side.add('wall',0x90a06d,0,base/2-.078,.031,width+.01,base+.197,.076)
    side.box(trim,0,base+.047,.039,width+.012,.084,.117)
    side.add('wood',0xb58b62,0,base+.622,-.391,width,1.261,.154)
    side.box(0x739280,0,base+1.293,-.411,width,.135,.173)
    block(x-s*.126,centre,.344,width)
  }
  run(westStart,21.124)
  scallops(b.at(x,0,(westStart+21.124)/2,s*pi/2),21.124-westStart,4,top)
  for(let i=0;i<7;i++){
    const z=sideCentre(i),a=z-bay/2,c=z+bay/2
    const side=b.at(x,0,z,s*pi/2)
    if(west&&(i===1||i===4)){
      run(a,z-gap/2)
      run(z+gap/2,c)
      const lintel=base+3.394
      side.add('wall',cream,0,(top+lintel)/2,-.16,gap+.048,top-lintel,.324)
      sideDoor(side)
      for(const k of sides)block(x-s*.759,z+k*(gap/2+.034),1.272,.109)
    }else{
      run(a,c)
      paired(side.at(0,3.032,0),false)
      paired(side.at(0,3.032,-.324,pi),true)
    }
    scallops(side,bay,7,top)
    if(i===3){
      side.add('post',0xc4b78c,bay/2-.31,4,.117,.066,8.137,.066)
      side.add('post',trim,bay/2-.31,.577,.117,.099,1.216,.099)
    }
  }
  const ledge=b.at(x,0,mid,s*pi/2)
  cornice(ledge,length,top)
  ledge.box(trim,0,top-.619,.079,length,.066,.101)
  ledge.box(cream,s*.507,top+.563,-.092,length-1.014,.878,.201)
  ledge.box(trim,s*.507,top+.993,-.052,length-1.014,.131,.302)
  for(let i=0;i<=7;i++){
    const z=westStart-i*bay
    const post=b.at(x,0,z,s*pi/2)
    post.add('wall',trim,0,3.913,.037,.542,8.122,.278)
    post.box(trim,0,8.612,.021,.441,1.131,.223)
    post.add('gable',trim,0,9.317,.043,.467,.332,.245)
    post.box(cream,0,8.637,.131,.292,.996,.071)
  }
  const dx=west?rearWest:10.462
  const back=(dx+x)/2,w=Math.abs(dx-x)+.115
  b.add('wall',cream,back,4.051,westEnd,w,8.431,.346)
  b.box(trim,back,base*.5,westEnd-.143,w,base+.113,.151)
  block(back,westEnd,w,.354)
}

function highWall(b:Batch,s:number){
  const upper=b.at(s*5.512,0,0,s*pi/2)
  cornice(upper.at(-mid*s,0,0),length,13.842)
  for(let i=0;i<7;i++){
    const z=sideCentre(i)
    const row=upper.at(-s*z,0,0)
    scallops(row,bay,7,13.817)
    row.add('arch',0xeac998,0,11.272,.053,3.31,3.413,1.197)
    for(const k of sides){
      const x=k*.621
      row.add('window',0x485159,x,10.838,.067,1.092,1.712,.078)
      row.add('fanlight',0x485159,x,11.691,.123,1.092,1.092,1)
      row.add('arch',trim,x,11.691,.141,1.221,1.296,1.261)
      row.box(cream,x,10.917,.144,.059,1.867,.068)
      row.box(iron,x,11.274,.154,1.072,.051,.058)
      const light=b.at(s*5.134,base+8.486,z+k*.661,-s*pi/2)
      light.box(0x55424a,0,-.279,-.023,1.196,2.361,.074)
      light.add(k===s?'ruby':'sapphire',0xfff5e4,0,0,.033,1.044,2.919,1)
      light.add('arch',0xbe895b,0,.947,.034,1.218,1.217,.903)
      light.box(0xc19d6f,0,-1.47,.038,1.223,.089,.139)
    }
    row.box(trim,bay/2,11.919,.053,.318,3.922,.471)
    row.add('gable',trim,bay/2,14.109,.068,.385,.484,.427)
  }
  for(const z of [westStart,westEnd])b.box(trim,s*5.55,11.927,z,.47,3.93,.469)
  // The parapet and front towers hide the eaves at the square.
  // Return the roof behind the gable instead of slicing through its face.
  const end=westStart-1.088
  const roof=b.at(s*aisleX,9.144,(westEnd+end)/2)
  roof.add('roof',0xe9a472,0,0,0,6.262,.147,end-westEnd+.014,0,-s*.321)
  for(const z of [westEnd,end])b.add('ramp',cream,s*aisleX,9.131,z,5.933,2.047,.174,s<0?0:pi)
  b.add('ramp',cream,s*8.464,8.493,19.551,3.171,.848,5.9,pi/2)
  b.box(trim,s*8.464,8.556,19.549,5.942,.122,3.326,0,0,.262)
  b.box(cream,s*8.459,base+6.862,mid,6.129,.206,length-.128)
}

export function basilicaSides(b:Batch,block:Block){
  for(const s of sides){
    lower(b,s,block)
    highWall(b,s)
  }
  uberabaSteps(b,block)
}
