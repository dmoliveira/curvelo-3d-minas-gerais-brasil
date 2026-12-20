import {Matrix4} from 'three'
import {pi,type Batch} from './kit'
import {apseZ,base,bay,westEnd} from './basilicaPlan'
import {sides,wood} from './geraldoDetails'

const ivory=0xfff5df,light=0xfff8ef,gold=0xdca754,red=0xb56e55,cloud=0xd2deec
const ochre=0xd6a06d,green=0x88b295,dark=0x30242c,slate=0x586070,teal=0x467b74

function figure(b:Batch,h:number,robe:number,stone=false){
  const s=h/1.912,skin=stone?ivory:0xd69164
  b.transform.multiply(new Matrix4().makeScale(s,s,s))
  b.add('habit',robe,0,0,0,1,1,1)
  b.add('ball',skin,0,1.746,.021,.232,.294,.241)
  b.add('ball',stone?cloud:dark,0,1.834,-.009,.254,.173,.239)
  b.add('ball',skin,0,1.733,.137,.032,.067,.046)
  for(const k of sides){
    b.add('ball',stone?0xc6bfb7:dark,k*.047,1.776,.13,.035,.009,.018,0,k*.252)
    b.add('ball',robe,k*.219,1.391,0,.167,.411,.18,0,.263*k)
    b.add('ball',robe,k*.193,1.247,.156,.165,.21,.311,-k*.644)
    b.add('ball',skin,k*.066,1.293+.068*k,.267,.141,.089,.079,0,k*.184)
    b.add('ball',stone?ivory:wood,k*.097,.044,.141,.148,.077,.183)
  }
  b.add('ring',stone?cloud:ochre,0,1.07,0,.396,.278,.774,0,0,pi/2)
  if(stone)return
  const cross=b.at(.062,1.389,.282)
  cross.box(wood,0,0,0,.034,.592,.046,0,-.339)
  cross.box(gold,.051,.144,0,.316,.033,.045,0,-.339)
}

function angel(b:Batch,s:number){
  const sculpture=b.at(0,0,0,-s*.676)
  figure(sculpture.at(0,0,0),1.12,ivory,true)
  for(const k of sides){
    for(let i=0;i<6;i++)sculpture.add('ball',i%2?cloud:ivory,k*(.122+i*.027),.807-.063*i,-.092,
      .137,.539,.127,0,k*(-.451+.059*i),-.284)
  }
  const stem=b.at(-s*.196,0,.202)
  stem.add('brass',gold,0,.896,0,.032,1.761,.033)
  for(const k of [-1,0,1]){
    stem.add('brass',gold,k*.104,1.581,0,.029,.338,.029,0,-k*.652)
    stem.add('gilding',gold,k*.196,1.733,0,.084,.071,.086)
    stem.add('flame',0xffc063,k*.196,1.804,0,.056,.099,.055)
  }
}

function lantern(b:Batch){
  b.add('marble',light,0,.05,0,1.432,.162,1.214)
  b.add('marble',ivory,0,1.1,-.432,1.253,2.134,.217)
  b.add('marble',slate,0,.841,-.312,.918,1.507,.044)
  b.add('fanlight',slate,0,1.598,-.281,.918,.941,1)
  b.add('arch',light,0,1.597,.353,1.163,1.168,1.724)
  b.add('ring',cloud,0,1.526,-.039,.346,.198,.436,0,0,1.12)
  b.add('ring',0xbae8ff,0,1.693,.061,.374,.182,.484)
  figure(b.at(0,.102,.142),1.458,0x232136)
  for(const k of sides){
    for(const [y,h,d,col] of [[.181,.331,.202,light],[.92,1.284,.113,gold],[1.533,.133,.184,light],[1.607,.067,.218,gold]])
      b.add('marblePost',col,k*.512,y,.353,d,h,d)
    b.box(ivory,k*.53,1.855,.312,.187,.446,.128)
    b.add('post',ivory,k*.528,2.438,.287,.078,.637,.077)
    b.add('blade',gold,k*.528,2.791,.287,.112,.207,.117)
  }
  for(const [y,w,h] of [[2.124,1.25,.11],[2.232,1.363,.109],[2.318,1.217,.079]])
    b.add('marble',light,0,y,-.034,w,h,.995)
  b.add('ball',ivory,0,2.369,0,.868,.871,.791)
  b.add('octagon',light,0,2.999,0,.414,.718,.414)
  b.add('octagon',ivory,0,3.402,0,.534,.119,.534)
  b.add('spire',light,0,3.634,0,.426,.383,.426)
  b.add('marble',ivory,0,4.096,0,.081,.693,.091)
  b.add('marble',ivory,0,4.161,0,.456,.094,.091)
}

