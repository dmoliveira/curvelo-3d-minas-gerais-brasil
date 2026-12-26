import {Matrix4} from 'three'
import {gallery,stores,gardenWall} from './placement'
import {gatePoles} from './jkPlan'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {car,motorcycle} from './motor'

type Pole=[number,number,number?] // east, south, optional rotation of the crossarms

const chalk=0xfff7e0,ochre=0xf2a323
// Short paint strips sit just above the sampled road, including on the
// grade change south of the island. Coordinates are local metres.
export function markings(b:Batch,ground:Ground){
  return (x:number,z:number,u:number,v:number,w=.13,color=chalk,offset=.036)=>{
    const dx=u-x,dz=v-z,length=Math.hypot(dx,dz)
    const count=Math.ceil(length/1.25),step=length/count
    for(let j=0;j<count;j++){
      const a=j/count,c=(j+1)/count,t=(a+c)/2
      const h=ground(x+dx*a,z+dz*a),k=ground(x+dx*c,z+dz*c)
      b.box(color,x+dx*t,(h+k)/2+offset,z+dz*t,w,.012,Math.hypot(step,h-k)+.009,
        Math.atan2(dx,dz),0,Math.atan2(h-k,step))
    }
  }
}

// Use the same concrete poles for the feeder, the lower bundle and
// the shorter street crossing. A parabolic drop keeps the wires taut
// at each attachment, even when adjacent bases differ in elevation.
export function powerLine(b:Batch,walls:Walls,ground:Ground,points:Pole[],spans:[number,number,boolean?][],existing=0){
  for(const [x,z,yaw] of points.slice(existing)){
    const pole=b.at(x,ground(x,z),z,yaw)
    pole.add('post',0x99988f,0,4.58,0,.259,9.46,.259)
    pole.add('post',0xfff9e6,0,.837,0,.313,1.78,.313)
    pole.box(0x6f6354,0,8.92,0,2.246,.139,.134)
    for(const u of [-.93,0,.93]){
      pole.add('post',0x37373a,u,9.09,0,.117,.263,.117)
      pole.add('post',0x28272a,u,9.164,0,.17,.045,.17)
    }
    for(const y of [6.76,7.08])pole.box(0x444340,0,y,0,.69,.091,.152)
    walls.add(x,z,.274,.274)
  }
  for(const [from,to,cross] of spans){
    const [x,z,r=0]=points[from],[u,v,s=0]=points[to]
    const a=ground(x,z),c=ground(u,v)
    for(const [delta,h,dia] of [[-.93,9.179,.029],[0,9.179,.029],[.93,9.179,.029],[-.22,6.76,.057],[.22,7.08,.038]]){
      if(cross&&h>8)continue
      const ax=x+delta*Math.cos(r),az=z-delta*Math.sin(r)
      cable(b,[ax,az],a+h,[u+delta*Math.cos(s),v-delta*Math.sin(s)],c+h,dia,h>8?.57:1)
    }
  }
}

export function cable(b:Batch,[ax,az]:[number,number],a:number,[u,v]:[number,number],c:number,dia:number,drop=1){
  const dx=u-ax,dz=v-az
  const span=Math.hypot(dx,dz),n=Math.ceil(span/3),step=span/n,angle=Math.atan2(dx,dz)
  const sag=Math.min(span/39,1.1)*drop
  const y=(t:number)=>a+(c-a)*t-4*t*(1-t)*sag
  for(let j=0;j<n;j++){
    const p=y(j/n),q=y((j+1)/n),t=(j+.5)/n
    b.box(0x312d2b,ax+dx*t,(p+q)/2,az+dz*t,dia,dia,Math.hypot(step,p-q)+.007,angle,0,Math.atan2(p-q,step))
  }
}

