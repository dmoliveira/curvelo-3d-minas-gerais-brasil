import {Matrix4} from 'three'
import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {atGrade} from './fleury'
import {shutter} from './fleuryShops'

const white=0xfffaf1,iron=0x342f33,steel=0x979995,straw=0xffe8a7,red=0x8b2531,gold=0xffb122,navy=0x12346c

// East side, left to right from Fleury. The blue gate separates the
// low clay eaves from the arched upper floor of the yellow building.
export function roseShops(b:Batch,w:number,h:number,close:boolean,ground:Ground){
  const wine=0x9c3a44
  for(const x of [-6.53,-3.43])shutter(atGrade(b,x,ground),2.63,2.981,0x8f8983,close)
  const shop=atGrade(b,2.446,ground)
  shop.add('wall',wine,0,h/2-.09,.088,8.387,h+.413,.136)
  shop.add('wall',0x853047,-2.386,.353,.161,3.624,1.062,.138)
  for(const x of [-2.331,.105]){
    shop.add('window',0x434a42,x,1.504,.221,2.171,2.882,.113)
    if(close){
      for(let j=-4;j<=4;j++)shop.box(0x716440,x+j*.236,1.482,.315,.026,2.77,.041)
      for(const y of [.506,1.479,2.41])shop.box(0x776c4b,x,y,.335,2.128,.037,.051)
    }
  }
  shop.add('wood',0x792a33,3.001,1.341,.214,1.243,2.533,.144)
  for(const s of [-1,1])shop.box(0xac5152,3.006+s*.714,1.393,.268,.16,2.782,.223)
  shop.box(0xab5351,3.009,2.77,.262,1.577,.173,.206)
  shop.add('marble',0xbda595,3.039,.065,.344,1.317,.211,.547)
  shop.box(0x99424b,-1.122,3.122,.729,5.831,.103,1.352,0,0,.16)
  shop.box(0xad5356,-1.122,2.94,1.357,5.79,.202,.092)
  for(let i=-9;i<=9;i++)shop.add('fanlight',0xab5155,-1.122+i*.303,2.875,1.412,.302,.183,1,0,Math.PI)
  b.box(0x1b4563,w/2-.794,1.45,.1,1.542,3.247,.123)
  if(close)for(let i=0;i<10;i++)b.box(navy,w/2-1.479+i*.149,1.461,.188,.031,3.098,.05)
  b.box(0x9d5e45,0,h-.075,.156,w+.197,.119,.511)
}

const colors=[0xda3941,0x1c616c,0x8dba53,0xc88249,0xffdd4a,0x255584]
export function embala(b:Batch,w:number,h:number,close:boolean){
  const panel=0x8b2523
  // Solid right bay is glazed. The two left bays open to the counter.
  b.add('window',0x3d4c47,3.463,1.762,.13,3.156,3.491,.188)
  for(const x of [-5,-1.751,1.487,5.021])b.box(gold,x,1.703,.264,.643,3.653,.192)
  for(const x of [2.133,3.579,4.755])b.box(steel,x,1.744,.346,.061,3.513,.058)
  b.box(gold,0,4.171,.359,w+.148,1.443,.689)
  b.box(panel,3.79,4.173,.714,3.227,1.44,.074)
  b.box(panel,2.272,4.181,.748,.669,1.32,.054,0,-.342)
  b.letters('Embala',0x143685,-3.013,4.348,.764,2.991,.917)
  b.letters('BEM',0x7d212b,-.384,4.348,.765,2.182,.917)
  b.letters('ATACAREJO',0x211820,-1.779,3.812,.761,2.477,.323)
  b.box(straw,0,h-.161,.196,w+.139,.166,.644)
  for(let j=-2;j<=2;j++){
    const x=j*1.976
    b.add('arch',0xe4c789,x,5.763,.144,1.451,1.426,.544)
    b.add('fanlight',0x7e989c,x,5.762,.184,1.269,1.277,1)
    b.add('window',0x96a4a3,x,5.364,.149,1.279,.837,.115)
    b.box(white,x,5.76,.236,1.355,.06,.064)
    b.box(white,x,5.698,.241,.055,1.435,.061)
    b.box(straw,x,4.953,.247,1.62,.115,.468)
  }
  // Rolls of coloured film and the upright broom stand outside.
  const rack=b.at(1.377,.093,1.479)
  for(const x of [-.827,.827]){
    rack.box(steel,x,.864,0,.047,1.731,.047)
    rack.box(steel,x,.097,0,.078,.142,.731)
  }
  for(let j=0;j<7;j++){
    const y=.32+j*.213
    rack.add('post',colors[j%6],0,y,0,.164,1.534,.164,0,Math.PI/2)
    if(close)for(let k=0;k<7;k++)rack.add('post',0xfaf3dc,(k-3)*.217,y,0,.173,.047,.173,0,Math.PI/2)
  }
  const bucket=b.at(-.099,0,1.33)
  bucket.add('post',steel,0,.39,0,.814,.821,.814)
  for(let j=0;j<7;j++){
    const broom=bucket.at(.228*Math.sin(j*2.34),0,.228*Math.cos(j*2.34),j*2.34)
    broom.add('post',colors[j%6],.084,.94,0,.035,1.549,.035,0,-.078)
    broom.box(colors[(j+2)%6],.155,1.736,0,.401,.055,.111)
    broom.box(j%2?0x64644a:0xc0874b,.166,1.813,0,.401,.104,.112)
  }
}

