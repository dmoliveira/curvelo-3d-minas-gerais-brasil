import type {Batch,Walls} from './kit'
import type {Surface} from './city'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import {markings} from './pedroStreet'
import {hotelCurb} from './busStop'
import {westLane} from './westPark'
import {decks,half,run,rise,refuge,stationIsland,painted} from './raised'

const pi=Math.PI,chalk=0xfff6de,ink=0x26262b,brick=0xb45346,amber=0xf8b937

export function crossing(b:Batch,ground:Ground,deck:typeof decks[number],flat=false){
  const {x,z,u,v,n,length,c,s,yaw}=deck
  const angle=Math.atan(rise/run),pitch=Math.atan2(ground(u,v)-ground(x,z),length)
  const midX=(x+u)/2,midZ=(z+v)/2
  const tilt=Math.atan2(ground(midX-half*s,midZ+half*c)-ground(midX+half*s,midZ-half*c),half*2)
  // One segment per stripe. The centre line and the edges of the ramp
  // follow the slight change of grade between the footways.
  for(let i=0;i<n;i++){
    const width=length/n,px=x+c*(i+.5)*width,pz=z+s*(i+.5)*width
    const strip=b.at(px,ground(px,pz),pz,yaw)
    if(flat){
      strip.box(i%3===0?0xb86857:0xad5c50,0,.038,0,width+.007,.014,half*1.94,0,pitch,-tilt)
      strip.box(0xf4e9d3,0,.051,0,width*.479,.009,half*1.727,0,pitch,-tilt)
      continue
    }
    strip.box(i%3===0?0xb45649:brick,0,rise/2,0,width+.004,rise+.046,half*2,0,pitch,-tilt)
    strip.box(chalk,0,rise+.028,0,width*.48,.011,half*1.792,0,pitch,-tilt)
    for(const dir of [-1,1]){
      const side=dir*(half+run/2),slope=dir*angle-tilt
      strip.box(0xb6594c,0,rise/2+side*tilt,side,width+.003,.041,Math.hypot(run,rise)+.012,0,pitch,slope)
      const arrow=strip.at(0,0,0,dir>0?pi:0)
      arrow.add('gable',chalk,0,rise/2+side*tilt+.024,-half-run*.5,width*.703,run*.809,.009,0,-pitch*dir,pi/2-dir*slope)
    }
  }
  for(const [a,bz,dir] of [[x,z,-1],[u,v,1]]){
    if(dir===deck.flushEnd)continue
    const px=a+c*dir*.496,pz=bz+s*dir*.496
    const rest=b.at(px,ground(px,pz)-(flat?.058:0),pz,yaw)
    rest.box(0xda9f4b,0,.086,0,1.041,.101,1.834,0,pitch,-tilt)
    for(let i=-2;i<=2;i++)rest.box(0xf9c465,i*.166,.142+pitch*i*.166,0,.059,.017,1.684,0,pitch,-tilt)
    for(const s of [-1,1])rest.box(chalk,0,.141,s*.962,1.089,.016,.086,0,pitch,-tilt)
  }
}

// Warm paving slabs inside the white curb. Clip each course to the
// two active edges so it never covers the adjacent asphalt.
function slabs(b:Batch,ground:Ground){
  for(let z=-395.667;z<=-384.89;z+=.312){
    const limits:number[]=[]
    for(let i=0;i<refuge.length;i++){
      const [x,a]=refuge[i],[u,d]=refuge[(i+1)%refuge.length]
      if((a>z)!==(d>z))limits.push(x+(u-x)*(z-a)/(d-a))
    }
    const left=Math.min(...limits)+.064,right=Math.max(...limits)-.072
    for(let i=0,x=left;x<right-.026;i++){
      const end=Math.min(right,Math.floor(x/.842+1)*.842)
      if(end-x>.031){
        const mid=(x+end)/2
        b.box(i%3===1?0xb8a182:0xbea584,mid,ground(mid,z)+.078,z,end-x-.012,.084,.302)
      }
      x=end+.001
    }
  }
}

