import type {Pair} from './places'

// Shared junction of the diagonal, the road in front of the church and
// the southbound branch. Centimetres, following the wedge on IBGE 187.
export const squareJunction:Pair=[9047,-71536]
export const diagonalWidth=10.66

// Approximate plan in metres. South faces the roundabout. The eastern
// approach is opposite the back of the church, the west one faces the park.
export const deck={
  edge:9.407,outer:11.377,back:-5.487,join:-3.317,
  lip:3.728,steps:5.716,start:6.432,rise:1.213
}
export const lane=(deck.edge+deck.outer)*.5
export const platformName='Cruzeiro da Praça São Geraldo'
export const rampName='Rampa da Praça São Geraldo'
export const altarPark=(ring:Pair[])=>ring[0]?.[0]===8409&&ring[0][1]===-79239

// The paved apron in front is only two steps high. The higher stage is
// reached from the side lanes and either of the two rear landings.
export function altarRise(x:number,z:number){
  const {edge,outer,back,join,lip,steps,start,rise}=deck
  if(Math.abs(x)>outer||z<back||z>start)return 0
  if(Math.abs(x)>edge)return rise*Math.min(1,(start-z)/(start-join))
  if(z<=lip)return rise
  return .348*Math.min(1,(start-z)/(start-steps))
}

export const crossBase={x:0,z:-4.786,w:2.212,d:1.311}
export const trussX=7.285,trussZ=2.855
export const sides=[-1,1]
export const stageBarriers:[x:number,z:number,w:number,d:number][]=[
  [crossBase.x,crossBase.z,crossBase.w,crossBase.d],
  [0,deck.lip,deck.edge*2,.085],[0,deck.back,deck.outer*2,.094]
]
for(const s of sides){
  for(const k of sides)stageBarriers.push([s*trussX,k*trussZ,.302,.302])
  stageBarriers.push([s*deck.outer,(deck.back+deck.start)/2,.077,deck.start-deck.back],
    [s*deck.edge,(deck.join+deck.start)/2,.081,deck.start-deck.join])
}

export function stageFall(z:number){
  return Math.min(0,z-deck.start)*.034
}

// Park side of the diagonal. Distances are in metres from the street
// centreline. The entrance has two rows of six square piers.
export const arcade={x:54.881,front:20.634,back:23.855,bay:3.108}
export const oldTree={x:25.735,z:9.037}
export const grove:[number,number,number,number][]=[
  [oldTree.x,oldTree.z,20.2,31.26],[33.534,23.054,20.8,29.17],
  [4.158,8.431,8.284,8.436],[14.672,18.32,11.67,14.617],
  [19.994,31.595,10.011,12.256],[-3.26,22.798,9.316,10.251],
  [-7.28,29.998,10.512,12.28],[13.595,41.37,15.023,19.26],
  [42.31,12.164,6.794,7.616],[60.134,14.667,4.68,5.038],
  [47.962,28.79,12.83,17.092],[53.456,34.322,14.46,19.936],
  [65.802,33.787,10.175,11.818],[70.175,18.536,9.582,13.152]
]

export const court:Pair[]=[[34.704,5.429],[68.622,5.429],[68.622,16.124],[64.317,22.713],
  [63.286,24.128],[46.321,24.128],[40.733,20.298],[34.704,19.544]]
export const walks:Pair[][]=[
  [[38.744,17.651],[39.117,24.46],[42.841,33.745],[43.254,38.659]],
  [[62.844,21.367],[71.683,25.443],[78.997,28.467]],
  [[.135,12.933],[11.714,25.781],[25.565,32.668],[42.841,33.745]],
  [[43.254,38.659],[64.145,38.192],[71.683,25.443]]
]
export const pergolaPosts:Pair[]=[]
export const pergolaSeats:Pair[]=[]
const {x,front,back,bay}=arcade
for(let j=0;j<6;j++)for(const z of [front,back])pergolaPosts.push([x+(j-2.5)*bay,z])
for(let j=-2;j<=2;j++)pergolaSeats.push([x+j*bay,back])
export const bins:Pair=[44.622,21.729]
export const parkObstacles:[number,number,number,number][]=[
  ...grove.map(([x,z,,d],i):[number,number,number,number]=>{
    const width=i===0?3.184:i===1?1.272:.067*d
    return [x,z,width,width]
  }),
  ...pergolaPosts.map(([x,z]):[number,number,number,number]=>[x,z,.49,.49]),
  ...pergolaSeats.map(([x,z]):[number,number,number,number]=>[x,z,bay-.43,.557]),
  [...bins,2.332,.456]
]
