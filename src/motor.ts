import * as T from 'three'
import type {Batch} from './kit'

// Join sections of a rounded body in metres. +Z is the front axle end.
// Rows: height, half-width, rear Z, front Z, corner exponent.
function shell(rows:number[][]) {
  const sides=40,vertices:number[]=[],indices:number[]=[]
  const power=(v:number,k:number)=>Math.sign(v)*Math.pow(Math.abs(v),k)
  for(let j=0;j<rows.length;j++){
    const [y,w,rear,front,k]=rows[j]
    for(let i=0;i<sides;i++){
      const a=2*Math.PI*i/sides
      vertices.push(w*power(Math.cos(a),k),y,(front+rear)/2+(front-rear)/2*power(Math.sin(a),k))
      const p=i+j*sides,q=(i+1)%sides+j*sides
      if(j)indices.push(p-sides,p,q,q,q-sides,p-sides)
    }
  }
  const last=(rows.length-1)*sides
  for(let i=1;i<sides-1;i++)indices.push(0,i,i+1,last,last+i+1,last+i)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return geo
}

export function coachwork() {
  const enamel=new T.MeshPhysicalMaterial({metalness:.38,roughness:.26,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.6})
  const windows=new T.MeshStandardMaterial({metalness:.64,roughness:.12,envMapIntensity:1.85})
  const tire=new T.MeshStandardMaterial({roughness:.86})
  const alloy=new T.MeshStandardMaterial({metalness:.65,roughness:.26})
  return {
    rubber:[new T.TorusGeometry(.251,.086,10,28).rotateY(Math.PI/2),tire],
    rim:[new T.CylinderGeometry(.194,.194,.045,24).rotateZ(Math.PI/2),alloy],
    paint:[new T.SphereGeometry(.5,16,10),enamel],
    hatch:[shell([
      [.245,.78,-1.86,1.86,.27],[.33,.87,-1.983,1.986,.22],[.42,.88,-2,2.014,.21],
      [.57,.875,-1.978,2,.18],[.71,.883,-1.958,1.973,.17],[.817,.889,-1.923,1.92,.2],
      [.87,.884,-1.918,1.81,.29],[.957,.85,-1.91,1.28,.32],[1.023,.826,-1.87,.938,.33]
    ]),enamel],
    canopy:[shell([[.975,.841,-1.875,1.12,.315],[1.075,.814,-1.794,.952,.31],[1.389,.69,-1.45,.393,.32],[1.454,.67,-1.38,.29,.34]]),windows],
    top:[shell([[1.402,.693,-1.46,.378,.29],[1.459,.674,-1.395,.308,.34],[1.51,.6,-1.22,.166,.37],[1.538,.32,-1.02,-.022,.5]]),enamel],
    // A taller rear quarter and a more vertical hatch on the crossover.
    wagonGlass:[shell([[.96,.842,-1.876,1.121,.231],[1.12,.816,-1.789,.92,.269],
      [1.443,.711,-1.652,.393,.247],[1.507,.695,-1.61,.334,.268]]),windows],
    wagonTop:[shell([[1.449,.731,-1.689,.418,.253],[1.529,.699,-1.655,.346,.271],
      [1.586,.61,-1.521,.113,.318],[1.597,.52,-1.347,.051,.382]]),enamel],
    // Compact single-cab pickups are common in the delivery bays.
    utility:[shell([
      [.278,.766,-2.063,2.079,.294],[.421,.864,-2.208,2.174,.216],
      [.684,.885,-2.221,2.156,.165],[.836,.892,-2.185,2.117,.146],
      [.908,.884,-2.183,2.048,.152],[1.039,.864,-2.156,1.378,.156],
      [1.056,.853,-2.152,1.224,.154]
    ]),enamel],
    utilityGlass:[shell([[1.039,.851,-.396,1.311,.193],[1.167,.822,-.389,1.161,.225],
      [1.505,.714,-.353,.628,.261],[1.563,.687,-.329,.513,.283]]),windows],
    utilityTop:[shell([[1.542,.715,-.394,.652,.264],[1.593,.709,-.394,.597,.244],
      [1.641,.627,-.306,.449,.311],[1.663,.385,-.179,.361,.409]]),enamel],
    classic:[shell([[.285,.677,-1.81,1.79,.49],[.435,.754,-1.97,2.02,.51],[.709,.778,-1.91,1.878,.69],[.941,.758,-1.63,1.36,.59],[1.072,.722,-1.42,1.013,.51]]),enamel],
    bubble:[shell([[1.035,.719,-1.441,1.034,.5],[1.37,.66,-1.14,.75,.43],[1.477,.571,-.986,.65,.58]]),windows],
    dome:[shell([[1.412,.649,-1.1,.743,.47],[1.511,.582,-.991,.64,.59],[1.558,.513,-.783,.497,.71],[1.609,.22,-.406,.175,.95]]),enamel],
  } as const
}

