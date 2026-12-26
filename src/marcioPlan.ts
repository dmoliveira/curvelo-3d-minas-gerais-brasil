import type {Pair} from './places'
import type {Solid} from './washPlan.ts'
import {davi} from './miltonPlan.ts'
import {upper} from './diamantePlan.ts'
import {lowerRight,lowerBend} from './diamanteRowPlan.ts'
import {sideWall} from './diamanteCrestPlan.ts'
import {roof} from './survey.ts'

const line=(p:Pair[])=>p.map(upper)
const house=(id:number,h:number,points:Pair[])=>roof(id,Math.round(2*h),'h',[0],line(points))

// Two roofs in the second survey fill gaps in the first. Keep the
// garage of 73 separate from the taller return behind the pair at 65.
export const marcioRoofs=[
  house(-11570,4.84,[[-92.143,164.123],[-92.143,172.982],[-79.428,172.982],[-79.428,164.123]]),
  house(5071,4.236,[[-89.779,173.037],[-89.779,189.106],[-73.082,189.106],[-73.082,173.037]]),
  house(-24989,13.721,[[-90.262,191.271],[-90.262,203.839],[-73.321,203.839],[-73.321,191.271]]),
  house(2130,10.358,[[-91.557,204.312],[-91.557,212.763],[-76.198,212.763],[-76.198,204.312]]),
  house(-20962,4.708,[[-91.512,212.825],[-91.512,219.794],[-80.139,219.794],[-80.139,212.825]]),
  house(16388,4.069,[[-91.546,220.197],[-91.546,234.689],[-68.551,234.689],
    [-68.551,235.909],[-59.349,235.909],[-59.349,222.71],[-67.106,222.71],[-67.106,220.197]]),
  house(16468,5.119,[[-105.75,175.191],[-105.75,161.102],[-109.533,161.102],[-109.533,163.123],
    [-122.845,163.123],[-122.845,175.191]]),
  house(839,6.268,[[-109.191,189.72],[-109.191,175.549],[-133.823,175.549],[-133.823,189.72]]),
  house(4535,4.172,[[-108.154,203.206],[-108.154,190.365],[-126.219,190.365],[-126.219,203.206]]),
  house(12021,8.277,[[-107.073,224.29],[-107.073,203.894],[-121.658,203.894],[-121.658,224.29]])
]

// The numbered doors let us check the address points against each
// other. The last apron on the even side stops before the hedge.
export const oddFace=sideWall[0],evenFace=-105.742
export const oddKerb:Pair[]=[lowerBend.at(-1)!,[-95.53,159.72],[-95.338,170.744],
  [-95.271,184.551],[-95.096,199.594],[-94.771,212.741],[-94.442,233.612]]
export const evenKerb:Pair[]=[lowerRight.at(-1)!,[-103.518,163.006],[-103.211,175.422],
  [-103.017,189.733],[-102.826,203.774],[-102.635,216.362],[-102.153,226.14]]
const leftEnd:Pair=[-102.042,234.201]
export const marcioRoad=line([...oddKerb,leftEnd,...evenKerb.slice().reverse()])
export const oddFront:Pair[]=[[oddFace,159.72],[oddFace,164.24],[-92.766,174.19],
  [-92.529,191.749],[-92.271,204.076],[-92.184,213.079],[-91.893,220.742],[-91.721,233.612]]
export const evenFront:Pair[]=[[evenFace,150.421],[evenFace,163.717],[-105.568,175.362],
  [-105.361,189.52],[-105.167,203.763],[-104.951,215.801],[-104.789,226.14]]
export const marcioWalks=[
  line([...oddKerb.slice(1),...oddFront.slice().reverse()]),
  line([...evenKerb,...evenFront.slice().reverse()])
]
export const hedge:Pair[]=[[-103.068,233.872],[-100.043,234.11],[-96.743,233.734],[-92.183,233.552]]
export const endBank=line([evenKerb.at(-1)!,leftEnd,[-103.476,237.186],[-109.461,235.426],
  [-105.847,225.972],evenFront.at(-1)!])
export const marcioLots=[
  {ring:line([...oddFront,[-72.981,233.612],[-72.981,159.72]]),safe:davi.world(-94.226,181.166)},
  {ring:line([...evenFront,[-124.531,226.14],[-124.531,150.421]]),safe:davi.world(-104.076,192.623)},
  {ring:line([...hedge,[-91.585,242.368],[-103.715,242.551]]),safe:davi.world(-98.47,230.146)}
]

