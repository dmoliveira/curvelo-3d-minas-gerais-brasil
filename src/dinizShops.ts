import type {Batch} from './kit'
import type {Lettering} from './lettering'
import {mannequin} from './tok'
import {rack} from './bras'
import {Color} from 'three'

type Block=(x:number,z:number,w:number,d:number)=>void
const ink=0x25282d,blue=0x143785,red=0xcb3638,white=0xfff8de,orange=0xe45c2a,grey=0x939592
const sides=[-1,1],pi=Math.PI,stone=new Color(1.821,1.91,2.083)
const wallPaint=[0xbc3857,0x352c31,orange,0xe6dac4,0xb23452,0x1e1c19,0,blue,blue,
  0x212c56,0xe59e62,0xe5dfcd,0x2259ba]
const bottom=[2.799,2.769,2.504,3.043,2.734,2.722,3.363,2.735,3.148,2.568,2.628,3.022,2.623]

export function shoe(b:Batch,hue:number,heel=false){
  if(heel){
    b.add('ball',hue,-.061,.046,0,.151,.081,.09)
    b.box(hue,.048,.075,0,.128,.041,.074,0,.481)
    b.add('body',hue,.109,.118,0,.066,.068,.093)
    b.add('trunk',ink,.106,.046,0,.021,.11,.023)
    return
  }
  b.add('body',0xd9ccb3,0,.018,0,.314,.03,.127)
  b.add('ball',hue,-.052,.057,0,.226,.084,.128)
  b.add('body',hue,.056,.073,0,.176,.112,.121)
  b.add('ball',ink,.084,.123,0,.104,.025,.086)
  b.box(white,-.018,.109,0,.052,.019,.095,0,.314)
}

function shoeSign(b:Batch,w:number){
  b.box(white,0,0,0,w,.944,.114)
  b.letters('Rabello',blue,.024,.079,.072,w*.717,.962)
  b.letters('Calçados',red,w*.219,-.227,.078,w*.332,.332)
  // A small freestanding display shoe below the type.
  b.add('ball',red,-.279*w,-.208,.071,w*.17,.103,.074,0,.328)
  b.box(red,-.205*w,-.225,.072,w*.114,.076,.063,0,-.474)
  b.box(red,-.353*w,-.284,.082,.04,.229,.064)
}

function blankWall(b:Batch,w:number,edge:number,close:boolean){
  b.add('marble',stone,0,1.707,.088,w+.012,3.85,.089)
  for(let i=0;i<8;i++){
    const y=.185+i*.46
    b.box(0xaa957b,0,y,.134,w,.014,.016)
    if(close)for(let x=-w/2+(i%2?.747:1.493);x<w/2;x+=1.493)
      b.box(0xb2a089,x,y+.23,.136,.014,.45,.014)
  }
  const n=edge===6
  const sign=b.at(n?-w*.214:-w*.23,3.883,.472)
  shoeSign(sign,3.409)
  const panel=b.at(n?w/2-1.894:-w/2+2.226,1.61,.17)
  const gold=n?0xf6c054:0x75b36d
  panel.box(gold,0,0,0,3.409,2.304,.047)
  panel.add('disk',0xffefc2,-.771,.348,.034,1.406,1.406,1)
  if(n){
    panel.box(0xf5dc98,-.801,0,.021,1.692,2.296,.019)
    panel.letters('OFERTAS',ink,.782,.548,.055,1.323,.437)
    panel.letters('Rabello',blue,-.768,.735,.064,1.484,.511)
    for(const s of sides)panel.add('disk',s===1?0x2d557f:0xc54734,.799*s,-.293,.054,1.126,1.126,1)
  }else{
    panel.letters('Rabello',blue,0,.637,.06,2.685,.946)
    panel.letters('Calçados',white,.667,.232,.068,1.425,.318)
    panel.add('disk',0xffb94a,.446,-.544,.053,.912,.912,1)
  }
  if(!close)return
  // Two cut-paper style illustrations of the stock from the window.
  for(const s of sides){
    const x=n?s*.799:.446,y=n?-.296:-.568
    if(!n&&s===-1)continue
    const leather=s<0?0xf1dab0:0xef6741
    panel.add('ball',0x46372b,x,y-.204,.061,.828,.068,.031)
    panel.box(0xf1ecd9,x,y-.12,.074,.84,.102,.018,0,.053)
    panel.add('ball',leather,x-.061,y-.027,.078,.771,.203,.025,0,.14)
    panel.box(leather,x+.168,y+.086,.076,.343,.298,.022,0,-.213)
    panel.box(ink,x+.186,y+.212,.097,.244,.061,.021,0,-.214)
    for(let j=0;j<3;j++)panel.box(white,x-.106+j*.069,y+.063+j*.029,.1,.033,.114,.021,0,-.57)
  }
  for(let j=0;j<5;j++)panel.add('blade',white,-1.27+j*.189,-.94,.071,.107,.212,.06,0,-.366)
}