export function number742(b:Batch,w:number){
  const green=0x315a38
  b.box(green,0,1.62,.119,w+.054,3.573,.174)
  b.box(white,0,3.37,.351,w,.243,.971)
  b.box(white,-2.21,1.372,.224,.963,2.688,.101)
  b.add('window',0x3d4a3b,-2.211,1.434,.314,.822,2.318,.099)
  b.box(white,.411,1.307,.259,3.141,2.647,.101)
  b.add('window',0x364237,.413,1.211,.356,1.796,2.475,.113)
  b.box(0x609051,.411,2.776,.34,3.161,.521,.193)
  b.letters('742',white,2.475,2.134,.29,.583,.248)
  for(const x of [-.823,1.653])for(let j=0;j<6;j++)
    b.box(green,x,.781+j*.259,.319,.356,.032,.039)
}

export function grisInfantil(b:Batch,w:number,h:number,close:boolean){
  const trim=0x82ada3
  b.box(0xa5c7bd,0,h-.247,.183,w,.361,.418)
  b.box(trim,0,3.668,.227,w,.113,.389)
  b.add('window',0x434744,0,1.473,.124,1.332,3.009,.137)
  b.box(trim,0,3.254,.175,1.593,.673,.162)
  b.letters('GRIS',0x975164,0,3.367,.289,1.305,.473)
  b.letters('Infantil',0x344444,0,3.048,.29,.731,.233)
  for(const s of [-1,1]){
    const bay=b.at(2.151*s,0,0)
    bay.add('window',0x576466,0,1.747,.172,2.163,2.145,.126)
    for(const j of [-1,1]){
      bay.box(trim,j*1.124,1.813,.227,.096,3.543,.127)
      bay.box(trim,0,1.743+j*1.125,.238,2.327,.111,.196)
    }
    const light=bay.at(-1.246*s,2.335,.321)
    light.box(iron,0,0,0,.112,.284,.159)
    light.add('light',0xffe0a3,0,0,.09,.081,.204,.054)
    if(!close)continue
    for(const k of [-1,1]){
      // Display stands with small shirts in the windows.
      const display=bay.at(k*.471,.693,.274)
      display.box(white,0,.415,.007,.054,.843,.024)
      const color=colors[(k+s+3)%6]
      display.box(color,0,.781,.021,.384,.597,.047)
      for(const t of [-1,1])display.box(color,t*.237,.961,.027,.161,.251,.066,0,t*.66)
      display.box(white,0,.908,.065,.29,.049,.022)
    }
  }
}

export function dentalCentre(b:Batch,w:number,h:number,ground:Ground){
  const blue=0x19489a,teal=0x228797
  b.box(white,0,h-.224,.212,w,.211,.539)
  b.box(blue,0,3.412,.398,w+.147,1.297,.656)
  b.box(navy,1.686,3.444,.716,9.073,1.212,.135)
  b.letters('Mais Sorriso',white,1.714,3.576,.817,6.094,.878)
  b.letters('CENTRO ODONTOLÓGICO',white,1.641,3.089,.819,4.084,.306)
  b.box(teal,-5.873,3.369,.776,2.421,.504,.14)
  b.letters('APARELHOS',white,-5.874,3.366,.859,2.315,.414)
  for(let i=0;i<10;i++){
    const panel=atGrade(b,w*((i+.5)/10-.5),ground),shade=i<3?0xe4f2ee:i<5?0x30607b:i%2?teal:white
    panel.box(steel,0,1.251,.144,w/10,3.172,.134)
    if(i===5||i===6)panel.add('window',0x304749,0,1.358,.226,w/10-.019,2.908,.108)
    else panel.box(shade,0,1.313,.216,w/10-.027,3.101,.078)
    if(i===8||i===9){
      const text=panel.at(0,1.353,.283)
      text.transform.multiply(new Matrix4().makeRotationZ(Math.PI/2))
      text.letters('DENTISTAS',i===8?teal:white,0,0,.01,1.553,.284)
    }
  }
  const emblem=b.at(-6,1.568,.298)
  for(const s of [-1,1]){
    emblem.add('ball',teal,s*.262,.229,0,.831,.867,.092)
    emblem.add('blade',teal,.284*s,-.179,0,.51,1.268,.079,0,.252*s)
  }
  b.letters('Mais Sorriso',navy,-5.95,.631,.361,2.544,.44)
}