export function northStreets(b:Batch,walls:Walls,ground:Ground){
  const stripe=markings(b,ground)
  // Outlined give-way marking on the east branch and paint around the
  // west branch where the two one-way approaches come back together.
  stripe(131.78,-690.91,133.67,-691.54,.164)
  stripe(131.78,-690.91,133.84,-687.93,.164)
  stripe(133.67,-691.54,133.84,-687.93,.164)
  // White line at the outer edge of the bus bay below the hatched nose.
  stripe(...gardenWall.world(10.343,9.492),...gardenWall.world(37.925,9.492),.108)
  stripe(129.68,-695.36,130.52,-683.27)
  stripe(130.52,-683.27,132.22,-678.37)
  stripe(130.52,-683.27,126.4,-687.42)
  for(let i=0;i<4;i++){
    const t=i/4
    stripe(128.19+2.2*t,-680.09+2.35*t,130.35+1.89*t,-681.91+2.47*t,.29,ochre)
  }
  stripe(130.85,-662.24,136.47,-663.27)
  stripe(136.47,-663.27,133.48,-666.92)
  for(let i=0;i<4;i++){
    const x=133.67-i*.059,z=-662.98-i*1.095,w=2.41-i*.55
    stripe(x-w,z+.36,x,z-.48,.26)
    stripe(x+w,z-.32,x,z-.48,.26)
  }
  // White hatched gore on the João Camilo corner.
  stripe(145.32,-665.32,157.94,-659.72)
  stripe(145.32,-665.32,148.28,-658.41)
  stripe(148.28,-658.41,157.94,-659.72)
  for(let i=1;i<=6;i++){
    const t=i/7
    stripe(145.32+12.62*t,-665.32+5.6*t,145.32+2.96*t,-665.32+6.91*t,.284)
  }

  // Raised red guidance paving across the parking apron, well clear of
  // the line of parked cars. Grooves continue around the turn.
  for(const [x,z,u,v] of [[139.87,-661.62,140.33,-636.85],[133.04,-660.26,139.89,-660.38]]){
    const dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
    stripe(x,z,u,v,.437,0xac3f30,.014)
    for(const shift of [-.144,-.05,.05,.144]){
      const a=shift*dz/len,c=-shift*dx/len
      stripe(x+a,z+c,u+a,v+c,.048,0xcf5c46,.023)
    }
  }
  for(const [x,z] of [[134,-661.05],[134,-658.2],[134,-655.33],[136,-651.77],[136,-648.86],[136,-645.98],[136,-643.1]]){
    const dz=x===134?.46:.16
    stripe(x-2.28,z-dz,x+2.28,z+dz,.092,ochre,.017)
    stripe(x+2.28,z+dz-.34,x+2.28,z+dz+.34,.088,ochre,.017)
  }
  // Six angled motorcycle bays between the carriageway and the
  // pharmacy. Keep a continuous footway behind the bikes.
  const colors=[0x383c3c,0xb82721,0x515963,0x141d21,0xede7d9,0x344568]
  for(let j=0;j<=colors.length;j++){
    const z=-646.41+j*1.333,x=151.42+j*.08
    stripe(x-1.11,z+.392,x+1.16,z-.397,.092)
    if(j===colors.length)continue
    const y=ground(x,z+.666),yaw=1.917+(j%3-1)*.077
    motorcycle(b.at(x,y,z+.666,yaw),colors[j])
    walls.add(x,z+.666,.682,1.826,yaw)
  }
  stripe(152.64,-646.7,153.15,-637.93,.135)
  // Square raised bed beside the rolled shutter.
  const bed=b.at(153.91,ground(153.91,-647.62),-647.62)
  bed.box(0xbcb3a5,0,.243,0,1.34,.597,1.34)
  bed.box(0x6b573f,0,.551,0,1.128,.039,1.128)
  for(let j=0;j<12;j++){
    const plant=bed.at(0,.61,0,j*2.399)
    plant.add('blade',j%2?0x609646:0x87994b,0,.069,.372,.28,.17,.52,0,0,-.439)
  }
  walls.add(153.91,-647.62,1.34,1.34)
  powerLine(b,walls,ground,[
    ...gatePoles.map((p):Pole=>[...gardenWall.world(...p),gardenWall.yaw+Math.PI/2]),[151.27,-650.55],[141.02,-653.32],
    [153.54,-621.56],[140.98,-623.33],
    [154.69,-592.57],[141.21,-593.03],[154.7,-567.02],[142.14,-565.91]
  ],[[0,1],[1,2],[2,3,true],[2,4],[3,5],[4,5,true],[4,6],[5,7],[6,7,true],[6,8],[7,9],[8,9,true]])
}

// The low wall and open mesh gate finish the return on roof 13715.
// Leave the other end of the forecourt free to enter from the avenue.
export function forecourtGate(b:Batch,walls:Walls,ground:Ground){
  // End at the inside of the tactile strip, retaining a continuous
  // footway past the closed end of the forecourt.
  const gate=b.at(139.157,ground(139.157,-636.23),-636.23)
  gate.box(0xf2ede0,-.497,.501,0,.946,1.17,.157)
  for(const s of [-1,1])gate.box(0x353838,.461+.471*s,.569,0,.043,1.217,.067)
  for(let j=0;j<11;j++)gate.box(0x393834,.461,.041+j*.11,0,.956,.026,.03)
  for(let j=0;j<8;j++)gate.box(0x393834,.062+j*.113,.573,0,.019,1.125,.034)
  walls.add(139.157,-636.23,1.913,.148)
}