export function raisedSign(pole:Batch){
  pole.box(0x595757,0,3.004,0,.801,1.051,.062)
  pole.box(amber,0,3.004,.045,.76,1.009,.061)
  pole.box(ink,0,3.148,.083,.502,.502,.015,0,pi/4)
  pole.box(amber,0,3.148,.103,.447,.447,.019,0,pi/4)
  pole.add('disk',ink,-.017,3.291,.126,.096,.096,1)
  pole.box(ink,0,3.157,.132,.066,.177,.012,0,.318)
  for(const s of [-1,1]){
    pole.box(ink,s*.049,3.047,.138,.038,.16,.013,0,s*.628)
    pole.box(ink,s*.084,3.194,.138,.032,.16,.013,0,s*.872)
  }
  pole.letters('TRAVESSIA',ink,0,2.756,.099,.651,.122)
  pole.letters('ELEVADA',ink,0,2.616,.099,.585,.116)
}

function signs(b:Batch,walls:Walls,ground:Ground){
  const post=(x:number,z:number,h:number,yaw:number)=>{
    const base=b.at(x,ground(x,z)+.113,z,yaw)
    base.add('post',0x565355,0,h/2,0,.078,h,.078)
    walls.add(x,z,.091,.091)
    return base
  }
  const arrow=post(161.484,-395.323,2.842,pi-.152)
  arrow.add('disk',0x545153,0,2.481,-.089,.781,.781,1,pi)
  arrow.add('disk',chalk,0,2.481,.058,.757,.757,1)
  arrow.add('ring',0xc23932,0,2.481,.067,.801,.801,.32)
  arrow.box(ink,0,2.481,.083,.098,.521,.024,0,.692)
  arrow.box(ink,.061,2.291,.083,.281,.082,.028)
  arrow.box(ink,.161,2.386,.083,.084,.281,.028)
  for(const [x,z,yaw] of [[161.542,-393.465,pi-.134],[165.641,-387.877,.582],[161.061,-385.244,1.662]]){
    const pole=post(x,z,3.447,yaw)
    raisedSign(pole)
    if(z< -391){
      pole.box(ink,0,.584,.046,.774,1.11,.099)
      pole.letters('MOTO',chalk,0,.908,.105,.605,.298)
      pole.letters('TÁXI',chalk,0,.619,.105,.574,.293)
      pole.box(chalk,0,.268,.106,.486,.087,.021)
      pole.add('gable',chalk,-.223,.268,.109,.235,.158,.026,0,pi/2)
      walls.add(x,z,.774,.148,yaw)
    }
  }
}

function edge(b:Batch,ground:Ground,x:number,z:number,u:number,v:number,limit=false){
  const len=Math.hypot(u-x,v-z),n=Math.ceil(len/.557),yaw=Math.atan2(u-x,v-z)
  for(let j=0;j<n;j++){
    const t=(j+.5)/n,px=x+(u-x)*t,pz=z+(v-z)*t
    const cut=painted.some(({x,z,u,v})=>Math.min(Math.hypot(px-x,pz-z),Math.hypot(px-u,pz-v))<1.331)
    if(cut)continue
    const ramp=decks.some(({x,z,u,v})=>Math.min(Math.hypot(px-x,pz-z),Math.hypot(px-u,pz-v))<1.154)
    const step=len/n,dx=(u-x)/n*.5,dz=(v-z)/n*.5
    const slope=Math.atan2(ground(px-dx,pz-dz)-ground(px+dx,pz+dz),step)
    b.box(limit?0xc6bcac:0xf1e7d5,px,ground(px,pz)+(ramp?.024:.036),pz,.161,ramp?.157:.209,step+.003,yaw,0,slope)
  }
}

