import type {Batch,Walls} from './kit'
import type {Pair} from './places'
import type {Ground} from './landmarks'

const ochre=0xd69b58,cream=0xf7eed9,shadow=0xb58043,cap=0xe8bb79

// Follow each bend with the same low piers. Plain lengths have two
// limewash panels. The seats curve into the garden between taller posts.
// Order the points clockwise around the outside, from north to south
// on Dom Pedro II and from west to east along the taxi rank.
export function parishWall(b:Batch,walls:Walls,ground:Ground){
  function pier([x,z]:Pair,yaw:number){
    const p=b.at(x,ground(x,z),z,yaw)
    p.box(ochre,0,.452,0,.442,.969,.418)
    p.box(shadow,0,.11,0,.482,.095,.448)
    p.box(shadow,0,.9,0,.463,.081,.426)
    p.box(cap,0,.974,0,.538,.085,.496)
    p.box(cream,0,.437,.212,.246,.523,.014)
    p.add('fanlight',cream,0,.698,.22,.246,.251,1)
    walls.add(x,z,.44,.421,yaw)
  }

  function panel(a:Pair,c:Pair,bench=false,finish=false,recess=.55){
    const dx=c[0]-a[0],dz=c[1]-a[1]
    const yaw=Math.atan2(-dz,dx),length=Math.hypot(dx,dz)
    const y0=ground(...a),y1=ground(...c)
    pier(a,yaw)
    if(finish)pier(c,yaw)
    const line=([x,z]:Pair,[u,v]:Pair,seat:boolean)=>{
      const w=Math.hypot(u-x,v-z),px=(u+x)/2,pz=(v+z)/2,angle=Math.atan2(z-v,u-x)
      const g=ground(px,pz),tilt=Math.atan2(ground(u,v)-ground(x,z),w)
      const q=b.at(px,g,pz,angle)
      const h=seat?.495:.791
      q.box(ochre,0,h/2-.057,0,w+.032,h+.116,.231,0,tilt)
      q.box(shadow,0,h-.051,0,w+.041,.062,.253,0,tilt)
      q.box(cap,0,h+.006,0,w+.045,.071,.285,0,tilt)
      if(seat){
        q.box(0xc78e50,0,.399,.14,w+.054,.146,.443,0,tilt)
        q.box(0xe4bc87,0,.471,.14,w+.055,.04,.45,0,tilt)
      }
      walls.add(px,pz,w+.025,seat?.52:.237,angle)
    }
    if(bench){
      const points:Pair[]=[a]
      for(let i=1;i<=10;i++){
        const t=i/10,sag=4*recess*t*(1-t)
        const p:Pair=[a[0]+dx*t-sag*Math.sin(yaw),a[1]+dz*t-sag*Math.cos(yaw)]
        line(points.at(-1)!,p,true)
        points.push(p)
      }
      return points
    }
    line(a,c,false)
    const q=b.at((a[0]+c[0])/2,(y0+y1)/2,(a[1]+c[1])/2,yaw)
    const tilt=Math.atan2(y1-y0,length)
    const count=length>2.038?2:1
    const pane=(length-.52-(count-1)*.395)/count
    for(let i=0;i<count;i++){
      const x=(i-(count-1)/2)*(pane+.395)
      q.box(cream,x,.431+x*Math.tan(tilt),.118,pane,.501,.016,0,tilt)
    }
    if(count===2){
      q.box(cream,0,.37,.122,.238,.38,.012)
      q.add('fanlight',cream,0,.558,.13,.238,.24,1)
    }
    q.box(shadow,0,.114,.001,length,.073,.276,0,tilt)
    return [a,c]
  }
  return panel
}