export const balconyView={
  name:'Rua Dr. Márcio · Sacadas do 59',square:'Rua Doutor Márcio de Carvalho Lopes, 59',translateLabel:true,labelRadius:14,
  at:davi.world(-92.421,194.184),entry:davi.world(-93.842,194.197),
  spawn:davi.world(-99.772,195.316),look:davi.world(-91.077,197.631),pitch:.282
}

export const marcioPoles:Pair[]=[[-103.339,174.091],[-102.477,211.674],[-102.436,233.592]]
export const marcioTrees:[number,number,number,number][]=[
  [-95.038,169.854,6.993,5.742],[-94.737,179.058,5.833,4.64],
  [-103.695,168.106,4.678,4.276],[-103.581,163.912,2.681,1.332],
  [-90.91,188.24,6.728,5.311],[-100.37,237.35,9.541,8.365],
  [-93.136,237.919,8.714,7.216],[-105.91,238.48,7.68,7.126]
]
export const marcioBins:Pair[]=[[-95.08,173.309],[-94.986,176.459],[-103.796,162.712],
  [-104.141,174.927],[-103.742,201.152],[-103.087,224.965],[-94.478,209.547]]
export const marcioBike:Pair=[-96.116,169.753]
export const marcioPosts:Pair[]=[[-92.869,191.918],[-92.429,205.116]]
export const marcioPlants:Pair[]=[[-104.486,185.617],[-104.45,187.872],[-104.948,190.094],[-104.835,191.184]]
export const marcioHedge:Pair[]=[[-102.198,235.818],[-99.775,235.614],[-97.667,235.355],
  [-95.628,235.042],[-93.419,235.676],[-103.723,231.584]]

// The lane has one continuous kerb and several shallow cuts for
// garage aprons. Read the height and the kerb from the same intervals.
const drives:[number,number,number][]=[
  [156.76,159.87,1],[160.983,163.924,-1],[161.18,164.371,1],[168.366,171.416,1],
  [175.284,179.478,-1],[181.046,183.721,1],[191.82,197.782,1],[199.212,202.583,-1],
  [203.964,206.338,-1],[205.012,210.402,1],[212.01,216.503,-1],[214.529,218.856,1],
  [220.242,226.732,1]
]
const cap=(t:number)=>Math.min(1,Math.max(0,t))
export function marcioDrive(a:number,c:number){
  const side=a> -99?1:-1
  for(const [start,end,s] of drives)
    if(side===s&&c>start-.65&&c<end+.65)return cap(Math.min(c-start+.65,end+.65-c)/.935)
  return 0
}

export function marcioSolids(solid:Solid){
  for(const p of [...marcioPoles,...marcioPosts])solid(...upper(p),0,.261,.261)
  for(const [a,c] of marcioTrees)solid(...davi.world(a,c),0,.324,.324)
  for(const p of marcioBins)solid(...upper(p),davi.yaw,.497,.562)
  for(const p of marcioPlants)solid(...upper(p),0,.296,.296)
  for(const p of marcioHedge)solid(...upper(p),0,1.734,1.766)
  solid(...upper(marcioBike),davi.yaw+.474,.666,1.833)
  for(const front of [oddFront,evenFront,hedge]){
    for(let i=1;i<front.length;i++){
      const [x,z]=upper(front[i-1]),[u,v]=upper(front[i])
      solid((x+u)/2,(z+v)/2,Math.atan2(z-v,u-x),Math.hypot(x-u,z-v)+.02,.164)
    }
  }
}

export const onMarcio=(a:number,c:number)=>a> -107.417&&a< -90.649&&c>150.42&&c<239.404
export function marcioRise(a:number,c:number){
  const odd=a> -99
  const edge=odd?cap((233.948-c)/.838):cap((226.584-c)/.837)
  const kerb=odd?-95.537+.0137*(c-159.72):-103.596+.016*(c-157.721)
  const lip=odd?cap((a-kerb+.117)/.62)*cap((-a-91.659)/.779):
    cap((kerb-a+.348)/.773)*cap((a+105.853-.012*(c-153.1))/.696)
  const drive=marcioDrive(a,c)
  const slope=odd?cap((a+95.157)/2.139):cap((-a-102.845)/2.139)
  return edge*lip*(.139+drive*(.092*slope-.103*(1-slope)))
}
