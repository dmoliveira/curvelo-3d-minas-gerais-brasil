import {random,type Batch} from './kit'
import {avenueRoofs} from './avenuePlan'
import {outline,profile} from './footprints'
import {frontage} from './placement'
import type {Ground} from './landmarks'

const ivory=0xfffcf3,stone=0xd2cec7,silver=0xb3b9b6,steel=0x777e82,carbon=0x30373a
const dark=0x152439,blue=0x214583,red=0xc22b34,cyan=0x009eaa,marine=0x104157,lime=0xabc64e
const sides=[-1,1]
type Block=(x:number,z:number,w:number,d:number)=>void

// One block, from the left display window to the right garage jamb.
// The apartments step back from the glass terrace. The upper south
// return continues above the low units toward the next cross wall.
const roof=avenueRoofs.find(r=>r[2]===-28526)!
const points=outline(roof)
const street=frontage(points[0].toArray(),points[4].toArray(),0)
const span=points[0].distanceTo(points[4])

function officeWindows(b:Batch,columns:number){
  for(let level=0;level<3;level++)for(const s of sides){
    const p=b.at(s*1.674,level*3.038+1.571,0)
    p.box(0x545b5a,0,0,.047,2.22,1.251,.164)
    p.add('window',0x627684,0,-.012,.143,2.09,1.137,.067)
    p.box(ivory,0,-.636,.139,2.295,.063,.293)
    for(let j=1;j<columns;j++)p.box(silver,(j/columns-.5)*2.13,0,.199,.059,1.177,.071)
  }
}

// The return seen when walking north from 510. Two ribbed faces
// meet at right angles around the taller white window bay. Follow the
// steps of -28526 and 9388 above the café, clear of its public room.
function southWing(b:Batch,distance:number){
  const side=Math.PI/2
  b.add('wall',0x959396,8.653,4.719,-6.296,6.862,9.511,7.286)
  b.add('wall',0xd7d1c5,10.667,-4.384,-6.417,2.76,8.908,7.452)
  b.add('wall',0xf5f3ec,8.502,1.612,-11.321,6.863,21.114,3.342)
  b.add('wall',0x8b8b8f,11.309,1.861,-14.709,8.773,21.683,3.961)
  b.add('wall',0xefece5,11.995,1.982,-16.821,7.648,21.99,3.324)
  b.add('wall',ivory,15.685,2.378,-19.236,3.236,22.777,5.174)
  b.add('wall',0xd5d3d1,8.452,-3.191,-22.343,8.496,11.606,11.777)
  if(distance>184)return
  const ribs=b.at(12.081,0,-6.296,side)
  const stair=b.at(11.935,0,-11.321,side)
  const rear=b.at(14.066,0,-12.729)
  const window=(bay:Batch,x:number,y:number,w:number,h:number,n:number)=>{
    bay.box(steel,x,y,.061,w+.106,h+.088,.164)
    bay.add('window',0x45596c,x,y,.174,w,h,.079)
    bay.box(stone,x,y-.5*h,.198,w+.182,.054,.177)
    if(distance<108)for(let j=1;j<n;j++)
      bay.box(silver,x+w*(j/n-.5),y,.229,.036,h,.04)
  }
  for(let j=-1;j<3;j++){
    const y=1.571+3.038*j
    window(stair,.378,y,1.525,1.154,4)
    window(stair,-.917,y+.139,.385,.512,2)
    window(rear,-.069,y,1.41,1.237,3)
    if(j<0)continue
    window(ribs,2.157,y,1.538,1.209,4)
    if(j<2)window(ribs,.266,y+.252,.464,.51,1)
  }
  if(distance>106)return
  for(let j=-14;j<=14;j++)ribs.box(0x938f8d,j*.25,4.731,.012,.022,9.437,.036)
  for(let j=-6;j<=6;j++)rear.box(0x838383,j*.234,1.897,.014,.025,21.555,.042)
}

// Independent of the street-detail threshold so the upper wing
// remains visible on the walk down the avenue, even in the far mesh.
export function santoRoof(b:Batch,ground:Ground,distance:number){
  const top=Math.max(ground(roof[0]/100,roof[1]/100)+profile(roof,true).height,
    ...points.map(p=>ground(p.x,p.y)+3.4))
  const roofline=b.at(street.east,top,street.south,street.yaw)
  roofline.add('wall',stone,-3.452,2.786,-9.542,9.921,5.761,11.364)
  roofline.add('wall',0xbdbab8,2.024,4.685,-8.433,7.942,9.484,12.896)
  southWing(roofline,distance)
  if(distance>184)return
  roofline.box(0x9f9a98,2.027,9.427,-8.436,8.05,.083,13.024)
  officeWindows(roofline.at(2.015,0,-1.985),4)
  for(let i=0;i<2;i++)for(let j=-1;j<=1;j++){
    const x=-4.835+j*2.168
    roofline.add('window',0x516373,x,1.378+i*2.618,-3.815,1.873,1.347,.154)
    roofline.box(ivory,x,.639+i*2.618,-3.717,2.08,.122,.33)
  }
  if(distance>84)return
  for(let j=-12;j<=12;j++)roofline.box(0xaea9a5,2.024+j*.312,4.687,-1.976,.011,9.393,.027)
}