const dark=0x171a1c,silver=0xd6d4c8
// Intercity coaches for the terminal apron. The windshield, wheelbase,
// ventilation and side luggage doors are interpretations of two periods.
export function coach(b:Batch,period:boolean,color:number){
  const cream=0xf6edce,glass=0x365361,h=period?2.97:3.49
  b.add('body',cream,0,(h+.35)/2,0,2.49,h-.35,10.89)
  b.add('body',color,0,.89,0,2.55,1.03,10.95)
  b.box(dark,0,.41,0,1.96,.41,9.72)
  if(!period)b.add('body',0xe7e7d7,0,h+.09,-1.64,1.89,.25,4.83)
  const panes=period?11:8
  for(const s of [-1,1]){
    const side=b.at(s*1.246,0,0,s*Math.PI/2)
    side.box(color,0,h-.14,0,10.69,.16,.04)
    side.box(color,0,1.61,0,10.78,.13,.04)
    for(let i=0;i<panes;i++){
      const door=i===0&&s<0
      const x=s*(i-(panes-1)/2)*10.54/panes
      side.add('glass',glass,x,door?(h+.16)/2:(h+1.36)/2,.025,10.54/panes-(period?.1:.048),door?h-.81:h-2.08,.08)
      if(door)side.box(silver,x,1.45,.08,.04,h-.87,.037)
    }
    for(let i=-1;i<=1;i++){
      side.box(0x283844,i*1.48,.89,.043,.024,.91,.045)
      side.add('brass',silver,i*1.48-.28,1.26,.049,.24,.04,.06)
    }
    for(const z of [-3.51,3.38]){
      b.add('post',dark,1.11*s,.505,z,1.07,.42,1.07,0,Math.PI/2)
      b.add('post',silver,1.33*s,.505,z,.62,.061,.62,0,Math.PI/2)
      b.add('post',0x5b6160,1.38*s,.505,z,.26,.073,.26,0,Math.PI/2)
    }
    b.add('glass',glass,.582*s,(h+1.19)/2,5.452,1.12,h-1.83,.056)
    b.box(dark,1.34*s,2.27,5.17,.182,.43,.176)
    b.box(silver,1.19*s,2.46,5.16,.48,.044,.059)
    b.add('light',cream,.878*s,.832,5.487,.49,.18,.04)
    b.box(0x961814,1.069*s,1,-5.48,.19,.58,.04)
    b.box(silver,0,.41,5.45*s,2.44,.15,.14)
  }
  b.add('glass',glass,0,h-.91,-5.451,2.17,1.04,.063)
  for(let j=0;j<5;j++)b.box(dark,0,.78+j*.09,-5.489,1.66,.04,.05)
  b.box(dark,0,h-.4,5.45,1.47,.36,.07)
  b.box(cream,0,.63,5.49,.51,.15,.018)
}