function footwear(b:Batch,w:number,close:boolean){
  b.box(blue,0,3.954,.612,w+.042,2.322,1.181)
  b.box(white,0,3.884,1.21,w+.012,1.331,.057)
  b.box(red,0,3.877,1.257,w+.017,1.213,.046)
  shoeSign(b.at(0,3.867,1.316),w*.634)
  for(const s of sides){
    b.add('azulejo',blue,s*(w/4+.742),1.32,.137,w/2-1.467,3.032,.324)
    b.add('light',white,s*.972,2.777,.796,.243,.041,.157)
    if(close)b.box(ink,s*1.697,4.748,1.317,.362,.127,.293,0,0,-.319)
  }
  const plate=b.at(2.001,2.323,.317)
  for(const [i,digit] of (['4','2','9'] as const).entries())
    plate.letters(digit,0xeacd75,i*.114,.05*i,.018,.115,.223)
  b.box(0x746761,0,.052,.412,3.137,.115,.51)
  b.box(0xe0d4c5,0,.105,.412,3.189,.029,.549)
  b.box(0x35353c,0,.211,-.106,2.764,.019,.336)
}

export function dinizFront(b:Batch,edge:number,w:number,close:boolean){
  if(edge>12)return
  if(edge===7)return footwear(b,w,close)
  const gallery=edge===3||edge===11
  const color=wallPaint[edge],low=bottom[edge]
  if(edge===6||edge===8)return blankWall(b,w,edge,close)
  if(gallery){
    const north=edge===11
    b.add('marble',stone,0,3.391,.148,w,.589,.143)
    b.letters('ED. GERALDO DINIZ',ink,0,3.374,.234,w-.317,.458)
    if(north){
      b.box(0xe8d9b1,0,4.011,.293,w,.64,.522)
      b.box(0x4a4541,0,3.663,.21,w-.352,.091,.49)
    }
    return
  }
  const frame=wallPaint[edge===5?2:edge],height=edge===2?1.01:edge>=9?1.551:1.284
  b.box(color,0,low+height*.5,.298,w+.026,height,.632)
  for(const s of sides)b.box(frame,s*(w/2-.109),low/2,.149,.217,low+.392,.273)
  const title=(name:Lettering,tint:number,u:number,y:number,width:number,h:number)=>
    b.letters(name,tint,u,low+y,.627,width,h)
  switch(edge){
    case 0:
      title('Triska',white,0,.766,w*.664,1.227)
      title('Moda Íntima',white,0,.289,1.898,.372)
      break
    case 1:
      title('K',0x39ccad,-1.211,.768,.806,1.173)
      title('ASE',white,.428,.753,2.391,1.182)
      title('ACESSÓRIOS E ASSISTÊNCIA TÉCNICA',white,0,.207,w-.59,.182)
      if(close){
        b.box(white,0,2.521,.376,w-.296,.423,.031,0,.038)
        b.letters('CELULAR',ink,-.246,2.514,.401,2.073,.563)
      }
      break
    case 2:
      title('help!',white,-.45,.553,1.729,1.036)
      b.add('disk',white,.866,low+.531,.623,.642,.644,1)
      b.letters('BMG',orange,.865,low+.528,.639,.481,.23)
      break
    case 4:
      title('ELLEN',white,0,.654,w*.803,.911)
      for(const s of sides){
        b.box(white,s*.186,low+1.034,.626,.217,.027,.035)
        b.box(white,.099*s,low+1.132,.628,.225,.021,.029,0,-s*.875)
        b.box(white,.257*s,low+1.113,.631,.167,.028,.033,0,s*.752)
      }
      title('MODINHA',white,0,.228,1.873,.251)
      break
    case 5:
      b.box(orange,0,low+.029,.628,w,.105,.029)
      b.box(orange,0,low+height,.628,w,.094,.029)
      title('CORLAITE',orange,.193,.674,w-.789,1.102)
      b.add('disk',orange,-1.537,low+.73,.632,.512,.514,1)
      if(close){
        b.add('disk',0xf7bc4d,-1.537,low+.742,.658,.286,.344,1)
        for(const s of sides){
          b.box(ink,-1.537+s*.072,low+.797,.687,.066,.022,.023,0,s*.388)
          b.add('disk',white,-1.537+s*.029,low+.672,.684,.074,.068,1)
        }
        b.box(ink,-1.537,low+.703,.701,.077,.066,.017)
      }
      b.box(orange,-.085,low/2,.161,.094,low,.126)
      break
    case 9:
      title('TECNO LOJA',white,-.739,1.128,1.375,.277)
      title('outlet',white,0,.795,w-.253,1.111)
      title('ELETRÔNICOS E ACESSÓRIOS',white,.426,.246,w-1.264,.187)
      break
    case 10:
      title('VITRINE',ink,-.334,1.196,w-.952,.519)
      title('DO JEANS',ink,-.214,.766,w-.716,.521)
      b.box(ink,-.201,low+.501,.622,w-.761,.018,.017)
      break
    case 12:
      title('agibank',white,0,.771,w-.524,1.069)
  }
}

