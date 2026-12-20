import type {Batch} from './kit'

const cream=0xfdfaf1,alloy=0x96999b,iron=0x343742,black=0x1c2228,sides=[-1,1]
const red=0xbd2738,gold=0xf3c131

function label(b:Batch){
  b.box(gold,0,0,0,.192,.226,.023)
  b.box(red,0,.083,.013,.187,.044,.012)
  b.box(cream,0,.006,.013,.144,.034,.009)
  b.box(black,0,-.052,.017,.115,.022,.014)
}

export function fridge(b:Batch,steel=false){
  const finish=steel?0xaeb2b4:cream
  b.add('body',steel?alloy:0xd3d6d3,0,.897,0,.722,1.788,.672)
  b.box(black,0,.918,.329,.703,1.626,.035)
  for(const [y,h] of [[.658,1.141],[1.511,.519]]){
    b.add('body',finish,0,y,.366,.727,h,.108)
    if(steel){
      b.box(iron,-.246,y,.421,.023,h*.672,.036)
      b.box(alloy,-.214,y,.443,.036,h*.673,.041)
    }
  }
  if(steel)b.box(black,.026,1.415,.422,.179,.197,.023)
  else b.box(iron,0,1.641,.418,.089,.018,.013)
  b.box(iron,0,.069,.184,.648,.083,.241)
  label(b.at(.183,1.016,.434))
}

export function stove(b:Batch){
  b.box(cream,0,.449,0,.586,.831,.619)
  b.add('body',iron,0,.383,.317,.533,.516,.034)
  b.add('glass',0x596568,0,.397,.341,.446,.361,.043)
  b.box(black,0,.625,.378,.492,.039,.064)
  b.box(alloy,0,.884,0,.612,.047,.603)
  for(let i=-2;i<=2;i++)b.add('post',black,i*.108,.777,.341,.054,.064,.054,0,0,Math.PI/2)
  for(const s of sides)for(const t of sides){
    b.add('post',iron,s*.128,.923,t*.148,.176,.047,.176)
    b.box(black,s*.129,.955,t*.152,.229,.018,.025)
    b.box(black,s*.129,.955,t*.152,.025,.018,.23)
  }
  label(b.at(.144,.44,.384))
}

export function freezer(b:Batch){
  b.add('body',cream,0,.442,0,1.286,.813,.665)
  b.box(alloy,0,.828,0,1.263,.055,.641)
  for(const s of sides)b.add('glass',0xb9cccd,s*.3,.864,0,.564,.043,.613)
  b.box(alloy,0,.254,.329,.248,.074,.021)
  label(b.at(.434,.634,.356))
}

// Painted landscape on the demonstration televisions.
export function television(b:Batch,lit:boolean){
  b.box(black,0,.469,0,1.246,.758,.079)
  for(const s of sides)b.box(iron,s*.436,.058,.019,.057,.114,.289,0,.412*s)
  if(!lit){
    b.add('window',0x263843,0,.472,.043,1.188,.694,.032)
    return
  }
  b.add('light',0xffbb72,0,.469,.04,1.196,.679,.032)
  b.add('disk',0xfff4aa,.201,.598,.061,.273,.273,1)
  b.add('gable',0x745389,-.057,.404,.065,1.041,.31,.014)
  b.add('gable',0x304d69,.227,.356,.072,.732,.335,.014)
  b.add('gable',0x3f6184,-.324,.301,.081,.519,.457,.014)
  b.box(0x21627a,0,.238,.084,1.19,.216,.018)
  for(let i=0;i<5;i++)b.box(0xffd181,.211,.202+i*.029,.099,.253-i*.03,.01,.01)
  for(let j=0;j<6;j++){
    const tree=b.at(-.53+j*.113,.138,0)
    tree.box(black,0,.115,.103,.022,.219,.024)
    tree.add('ball',j%2?0x234844:0x2e585a,0,.186+.042*Math.cos(j*1.7),.114,.149,.119,.052)
  }
}

export function carton(b:Batch){
  b.box(0xb58e64,0,.389,0,1.331,.783,.582)
  for(const s of sides)b.box(0xe4cc97,s*.436,.39,0,.034,.803,.591)
  b.letters('TV',iron,-.175,.459,.307,.378,.249)
  label(b.at(.388,.504,.318))
}
