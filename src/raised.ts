// Local metre estimates at the four ends of the hotel junction.
// The first three meet on a triangular pedestrian refuge. The last
// one crosses Rua Raimunda Souza Marques on the hotel side.
export const decks=[
  [153.87,-390.619,160.92,-390.181,9],
  [164.157,-391.512,174.276,-394.871,12],
  [163.55,-386.182,168.226,-377.69,12],
  [149.258,-376.91,149.2,-369.27,10]
].map(([x,z,u,v,n])=>{
  const length=Math.hypot(u-x,v-z),c=(u-x)/length,s=(v-z)/length
  return {x,z,u,v,n,length,c,s,yaw:Math.atan2(-s,c)}
})

export const refuge=[
  [161.11,-395.689],[161.41,-396.109],[161.926,-395.942],[166.446,-387.921],
  [166.282,-387.413],[161.072,-384.676],[160.583,-384.926],[160.472,-385.413]
]
export const rise=.106,run=.969,half=1.794

// Use the same approach slopes for shoes, wheels and paint. The fringe
// at the long sides continues into the cuts in the curb on either side.
export function crossingHeight(x:number,z:number){
  if(x<145||x>178||z< -401||z> -367)return 0
  let up=0,margin=Infinity
  for(const {x:a,z:b,c,s,length} of decks){
    const along=c*(x-a)+s*(z-b),across=Math.abs(c*(z-b)-s*(x-a))
    const left=Math.min((along+.986)/.986,(length+.986-along)/.986)
    up=Math.max(up,Math.min(1,left,(half+run-across)/run))
  }
  for(let i=0;i<refuge.length;i++){
    const [a,b]=refuge[i],[u,v]=refuge[(i+1)%refuge.length]
    margin=Math.min(margin,((u-a)*(z-b)-(v-b)*(x-a))/Math.hypot(u-a,v-b))
  }
  return rise*Math.max(up,Math.min(1,(margin+.45)/.66))
}
