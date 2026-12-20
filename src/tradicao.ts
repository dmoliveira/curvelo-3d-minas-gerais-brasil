import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {streetFrame,tradicao} from './placement'

const avenue=streetFrame(16932,0),angle=streetFrame(16932,1),lane=streetFrame(16932,2)
const cream=0xf4eedf,stone=0xa78676,plum=0x64443c,bronze=0x805649,maroon=0x874738
const paint=0xeac5a7,brown=0x342623,gold=0xe5a544,white=0xfff7e1,wood=0x623929
const pi=Math.PI,sides=[-1,1]
const edge=avenue.width/2,back=10.36
const [end,inset]=avenue.frame.local(...angle.frame.world(angle.width/2,0))
const turn=Math.tan((angle.frame.yaw-avenue.frame.yaw)/2)
const next=Math.tan((lane.frame.yaw-angle.frame.yaw)/2)
const level=(ground:Ground)=>ground(angle.frame.east,angle.frame.south)+tradicao.floor

// The floor is one clipped polygon, with a common level for two
// entrances. Approach the nearer street only once, even on the mitre.
export function diningThreshold(x:number,z:number){
  const [u,v]=avenue.frame.local(x,z)
  if(u< -edge||v< -back||lane.frame.local(x,z)[1]>0)return Infinity
  return Math.max(v,angle.frame.local(x,z)[1])
}

function badge(b:Batch){
  b.add('disk',gold,0,0,0,.647,.647,1)
  for(const i of [-1,0,1])b.box(brown,-.087+.046*i,.112,.008,.017,.151,.006)
  b.box(brown,-.087,.032,.008,.112,.029,.006)
  b.box(brown,-.087,-.077,.008,.027,.233,.006)
  b.add('ball',brown,.081,.108,.017,.118,.196,.032)
  b.box(brown,.081,-.092,.008,.026,.215,.006)
}

function lights(b:Batch,w:number,h:number,wooden=false){
  b.box(wooden?wood:stone,0,0,.108,w+.163,h+.181,.195)
  b.add('glass',wooden?0x5b5150:0x495458,0,0,.217,w,h,.064)
  const n=wooden?3:4
  for(let i=1;i<n;i++)b.box(wooden?wood:0x92a1a6,w*(i/n-.5),0,.258,.041,h,.033)
  if(wooden){
    b.box(wood,0,.113,.279,w,.087,.039)
    for(let j=0;j<10;j++)b.box(0x81604c,0,-h/2+.041+j*h*.047,.274,w,.032,.033,0,0,.199)
  }
  b.box(0xccbbaa,0,-h/2-.081,.199,w+.207,.077,.334)
}

// The lower cornices, canopy, flower tray and upper parapet turn on
// the same two bisectors. This avoids gaps on the short diagonal.
function corner(b:Batch,i:number,h:number,close:boolean){
  const w=[avenue.width,angle.width,lane.width][i]
  const a=i===0?0:i===1?turn:next,d=i===0?turn:i===1?next:0
  const band=(color:number,y:number,height:number,z:number,depth:number,length=w)=>{
    const reach=z+depth/2,anchor=i===0?w/2-length/2:-w/2+length/2
    b.box(color,anchor+(d-a)*reach/2,y,z,length+(a+d)*reach+.008,height,depth)
  }
  band(cream,4.038,.193,.719,1.678,i===2?14.782:w)
  band(bronze,4.103,.122,1.528,.085,i===2?14.791:w)
  band(brown,3.388,.954,.154,.293,i===2?9.356:w)
  band(stone,2.906,.058,.175,.313,i===2?9.373:w)
  band(plum,7.736,.157,.144,.484)
  band(cream,7.869,.102,.113,.501)
  band(plum,h-.594,.149,.131,.526)
  band(cream,h-.463,.118,.108,.493)
  band(0x977369,h-.122,.533,.053,.303)
  band(0x765447,h+.166,.091,.064,.362)
  for(const y of [4.429,4.59])band(stone,y,.053,.097,.169,i===2?11.69:w)
  if(i===1){
    b.letters('RESTAURANTE',white,-.297,3.587,.332,2.413,.303)
    b.letters('TRADIÇÃO',white,-.297,3.197,.332,1.976,.341)
    badge(b.at(1.313,3.384,.343))
    lights(b.at(0,5.949,0),w-.508,1.695)
    for(const s of sides)for(let j=0;j<6;j++)b.box(bronze,s*1.494,5.17+j*.326,.209,.368,.287,.246)
    // The upper diagonal is blind. Brown outlines rise above the eaves.
    for(const s of sides)b.box(0x917467,s*(w*.5-.062),h+.037,.055,.218,.898,.384)
  }else{
    const x=i===0?0:-w/2+4.586
    b.letters('RESTAURANTE TRADIÇÃO',white,x-.179,3.42,.331,i===0?5.693:8.067,.508)
    badge(b.at(x+(i===0?2.997:4.317),3.397,.339))
  }
  const length=i===1?w:i===0?2.399:1.497
  band(0xd5b793,4.816,.302,.291,.839,length)
  band(0x694d37,4.98,.087,.32,.899,length)
  if(!close)return
  const start=i===0?w/2-length:-w/2
  for(let j=0;j<length*5;j++){
    const pot=b.at(start+.071+j*.198,5.013,.527,j*.781)
    pot.add('ball',j%3===1?0x4f7034:0x6c8140,0,.065,0,.213,.128+.089*Math.sin(j*8),.191)
    if(j%4===2)pot.add('ball',0xdb7261,0,.137,.069,.103,.087,.103)
  }
}