export function travessia(b:Batch,walls:Walls,ground:Ground,walk:Surface,road:Surface){
  const stripe=markings(b,ground)
  // Close the gap left between the estimated 8 m carriageways. The
  // island tapers southward to the link over to Rua Raimunda Souza Marques.
  road.patch([[15613,-41678],[16533,-41676],[16826,-40315],[17881,-38998],
    [17901,-38378],[15626,-37369],[15504,-39077]],ground,.015)
  walk.patch(refuge.map(([x,z]):Pair=>[x*100,z*100]),ground,.112)
  // White curb enclosing the refuge with a shallow cut by each ramp.
  for(const [i,[x,z]] of refuge.entries()){
    const [u,v]=refuge[(i+1)%refuge.length]
    edge(b,ground,x,z,u,v)
  }
  slabs(b,ground)
  for(const deck of decks)crossing(b,ground,deck)
  for(const stripe of painted)crossing(b,ground,stripe,true)
  seteCrossing(b,walls,walk,road,ground)
  signs(b,walls,ground)
  for(const [from,to] of [[-418,-394.2],[-394.2,-378.635]])
    edge(b,ground,hotelCurb(from),from,hotelCurb(to),to,true)
  for(const z of [-376.304,-369.508])edge(b,ground,146.21,z,151.438,z,true)
  const left=(z:number)=>westLane.x(z)-westLane.west
  edge(b,ground,151.438,-369.508,152.79,-367.33,true)
  // Lower the kerb at 487, leaving a level approach to the sliding doors.
  for(const [a,c] of [[-367.33,-271.11],[-267.06,-237.94]])edge(b,ground,left(a),a,left(c),c,true)
  edge(b,ground,left(-237.94),-237.94,145.823,-236.949,true)
  edge(b,ground,145.823,-236.949,144.523,-236.836,true)
  edge(b,ground,144.523,-236.836,142.296,-237.711,true)
  // Double yellow opens into a chevron. The red table has its own
  // white stop line on the approach from São Geraldo.
  for(const s of [-1,1]){
    stripe(158.54+s*.126,-418.427,159.6+s*.126,-405.006,.112,amber,.039)
    stripe(159.6+s*.126,-405.006,161.524+s*1.07,-395.236,.127,amber,.039)
  }
  stripe(160.454,-395.236,160.358,-393.445,.107,amber,.039)
  stripe(162.594,-395.236,163.125,-394.28,.11,amber,.039)
  for(let j=0;j<5;j++){
    const t=j*.176+.146,z=-405.006+9.771*t
    stripe(159.474+t*.985,z,159.726+t*2.866,z-.131,.286,amber,.04)
  }
  stripe(154.021,-393.934,160.25,-393.561,.352,chalk,.041)
  stripe(165.816,-388.837,175.154,-391.941,.306,chalk,.041)
}

