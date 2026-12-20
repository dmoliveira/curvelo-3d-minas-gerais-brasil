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
