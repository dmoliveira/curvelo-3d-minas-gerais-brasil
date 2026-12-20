import type {Batch} from './kit'

// A shared low roof in the orthophoto can have several tenants. The
// painted boards and counters follow their order on the west sidewalk.
const cream=0xfff1d8,white=0xfffdf4,green=0x449738,red=0xc83528,ink=0x232427,purple=0x633056
const sides=[-1,1]

export function supermarketReturn(b:Batch,w:number,h:number){
  b.add('wall',0xb99072,0,(h+4.51)/2,.062,w,h-4.51,.095)
  for(let j=0;j<4;j++){
    const x=w/2-2.1-4.19*j
    b.box(0x93694b,x,h-.184,.125,4.167,.389,.221)
    b.box(0x9d7759,x-1.936,(h+4.83)*.5,.131,.286,h-4.82,.19)
    if(j===0){
      for(const y of [6.27,9.132]){
        b.add('window',0x414447,x,y,.138,1.103,1.351,.116)
        b.add('fanlight',0x303539,x,y+.661,.183,1.113,1.094,1)
        b.add('arch',cream,x,y+.661,.247,1.321,1.297,1)
        b.box(cream,x,y-.688,.198,1.339,.108,.241)
        b.box(cream,x,y+.066,.211,.053,1.377,.061)
      }
    }else for(let i=0;i<2;i++)b.add('glass',0x4b4f51,x+.994*i,8.376+j*.316,.183,.693,.507,.05)
  }
}

export function alleySide(b:Batch,w:number,h:number,corner:boolean){
  b.add('wall',0xebb948,0,h*.5,.074,w,h,.16)
  b.add('wall',0x80304b,0,.51,.161,w,1.322,.121)
  b.box(cream,0,1.189,.153,w,.082,.19)
  for(const y of [h-.33,h-.19,h-.05])b.box(0xb3472e,0,y,.188,w+.095,.119,.236)
  if(corner){
    b.add('window',0x4b4450,0,2.345,.165,1.238,1.481,.063)
    for(const x of [-.6,-.4,-.2,0,.2,.4,.6])b.box(ink,x,2.352,.239,.031,1.507,.027)
    for(const x of [-1,1]){
      b.box(0xb3472e,x*(w/2-.231),h-.132,.174,.421,.732,.353)
      b.box(0xc95c45,x*(w/2-.231),h+.251,.17,.481,.116,.395)
    }
  }
}

function fruit(b:Batch,scale:number,kind:number){
  const tone=[0xd47c1f,0x84a43a,0xac3820,0xcbcc3c][kind%4]
  b.box(0x252625,0,.11,0,1.066*scale,.291*scale,.556*scale)
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)b.add('produce',tone,(i-2)*.18*scale,.284*scale+.025*Math.cos(i),j*.194*scale,
    .211*scale,.207*scale,.214*scale)
  for(const y of [.08,.18])b.box(0x605543,0,y*scale,.287*scale,1.04*scale,.024,.029)
}

function pineapple(b:Batch){
  b.add('produce',0xf0bd3c,0,0,0,.368,.434,.082)
  for(let j=-1;j<=1;j++){
    b.add('blade',0x80ab41,j*.112,.284,0,.149,.421,.067,0,-.541*j)
    b.box(0xc88324,0,j*.093,.046,.272,.027,.011,0,.462)
  }
}

function cases(b:Batch,columns:number){
  const colors=[0x647a8d,0x955669,0xf7b864,0x449e93,0xe5dbd0,0x9a402b]
  b.box(ink,0,1.642,0,.21*columns+.091,2.217,.087)
  for(let j=0;j<6;j++)for(let i=0;i<columns;i++){
    const x=(i-(columns-1)/2)*.202,y=.831+j*.312
    b.box(colors[(i+j*5)%6],x,y,.071,.149,.243,.036)
    b.box(ink,x-.038,y+.081,.092,.044,.045,.016)
  }
}

function coldCase(b:Batch,w:number){
  b.box(0xaba99f,0,1.097,0,w,.061,.621)
  b.add('glass',0x607581,0,1.339,.252,w,.429,.054,0,0,-.211)
  b.add('light',0xfff5de,0,1.572,.044,w,.061,.43)
  for(const x of [-w/2,0,w/2])b.box(cream,x,1.319,.261,.052,.501,.073,0,0,-.211)
}