function shrine(b:Batch){
  for(const [w,h,y,d] of [[4.729,.192,.111,1.946],[4.472,.159,.278,1.671],[4.262,.662,.68,1.176],
    [4.373,.136,1.079,1.347],[4.041,.869,1.529,.571],[4.237,.141,2.023,.923]])
    b.add('marble',ivory,0,y,0,w,h,d)
  for(let i=-2;i<=2;i++){
    const face=b.at(i*.793,.676,.627)
    face.add('marble',red,0,0,0,.701,.528,.071)
    face.add('marble',ivory,0,0,.042,.611,.432,.052)
    face.add('ring',gold,0,0,.082,.345,.345,.761)
    face.add('blade',gold,0,0,.092,.203,.162,.056)
  }
  b.add('marble',ivory,0,2.11,0,1.288,1.924,.971)
  b.add('brass',gold,0,1.608,.52,1.01,.864,.14)
  b.add('brass',0xffd272,0,1.606,.612,.853,.724,.056)
  b.box(wood,0,1.617,.646,.014,.718,.013)
  for(const k of sides){
    for(let j=0;j<2;j++){
      const a=b.at(k*(.821+j*.49),0,.305)
      a.add('marblePost',light,0,1.449,.007,.113,.592,.14)
      a.add('arch',red,k*.245,1.684,0,.514,.625,.864)
      a.add('brass',gold,k*.245,1.412,.034,.038,.318,.092)
    }
    const edge=b.at(k*1.937,0,0)
    edge.add('marble',ivory,0,1.743,0,.491,1.248,.974)
    edge.add('marble',red,0,1.704,.487,.345,.591,.064)
    edge.add('marble',light,0,2.347,0,.591,.113,1.027)
    angel(edge.at(0,2.39,.112),k)
    for(const x of [.906,1.242,1.579]){
      b.add('brass',gold,k*x,2.114,.226,.134,.077,.136)
      b.add('post',ivory,k*x,2.359,.226,.055,.473,.055)
      b.add('flame',0xffc063,k*x,2.664,.226,.058,.132,.053)
    }
  }
  b.add('arch',red,0,2.211,.516,1.045,1.064,1.23)
  b.add('marble',red,0,2.409,.509,.644,.171,.061)
  b.add('marble',light,0,2.859,0,1.318,.171,1.008)
  lantern(b.at(0,2.974,0))
}

function canopy(b:Batch){
  b.add('apse',0xffffff,0,7.404,0,5.115,4.478,5.115)
  b.add('drape',0x356959,0,1.313,0,4.951,5.844,4.951)
  for(let i=0;i<40;i++){
    const a=(i+.5)*pi/40-pi/2
    const wall=b.at(-5.023*Math.sin(a),0,-5.023*Math.cos(a),a)
    wall.add('wood',wood,0,.848,0,.451,1.737,.105)
    wall.box(gold,0,1.659,.063,.431,.056,.042)
    wall.box(0x234d49,0,6.936,0,.459,.869,.135)
    for(const [y,col,h] of [[7.239,gold,.084],[7.357,teal,.181],[7.468,gold,.086],[7.556,0xade2f4,.061]])
      wall.box(col,0,y,0,.456,h,.351)
  }
  for(let i=0;i<8;i++){
    const a=(i+.5)*pi/8-pi/2
    const arc=b.at(-4.796*Math.sin(a),7.146,-4.796*Math.cos(a),a)
    arc.add('arch',0xb37e44,0,0,.047,2.147,.722,.773,0,pi)
    arc.add('gilding',gold,-.978,0,.051,.094,.161,.097)
  }
  for(const s of sides){
    for(const [z,h] of [[0,7.481],[4.226,9.593]]){
      const pillar=b.at(s*4.783,0,z)
      pillar.add('marblePost',0xf59c79,0,h/2,0,.667,h,.663)
      for(const [y,w,c] of [[.183,.897,red],[.356,.815,gold],[h-.427,.734,gold],[h-.246,.851,ochre],[h-.084,.981,gold]])
        pillar.add('post',c,0,y,0,w,.188,w)
      for(let j=0;j<10;j++)pillar.at(0,h-.31,0,j*pi/5).add('gilding',gold,0,0,.399,.173,.277,.109)
      pillar.box(ochre,0,h,0,1.022,.128,1.011)
    }
    b.add('wall',0xf7b095,s*5.061,5.313,2.193,.261,10.764,4.813)
    const panel=b.at(s*4.895,0,2.127,-s*pi/2)
    panel.box(0xcc7864,0,2.106,.013,2.957,4.283,.083)
    panel.add('fanlight',0xcc7864,0,4.207,.06,2.96,2.98,1)
    panel.add('arch',gold,0,4.207,.11,3.353,3.35,1.434)
    panel.add('marble',red,0,1.777,.271,1.079,.231,.617)
    figure(panel.at(0,1.894,.269),1.652,s<0?0x7d2636:0x3e6e9b)
  }
  for(const [y,w,h,c] of [[7.42,11.347,9.759,teal],[7.42,11.143,9.592,gold],[7.42,10.877,9.358,ochre]])
    b.add('arch',c,0,y,c===teal?.109:c===gold?.165:.213,w,h,2.581)
}