function balcony(b:Batch,y:number,level:number,close:boolean){
  const rail=b.at(0,y,0)
  rail.add('wall',0xd3c9b9,0,0,.812,span+.116,.173,1.827)
  rail.box(steel,0,.022,1.694,span+.116,.098,.112)
  rail.box(silver,0,1.206,1.695,span+.089,.047,.071)
  if(level<2){
    const glass=level?0x32465a:0x202e37
    rail.add('window',glass,0,1.534,.208,span-.228,2.846,.176)
    rail.box(carbon,0,2.78,.324,span-.178,.128,.098)
    for(let j=-6;j<7;j++)rail.box(steel,j*span/14,1.487,.317,.051,2.814,.073)
  }
  for(let j=-7;j<=7;j++){
    const w=span/15,x=j*w
    if(level===1&&[3,4,-5].includes(j))rail.box(0xd0d5cd,x,.636,1.676,w-.012,1.122,.054)
    else rail.add('balcony',level===2?0x74a5af:0x273b5c,x,.64,1.684,w-.012,1.111,.049)
    if(close)rail.box(steel,x-w/2,.627,1.686,.029,1.152,.079)
    if(close&&j%2===1)rail.add('light',0xfcf2d7,x,-.097,1.041,.086,.037,.089)
  }
  for(const s of sides){
    const x=s*span/2
    rail.add('balcony',0x334967,x,.635,.85,.047,1.116,1.681)
    rail.box(steel,x,1.207,.877,.063,.057,1.639)
    if(level<2)rail.box(stone,x-s*.102,1.566,.217,.232,3.107,.738)
  }
  if(level)return
  // Typography only. The individual office banners on the first rail
  // are abbreviated, without personal names or contact information.
  const band=rail.at(0,.636,1.739)
  band.box(0x92648f,-9.216,0,0,1.325,1.098,.044)
  band.box(ivory,-6.907,0,0,3.283,1.098,.044)
  band.letters('ADVOCACIA',carbon,-6.948,.098,.031,2.595,.356)
  band.box(0x46597a,-5.91,-.367,.026,1.284,.353,.022)
  band.box(0xe7cba0,-3.227,0,0,2.896,1.098,.044)
  band.letters('ADVOCACIA',carbon,-3.228,-.202,.031,2.015,.302)
  band.box(ivory,3.075,0,0,4.24,1.098,.044)
  band.letters('DENTISTAS',0x516993,3.027,.183,.031,2.966,.523)
  band.letters('APARELHOS',0x486480,2.69,-.22,.031,2.231,.248)
}

function ribbon(b:Batch,y:number,close:boolean){
  const high=y-3.111,wall=b.at(0,3.066,0)
  // One band of glazing above the four ground-level openings.
  wall.add('window',0x344844,0,high/2,.208,span-.275,high,.164)
  for(const x of [-span/2+.115,-2.466,4.975,span/2-.097])
    wall.box(silver,x,high/2,.257,.193,high,.271)
  for(let j=0;j<7;j++)wall.box(0x707974,(j-3)*span/8,high/2,.316,.026,high,.034)
  if(!close)return
  for(let j=-3;j<=3;j++)wall.add('light',0xfff5e2,-6.161+j*.938,high-.653,.324,.492,.077,.024)
  // A painted planting motif in the upper bank windows.
  const rng=random(548)
  for(let i=0;i<25;i++){
    const x=-1.933+rng()*6.434
    const h=.567+rng()*(high-1.692)
    wall.add('blade',i%2?0x546752:0x526660,x,h/2+.898,.345,.224+rng()*.372,h,.047,0,rng()-.5)
  }
}

export function santoFront(b:Batch,edge:number,w:number,h:number,close:boolean){
  if(edge===0){
    const facade=b.at((span-w)/2,0,0)
    const top=h+.022,first=6.228
    ribbon(facade,first,close)
    for(let i=0;i<3;i++)balcony(facade,first+(top-first)*i/2,i,close)
    facade.box(0x828481,0,top+.138,.018,span,.258,.23)
    linens(b,w)
  }
  if(edge===1)cooperative(b,w)
  if(edge===2)lobby(b,w)
  if(edge===3)garage(b,w,close)
}

