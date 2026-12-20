// The two pairs of portals share sightlines through the nave. Local x is
// positive west, z positive north. Heights and runs are inferred from the
// visible risers, using the surveyed front edge for scale.
export const towerDoor={v:14.211,gap:2.334,lintel:4.051}
export const chapelDoor={v:-5.861,gap:1.858,lintel:3.574}
export const sideDoors=[towerDoor,chapelDoor]
export const churchFloor=.105,riser=.153
export const eastRamp={run:5.67,width:1.482}
export const stairsAtMatriz=[
  {door:towerDoor,side:1,count:9,name:'Matriz · 9 degraus',tread:.327,landing:.672,width:2.918},
  {door:towerDoor,side:-1,count:3,name:'Matriz · 3 degraus e rampa',tread:.357,landing:eastRamp.width,width:3.113},
  {door:chapelDoor,side:1,count:12,name:'Matriz · 12 degraus',tread:.311,landing:.462,width:2.368},
  {door:chapelDoor,side:-1,count:5,name:'Matriz · 5 degraus',tread:.329,landing:.394,width:2.089}
]

export type MatrizStair=typeof stairsAtMatriz[number]
export function treadEnd(stair:MatrizStair,index:number){
  const {landing,tread,count}=stair
  // Top tread includes the landing. On the longer western stair the
  // bottom tread is almost double the depth of its neighbours.
  return landing+index*tread+(index===count-1&&count===12?.264:0)
}

export function flightEdges(stair:MatrizStair,index:number):[number,number]{
  const {count,width}=stair
  const half=width/2
  if(count===9)return [-half,half+.288*Math.max(0,index-4)]
  if(count===3)return [-half,half]
  const grow=(count===5?.365:.172)*Math.max(0,index-(count===5?1:3))
  return [-half-grow,half+grow]
}