function phones(b:Batch,w:number,n:number,brand:number){
  for(const s of sides){
    const wall=b.at(s*(w/2-.234),.126,-2.116,-s*pi/2)
    wall.box(brand,0,1.243,.057,3.372,2.415,.094)
    for(let row=0;row<4;row++){
      const y=.523+row*.444
      wall.box(0xd5cebf,0,y,.182,3.312,.043,.249)
      for(let j=0;j<n;j++){
        const hue=[0xeea84b,0x352e35,0x4491a9,0x904653,0xdfd6c5][(row*2+j)%5]
        const u=(j-(n-1)/2)*.367
        wall.add('body',hue,u,y+.163,.166,.171,.297,.053,0,0,-.227)
        wall.add('disk',ink,u-.046,y+.247,.197,.034,.034,1)
      }
    }
  }
}

export function dinizShop(b:Batch,desk:Batch,edge:number,w:number,y:number,counter:number,barrier:Block){
  const color=wallPaint[edge]
  desk.box(color,0,.503,.312,w-.378,.938,.048)
  if(edge===7){
    for(const s of sides){
      const panel=b.at(s*(w/2-.361),y,-2.517,-s*pi/2)
      for(let i=0;i<5;i++){
        const level=.332+i*.417
        panel.box(white,0,level,.112,4.102,.047,.391)
        for(let j=0;j<8;j++)
          shoe(panel.at((j-3.5)*.47,level+.02,.146,.275),
            [0xb24533,ink,0x92715c,0xcc943d,white][(j+i)%5],i>=3)
      }
      barrier(s*(w/2-.409),-2.517,.547,4.101)
    }
    desk.letters('Rabello',white,0,.525,.358,2.579,.939)
    b.box(0xcc3636,-.991,y+.433,-2.32,.812,.832,1.357)
    barrier(-.991,-2.32,.812,1.357)
    for(let t=0;t<3;t++)shoe(b.at(-.99,y+.858,-2.78+t*.453,.21),t===0?ink:0xd09a4a)
  }else if(edge===2||edge===12){
    desk.box(white,0,.563,.34,w-.431,.729,.052)
    desk.letters(edge===2?'help!':'agibank',color,0,.535,.376,w-1.567,.734)
    desk.box(ink,-.422,1.31,-.073,.658,.403,.071)
    desk.box(grey,-.422,1.121,-.083,.078,.261,.078)
    for(const s of sides){
      b.add('body',color,s*1.051,y+.439,-1.987,.483,.465,.631)
      b.add('body',color,s*1.221,y+.789,-1.987,.172,.671,.649)
      barrier(s*1.051,-1.987,.499,.697)
    }
    if(edge===12)for(const s of sides)b.box(color,s*1.24,1.38,.086,.759,.084,.029)
  }else if(edge===9||edge===1){
    phones(b,w,8,edge===9?0xda9e3c:0xefeee4)
    for(const s of sides)barrier(s*(w/2-.411),-2.116,.432,3.372)
    desk.letters(edge===9?'outlet':'KASE',white,0,.546,.351,w-1.272,.642)
  }else{
    if(edge===5){
      mannequin(b.at(-1.344,y,-.514,.117),0x173d75,ink,false)
      rack(b.at(-.899,y,-1.053))
      barrier(-.943,-.921,1.018,1.184)
    }
    if(edge===4)for(const s of sides){
      for(let i=0;i<2;i++){
        const doll=b.at(s*(.921+i*.512),y,-.469-.431*i,.193*s)
        mannequin(doll,i?0x83bd46:white,i?ink:0x356eb1,true)
        if(i)for(let j=0;j<4;j++)doll.box([white,red,white,blue][j],0,1.193-j*.103,.122,.31,.097,.035)
      }
      barrier(s*1.219,-.747,.963,1.058)
    }
    if(edge===0||edge===10){
      mannequin(b.at(edge===0?-1.072:-1.119,y,-.653,.218),edge===0?0xcd8194:0xdaac78,edge===0?0x832952:0x254a7d,edge===0)
      barrier(-1.117,-.652,.635,.524)
      if(edge===10){
        mannequin(b.at(1.318,y,-.644,-.216),0x252a38,0x253354,false)
        barrier(1.318,-.648,.606,.488)
      }
    }
    for(const s of sides){
      if(edge===5&&s>0)continue
      const u=s*(w/2-.616),d=counter+1.406
      rack(b.at(u,y,d,s*pi/2))
      barrier(u,d,.537,1.166)
    }
  }
}