export function car(b:Batch,paint:number,period:boolean,wagon=false) {
  if(wagon){
    // Keep this vehicle inside the van envelope used by the traffic check.
    b=b.at(0,0,0)
    b.transform.multiply(new T.Matrix4().makeScale(1.019,1.066,1.038))
  }
  b.add(period?'classic':'hatch',paint,0,0,0,1,1,1)
  b.add(period?'bubble':wagon?'wagonGlass':'canopy',0x375362,0,0,0,1,1,1)
  b.add(period?'dome':wagon?'wagonTop':'top',paint,0,0,0,1,1,1)
  b.box(dark,0,.296,0,1.48,.16,3.33)
  for(const s of [-1,1]){
    const r=period?.726:.84
    // Pillars follow the rake of the glasshouse.
    for(const [z,tilt] of [[period?.733:.633,period?-.53:-.86],[-.247,0],[period?-1.038:-1.486,.74]]){
      b.box(period?paint:dark,s*(r-.084),1.218,z,.084,tilt?.65:.47,period?.055:.102,0,s*(period?.15:.31),tilt)
    }
    b.add('brass',silver,s*r,1.009,-.25,.038,.039,period?1.81:2.174)
    b.add('paint',paint,s*(r+.104),1.102,.668,.273,.118,.17)
    b.add('paint',silver,s*(r+.036),.908,-.068,.047,.051,.186)
    if(!period) {
      b.add('paint',silver,s*.87,.917,-1.03,.046,.052,.167)
      b.box(dark,s*.883,.684,-.228,.014,.603,.012)
      b.add('body',dark,s*.874,.304,0,.043,.085,1.86)
    }
    for(const k of [-1,1]) {
      const z=k*1.26,x=s*(period?.787:.868)
      if(period)b.add('paint',paint,x*.87,.641,z,.47,.648,1.33)
      b.add('rubber',0x191b1d,x,.342,z,1,1,1)
      b.add('rim',period?silver:0x494f55,x+s*.067,.342,z,1,1,1)
      b.add('paint',silver,x+s*.082,.342,z,.085,period?.292:.114,period?.292:.114)
      if(!period)for(let i=0;i<5;i++){
        const a=i*Math.PI*.4
        b.add('brass',silver,x+s*.098,.342+.1*Math.cos(a),z+.1*Math.sin(a),.018,.17,.044,0,0,a)
      }
    }
    b.add('paint',0xc52216,s*(period?.644:.611),.779,period?-1.845:-1.912,period?.137:.41,.147,.151)
    b.add('paint',silver,s*(period?.67:.581),.731,period?1.82:1.943,period?.245:.528,.173,.145)
    b.add('light',0xffebc4,s*(period?.67:.581),.748,period?1.903:2.012,period?.119:.323,.054,.026)
    b.add('body',period?silver:dark,0,.371,s*2.002,1.59,.098,.115)
    b.box(0xf4efe3,0,.548,s*2.007,.421,.141,.032)
    for(let n=-3;n<=3;n++)b.box(dark,n*.047,.54,s*2.027,.022,.065,.01)
  }
  if(!period){
    b.add('body',dark,0,.666,1.991,.821,.164,.052)
    b.add('brass',silver,0,.712,2.029,.797,.028,.021)
    if(wagon){
      b.add('body',paint,0,1.508,-1.693,1.365,.073,.197)
      b.add('body',0xa52323,0,1.501,-1.793,.439,.032,.019)
      for(const s of [-1,1]){
        b.box(paint,s*.771,1.217,-1.667,.123,.592,.181,0,s*.263,.363)
        b.add('body',dark,s*.564,1.612,-.706,.058,.079,1.528)
        b.add('brass',silver,s*.561,1.649,-.706,.049,.023,1.439)
        b.add('body',dark,s*.884,.398,0,.065,.19,1.908)
        b.add('brass',silver,s*.908,.384,0,.026,.041,1.86)
        for(const z of [-1.26,1.26])b.add('arch',dark,s*.876,.349,z,.786,.769,.704,s*Math.PI/2)
        b.add('body',0xac2528,s*.69,.883,-1.884,.209,.239,.081)
      }
    }else b.add('body',paint,0,1.448,-1.425,1.24,.06,.27)
  }else b.add('paint',paint,0,.671,1.497,.984,.692,1.12)
}

