import type {Surface} from './city'
import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'

// Different frond lengths in the inner and outer whorls. The tall palms
// at the end of the square have a long, nearly cylindrical trunk.
export function featherPalm(b:Batch,h:number,r:number){
  for(let i=0;i<9;i++){
    const t=i/9,d=h>6?.386-.138*t:.078*r+.066+.021*Math.cos(t*6)
    const bark=h>6?(i%2?0x94806a:0x93816c):(i%2?0x81603b:0x967055)
    b.add(h>6?'post':'trunk',bark,0,h*(i+.5)/9,0,d,h/9+.028,d)
    b.add('post',0x594735,0,h*t,0,d+.016,.036,d+.016)
  }
  b.add('ball',0x594125,0,h-.123,0,r*.21,r*.364,r*.21)
  if(h>6)for(let i=0;i<15;i++){
    const scale=r*(.297+.034*Math.sin(i*1.632))
    b.add('trailing',[0x365626,0x4c6b2c,0x789042][i%3],0,h-.222,0,scale,scale,scale,
      i*2.4+h+.63,-.156+.331*Math.sin(i*4.628),.142*Math.cos(i*3.14))
  }
  for(let i=0;i<17;i++){
    const scale=r*(.344+.017*Math.sin(i*5.19)),a=i*2.4+h
    b.add('frond',[0x455d29,0x627b36,0x7d903e,0x93a050][Math.floor(i/5)],
      0,h-.14,0,scale,scale,scale,a,.048+1.365*(i/17)**1.4,.145*Math.cos(i*4.17))
  }
}

export function civicGarden(b:Batch,walls:Walls,walk:Surface,lawn:Surface,ground:Ground){
  // w550312351 continues past the office block. Leave the narrow
  // diagonal pavement and the path alongside the stone wall continuous.
  const paved:Pair[]=[[14847,-28106],[14630,-23784],[14581,-23686],[14451,-23676],
    [13871,-23865],[11835,-26158],[11898,-26478],[14293,-26094],[14342,-28111]]
  const grass:Pair[]=[[12645,-25676],[14233,-25573],[14351,-25517],[14431,-25381],
    [14394,-24406],[14352,-24268],[14157,-24181],[13954,-24237]]
  walk.patch(paved,ground,.047,2.42)
  lawn.patch(grass,ground,.089,2.13)
  for(let i=0;i<grass.length;i++){
    const [x,z]=grass[i],[u,v]=grass[(i+1)%grass.length]
    const a=(x+u)/200,c=(z+v)/200
    b.box(0xb09c81,a,ground(a,c)+.088,c,Math.hypot(u-x,v-z)/100+.031,.107,.099,Math.atan2(z-v,u-x))
  }
  for(const [x,z,h,r] of [[142.078,-253.96,2.973,2.144],[139.016,-253.673,2.448,2.166],[141.108,-244.132,2.321,2.036]]){
    const bed=b.at(x,ground(x,z)+.086,z,h)
    bed.add('post',0x916245,0,.024,0,2.47,.038,2.47)
    featherPalm(bed,h,r)
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9
      bed.add('tuft',i%2?0x6d8439:0x577039,.868*Math.cos(a),.036,.868*Math.sin(a),.716,.518,.641,a)
    }
    walls.add(x,z,.278,.278)
  }
  for(let j=0;j<4;j++)for(const side of [-1,1]){
    const z=-252.557+j*2.404+side*.434,x=144.722-(z+252.557)*.046
    const seat=b.at(x,ground(x,z)+.062,z,-.046)
    seat.box(0xaaa08e,0,.211,0,.427,.432,.438)
    seat.box(0x847662,0,.149,0,.436,.071,.445)
    seat.box(0xc1b9a7,0,.447,0,.508,.081,.506)
    walls.add(x,z,.483,.49,-.046)
  }
  for(let j=0;j<8;j++){
    const x=134.732+j*.615,z=-250.302+Math.sin(j*1.535)*.303
    for(let k=0;k<4;k++)
      b.add('leaf',j%2?0x4c6636:0x5d793a,x,ground(x,z)+.611,z,2.062,1.78,1,j*.173+k*.789)
  }
}