function diningTable(b:Batch){
  b.add('wood',wood,0,.777,0,1.131,.072,.904)
  for(const s of sides){
    for(const d of sides)b.box(wood,.467*s,.377,.357*d,.068,.778,.076)
    const chair=b.at(0,0,.719*s,s>0?0:pi)
    for(const d of sides){
      chair.box(brown,.203*d,.234,-.171,.056,.477,.056)
      chair.box(brown,.203*d,.463,.172,.056,.957,.059)
    }
    chair.box(maroon,0,.462,0,.496,.093,.438)
    chair.add('body',0x9f4631,0,.788,.193,.453,.376,.068,0,0,.103)
    const plate=b.at(.129*s,.819,.237*s)
    plate.add('post',cream,0,.006,0,.342,.024,.342)
    plate.add('post',white,0,.021,0,.291,.011,.291)
    plate.add('glass',0x8f9d95,.296,.075,0,.074,.123,.084)
  }
  b.add('body',cream,0,.911,0,.178,.172,.112)
}

function ramp(b:Batch,ground:Ground,i:number,width:number){
  const {frame:f}=(i===0?avenue:angle)
  const delta=ground(...f.world(0,.846))-level(ground)
  const tilt=Math.atan2(-delta,.846)
  b.box(0x433c36,0,delta/2-.031,.411,width,.063,Math.hypot(.885,delta),0,0,tilt)
  for(const s of sides)b.box(0x252724,s*(width/2-.029),delta/2,.417,.036,.041,Math.hypot(.862,delta),0,0,tilt)
}

