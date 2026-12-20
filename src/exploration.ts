import {sectors,sectorAt} from './grid'

const key='curvelo-sectors-v1'
export const explored=new Set<string>()
try{
  const list:unknown=JSON.parse(localStorage.getItem(key)??'[]')
  if(Array.isArray(list))for(const {id} of sectors)if(list.includes(id))explored.add(id)
}catch{/* A private session can still keep progress in memory. */}

// Only the live world advances the count. Browsing the map is free.
export function visitSector(x:number,z:number){
  const area=sectorAt(x,z)
  if(!area||explored.has(area.id))return
  explored.add(area.id)
  try{localStorage.setItem(key,JSON.stringify([...explored]))}catch{/* Session only. */}
}
