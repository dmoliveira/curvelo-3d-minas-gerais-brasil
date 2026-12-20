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
export const rearWest=-7.488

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
