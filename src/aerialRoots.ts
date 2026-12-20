import * as T from 'three'
import type {Batch} from './kit'

type Knot=[x:number,y:number,z:number,r:number]
const pi=Math.PI
const at=(a:number,d:number,h:number,r:number):Knot=>[Math.cos(a)*d,h,Math.sin(a)*d,r]
const between=(a:Knot,b:Knot,u:number):Knot=>a.map((x,i)=>x+u*(b[i]-x)) as Knot
const branches=10
function limb(j:number){
  const a=j*2.399+.22+.21*Math.sin(j*7.721)
  const low=j%3===0,tilt=Math.sin(j*1.53)*.591
  const points=[
    at(a,.36,1.16,.722),at(a-.07,.646,(low?2.64:3.42)+tilt,.54+.049*tilt),
    at(a+.06+tilt*.12,1.91,(low?3.838:5.361)+tilt,.434),at(a-.15+tilt*.36,4.61,(low?4.587:7.758)+tilt,.33),
    at(a-.212,7.65,low?5.635:8.461,.263),at(a-.18,10.79,low?6.629:10.968,.175),
    at(a-.3,12.715,low?7.957:11.363,.074)
  ]
  const fork=[
    points[2],at(a+.26,3.4,6.971,.29),at(a+.42,5.45,9.682,.221),
    at(a+.55,6.692,11.836,.143),at(a+.518,7.724,14.227,.071)
  ]
  return {a,low,points,fork}
}

function source(){
  let seed=78347
  return ()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
}

function timber(){
  const positions:number[]=[],colors:number[]=[],faces:number[]=[],roll=source()
  function stem(knots:Knot[],sides:number,colour:number,flute=.06){
    const curve=new T.CatmullRomCurve3(knots.map(([x,y,z])=>new T.Vector3(x,y,z)))
    const steps=(knots.length-1)*(sides>7?3:2)
    const {normals,binormals}=curve.computeFrenetFrames(steps,false)
    const first=positions.length/3,tint=new T.Color(colour)
    const profile=Array.from({length:sides},()=>2*roll()-1)
    const p=new T.Vector3()
    for(let k=0;k<=steps;k++){
      const t=k/steps,u=curve.getUtoTmapping(t,0)*(knots.length-1),i=Math.min(knots.length-2,Math.floor(u))
      const radius=knots[i][3]+(knots[i+1][3]-knots[i][3])*(u-i)
      const centre=curve.getPointAt(t)
      for(let m=0;m<sides;m++){
        const theta=m*2*pi/sides
        const flare=profile[m]*flute
        const r=radius*(1+flare+.026*Math.sin(7*theta+9*t))
        p.copy(centre).addScaledVector(normals[k],Math.cos(theta)*r)
          .addScaledVector(binormals[k],Math.sin(theta)*r)
        positions.push(p.x,p.y,p.z)
        const f=(.85+flare+.165*profile[m]+.137*roll())*(.655+Math.min(1,Math.max(0,p.y/3))*.345)
        colors.push(tint.r*f,tint.g*f,tint.b*f)
        const left=first+k*sides+m,right=first+k*sides+(m+1)%sides
        if(k)faces.push(left-sides,right-sides,left,left,right-sides,right)
        if(m>0&&m<sides-1){
          if(k===0)faces.push(first,right,left)
          if(k===steps)faces.push(first+k*sides,left,right)
        }
      }
    }
  }
  function finish(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.setIndex(faces)
    geo.computeVertexNormals()
    return geo
  }
  return {stem,finish,roll}
}