export function diningRoom(batch:Batch,walls:Walls,ground:Ground,roof:number,close:boolean){
  const y=level(ground),h=roof-y,f=avenue.frame
  const b=batch.at(f.east,y,f.south,f.yaw)
  const block=(u:number,v:number,w:number,d:number)=>walls.add(...f.world(u,v),w,d,f.yaw)
  const height=3.181
  // Fill the clipped corner with a triangular prism. The long part
  // of the room runs behind the poster windows on the side street.
  b.add('marble',0xe9d6b4,0,-.217,-back/2,edge*2,.434,back+.047)
  b.add('marble',0xe9d6b4,(end+edge)/2,-.217,(inset-back)/2,end-edge,.434,back+inset)
  b.add('ramp',0xe9d6b4,(end+edge)/2,-.217,inset/2,end-edge,-inset,.434,pi,0,-pi/2)
  b.box(cream,0,height,-back/2,edge*2,.124,back)
  b.box(cream,(end+edge)/2,height,(inset-back)/2,end-edge,.124,back+inset)
  b.add('ramp',cream,(end+edge)/2,height,inset/2,end-edge,-inset,.124,pi,0,-pi/2)
  b.add('wall',0xf0d5b4,-edge+.076,1.627,-back/2,.159,3.39,back)
  block(-edge+.076,-back/2,.162,back)
  b.add('wall',cream,.976,1.589,-back,8.47,3.478,.203)
  block(.976,-back,8.47,.203)
  b.add('wood',wood,.911,.556,-back+.109,8.21,1.202,.087)
  for(const s of sides){
    const wall=s<0?b.at(-edge+.161,0,-5.196,pi/2):
      b.at(end-.145,0,-6.443,-pi/2+.028)
    const w=s<0?10.342:7.749
    wall.add('wood',0x89513b,0,.442,0,w,.884,.126)
    wall.box(wood,0,.91,.044,w,.061,.122)
    for(let j=-1;j<=1;j++){
      const panel=wall.at(j*2.172,1.941,.024)
      panel.box(wood,0,0,0,1.579,1.172,.087)
      panel.box(0xffe4b7,0,0,.049,1.437,1.029,.034)
      panel.add('disk',0xcb6732,j*.28,.183,.074,.303,.303,1)
      panel.add('gable',0x7a9179,-.201,-.137,.086,.979,.498,.016)
      panel.add('gable',0x435c4f,.221,-.261,.099,.926,.342,.021)
      panel.box(0xb58545,0,-.411,.103,1.393,.146,.023)
    }
  }
  for(let j=0;j<4;j++){
    const tile=b.at(-1.996+j*1.91,2.021,-back+.135)
    tile.box(wood,0,0,0,1.556,.99,.143)
    tile.box(0xc5b49b,0,0,.077,1.405,.84,.047)
    tile.add('disk',0xeaa34f,.331,.129,.104,.258,.258,1)
    for(let k=0;k<3;k++)tile.add('gable',k%2?0x536449:0x617559,-.368+.295*k,-.17,.113+.01*k,.653,.371,.022)
  }
  for(const x of [-1.7,1.188,3.697])for(const z of [-1.874,-5.264,-8.613])
    if(x<3||z< -2)b.add('light',0xffe8b4,x,height-.084,z,.61,.046,.306)
  for(const [x,z,r] of [[-1.953,-1.649,0],[-1.965,-4.258,0],[-1.881,-7.421,0],
    [3.876,-4.881,0],[3.846,-7.879,0],[.874,-8.424,pi/2]]){
    diningTable(b.at(x,0,z,r))
    walls.add(...f.world(x,z),1.173,1.965,f.yaw+r)
  }
  const counter=b.at(.627,0,-5.883)
  counter.add('wood',0x703c25,0,.521,0,2.881,1.062,1.037)
  counter.add('marble',0xe3bd94,0,1.081,0,3.019,.103,1.163)
  counter.letters('Buffet',white,0,.646,.532,1.77,.41)
  block(.627,-5.883,3.019,1.163)
  for(let i=-2;i<=2;i++){
    const tray=counter.at(i*.547,1.148,0)
    tray.box(0x9c9d94,0,0,0,.489,.077,.798)
    tray.add('body',[0x824b29,0xf7eac7,0x728639,0x844228,0xdd973e][i+2],0,.047,0,.408,.071,.709)
  }
  for(const s of sides)counter.box(0x6c7370,s*1.425,1.457,-.38,.054,.759,.067)
  counter.add('balcony',0xb8d6ca,0,1.817,-.014,2.988,.062,1.087,0,0,.207)
  counter.add('light',0xffd8ab,0,1.863,.024,2.882,.071,.117)
  for(const i of [0,1]){
    const {frame:p,width:w}=i===0?avenue:angle
    const side=batch.at(p.east,y,p.south,p.yaw)
    const opening=i===0?3.131:tradicao.width
    side.box(cream,0,(height+h)/2,-.064,w+.078,h-height,.221)
    for(const s of sides){
      const length=(w-opening)/2,x=s*(w+opening)/4
      side.box(paint,x,2.235,-.014,length+.043,1.969,.351)
      side.add('wall',maroon,x,.416,-.014,length+.051,1.69,.359)
      side.box(0x663e32,x,-.061,.042,length+.069,.253,.311)
      side.box(wood,s*opening/2,1.617,-.047,.063,3.246,.401)
      walls.add(...p.world(x,0),length,.343,p.yaw)
    }
    corner(side,i,h,close)
    ramp(side,ground,i,i===0?2.984:.954)
  }
  // Stack the red outdoor chairs against the pier, clear of both ramps.
  for(let j=0;j<2;j++){
    const x=2.02+j*.593,chair=b.at(x,ground(...f.world(x,.493))-y,.493,.12-.3*j)
    for(let n=0;n<3+j*3;n++){
      const seat=chair.at(0,n*.066,-.016*n)
      seat.add('body',0xbf3421,0,.419,0,.524,.065,.497)
      seat.add('body',0xcc3725,0,.725,-.203,.476,.49,.047,0,0,-.104)
      for(const s of sides)for(const d of sides)
        seat.box(0xbb3422,s*.22,.215,d*.211,.036,.429,.045,0,.093*s,.105*d)
    }
    block(x,.493,.519,.551)
  }
  b.box(0x21563b,0,.015,-.38,3.096,.022,.801)
  b.box(0x493432,-.118,3.657,1.537,4.88,.583,.088)
  b.letters('RESTAURANTE TRADIÇÃO',white,-.118,3.652,1.597,4.645,.402)
  lights(b.at(-2.326,6.012,0),.774,.749,true)
  b.add('post',0x36342f,-1.111,6.963,.412,.277,.791,.277,0,0,pi/2)
  lights(b.at(1.874,5.861,0),2.23,1.582)
  for(const x of [-1.56,1.661])lights(b.at(x,9.447,0),1.698,1.433,true)
}