// A short refuge separates the last crossing from the station apron.
// White edges follow the curved corner at the park. Stop the curb on
// each side of the accessible ramp in front of the office and school.
function seteCrossing(b:Batch,walls:Walls,walk:Surface,road:Surface,ground:Ground){
  const outline=(points:number[][],pale=false)=>{
    for(let i=1;i<points.length;i++)
      edge(b,ground,points[i-1][0],points[i-1][1],points[i][0],points[i][1],!pale)
  }
  const mark=markings(b,ground)
  const cm=(points:number[][]):Pair[]=>points.map(([x,z])=>[100*x,100*z])
  // Repave the two gaps between the centre-line ribbons. The park
  // side follows its own polygon, making room for parallel parking.
  road.patch(cm([[178.99,-385.3],[220.22,-381.353],[224.295,-377.353],
    [218.098,-373.422],[179.005,-377.17]]),ground,.017)
  road.patch(cm([[218.05,-374.223],[223.593,-382.625],[233.81,-382.01],
    [236.254,-375.542],[227.586,-367.191],[218.153,-370.1]]),ground,.018)
  walk.patch(cm(stationIsland),ground,.109)
  outline([...stationIsland,stationIsland[0]],true)
  const turn:Pair[]=[[209.994,-374.365],[216.55,-373.717],[217.672,-373.495],
    [218.514,-373.016],[218.925,-372.272],[218.984,-371.328],[218.67,-370.183],
    [217.297,-365.811],[215.214,-359.057]]
  walk.patch(cm([...turn,[213.915,-359.41],[214.338,-368.744],[209.987,-370.3]]),ground,.027)
  road.patch(cm([[218.974,-371.331],[222.825,-370.702],[219.249,-357.464],
    [215.198,-359.086],[217.297,-365.811],[218.67,-370.183]]),ground,.021)
  outline([[179.372,-377.146],...turn])
  outline([[179.38,-387.805],[217.67,-383.333],[221.986,-382.844],[222.643,-383.097],
    [223.103,-383.621],[223.449,-386.763],[223.742,-390.137]])
  outline([[231.848,-390.052],[231.471,-386.067],[231.286,-383.764],[231.54,-382.563],
    [232.196,-381.983],[233.015,-381.575],[235.671,-381.302],[240.031,-380.88]])
  outline([[225.987,-362.722],[224.675,-358.829]])
  walk.patch(cm([[221.911,-384.911],[223.282,-384.822],[222.65,-383.104],
    [221.784,-382.823],[221.249,-383.279]]),ground,-.022)
  // The street tree stands in a rectangular raised bed immediately
  // north of the south zebra. Keep the bin away from each curb ramp.
  const bed=b.at(216.826,ground(216.826,-369.347),-369.347,1.267)
  bed.box(0x708846,0,.118,0,2.426,.165,1.483)
  for(const s of [-1,1]){
    bed.box(0xe4d6be,1.235*s,.145,0,.131,.342,1.672)
    bed.box(0xe4d6be,0,.147,.779*s,2.442,.352,.132)
  }
  walls.add(216.826,-369.347,2.426,1.483,1.267)
  const bin=bed.at(1.775,0,.298,.286),green=0x226641
  bin.add('arch',green,0,1.114,0,.765,.759,.625)
  for(const d of [-1,1])bin.add('post',green,.353*d,.542,0,.047,1.178,.047)
  bin.add('post',0xe2e3cc,0,.815,0,.512,.493,.512)
  bin.add('ball',0xe2e3cc,0,1.065,0,.514,.244,.517)
  bin.box(ink,0,.974,.256,.292,.105,.031)
  walls.add(bin.transform.elements[12],bin.transform.elements[14],.619,.532,1.553)
  const [a,c]=stationIsland[1],[u,v]=stationIsland[2]
  mark(a,c+.081,u,v+.081,.187,chalk,.146)
  mark(234.44,-375.261,234.209,-373.64,.112,chalk,.138)
  mark(234.44,-375.261,232.488,-375.502,.112,chalk,.138)
  // Splitter marking and three round inspection covers visible when
  // looking back at the bus bay from Desembargador Barata.
  const tip=[220.904,-379.889],left=[224.692,-380.166],right=[223.408,-377.325]
  const line=(p:number[],q:number[])=>mark(p[0],p[1],q[0],q[1],.128,chalk,.042)
  line(tip,left);line(left,right);line(right,tip)
  for(const t of [.32,.541,.751]){
    const point=(p:number[])=>p.map((x,i)=>tip[i]+(x-tip[i])*t)
    const mid=[tip[0]+2.935*t-.313,tip[1]+1.102*t-.122]
    line(point(left),mid);line(mid,point(right))
  }
  for(const [x,z] of [[227.37,-379.439],[229.072,-379.035],[228.85,-380.78]]){
    const lid=b.at(x,ground(x,z)+.042,z,-.11)
    lid.box(0x80786c,0,-.012,0,.948,.018,.922)
    lid.add('post',0x4b4a46,0,.004,0,.594,.022,.594)
    for(let j=-3;j<=3;j++)lid.box(0x797671,0,.018,j*.064,.529-.036*Math.abs(j),.009,.023)
  }
  const sign=b.at(227.571,ground(227.571,-364.093),-364.093,-.338).at(0,0,.158)
  sign.box(ink,0,2.285,0,.755,1.068,.063)
  sign.box(amber,0,2.285,.042,.698,1.034,.045)
  sign.letters('TRAVESSIA',ink,0,2.151,.074,.645,.155)
  sign.letters('ELEVADA',ink,0,1.96,.074,.553,.151)
  sign.box(ink,0,2.547,.073,.311,.311,.027,0,pi/4)
  sign.add('gable',amber,0,2.545,.103,.209,.123,.021)
  const x=237.901,z=-381.751,stop=b.at(x,ground(x,z),z,pi/2+.101)
  stop.add('post',ink,0,1.648,0,.075,3.368,.075)
  stop.add('octagon',chalk,0,3.131,0,.773,.054,.773,0,0,pi/2)
  stop.add('octagon',0xba372b,0,3.131,.039,.724,.036,.724,0,0,pi/2)
  stop.letters('PARE',chalk,0,3.131,.064,.579,.296)
  stop.box(ink,0,2.428,0,.576,.576,.052,0,pi/4)
  stop.box(amber,0,2.428,.038,.522,.522,.039,0,pi/4)
  stop.add('disk',ink,.018,2.623,.069,.084,.084,1)
  stop.box(ink,0,2.475,.081,.068,.208,.019,0,-.281)
  for(const s of [-1,1])stop.box(ink,s*.072,2.32,.082,.051,.198,.018,0,s*.693)
  walls.add(x,z,.088,.088)
}
