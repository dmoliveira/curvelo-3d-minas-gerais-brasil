// Local coordinates of the sanctuary. +X is the walled garden and
// +Z is the square. The western aisle stops at the setback on Uberaba.
export const halfNave=11.5,base=1.12,front=21.45
export const westEnd=-11.184,westStart=19.077,bay=(westStart-westEnd)/7
export const sideCentre=(i:number)=>westStart-(i+.5)*bay
export const rampDoor=sideCentre(1),stairDoor=sideCentre(4)
export const gap=2.129
export const incline={from:21.738,to:rampDoor+1.423,stop:rampDoor-.924,width:1.971}
export const stair={half:1.021,tread:.321,sill:.265,steps:7,offset:.603}
export const reach=stair.sill+stair.tread*stair.steps
export const rampName='Basílica · Rampa da Rua Uberaba'
export const stairName='Basílica · Escada da Rua Uberaba'
// The curved sanctuary starts where the straight barrel vault ends.
export const apseZ=-15.35
export const rearWest=-7.488,roseHeight=11.958,towerX=5.153
// The upper chamber straddles the end of the east aisle. Its lower
// neighbour projects farther out into the garden. Heights are estimates.
export const aisleX=8.472
// Keep the eaves, the sloping white roof and its iron finial
// independent. All three break the skyline from the garden.
export const belfry={x:8.157,z:westEnd-2.599,ratio:.926,eaves:26.824,rise:10.767,tip:3.241}
export const turret={x:12.852,z:19.847,size:2.948}
export const entranceSteps={count:7,run:2.65,returnX:10.492}
export const portals=[-8.886,0,8.886].map(x=>({
  x,width:x?5.23:12.317,gap:x?2.211:2.703,lintel:x?4.422:4.718
}))

// The staircase turns the corner under the smaller eastern turret.
// At the opposite end a separate ramp follows the west wall.
export function basilicaApproach(x:number,z:number){
  if(x<=-halfNave)return westApproach(x,z)
  if(z<front)return 0
  const {run,returnX}=entranceSteps
  return base*Math.max(0,1-Math.max(z-front,x-returnX)/run)
}

// Give the walk the same slope in both directions. Around the second
// door the seven steps return along both sides, with a raised sill.
export function westApproach(x:number,z:number){
  const d=-x-halfNave
  if(d<0)return 0
  if(d<incline.width&&z>=incline.stop&&z<incline.from)
    return base*Math.min(1,(incline.from-z)/(incline.from-incline.to))
  const run=Math.max(d,Math.abs(z-stairDoor)-stair.half+stair.sill)
  return base*Math.max(0,1-run/reach)
}

export function onLanding(x:number,z:number){
  return x<=-halfNave&&x>=-halfNave-incline.width&&z>=incline.stop&&z<rampDoor+.436
}