// A parked commuter motorcycle. Reuse the vehicle meshes so a whole
// row of motorcycles can share the same wheels, paint and metal draws.
export function motorcycle(b:Batch,color:number){
  b.add('shade',0x212326,0,.032,0,1.16,1,2.53)
  for(const s of [-1,1]){
    const z=s*.639
    b.add('rubber',dark,0,.319,z,.66,.94,.94)
    b.add('rim',0x5c5f64,0,.319,z,2.3,.93,.93)
    for(let i=0;i<4;i++)b.add('brass',silver,0,.319,z,.128,.37,.024,0,0,i*Math.PI/4)
    b.add('brass',silver,s*.087,.661,.527,.046,.76,.055,0,0,-.32)
    b.box(dark,s*.138,.43,-.364,.042,.057,.665,0,0,-.32)
    b.box(dark,s*.31,1.023,.39,.19,.043,.051)
    b.add('brass',silver,s*.299,1.129,.417,.019,.247,.019,0,-s*.34)
    b.add('paint',dark,s*.34,1.233,.424,.15,.102,.082)
  }
  b.add('body',0x393a38,0,.477,-.087,.367,.388,.561)
  b.add('body',color,0,.648,-.303,.365,.194,.858,0,0,.096)
  b.add('paint',color,0,.799,.171,.443,.369,.554)
  b.add('body',dark,0,.798,-.359,.354,.136,.726,0,0,.094)
  b.add('paint',color,0,.935,.5,.326,.269,.261)
  b.add('paint',0xfff5c8,0,.942,.608,.252,.183,.099)
  b.add('paint',0xaf2514,0,.742,-.754,.29,.107,.093)
  b.add('brass',silver,0,1.021,.397,.601,.04,.04)
  b.add('brass',silver,.209,.374,-.524,.11,.114,.63,0,0,.181)
  b.box(dark,-.185,.148,.006,.034,.39,.032,0,-.568)
}


// A low bonnet in front of the short cab, with a separate bed liner,
// tailgate, step bumper and wheel arches. The bed corners sit above
// the rear wheels. This fits inside the same swept volume as the van.
export function pickup(b:Batch,paint:number,crew=false){
  // Extend the roof and side glass back to the second row. Keep the
  // windscreen over the front axle and shorten the load bed accordingly.
  if(crew){
    b=b.at(0,0,0)
    b.transform.multiply(new T.Matrix4().makeScale(1.078,1.084,1.14))
  }
  const cab=crew?.845:0,rear=-.374-cab
  const rail=0x252931,aluminium=0x98a1a6
  b.add('utility',paint,0,0,0,1,1,1)
  b.add('utilityGlass',0x354859,0,0,-1.311*cab/1.707,1,1,1+cab/1.707)
  b.add('utilityTop',paint,0,0,-.652*cab/1.046,1,1,1+cab/1.046)
  b.box(dark,0,.322,0,1.571,.155,3.461)
  b.add('body',crew?rail:0x554d49,0,1.068,-1.251-cab/2,1.609,.051,1.694-cab)
  b.add('body',dark,0,1.081,-2.106,1.651,.074,.091)
  b.add('body',paint,0,1.329,rear,1.581,.466,.145)
  b.add('glass',0x3b4951,0,1.313,rear-.08,1.249,.337,.029)
  b.add('body',0xb3261f,0,1.546,rear-.074,.379,.069,.044)
  if(!crew)for(let j=-5;j<=5;j++)b.box(rail,j*.132,1.101,-1.296,.049,.03,1.506)
  b.add('body',rail,0,.311,-2.171,1.77,.179,.183)
  b.add('body',dark,0,.843,-2.209,.302,.08,.069)
  b.add('body',dark,0,.652,2.151,.893,.364,.055)
  for(let i=-1;i<=1;i++)b.add('brass',aluminium,0,.683+i*.076,2.186,.844,.019,.018)
  b.add('brass',silver,0,1.595,rear-.162,1.379,.073,.079)
  for(const s of [-1,1]){
    b.box(0xe8e5db,0,.46,s*2.206,.431,.143,.037)
    for(let j=-3;j<=3;j++)b.box(rail,j*.051,.451,s*2.229,.022,.076,.012)
    b.add('body',rail,s*.817,1.09,-1.26-cab/2,.1,.086,1.793-cab)
    b.add('brass',silver,s*.676,1.295,rear-.167,.065,.594,.067,0,s*.151)
    b.add('brass',silver,s*.727,1.326,rear-.388,.062,.658,.066,0,s*.151,.891)
    b.box(paint,s*.774,1.304,rear+.056,.118,.547,.195,0,s*.287)
    b.box(paint,s*.744,1.305,.833,.082,.773,.089,0,s*.237,-.972)
    b.box(rail,s*.84,1.054,.396-cab/2,.051,.074,1.568+cab)
    if(crew){
      b.box(rail,s*.783,1.304,-.292,.109,.536,.109,0,s*.286)
      b.box(rail,s*.884,.729,-.292,.018,.618,.014)
      b.add('brass',silver,s*.891,.904,-.911,.05,.049,.172)
      b.add('body',rail,s*.897,.328,0,.121,.069,1.961)
      b.add('brass',silver,s*.946,.348,0,.044,.046,1.918)
      b.add('body',rail,s*.549,1.639,-.299,.069,.063,1.317)
    }
    b.add('paint',rail,s*.93,1.134,1.033,.263,.147,.159)
    b.add('brass',silver,s*.891,.904,-.129,.05,.049,.172)
    b.add('paint',0xba2923,s*.683,.829,-2.181,.332,.347,.127)
    b.add('paint',silver,s*.688,.764,-2.22,.296,.061,.068)
    b.add('paint',silver,s*.614,.806,2.068,.489,.211,.172)
    b.add('light',0xfff7d8,s*.587,.854,2.138,.311,.041,.043)
    b.add('body',rail,s*.872,.403,0,.077,.121,1.955)
    for(const z of [-1.366,1.392]){
      const x=.864*s
      b.add('rubber',dark,x,.358,z,1,1.071,1.071)
      b.add('rim',rail,x+.093*s,.358,z,1,1.051,1.051)
      b.add('paint',silver,x+.114*s,.358,z,.078,.168,.168)
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3
        b.add('brass',aluminium,x+.119*s,.358+.126*Math.cos(a),z+.126*Math.sin(a),.024,.131,.059,0,0,a)
      }
      b.add('arch',rail,x,.364,z,.793,.785,.722,s*Math.PI/2)
    }
  }
}

