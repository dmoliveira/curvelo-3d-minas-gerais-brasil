import {pi,type Batch} from './kit'
import {churchFloor,riser,stairsAtMatriz,treadEnd,flightEdges,eastRamp,type MatrizStair} from './churchGrade'

type Block=(x:number,z:number,w:number,d:number,yaw?:number)=>void
const stone=0x908476,edge=0xc4b49d,sill=0xcdbca7

// The bottom four treads beside the west tower open toward the
// church front. Join the two straight strips with a quarter round.
function tread(b:Batch,stair:MatrizStair,i:number){
  const {count,side}=stair
  const end=treadEnd(stair,i),y=-i*riser
  const [lo,hi]=flightEdges(stair,i)
  const x=-side*(hi+lo)/2,w=hi-lo
  const round=count===9&&i>4?.281*(i-4):0
  for(const [h,depth,color,overhang] of [[y-.117,.212,stone,0],[y-.031,.058,edge,.018]]){
    const r=end+overhang,a=w-round
    b.box(color,x+round/2,h,r/2,a+.009,depth,r+.023)
    if(round){
      b.box(color,x-a/2,h,(r-round)/2,round+.009,depth,r-round+.023)
      b.add('post',color,x-w/2+round,h,r-round,round*2,depth,round*2)
    }
  }
  // The nosing catches the afternoon light even in the tower's shade.
  b.box(sill,x+round/2,y-.019,end+.015,w-round,.029,.024)
}

export function matrizSteps(b:Batch,block:Block){
  for(const stair of stairsAtMatriz){
    const {side,door:{v},count,width,landing}=stair
    const flight=b.at(side*9,churchFloor,v,side*pi/2)
    for(let i=0;i<count;i++)tread(flight,stair,i)
    // Keep people from walking through the high flanks. The last two
    // treads open on the paving. The short eastern flight has a ramp.
    for(const s of [-1,1]){
      if(count===3&&s<0)continue
      for(let i=0;i<count-2;i++){
        const a=i===0?0:treadEnd(stair,i-1),c=treadEnd(stair,i)
        const bounds=flightEdges(stair,i)
        block(side*(9+(a+c)/2),v+bounds[s<0?0:1],c-a+.023,.069)
      }
    }
    if(count!==3)continue
    const {run}=eastRamp
    const length=Math.hypot(run,count*riser)
    const roll=Math.atan2(count*riser,run)
    const centre=flight.at(-(width+run)/2,-count*riser/2,landing/2)
    centre.box(stone,0,-.069,0,length,.136,landing,0,roll)
    centre.box(0xb1a290,0,-.013,0,length,.026,landing+.012,0,roll)
    for(let i=0;i<9;i++){
      const x=(i+.5)*run/9-run/2,h=count*riser*(i+1)/9
      centre.box(0x938470,x,(h-count*riser)/2-.079,0,run/9+.006,h,landing-.052)
    }
    block(side*(9+landing),v-width/2-run*.279,.041,run*.561)
  }
}
