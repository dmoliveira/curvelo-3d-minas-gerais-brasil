import type {Batch,Walls} from './kit'
import type {Ground} from './landmarks'
import {markings} from './pedroStreet'
import {motorcycle} from './motor'

const chalk=0xfaf3dd,ink=0x202022,red=0xb32725

export function trafficCone(b:Batch){
  b.box(0x833329,0,.054,0,.342,.073,.342)
  b.add('spire',0xdd4b23,0,.389,0,.334,.641,.334)
  for(const y of [.268,.481]){
    const d=(.71-y)*.56
    b.add('post',chalk,0,y,0,d,.061,d)
  }
}

function parkingPlate(b:Batch,taxi:boolean){
  b.add('post',ink,0,1.37,0,.061,2.778,.061)
  b.box(chalk,0,2.439,.023,.574,.774,.043)
  b.add('ring',red,0,2.572,.054,.448,.448,.353)
  b.letters('E',ink,0,2.593,.065,.216,.373)
  if(taxi)b.letters('MOTOTÁXI',ink,0,2.246,.062,.531,.115)
  else b.box(red,0,2.572,.077,.043,.456,.023,0,.809)
}

export function fleuryCrossing(b:Batch,walls:Walls,ground:Ground){
  const stripe=markings(b,ground)
  // The red crossing is on the Fleury branch only. The curb ramps
  // meet it at either end and the white transverse stripes follow grade.
  const x=138.89,z=-557.624
  stripe(x+.094,z-3.164,x-.094,z+3.164,3.266,0xac5143,.031)
  for(let j=-4;j<=4;j++){
    const p=z+j*.692
    stripe(x-1.577-(p-z)*.031,p-.048,x+1.577-(p-z)*.031,p+.048,.341,0xe6dec9,.048)
  }
  stripe(x-2.486,z-2.822,x-2.65,z+2.814,.331,chalk,.046)
  for(const s of [-1,1]){
    const p=z+s*3.647
    stripe(x-1.166,p,x+1.173,p+.071,.897,0xdb9f45,.023)
    for(let i=-2;i<=2;i++)stripe(x-1.152,p+i*.149,x+1.154,p+.071+i*.149,.052,0xf8c778,.036)
  }
  // Hatched taper south of the last bike and across the opposite apron.
  stripe(144.302,-569.194,144.403,-564.924,.125)
  stripe(144.403,-564.924,142.5,-561.942,.127)
  for(let i=0;i<=6;i++){
    const start=-568.857+i*.999
    const end=Math.min(start+1.04,-562.176)
    stripe(142.486,start,144.321-Math.max(0,end+564.924)*.634,end,.331,0xeee6d4)
  }
  for(const z of [-569.22,-579.51]){
    const x=144.774+(z+568)*.018
    trafficCone(b.at(x,ground(x,z)+.014,z))
    walls.add(x,z,.242,.242)
    parkingPlate(b.at(142.162,ground(142.162,z),z,2.328),z> -570)
    walls.add(142.162,z,.081,.081)
  }
  // Keep an unobstructed line along the pavement behind the row of bikes.
  stripe(141.571,-577.821,141.487,-562.088,.273,0xc29652,.018)
  stripe(141.487,-562.088,138.973,-562.215,.273,0xc29652,.018)
  stripe(138.973,-562.215,x,-561.041,.273,0xc29652,.018)
  const bin=b.at(142.271,ground(142.271,-565.13),-565.13)
  bin.add('post',0x206344,0,.457,0,.081,1.017,.081)
  bin.add('post',0xf4efdc,0,.657,.187,.387,.462,.387)
  bin.add('post',0x246449,0,.875,.187,.408,.069,.408)
  walls.add(142.271,-564.948,.335,.327)
  // Two motorcycles on Fleury, against the long green return.
  for(const x of [133.427,134.789]){
    const z=-559.744,yaw=.339
    motorcycle(b.at(x,ground(x,z)+.01,z,yaw),0x303238)
    walls.add(x,z,.681,1.813,yaw)
  }
}
