// Four raised crossings at the hotel junction. At the other corner,
// approach triangles are visible from Barata and the eastern edge of
// the park. The two crossings beyond the corner and the one in front
// of the restaurant look flush with the pavement.
function shape([x,z,u,v,n,flushEnd=0]:number[]){
  const length=Math.hypot(u-x,v-z),c=(u-x)/length,s=(v-z)/length
  return {x,z,u,v,n,flushEnd,length,c,s,yaw:Math.atan2(-s,c)}
}
export const felicioStripes=[
  [143.929,-210.112,149.921,-209.717,7],
  [140.07,-209.17,139.928,-196.213,15],
  // The two inside ends meet in a flush cut between islands.
  [142.613,-192.721,149.37,-192.143,9,1],
  [150.535,-191.982,157.511,-190.648,9,-1],
  [141.374,-228.538,144.163,-234.384,8]
].map(shape)
export const painted=[
  [152.79,-367.33,160.138,-366.953,9],
  [217.67,-383.333,216.55,-373.717,12],
  [223.449,-386.763,231.471,-386.067,10],
  [197.286,-318.962,197.436,-312.962,7]
].map(shape)
export const decks=[
  [153.87,-390.619,160.92,-390.181,9],
  [164.157,-391.512,174.276,-394.871,12],
  [163.55,-386.182,168.226,-377.69,12],
  [149.258,-376.91,149.2,-369.27,10],
  [235.671,-381.302,235.156,-376.305,5],
  [217.297,-365.811,225.987,-362.722,11]
].map(shape)

// The diagonal by the bus stop and the one-way street by the western
// portal are separate crossings. Both lead onto the paved square.
export const squareTables=[
  [86.805,-727.049,79.034,-719.751,12],
  [105.677,-724.184,98.611,-722.823,8]
].map(shape)

// The red crossing in Rua Sica Pio Fernandes links the two corners.
export const sicaTable=shape([181.414,-238.738,178.983,-231.049,9])

export const refuge=[
  [161.11,-395.689],[161.41,-396.109],[161.926,-395.942],[166.446,-387.921],
  [166.282,-387.413],[161.072,-384.676],[160.583,-384.926],[160.472,-385.413]
]
export const stationIsland=[
  [232.349,-376.294],[232.657,-376.565],[236.818,-376.159],[237.147,-375.846],
  [236.82,-373.624],[236.294,-373.259],[232.822,-373.713],[232.203,-374.278]
]
export const rise=.106,run=.969,half=1.794

// Five long bands set in the red pavers in line with the church door.
// Position in metres along w261098606, with the park to the north.
export const churchTable={
  x:170.481,z:-315.285,yaw:Math.atan2(1.28,51.28),top:4.381,run:.913,side:3,landing:.884
}
const cos=Math.cos(churchTable.yaw),sin=Math.sin(churchTable.yaw)
export function churchHeight(x:number,z:number){
  const {x:a,z:b,top,run,side,landing}=churchTable
  const u=Math.abs((x-a)*cos-(z-b)*sin),v=Math.abs((z-b)*cos+(x-a)*sin)
  return rise*Math.max(0,Math.min(1,(top+run-u)/run,(side+landing-v)/landing))
}

function rampHeight({x:a,z:b,c,s,length}:ReturnType<typeof shape>,x:number,z:number){
  const along=c*(x-a)+s*(z-b),across=Math.abs(c*(z-b)-s*(x-a))
  const end=Math.min((along+.986)/.986,(length+.986-along)/.986)
  return Math.max(0,Math.min(1,end,(half+run-across)/run))
}

// Use the same approach slopes for shoes, wheels and paint. The fringe
// at the long sides continues into the cuts in the curb on either side.
export function crossingHeight(x:number,z:number){
  if(x>75&&x<108&&z> -731&&z< -714)
    return rise*Math.max(rampHeight(squareTables[0],x,z),rampHeight(squareTables[1],x,z))
  if(x>=165&&x<=176&&z>=-320&&z<=-311)return churchHeight(x,z)
  if(x>=175&&x<=186&&z>=-241&&z<=-228)return rise*rampHeight(sicaTable,x,z)
  if(x<145||x>241||x>178&&x<210||z< -401||z> -357)return 0
  const island=x>230?stationIsland:refuge
  let up=0,margin=Infinity
  for(const deck of decks)up=Math.max(up,rampHeight(deck,x,z))
  for(let i=0;i<island.length;i++){
    const [a,b]=island[i],[u,v]=island[(i+1)%island.length]
    margin=Math.min(margin,((u-a)*(z-b)-(v-b)*(x-a))/Math.hypot(u-a,v-b))
  }
  return rise*Math.max(up,Math.min(1,(margin+.45)/.66))
}