// The stepped west elevation is visible from Dom Pedro II over the
// low shops. The largely blind ends used to have identical window grids.
export function westTower(b:Batch,w:number,h:number,edge:number,close:boolean){
  const floors=13,pitch=h/floors
  const end=edge===2||edge===6
  const trim=0xe4e1d3
  for(let j=1;j<floors;j++){
    const y=h-(j-.482)*pitch
    const window=(x:number,width:number,height:number)=>{
      b.box(white,x,y,.098,width+.143,height+.157,.159)
      b.add('window',0x78817b,x,y,.239,width,height,.139)
      if(close&&width>1)b.box(white,x,y,.321,.068,height,.048)
    }
    if(edge===4){
      for(const s of [-1,1])window(s*w*.232,1.621,1.406)
      b.box(trim,0,y-pitch*.5,.646,w,.251,1.555)
    }else if(end){
      window((edge===2?1:-1)*(w/2-1.456),.639,.78)
      if(edge===2){
        window(.094,1.688,1.392)
        window(-2.937,.69,.792)
        b.box(trim,-.378,y-pitch*.5,.306,6.137,.215,.819)
      }
    }else window((edge===3?1:-1)*(w/2-1.622),.832,1.36)
  }
  if(edge===2){
    b.box(white,-1.431,h*.59,.178,.303,h*.851,.44)
    b.add('wall',0xebeadf,-.729,h+.386,-1.09,5.51,1.223,2.321)
    b.box(white,-.729,h+1.06,-1.09,5.78,.156,2.646)
  }
  if(edge===6)b.box(white,0,h+.305,-.11,w,.742,.321)
}

export const porchWalls=[[-2.749,6.222],[4.452,5.052]]
export function verandaHouse(b:Batch,w:number,h:number){
  const chalk=0xf8f2dd,brown=0x59382c
  b.box(chalk,0,h-.166,.31,w+.198,.114,.849)
  for(const x of [-2.141,1.16,4.429]){
    const door=x===1.16
    b.add('wood',brown,x,door?1.776:2.111,.159,door?1.348:1.678,door?2.804:1.981,.236)
    if(!door){
      b.add('window',0x392e2b,x,2.111,.319,1.482,1.782,.135)
      b.box(brown,x,2.111,.414,.076,1.782,.067)
      b.box(chalk,x,1.103,.275,1.912,.135,.577)
    }else for(let i=0;i<3;i++)b.box(0xc7c0a6,x,.103+i*.144,1.618-i*.283,1.489,.241+i*.241,.444)
  }
  b.box(chalk,0,3.783,1.697,w-.429,.251,3.648)
  for(const x of [-4.221,-3.912,-.349,-.037,5.969])b.box(chalk,x,1.768,3.141,.173,3.833,.199)
  for(const [x,width] of porchWalls){
    b.add('wall',chalk,x,.542,3.206,width,1.446,.193)
    b.box(chalk,x,1.297,3.185,width+.094,.147,.379)
  }
}

export function packingCounter(t:Batch,w:number){
  const cartons=[0xba8656,0xeaddb5,0xd8ae74,0xd89c54]
  for(let i=0;i<3;i++){
    const a=t.at(0,1.127+i*.471,-.718)
    a.box(white,0,0,0,w-.476,.044,.539)
    for(let j=-6;j<=6;j++){
      const x=j*.466
      if((i+j)%2===0){
        a.box(cartons[(j+6+i)%4],x,.227,0,.443,.384,.346)
        a.box(0xb79363,x,.231,.181,.079,.395,.016)
      }else for(let k=-1;k<=1;k++){
        a.add('post',colors[(i+j+k+9)%6],x+.131*k,.206,0,.133,.361,.132)
        a.add('post',0x8e725d,x+.131*k,.391,0,.071,.015,.071)
      }
    }
  }
  // Kraft and patterned rolls standing behind the counter.
  for(let i=0;i<9;i++){
    const x=.816+.209*i,h=1.26-.103*(i%4)
    t.add('post',i%2===0?cartons[i%4]:colors[i%6],x,h/2+1.049,0,.194,h,.194)
    t.add('post',0x7c6c46,x,1.065+h,0,.123,.061,.123)
  }
  for(let i=0;i<12;i++)t.box(i%4?0xdbc09b:0xf3ebdb,-.687,1.064+i*.03,.042,.758,.029,.387,.093*Math.sin(2.45*i))
}
