import {pi,type Batch} from './kit'
import {apseZ,base,entranceSteps,front,halfNave,portals,roseHeight,towerX,turret} from './basilicaPlan'
import {cream,trim,shadow,pale,iron,wood,sides,cornice,fanlight,leaves,shutter} from './geraldoDetails'
import {roseTrim} from './rose'

type Block=(x:number,z:number,w:number,d:number)=>void
const ivory=0xfceac1,lip=0x91a576,gold=0xdeaf62,bronze=0x96704e
const shoulder=6.958,towerWidth=2.443

// Ironwork at the tips of both small spires and on the campanile.
export function finial(b:Batch){
  b.add('post',shadow,0,.091,0,.268,.182,.268)
  for(const [y,d] of [[.132,.432],[.297,.283],[.552,.326]])b.add('ball',trim,0,y,0,d,d*.798,d)
  b.add('post',iron,0,1.031,0,.053,1.065,.053)
  b.add('ring',iron,0,1.165,0,.414,.414,.471)
  for(let j=0;j<4;j++){
    const a=j*pi/4,arm=j%2?.624:.868
    b.box(iron,0,1.166,0,arm,.043,.042,0,a)
    for(const s of sides)b.add('blade',iron,s*arm*.5*Math.cos(a),1.166+s*arm*.5*Math.sin(a),0,.145,.081,.077,0,a)
  }
}

function pinnacles(b:Batch){
  const stages=[
    [12.152,2.481,.159,shadow],[12.303,2.752,.177,trim],
    [12.589,2.566,.414,lip],[14.046,2.496,2.563,cream],
    [15.349,2.609,.141,shadow],[15.468,2.738,.124,trim],
    [15.563,2.785,.076,lip],[16.809,2.339,2.422,cream],
    [17.694,2.409,.292,trim],[17.931,2.554,.193,trim],
    [18.106,2.742,.188,shadow],[18.212,2.879,.079,lip]
  ]
  for(const [y,d,h,c] of stages)b.add('octagon',c,0,y,0,d,h,d)
  for(let j=0;j<8;j++){
    const facet=b.at(0,0,0,j*pi/4).at(0,0,1.079)
    shutter(facet.at(0,15.684,-.034),.347,1.554)
    facet.box(trim,0,17.939,.018,.914,.424,.186)
    facet.add('arch',pale,0,17.236,.058,.608,.628,1.991)
    // Small trefoil heads above the eight louvres.
    for(const k of [-1,0,1]){
      const y=k?17.453:17.613
      facet.add('fanlight',cream,k*.202,y,.114,.311,.288,1)
      facet.box(cream,k*.202,y-.072,.096,.301,.158,.033)
    }
    facet.box(lip,.421,15.738,.023,.172,.341,.093)
  }
  b.add('spire',ivory,0,20.957,0,2.684,5.454,2.684,pi/8)
  finial(b.at(0,23.594,0))
}

function tower(b:Batch,small=false){
  const w=small?turret.size:towerWidth,h=small?7.963:12.193
  b.add('wall',cream,0,h/2-.074,0,w,h+.148,w)
  for(const [y,d,height,c] of [[.559,.131,1.197,trim],[1.137,.198,.145,lip],
    [shoulder-.097,.194,.162,shadow],[shoulder,.338,.124,trim],[shoulder+.076,.356,.049,lip]])
    b.box(c,0,y,0,w+d,height,w+d)
  for(let j=0;j<4;j++){
    if(!small&&j!==0)continue
    const face=b.at(0,0,0,j*pi/2).at(0,0,w/2)
    shutter(face.at(0,3.413,0),small?.496:.361,1.657,false)
    face.box(pale,0,5.113,.086,small?.706:.559,.091,.172)
    if(!j&&!small){
      face.box(iron,0,2.188,.054,.479,.249,.053)
      for(let n=0;n<3;n++)face.box(0xa6916b,0,2.228-n*.053,.091,.311,.012,.009)
    }
    for(const k of sides){
      const x=k*(w/2-.12)
      face.box(trim,x,4.019,.031,.369,5.872,.124)
      for(let i=0;i<7;i++)face.box(trim,x-k*.264,1.737+i*.798,.024,.267,.386,.104)
      if(small)continue
      face.box(trim,k*(w/2-.228),9.593,.032,.629,5.214,.121)
      face.add('pyramid',lip,k*(w/2-.155),12.425,w*-.085,.493,.572,.487)
    }
    if(small)continue
    shutter(face.at(0,8.446,0),.365,1.422)
    face.box(trim,0,11.908,.031,1.349,.516,.107)
    for(let k=-1;k<=1;k++)face.add('fanlight',cream,k*.473,11.549,.094,.347,.504,1)
    for(const k of sides)face.box(trim,k*.236,11.492,.036,.136,.363,.123)
    cornice(face,w+.131,12.134)
  }
  if(!small){pinnacles(b);return}
  b.box(trim,0,h,0,w+.122,.147,w+.122)
  b.add('pyramid',ivory,0,h+1.568,0,w,3.106,w)
  b.add('post',shadow,0,11.207,0,.079,.462,.079)
  b.add('ball',gold,0,11.162,0,.181,.176,.181)
}