export function basilicaChancel(nave:Batch){
  const b=nave.at(0,base+.76,apseZ)
  canopy(b)
  shrine(b.at(0,0,-3.368))
  for(const s of sides){
    // The smaller pieces back onto the inside of the front towers,
    // leaving the middle of the side aisles open to both doors.
    chapel(nave.at(s*8.814,base+.263,-10.608),s,false)
    chapel(nave.at(s*6.736,base,18.472,pi),s,true)
    for(let j=1;j<7;j++){
      const z=westEnd+j*bay
      const shelf=nave.at(s*5.33,base+3.221,z,-s*pi/2)
      shelf.add('wood',wood,0,0,.651,.677,.164,.633)
      shelf.add('wood',0x703d29,0,-.116,.647,.546,.088,.514)
      shelf.add('blade',wood,0,-.258,.574,.392,.443,.523)
      const robe=[0x234f66,0xffefc5,0x6d3744,0x312534,0x507054,0x97673d][s<0?j-1:6-j]
      figure(shelf.at(0,.079,.744,.265*s),1.321,robe)
    }
  }
}

function chapel(b:Batch,s:number,near:boolean){
  const t=near?.526:1
  b.transform.multiply(new Matrix4().makeScale(t,near?.716:1,near?.757:1))
  b.add('wood',wood,0,1.886,-.129,3.481,3.776,.39)
  b.add('wood',0xaa6b40,0,.583,.096,3.481,1.138,.474)
  for(const [y,w,h,d] of [[.116,3.773,.234,.771],[1.182,3.802,.165,.773],[3.614,3.857,.189,.754],[3.743,3.701,.117,.697]]){
    b.add('wood',wood,0,y,0,w,h,d)
    b.box(gold,0,y-.045,d/2,w-.078,.024,.02)
  }
  b.add('gable',wood,0,4.347,-.097,3.534,1.279,.409)
  for(const k of sides){
    b.box(ochre,k*.867,4.364,.136,2.209,.128,.193,0,-k*.636)
    for(const x of [1.143,1.502]){
      const col=b.at(k*x,0,.198)
      col.add('post',0xac693d,0,2.326,0,.238,2.217,.232)
      for(const y of [1.317,1.522,3.279,3.461])col.add('post',gold,0,y,0,.319,.131,.314)
      col.add('spire',wood,0,4.124,0,.32,.746,.314)
    }
    b.add('brass',gold,k*1.451,1.398,.35,.085,.299,.081)
    b.add('post',ivory,k*1.451,1.689,.35,.068,.276,.068)
    b.add('flame',0xffc660,k*1.451,1.895,.35,.072,.125,.073)
    b.add('wood',wood,k*.821,.613,.362,1.262,.626,.065)
    b.add('ring',gold,k*.821,.613,.407,.524,.521,.798)
    for(let j=0;j<4;j++)b.add('blade',gold,k*.821,.613,.444,.105,.359,.048,0,j*pi/4)
  }
  b.box(0x384953,0,2.127,.116,1.794,1.678,.109)
  b.add('fanlight',0x384953,0,2.965,.171,1.799,1.801,1)
  b.add('arch',gold,0,2.965,.214,2.051,2.066,1.34)
  if(s===1&&!near){
    for(let i=0;i<22;i++){
      const a=pi*i/11
      b.add('blade',gold,.621*Math.sin(a),2.97+.609*Math.cos(a),.221,.091,.418,.054,0,-a)
    }
  }
  if(s===-1&&near){
    b.add('wood',ochre,0,2.471,.248,.156,2.14,.152)
    b.add('wood',ochre,0,2.891,.248,1.275,.152,.155)
  }else{
    figure(b.at(0,1.286,.274),1.876,s<0?0x8c5335:near?0xc3978d:0x36748b)
    b.add('ring',gold,0,2.965,.243,.521,.521,.603)
  }
  b.add('brass',gold,0,5.034,.104,.061,.534,.063)
  b.add('brass',gold,0,5.116,.104,.381,.062,.062)
}