// One mesh for the spreading trunk on the park side of the crossing.
// Sections follow a curved centreline. The radial ridges extend through
// consecutive rings, deepening where roots divide near the pavement.
export function rootWood(){
  const {stem,finish,roll}=timber()
  stem([[0,-.265,0,1.49],[.072,.641,-.047,1.248],[-.077,2.497,.053,1.156],
    [.09,3.448,.112,1.014],[-.485,5.129,.32,.898],[.433,7.935,.411,.621],
    [-.17,12.179,.381,.432],[.568,16.004,.618,.146]],32,0x635142,.172)
  for(let j=0;j<branches;j++){
    const {points,fork,a,low}=limb(j)
    stem(points,11,0x594c3b)
    stem(fork,8,0x675543)
    stem([points[4],at(a+.01,8.39,low?6.336:10.211,.138),
      at(a+.112,10.423,low?7.556:11.41,.093),at(a+.137,11.46,low?8.324:12.882,.049)],6,0x5c503b)
    for(let k=0;k<4;k++){
      const q=between(points[2],points[3],roll()*.843),r=.023+roll()*.042
      const [x,y,z]=q,t=.713+roll()*1.485
      stem([[x,y,z,r],[x+.136,y-.706,z-.104,r*.67],
        [x+.152,y-t*.82,z+.109,r*.49],[x+.123,y-t,z+.09,.009]],5,0x83664b)
    }
  }
  // Buttresses at the edge of the pavement flatten towards the street.
  for(let j=0;j<53;j++){
    const a=j*2.399,r=.068+roll()**2*.241
    const long=j%3===0,d=(long?4.91:2.312)+roll()*1.242
    const limit=Math.min(d,Math.sin(a)<-.4?2.38:6.6)
    const h=3.164+roll()*2.164
    const start=at(a,.671,h,r*.49)
    stem([start,at(a+.241,1.035,3.11,r*.67),at(a+.102,1.27,2.265,r*.851),
      at(a-.034,1.26,1.12,r),at(a+.035,1.56,.296,r*.894),
      at(a+.122,1.947,.101,r*.725),at(a+.188,limit*.87,.012,r*.483),
      at(a+.254,limit,-.128,r*.341)],7,[0x836749,0x544438,0x65503e,0x75614f][j%4],.114)
  }
  // Fine plaits project beyond the buttresses. Vary their starting
  // heights so the thick limbs are still visible between the bundles.
  for(let j=0;j<78;j++){
    const a=j*2.399+.115,r=.024+roll()**2*.071
    const h=3.318+roll()*2.417,lean=roll()-.5
    const d=1.466+roll()*.253
    stem([at(a-.37,.715,h,r*.39),at(a+.171,d-.31,h*.754,r*.76),
      at(a+.109+lean*.36,d,h*.51,r),at(a+lean*.42,d+.095,h*.38,r*.91),
      at(a+lean*.83,d+.055,h*.184,r*.89),at(a+lean*.68,d+.17,.126,r*.94),
      at(a+lean*.45,d+.501,-.098,r*.783)],5,[0x896e4d,0x564a3d,0x716247,0x867665][j%4])
  }
  return finish()
}

export function aerialRoots(b:Batch,detail:boolean){
  b.add('rootWood',0xffffff,0,0,0,1,1,1)
  const roll=source()
  const tuft=(p:Knot,w:number,h:number,light:boolean)=>{
    const [x,y,z]=p
    const hue=light?[0x9eb263,0x96aa55,0x96b46e]:[0x49713f,0x487656,0x698142]
    const a=roll()*pi,tint=hue[Math.floor(roll()*3)]
    for(let i=0;i<(detail?3:2);i++)b.add('leaf',tint,x,y,z,w,h,1,a+i*1.327,roll()*.651-.317,i?roll()*.484:1.153)
  }
  for(let i=0;i<branches;i++){
    const {points,fork,low,a}=limb(i)
    tuft(points[6],7.311,6.22,!low)
    tuft(fork[4],10.141,9.744,true)
    tuft(at(a+.154,11.442,low?8.267:12.637,0),7.68,6.762,!low)
    tuft(at(a,6.833,9.329,0),9.83,7.547,false)
    if(!detail)continue
    for(let j=0;j<3;j++){
      const u=between(points[3+j],points[4+j],.72)
      tuft(u,3.221+roll()*2.132,2.377+roll()*.682,false)
    }
    for(let j=0;j<6;j++){
      const [x,y,z]=between(points[2],points[3],roll())
      const branch=b.at(x,y-.35,z,a+j*2.399)
      for(let k=0;k<5;k++){
        const q=k*1.573
        branch.add('blade',k%2?0x407445:0x69843d,.123*Math.cos(q),-.157-.083*k,
          .122*Math.sin(q),.148,.378,.058,-q,-.624+.158*k)
      }
    }
  }
  tuft([0,15.422,0,1],13.816,9.66,true)
}


