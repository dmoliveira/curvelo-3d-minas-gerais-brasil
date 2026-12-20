import {BufferGeometry,Float32BufferAttribute,Matrix4} from 'three'
import type {Batch} from './kit'

const pi=Math.PI,stone=0xece6d7,light=0xf9f4e8,crease=0xb6ada0,shadow=0x8b867f
const sides=[-1,1]

// A carved habit, widening towards the feet. The raised folds continue
// through adjacent levels and gather at the knotted cord. All dimensions
// are local to this sculpture, with the plinth top at zero.
export function habit(){
  const vertices:number[]=[],indices:number[]=[]
  const rows=[
    [.049,.251,.177,-.012,.022],[.096,.263,.172,-.013,.024],
    [.302,.244,.157,-.016,.022],[.889,.182,.133,-.018,.013],
    [1.061,.173,.134,-.014,.011],[1.104,.152,.125,-.009,.007],
    [1.157,.17,.145,-.006,.012],[1.344,.216,.136,-.012,.011],
    [1.5,.238,.126,-.016,.007],[1.578,.173,.115,-.016,.003],
    [1.625,.098,.09,-.017,.001]
  ]
  const n=72
  for(const [i,[y,width,depth,z,amount]] of rows.entries()){
    for(let j=0;j<n;j++){
      const a=j*2*pi/n
      const fold=amount*(.72*Math.sin(a*11+y)+.36*Math.cos(8*a-y*2)+.39*Math.sin(16*a+y*2))
      const foot=Math.max(0,.378-y)*.158*Math.cos(a*3-.37)
      vertices.push((width+fold)*Math.sin(a)+foot*.39,y,z+(depth+fold)*Math.cos(a)+foot)
      if(i===0)continue
      const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n
      indices.push(k,l,k+n,l,l+n,k+n)
    }
  }
  const top=n*(rows.length-1)
  for(let i=1;i<n-1;i++)indices.push(0,i+1,i,top,top+i,top+i+1)
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function face(b:Batch,small:boolean,detail:boolean){
  if(small)b.transform.multiply(new Matrix4().makeScale(.704,.67,.704))
  b.add('ball',light,0,.011,0,.229,.266,.217)
  b.add('ball',light,0,-.042,.022,.193,.208,.211)
  b.add('ball',stone,0,.074,-.019,.242,.167,.21)
  b.add('ball',light,0,-.012,.127,.027,.066,.029,0,0,-.321)
  for(const s of sides){
    b.add('ball',stone,s*.108,-.024,-.007,.036,.072,.054)
    b.add('ball',crease,s*.046,.006,.109,.048,.011,.023,0,.34*s)
    b.add('ball',light,s*.041,.022,.103,.074,.023,.038,0,.317*s,-s*.061)
  }
  if(!detail)return
  b.add('ball',crease,0,-.081,.114,.053,.009,.013)
  b.add('ball',light,0,-.09,.108,.047,.011,.022)
  for(let j=0;j<24;j++){
    const a=j*pi/12
    b.add('ball',stone,.101*Math.sin(a),.082+.018*Math.cos(a),.086*Math.cos(a)-.008,
      .055,small?.068:.041,.051,a,.148)
  }
}

function child(b:Batch,detail:boolean){
  const head=b.at(.008,.234,.022,-.104)
  head.transform.multiply(new Matrix4().makeRotationX(.112))
  face(head,true,detail)
  b.add('ball',light,0,.071,.022,.2,.259,.164)
  b.add('trunk',stone,0,.062,.015,.216,.233,.149)
  for(const s of sides){
    b.add('ball',light,s*.132,.115,.034,.14,.066,.079,0,-s*.072)
    b.add('ball',light,s*.206,.105,.065,.127,.051,.049,-s*.337)
    b.add('ball',stone,s*.263,.107,.077,.053,.039,.058)
    b.add('ball',stone,s*.068,-.054,.092,.081,.091,.148)
    b.add('ball',light,s*.048,-.15,.177,.068,.224,.076,0,-.118-.131*s,-.238)
    b.add('ball',stone,s*.034,-.261,.218,.053,.049,.104,0,0,.279)
  }
}

export function friar(b:Batch,detail:boolean){
  b.add('habit',stone,0,0,0,1,1,1)
  b.add('ball',stone,0,1.604,-.009,.134,.199,.138)
  const head=b.at(-.024,1.746,.035,-.114)
  head.transform.multiply(new Matrix4().makeRotationX(.132))
  face(head,false,detail)
  // Cowl and two rolled edges of the collar.
  b.add('ball',stone,0,1.479,-.131,.463,.216,.185)
  b.add('trunk',stone,0,1.333,-.119,.143,.269,.154,0,pi)
  b.add('ring',light,0,1.551,.014,.395,.319,.862,0,0,pi/2+.268)
  for(const s of sides){
    b.add('ball',light,.122*s,.048,.043,.136,.088,.247,.083*s)
    b.add('ball',stone,s*.221,1.381,-.023,.196,.387,.214,0,s*.209)
    b.add('ball',stone,s*.239,1.279,.105,.221,.321,.317,0,-.214*s)
    b.add('ball',light,s*.171,1.283,.163,.193,.194,.249,s*.631)
    b.add('ball',light,s*.118+.074,1.242+s*.045,.257,.113,.142,.112,0,s*.3)
    if(detail)for(let j=0;j<3;j++)
      b.add('ball',light,.222*s+.032*s*j,1.271,.17-j*.021,.056,.274,.166,0,-s*.196,-.263)
  }
  b.add('ring',crease,0,1.113,-.007,.353,.274,.726,0,0,pi/2)
  b.add('ring',light,0,1.106,-.004,.369,.295,.676,0,0,pi/2)
  child(b.at(.096,1.278,.276,-.073),detail)
  if(!detail)return
  // Two beaded strands converge above a small cross.
  for(const s of sides)for(let i=0;i<23;i++){
    const t=i/22
    b.add('ball',i%5===0?crease:stone,.027+s*.091*(1-t**1.7),1.116-t*.453,.159+.014*t,
      .021,.023,.022)
  }
  for(let j=0;j<5;j++)b.add('ball',crease,.027,.638-.021*j,.175,.023,.024,.027)
  b.box(shadow,.027,.503,.179,.014,.088,.015)
  b.box(crease,.027,.521,.185,.062,.013,.013)
}