function saint(b:Batch){
  b.add('marble',ivory,0,-.041,0,.692,.141,.311)
  b.add('habit',bronze,0,0,.026,.621,.621,.621)
  b.add('ball',0x8d5f3d,0,1.093,.031,.193,.239,.187)
  b.add('ball',0x493526,0,1.168,.011,.198,.113,.176)
  b.add('ring',gold,0,1.143,-.063,.316,.316,.401)
  for(const k of sides){
    b.add('ball',bronze,.137*k,.814,.072,.143,.386,.137,0,k*.237)
    b.add('ball',0xb98751,.071*k,.759,.152,.077,.103,.091)
  }
  const crucifix=b.at(.058,.822,.197)
  crucifix.add('brass',gold,0,.042,0,.027,.427,.028,0,-.35)
  crucifix.add('brass',gold,.043,.157,0,.224,.028,.028,0,-.35)
}

// The western and eastern doors are smaller. All three have two
// arched panes meeting under a circular light, with both leaves folded.
function entrance(b:Batch,w:number,y:number,main:boolean){
  const height=y-base,r=w/2
  leaves(b.at(0,base,.19),w,height)
  fanlight(b.at(0,y+.085,.258),w+.023)
  fanlight(b.at(0,y+.085,-.543,pi),w+.023,true)
  for(const [d,c,z] of [[1.416,shadow,.201],[1.358,cream,.247],[1.227,shadow,.259],[1.173,cream,.264]])
    b.add('arch',c,0,y+.071,z,w*d,w*d,2.068)
  b.box(wood,0,y+.012,-.228,w+.227,.129,.766)
  b.box(pale,0,y+.042,-.563,w+.463,.148,.068)
  for(const k of sides){
    b.box(cream,k*(r+.102),base+height/2,-.096,.249,height+.02,.811)
    b.box(wood,k*(r+.035),base+height/2,-.176,.083,height,.763)
    b.box(pale,k*(r+.128),base+height/2,-.544,.279,height,.124)
    const stem=b.at(k*(r+(main?.972:.911)),0,0)
    stem.add('wall',trim,0,(shoulder+base)/2,.112,main?.813:.734,shoulder-base,.389)
    cornice(stem,main?1.123:1.039,shoulder,.21)
    cornice(stem,.931,base+.113,.115)
    for(let j=0;j<2;j++){
      const x=k*(r+.174+j*.212)
      const post=b.at(x,base,.342-.043*j)
      post.add('post',ivory,0,height/2,0,.172,height,.172)
      for(const offset of [.071,.18,height-.196,height-.092]){
        post.add('post',trim,0,offset,0,.243,.103,.243)
        post.add('post',shadow,0,offset-.05,0,.256,.027,.256)
      }
    }
  }
  b.box(shadow,0,y-.056,.228,main?5.48:4.966,.071,.419)
  b.box(lip,0,y+.027,.255,main?5.61:5.144,.086,.48)
}

function porch(b:Batch,main:boolean){
  const w=main?5.328:5.174,h=main?2.63:2.763
  const y=shoulder+h/2
  b.add('gable',trim,0,y,.078,w,h,.426)
  for(const k of sides){
    const tilt=Math.atan2(h,w/2),length=Math.hypot(w/2,h)
    b.box(trim,k*w/4,y,.071,length+.187,.207,.667,0,-k*tilt)
    b.box(lip,k*w/4,y+.126,.072,length+.216,.064,.697,0,-k*tilt)
    if(!main){
      b.box(cream,k*w/4,y-.332,.264,length-.277,.481,.127,0,-k*tilt)
      b.box(trim,k*w/4,y-.593,.291,length-.426,.127,.104,0,-k*tilt)
      b.box(trim,k*(w/2-.236),7.44,.043,.379,.562,.435)
    }
  }
  const end=main?2:1
  for(let j=-end;j<=end;j++){
    const x=main?j*.771:j*.921
    const sill=(main?6.935:6.691)-(j?.375:0)
    const head=(main?8.413:8.091)-Math.abs(j)*(main?.711:.772)
    const d=main?(j?.484:.814):.811,shade=main&&!j?iron:cream
    b.box(shade,x,(sill+head)/2,.276,d,head-sill,.069)
    b.add('fanlight',shade,x,head,.311,d,d,1)
    b.add('arch',main&&!j?ivory:shadow,x,head,.336,d+.14,d+.14,1.163)
  }
  if(main){
    for(const k of sides){
      b.add('post',ivory,.383*k,7.665,.356,.103,1.49,.127)
      b.box(cream,.383*k,8.411,.355,.174,.111,.167)
      b.box(cream,.383*k,7.062,.355,.183,.266,.173)
    }
    saint(b.at(0,7.054,.463))
    b.box(cream,0,6.918,.382,1.149,.171,.333)
  }
  const crown=b.at(0,shoulder+h+.37,.294)
  crown.add('brass',gold,0,0,0,.103,.534,.117)
  crown.add('brass',gold,0,.061,0,.397,.104,.118)
  crown.add('ring',ivory,0,.065,0,.265,.267,1.052)
}