// Most of the trunks on this side have been hard-pruned. A fluted
// base splits into short, nearly horizontal forks below a shallow crown.
// Keep the walking edge clear of the short buttresses on the paving.
export function streetWood(cut=false){
  const {stem,roll,finish}=timber()
  stem([[0,-.107,0,.498],[.016,.18,.012,.381],[-.066,.81,.017,.299],
    [.048,1.078,-.028,.275],[.054,cut?1.178:1.513,-.06,.247]],19,0x746959,.167)
  for(let i=0;i<15;i++){
    const a=i*2.399,r=.064+roll()*.07
    stem([at(a,.081,1.119+roll()*.134,r*.72),at(a-.106,.233,.726,r*.844),
      at(a-.224,.293,.335,r),at(a-.086,.446,.135,r*.91),
      at(a+.218,.644+roll()*.182,.031,r*.59),at(a+.25,.773+roll()*.157,-.067,r*.356)],
      6,i%2?0x817460:0x5d5246,.129)
  }
  if(cut){
    const ends:Knot[]=[[.249,1.544,-.058,.181],[-.237,1.313,.053,.16],[.119,1.177,.288,.103]]
    for(const [x,y,z,r] of ends){
      stem([[0,.636,0,r*1.274],[x*.61,1.037,z*.71,r*1.185],[x,y,z,r]],11,0x705b46,.128)
      for(const [f,c] of [[.84,0xc8a671],[.627,0xb38b5e],[.223,0xdab882]])stem(
        [[x,y-.039,z,r*f],[x,y+.008-.009*f,z,r*f]],10,c)
    }
  }else for(let j=0;j<7;j++){
    const a=j*2.399+.063*roll(),h=2.667+roll()*.812,d=1.638+roll()*.402
    const split=at(a+.119,.941,h-.546,.131)
    stem([at(a,.138,1.041,.181),at(a-.133,.449,1.714,.164),split,
      at(a-.112,d*.84,h-.234,.096),at(a-.088,d,h,.052),at(a+.027,d+.416,h+.624,.026)],
      8,j%3===0?0x87745e:0x675b48,.114)
    stem([split,at(a+.342,1.205,h,.076),at(a+.484,1.464,h+.637,.042),
      at(a+.363,1.794,h+1.23,.024)],6,0x705b4c)
  }
  return finish()
}

export function clippedTree(b:Batch,h:number,d:number,seed:number,split=false,full=false){
  if(split)b.add('splitWood',0xffffff,0,0,0,1,h/10.73,1,seed)
  else b.add('streetWood',0xffffff,0,0,0,d/8,h/6.48,d/8,seed)
  b.add('shade',0x393527,0,.023,0,d*.644,1,d*.631)
  for(let j=0;j<24;j++){
    const a=j*2.4+seed,r=j===0?0:d*(.197+.096*Math.cos(j*3.312))
    const y=h*(.668+.051*Math.cos(a*2)+.094*(j%2))
    const bush=b.at(r*Math.cos(a),y,r*Math.sin(a),a)
    const c=[0x4d7045,0x719048,0x5b7f47,0x87a353,0x6c9344][j%5]
    const w=(.373+.121*Math.sin(j*2.281))*d,high=(j%2?.374:.443)*h
    for(let i=0;i<3;i++)
      bush.add('leaf',c,0,0,0,w,high,1,i*1.241,.351*Math.sin(a+i),.319*Math.cos(a+3*i))
    if(full){
      // On untrimmed trees some branches hang much lower than the rest.
      const fall=Math.min(h*(.066+.111*Math.cos(a*4)),y-.603-high*.564-2.307)
      for(const s of [-1,1])
        bush.add('leaf',s<0?0x405e35:0x57703a,0,-.603-fall,.185*s,w*.808,high,1,a+s,fall*.349,s*.562)
    }else bush.add('leaf',0x476638,0,-.836,0,w,high,1,a,0,1.462)
  }
}

// One low fork beside Sete de Setembro divides again into four old
// leaders. Their bases share a root flare rather than a single tall shaft.
export function splitWood(){
  const {stem,finish}=timber()
  stem([[0,-.23,0,.537],[.017,.192,.033,.424],[-.018,.674,.08,.308]],19,0x6d604f,.285)
  for(let i=0;i<14;i++){
    const a=2.4*i
    stem([at(a,.147,.729,.139),at(a+.106,.316,.242,.146),
      at(a-.128,.636,.066,.111),at(a+.053,1.032,-.066,.061)],7,0x726354,.21)
  }
  for(let i=0;i<4;i++){
    const a=i*1.57+.295
    const split=at(a-.179,.59+(i%2)*.231,3.917+i*.197,.154)
    stem([at(a,.131,.107,.263),at(a-.217,.278,.831,.193),
      at(a+.151,.321,1.784,.168),at(a+.026,.524,2.956,.179),split,
      at(a+.159,1.384,5.713,.123),at(a+.276,1.775,6.927,.081),
      at(a+.167,2.158,7.984,.051)],11,i%2?0x706053:0x564e46,.147)
    for(const s of [-1,1]){
      stem([split,at(a+.219*s,1.146,4.912,.11),at(a+.378*s,1.759,5.598,.073),
        at(a+.507*s,2.671,6.342,.052),at(a+.437*s,3.118,6.976,.023)],7,0x554538)
    }
  }
  return finish()
}