function linens(b:Batch,w:number){
  b.box(ivory,0,3.908,.471,w,1.654,1.079)
  b.box(blue,0,3.109,1.023,w,.129,.074)
  b.letters('REDE',red,-.564,4.256,1.021,1.294,.412)
  b.letters('ALBATROZ',blue,0,3.739,1.021,3.556,.781)
  for(const s of sides){
    const x=2.238*s
    b.box(steel,x,1.574,.089,.052,3.053,.101)
    b.box(silver,x,.262,.102,2.516,.298,.104)
    b.box(steel,x,.413,.159,2.532,.058,.076)
    b.box(steel,x,2.851,.125,2.488,.053,.071)
  }
  b.box(0x293439,3.565,2.974,.276,.296,.239,.062)
  b.letters('548',ivory,3.565,2.971,.313,.264,.207)
}

function cooperative(b:Batch,w:number){
  b.box(marine,0,3.509,.472,w,.973,.949)
  b.box(cyan,-2.981,3.507,.97,1.48,.973,.061)
  b.add('ramp',cyan,-2.018,3.507,.973,.463,.973,.064,0,Math.PI)
  b.letters('SICOOB',ivory,.211,3.621,.96,2.259,.581)
  b.letters('União Central',0xa0c9bd,.342,3.209,.96,1.926,.247)
  for(const [x,width] of [[-2.594,1.648],[1.523,2.938]])b.box(lime,x,1.06,.113,width,.054,.034)
  b.box(0xa9aaa7,-1.98,1.566,.122,.276,3.178,.26)
  b.box(marine,-1.639,1.452,.15,.302,2.913,.212)
  b.box(carbon,-.024,1.554,.138,.146,3.026,.142)
  b.box(0x405a65,2.288,1.528,.14,2.439,3.077,.133)
  b.add('ramp',marine,2.284,1.524,.226,2.437,3.074,.042,0,Math.PI)
  for(let i=0;i<6;i++)b.add('blade',i%2?0x6b9762:0x829884,2.339+i*.13,.753+i*.214,.279,.315,1.447,.06,0,-.53)
  b.box(0x238393,-3.643,3.566,1.318,.14,.787,.835)
}

function lobby(b:Batch,w:number){
  b.box(0xdfd9cd,0,2.939,.193,w+.197,.721,.414)
  b.letters('ED. SANTO ANTÔNIO',carbon,0,2.929,.415,1.769,.284)
  b.box(silver,0,2.52,.181,w,.118,.211)
  for(const s of sides)b.box(steel,s*(w/2-.172),1.312,.156,.063,2.433,.205)
  b.box(0x353c40,.731,1.362,.266,.118,.296,.076)
  b.box(silver,.731,1.328,.312,.086,.137,.026)
}

function garage(b:Batch,w:number,close:boolean){
  b.box(stone,0,1.458,.168,w+.073,3.648,.324)
  b.box(0x858580,0,1.349,.353,w-.215,2.88,.093)
  b.box(0x42433f,0,.078,.434,w-.207,.113,.134)
  if(close)for(let j=0;j<29;j++)b.box(0xbebcb4,0,.171+j*.092,.423,w-.238,.06,.075,0,0,.131)
  b.box(ivory,.213,1.605,.478,.373,.514,.057)
  b.letters('E',carbon,.207,1.619,.512,.134,.221)
  b.add('ring',red,.215,1.638,.517,.283,.283,.168)
  b.box(red,.213,1.638,.526,.294,.042,.029,0,.723)
}

function folded(b:Batch,c:number,w=.562){
  b.add('body',c,0,0,0,w,.182,.429)
  b.box(0xc9c4b7,.11,0,.216,.086,.152,.025)
}