export function galleryPassage(b:Batch,walls:Walls,ground:Ground){
  const {east,south,yaw,world}=gallery
  const door=b.at(east,ground(east,south),south,yaw)
  const white=0xf3efe8,red=0xa52f23
  for(const s of [-1,1]){
    door.box(0xccc9ba,s*1.511,1.644,.171,.26,3.479,.73)
    walls.add(...world(s*1.511,.171),.26,.73,yaw)
  }
  door.box(0xd3cfc2,0,3.466,.216,3.39,1.07,.85)
  door.box(0x817763,0,4.06,.282,3.55,.118,.94)
  door.add(`shop${stores[0].node}`,0xffffff,0,3.768,.656,3.13,.461,1)
  door.letters('GALERIA',0x2c3035,-.431,3.157,.666,1.76,.262)
  door.letters('835',0x24272e,1.04,3.157,.665,.406,.242)
  door.box(white,1.296,2.63,.662,.373,.434,.094)
  door.box(red,1.296,2.63,.721,.067,.272,.023)
  door.box(red,1.296,2.728,.721,.231,.052,.023)
  // Side-facing restaurant panel over the pavement. The lower opening
  // leads through the lintel to the recessed shops, clear of both jambs.
  const hanging=door.at(1.465,0,1.217,Math.PI*.5)
  hanging.box(0x453932,0,3.939,0,1.81,.076,.085)
  hanging.box(0x453932,-.55,3.692,0,.063,.515,.072)
  hanging.add('post',0x544842,-.55,2.994,0,1.08,.121,1.08,0,0,Math.PI/2)
  for(const s of [-1,1]){
    const side=hanging.at(-.55,2.994,s*.069,s===1?0:Math.PI)
    side.add('disk',white,0,0,0,1,1,1)
    side.letters('RESTAURANTE',red,0,0,.013,.897,.173)
  }
  const lane=b.at(136.43,ground(136.43,-617.48),-617.48,1.47)
  lane.add('glass',0x8c9796,0,2.87,0,2.13,.093,5.857)
  for(const s of [-1,1])lane.box(0x585752,s*1.044,2.829,0,.047,.091,5.91)
  for(let i=-2;i<=2;i++)lane.box(0x525256,0,2.811,i*1.24,2.11,.088,.052)
  for(let j=0;j<16;j++)lane.box(0xab9979,0,.019,-2.94+j*.391,1.88,.032,.316)
  const gate=b.at(139.12,ground(139.12,-622.94),-622.94,Math.PI/2)
  gate.box(0x292b2d,0,1.046,0,.91,2.244,.079)
  walls.add(139.12,-622.94,.091,.91)
  const stripe=markings(b,ground)
  stripe(140.18,-636.04,140.33,-622.94,.436,0xac3f30,.017)
}

// The OSM axis carries through traffic. Independent offsets to each
// curb allow for wider parking on the east and a narrower west apron.
// North and south endpoints are taken from the two atlas nodes.
export const galleryLane={
  start:-640.95,finish:-561.71,west:5.21,east:6.29,
  x:(z:number)=>146.26+(z+640.95)*1.49/83.6,
  yaw:Math.atan2(1.49,83.6)
}

export function galleryParking(b:Batch,walls:Walls,ground:Ground){
  const lane=galleryLane
  const stripe=markings(b,ground)
  const chalk=0xe8dfce
  for(const sign of [-1,1]){
    const side=sign===1?3.79:-3.19
    for(let z=lane.start+2;z<lane.finish-1;z+=2.73){
      if(sign<0&&z> -569.98)continue
      stripe(lane.x(z)+side,z,lane.x(z+1.42)+side,z+1.42,.102,chalk)
    }
  }
  const cars=[
    // Keep the restaurant passage clear across the full road.
    [-613.47,-4.14,0xd3d0ca],[-607.82,-4.14,0x53585b],[-602.03,-4.14,0xdfdcd5],
    [-634.36,5.021,0x464749],[-628.79,5.021,0x343437],[-623.38,5.021,0xe7e8e3],
    [-617.92,5.021,0xbfc0c2],[-604.36,5.021,0x828586],
    [-596.31,-4.14,0x303641],[-583.73,-4.14,0x883d35],
    [-589.54,5.021,0x484750],[-583.58,5.021,0x1c456e],[-576.56,5.021,0xe8e8e5],[-564.93,5.021,0x28292d]
  ]
  for(const [z,offset,color] of cars){
    const x=lane.x(z)+offset
    const yaw=lane.yaw+(offset<0?0:Math.PI)
    const p=b.at(x,ground(x,z)+.018,z,yaw)
    const slope=(ground(x,z+1)-ground(x,z-1))*.5
    p.transform.multiply(new Matrix4().makeRotationX(Math.atan(offset<0?-slope:slope)))
    car(p,color,false)
    p.add('shade',0x202223,0,.017,0,2.55,1,5.11)
    walls.add(x,z,1.84,4.076,yaw)
    for(const d of [-2.44,2.44]){
      const u=lane.x(z+d)+(offset<0?-3.19:3.79)
      stripe(u,z+d,u+(offset>0?.66:-.56),z+d,.098,chalk)
    }
  }
  for(const [z,side,count] of [[-622.21,-1,2],[-614.71,1,7],[-596.77,1,2],[-578.41,-1,8]]){
    for(let i=0;i<count;i++){
      const v=z+i*1.188,x=lane.x(v)+(side===1?5:-4.06)
      const yaw=side*1.914+.116*Math.sin(i*57)
      const bike=b.at(x,ground(x,v)+.012,v,yaw)
      motorcycle(bike,[0x2b3032,0xe5e6dd,0x8e2e20,0x342c36][i%4])
      if(count===8&&i%3===1){
        bike.add('body',0x181a19,0,1.073,-.654,.511,.374,.446)
        bike.box(0xffbd20,0,1.098,-.657,.517,.091,.457)
      }
      walls.add(x,v,.681,1.83,yaw)
    }
  }
}