export function shopfront(b:Batch,t:Batch,name:string,w:number,h:number,paint:number){
  const phone=name==='Mais Celular',acai=name==='Ponto do Açaí',cafe=name==='Bom Paladar'
  const produce=name==='Hortifruti Central'
  const trim=phone?green:acai?purple:produce?0x8dae50:cafe?cream:red
  const y=3.69
  b.box(phone?ink:paint,0,3.736,.264,w,1.506,.286)
  b.box(phone?0x61a93d:acai?0x452753:produce?0x222328:cafe?0xb34032:red,0,y,.457,w-.062,phone?1.11:1.361,.148)
  b.box(ink,0,2.991,.28,w,.081,.774)
  for(const s of sides){
    b.box(trim,s*(w/2-.115),1.433,.251,.238,3.156,.172)
    b.box(trim,s*(w/2-.209),1.751,-1.972,.052,2.274,3.89)
  }
  t.box(trim,0,.572,.31,w-.437,.764,.073)
  t.box(white,0,.768,.353,w-.433,.059,.041)
  if(produce){
    b.letters('ATACADO E VAREJO',white,.431,4.108,.552,2.584,.235)
    b.letters('HORTIFRUTI',white,0,3.78,.554,w-.658,.498)
    b.letters('CENTRAL',white,.981,3.339,.554,1.996,.319)
    for(let i=-1;i<=1;i++){
      const crates=t.at(i*1.344,1.061,0)
      fruit(crates,1.12,i+1)
      fruit(t.at(i*1.344,1.638,-.61),1.113,4-i)
    }
    t.box(ink,0,1.616,-.599,w-.612,.073,.634)
    for(const s of sides){
      const stand=b.at((w*.5-.708)*s,.105,-1.081)
      stand.box(0x435535,0,.435,0,1.044,.809,.67)
      fruit(stand.at(0,.818,0),1.021,s+2)
    }
  }else if(phone){
    b.box(0xef942c,-1.196,3.846,.559,.563,.161,.063)
    b.box(0xef942c,-1.196,3.846,.56,.157,.584,.062)
    b.letters('MAIS',white,.191,3.982,.559,1.903,.366)
    b.letters('CELULAR',white,.298,3.645,.559,2.243,.372)
    b.letters('MANUTENÇÃO E ACESSÓRIOS',ink,.01,3.308,.562,2.874,.196)
    cases(b.at(0,0,-3.92),13)
    for(const s of sides)cases(b.at((w/2-.266)*s,0,-1.62,-s*Math.PI/2),11)
    for(let j=-2;j<=2;j++){
      const phone=t.at(.43*j,1.218,0)
      phone.box(ink,0,0,0,.195,.334,.061,0,0,-.251)
      phone.box(j%2?0x6383aa:0xd78383,0,0,.035,.165,.277,.036,0,0,-.251)
    }
  }else if(acai){
    b.letters('PONTO',0xffc432,0,4.036,.557,1.457,.271)
    b.letters('do Açaí',white,0,3.734,.557,1.929,.543)
    b.letters('Lanchonete',cream,0,3.284,.561,2.119,.23)
    for(const s of sides)pineapple(b.at(s*1.361,3.576,.554))
    b.box(0x5c2543,0,1.993,-3.873,2.787,1.394,.158)
    b.letters('Suco natural',cream,0,2.124,-3.765,1.813,.329)
    for(let i=-2;i<=2;i++){
      t.add('trunk',cream,i*.474,1.201,0,.239,.314,.236,0,0,Math.PI)
      t.add('produce',i%2?0x58284a:0xe6b734,i*.474,1.339,0,.252,.127,.253)
      t.box(0xc62c55,i*.474+.05,1.499,.022,.019,.321,.022,0,-.204)
    }
  }else if(cafe){
    b.letters('BOM PALADAR',cream,0,3.721,.556,w-.528,.541)
    b.letters('689',ink,w*.5-.115,2.568,.355,.193,.159)
    coldCase(t,w-.554)
    b.add('wood',0x6d3826,0,2.126,-3.923,w-.732,.831,.113)
    b.letters('RESTAURANTE',white,0,2.142,-3.855,w-1.273,.312)
    for(let j=0;j<7;j++)t.add('post',white,(j-3)*.397,1.67,0,.269,.178,.259)
  }else{
    b.letters('CASA DE CARNES',white,0,3.947,.55,w-.633,.439)
    b.letters('ROCHA',cream,0,3.447,.55,2.323,.533)
    b.letters('675',white,-w*.5+.116,2.529,.351,.18,.158)
    coldCase(t,w-.462)
    b.box(0x7c2626,0,2.284,-3.899,w-.738,.522,.127)
    b.letters('ROCHA',white,0,2.289,-3.817,1.907,.348)
  }
}