export function restaurantReturn(wall:Batch,height:number,ground:Ground,close:boolean){
  const start=-lane.width/2
  const lift=level(ground)-wall.transform.elements[13],h=height-lift
  const b=wall.at(0,lift,0)
  b.box(cream,0,(4+h)/2,.028,lane.width,h-4,.075)
  corner(b,2,h,close)
  const face=b.at(start,0,0)
  face.add('wall',paint,4.638,2.067,.073,9.27,1.684,.178)
  face.add('wall',maroon,4.638,.433,.073,9.27,1.635,.187)
  face.box(bronze,4.643,-.084,.118,9.315,.219,.203)
  for(const x of [3.111,7.565]){
    const win=face.at(x,1.421,.231)
    win.box(stone,0,0,0,2.955,2.892,.116)
    win.add('glass',0x343b3b,0,.036,.067,2.787,2.736,.044)
    win.letters('RESTAURANTE',cream,0,.788,.097,2.654,.228)
    win.letters('TRADIÇÃO',cream,0,.479,.098,1.697,.237)
    for(const s of sides){
      const panel=win.at(s*.697,-.616,.116)
      panel.box(s===1?0xe4be83:0xe2a866,0,0,0,1.372,1.55,.044)
      panel.add('disk',white,0,-.064,.031,1.239,1.206,1)
      for(let j=0;j<9;j++){
        const a=j*2.4,r=Math.sqrt(j)*.123
        panel.add('disk',[0x68813b,0xe4a247,0x88432a,0xb55b36][(j+(s+1))%4],
          r*Math.cos(a),r*Math.sin(a)-.071,.035+j*.001,.301,j%3?.298:.383,1)
      }
    }
    win.box(0xeac98f,0,.198,.141,2.81,.047,.039)
  }
  lights(face.at(.985,5.992,0),1.381,1.589)
  lights(face.at(3.63,5.996,0),1.93,1.467,true)
  for(const x of [5.824,7.524,18.896])lights(face.at(x,6.258,0),.842,.636,true)
  for(const x of [10.854,13.91])lights(face.at(x,5.988,0),1.627,1.36,true)
  for(const [x,w] of [[1.084,.871],[2.631,.841],[4.289,1.385],[6.321,1.738],[9.391,1.514],
    [12.771,1.522],[15.587,.842],[18.213,1.448]])lights(face.at(x,9.436,0),w,w<1?.846:1.369,true)
  for(let j=0;j<3;j++)face.box(0x987e72,16.446+j*.39,4.948,.209,.243,3.862,.296)
}