function centre(b:Batch){
  roseTrim(b)
  const face=b.at(0,0,21.138)
  b.add('gable',cream,0,15.785,(21.113+apseZ)/2,11.223,3.57,21.113-apseZ)
  face.add('wall',cream,0,10.554,-.086,10.363,7.146,.138)
  for(let j=-9;j<=9;j++){
    const y=17.487-Math.abs(j)*.338
    face.box(trim,j*.539,y-.331,.062,.552,.701,.228)
  }
  for(const k of sides){
    // Keep the terracotta roof behind the stepped parapet.
    b.add('roof',0xe8a674,k*2.808,15.781,(20.82+apseZ)/2,6.719,.162,20.828-apseZ,0,-k*.567)
    face.box(trim,k*2.766,15.816,-.056,6.692,.196,.479,0,-k*.567)
    face.box(lip,k*2.766,15.936,-.041,6.732,.057,.504,0,-k*.567)
    face.box(shadow,k*3.456,roseHeight+.036,.125,1.682,.153,.244)
    face.box(trim,k*3.456,roseHeight+.173,.165,1.633,.17,.3)
    face.box(cream,k*2.806,9.437,.008,.123,4.909,.127)
  }
  for(const [w,c,z] of [[5.936,trim,.203],[5.637,shadow,.23],[5.519,trim,.237]])
    face.add('arch',c,0,roseHeight,z,w,w,2.001)
  for(let i=0;i<24;i++){
    const a=i*pi/12
    face.add('gable',ivory,1.997*Math.sin(a),roseHeight+1.997*Math.cos(a),.358,.395,.169,.049,0,-a)
  }
  face.add('ring',trim,0,roseHeight,.246,4.482,4.482,2.06)
  face.add('ring',shadow,0,roseHeight,.253,3.833,3.833,2.12)
  for(const [y,w,h] of [[18.521,.163,1.818],[18.854,1.128,.159]]){
    face.box(shadow,0,y,0,w+.044,h+.044,.23)
    face.add('glass',0x94a173,0,y,.129,w-.021,h-.021,.03)
  }
  face.box(trim,0,17.679,.026,.373,.298,.332)
}

function steps(b:Batch,block:Block){
  const {count,run,returnX}=entranceSteps
  const tread=run/count,rise=base/count
  for(let i=0;i<count;i++){
    const d=tread*(i+1),right=returnX+d,x=(right-halfNave)/2
    const y=base-i*rise,z=front+d/2
    const width=right+halfNave
    b.add('marble',0x96867e,x,y-rise/2-.019,z-.097,width,rise+.048,d+.204)
    b.add('marble',0xc9bcb0,x,y-.02,z-.087,width+.041,.041,d+.211)
    for(let j=-10;j<=10;j++)b.box(0x847975,x+j*1.022+(i%2)*.312,y-.066,front+d+.006,.007,.079,.007)
  }
  block(-halfNave,front+run*.426,.051,run*.855)
}

export function basilica(b:Batch,block:Block){
  centre(b)
  for(const s of sides)tower(b.at(s*towerX,0,20.237))
  for(const {x,width,gap,lintel} of portals){
    const main=x===0,face=b.at(x,0,21.244)
    const top=main?shoulder:8.167
    for(const k of sides){
      const jamb=face.at(k*(width+gap)/4,0,0)
      jamb.add('wall',main?cream:trim,0,top/2-.021,-.086,(width-gap)/2,top+.042,.193)
      jamb.box(trim,0,base/2,-.041,(width-gap)/2,base,.146)
    }
    face.add('wall',main?cream:trim,0,(top+lintel)/2,-.086,gap+.023,top-lintel,.193)
    const band=main?5.273:5.017
    face.add('wall',trim,0,(shoulder+lintel)/2,.039,band,shoulder-lintel,.116)
    face.box(trim,0,shoulder-.196,.073,band,.56,.177)
    if(!main){
      face.add('gable',cream,0,8.913,-.174,3.127,1.527,.313)
      for(const k of sides){
        face.box(trim,k*2.382,8.048,-.186,.363,.619,.449)
        face.add('pyramid',ivory,k*2.382,8.658,-.186,.326,.632,.326)
      }
    }
    cornice(face,width,shoulder,-.133)
    entrance(face,gap,lintel,main)
    porch(face,main)
  }
  tower(b.at(turret.x,0,turret.z),true)
  block(turret.x,turret.z,turret.size+.046,turret.size+.061)
  steps(b,block)
}