function bedding(b:Batch,desk:Batch,block:Block,y:number){
  const colors=[0xe1cdb9,0xbc8261,0x64928c,0xd5a994,0x5c8c9f,0xd7d6cc]
  for(const s of sides){
    const x=s*2.352
    b.add('wood',0xa1805f,x,y+.176,-.664,2.436,.354,1.252)
    block(x,-.664,2.436,1.254)
    for(let j=0;j<3;j++)for(let i=0;i<3+j%2;i++){
      folded(b.at(x+(j-1)*.731,y+.44+i*.179,-.393),colors[(i+j+(s>0?2:0))%6],.694)
    }
    for(let i=0;i<2;i++){
      const x=s*3.083,z=-2.51-i*1.824
      const casework=b.at(x,y,z,-s*Math.PI/2)
      for(let k=0;k<5;k++){
        casework.add('wood',0xa78358,0,.094+k*.488,0,1.838,.072,.674)
        for(const u of [-.568,0,.568])folded(casework.at(u,.221+k*.488,.049),colors[(k+i)%6])
      }
      block(x,z,.687,1.838)
    }
  }
  const ladder=b.at(-2.43,y,-.926)
  for(const s of sides)ladder.add('wood',0xb39368,.385*s,1.069,0,.054,2.172,.08,0,0,-.152)
  for(let j=0;j<4;j++)ladder.add('wood',0xd0ab76,0,.615+j*.473,.068-j*.069,.784,.062,.065)
  desk.box(blue,0,1.931,-.92,6.829,1.751,.075)
  desk.box(red,0,1.234,-.867,6.862,.103,.093)
  desk.letters('REDE',ivory,0,2.374,-.854,.859,.344)
  desk.letters('ALBATROZ',ivory,0,1.889,-.854,2.675,.676)
  for(const s of sides){
    desk.add('wood',0xc29b70,2.239*s,1.639,-.631,1.552,.087,.641)
    for(const x of [-.362,.362])for(let i=0;i<3;i++)
      folded(desk.at(s*2.239+x,1.774+i*.182,-.609),colors[(i+(x<0?3:0))%6])
    desk.add('light',ivory,s*1.784,2.926,-.082,1.304,.067,.216)
    for(let i=0;i<3;i++)folded(desk.at(s*2.763,1.183+i*.19,.042),colors[5-i])
  }
  desk.box(ivory,0,.521,.379,6.747,.983,.093)
  desk.letters('ALBATROZ',blue,0,.471,.438,1.979,.432)
  // The mock bed faces the windows. Leave the aisle to the counter clear.
  const bed=b.at(1.688,y,-3.51)
  bed.add('wood',0x946f4b,0,.227,0,1.562,.448,2.143)
  bed.add('body',ivory,0,.549,0,1.609,.341,2.216)
  bed.add('body',0xb6b9ce,0,.631,.229,1.71,.26,1.776)
  for(const s of sides)bed.add('body',ivory,s*.394,.852,-.815,.704,.258,.458,0,0,.318)
  bed.add('body',0x537e84,0,.76,.717,1.736,.078,.594)
  for(let j=-3;j<=3;j++){
    const x=j*.217
    bed.box(0xffeccb,x,.803,.71,.149,.013,.149,Math.PI/4)
    bed.box(0xa56d54,x,.816,.71,.079,.014,.079,Math.PI/4)
  }
  for(const s of sides)bed.box(0xd9c5a7,0,.81,.716+s*.196,1.63,.013,.035)
  block(1.688,-3.51,1.735,2.219)
}

export function santoRoom(b:Batch,desk:Batch,block:Block,y:number,edge:number){
  if(edge===0)return bedding(b,desk,block,y)
  if(edge===2){
    desk.box(0xb2a995,0,.51,.308,1.284,.918,.062)
    b.box(marine,0,1.792,-4.953,1.312,.661,.061)
    b.letters('ED. SANTO ANTÔNIO',ivory,0,1.766,-4.907,1.19,.205)
    b.box(steel,.683,1.581,-2.216,.073,.981,.704)
    for(let i=1;i<=7;i++)b.box(ivory,.634,1.064+i*.119,-2.216,.045,.057,.561)
    return
  }
  desk.box(marine,0,.455,.325,6.863,.898,.08)
  desk.letters('SICOOB',ivory,0,.503,.384,1.632,.53)
  b.box(cyan,0,1.749,-5.765,6.648,1.801,.048)
  b.letters('União Central',ivory,0,1.93,-5.712,2.994,.517)
  for(const s of sides){
    desk.box(0x26353c,s*1.48,1.386,0,.576,.393,.038)
    desk.box(steel,s*1.48,1.202,0,.064,.319,.065)
    desk.box(lime,s*1.48,.192,.382,1.302,.083,.038)
  }
  for(let j=0;j<3;j++){
    const seat=b.at(2.402,y,-1.213-j*.947,-Math.PI/2)
    seat.add('body',marine,0,.483,0,.722,.199,.61)
    seat.add('body',marine,0,.817,-.293,.721,.557,.136)
    seat.add('post',steel,0,.254,0,.109,.518,.109)
    seat.add('post',steel,0,.028,0,.552,.058,.552)
  }
  block(2.402,-2.169,.789,2.704)
}