// Shared between moving traffic and parked delivery vehicles.
export function van(b:Batch,color:number,period:boolean) {
  const length=4.6,pi=Math.PI,ink=0x211e1b,chrome=0xc8ccc1,ivory=0xffedcf,sides=[-1,1]
  b.box(ink,0,.313,0,1.49,.209,length-.71)
  b.add('body',color,0,.712,0,1.81,.814,length-.132)
  b.add('body',period?ivory:color,0,1.411,0,1.713,1.195,4.37)
  b.add('body',period?ivory:color,0,2.017,0,1.8,.145,4.438)
  b.add('body',ink,0,.674,2.244,.88,.23,.071)
  for(const s of sides){
    b.box(color,s*.708,.699,0,.21,.636,2.07)
    b.add('brass',chrome,s*.838,.406,0,.121,.089,2.03)
    b.add('brass',chrome,s*.823,.873,0,.052,.044,2.778)
    b.add('brass',chrome,s*.839,1.034,.176,.035,.042,.215)
    b.add('brass',chrome,0,.4,s*(length/2-.012),1.67,.14,.148)
    b.add('glass',0x435860,0,1.507,s*2.189,1.49,.612,.027)
    for(const k of sides) {
      const u=s*.763,z=k*1.425
      for(const [r,dx,mat] of [[.664,.065,ink],[.493,.172,period?ivory:0x28292c],[.398,.18,period?ink:0x9da1a5],[.314,.19,chrome]]) {
        b.add('post',mat,u+s*dx,.343,z,r,dx<.1?.219:.033,r,0,pi/2)
      }
      b.add('ball',chrome,u+s*.208,.343,z,.086,.287,.287)
      b.add(k===1?'light':'ball',k===1?0xffefba:0xaa2118,s*.632,.794,k*2.222,.36,.172,.145)
    }
    for(let i=0;i<4;i++)b.add('glass',0x506978,s*.866,1.5,i-1.5,.031,.6,.88)
  }
  b.box(0x333437,0,.597,-length/2+.011,.465,.155,.074)
  for(let i=0;i<6;i++)b.box(chrome,i*.054-.143,.6,-length/2-.033,.029,.071,.014)
}
