import * as T from 'three'

// scripts/buildings.py writes clockwise rings in centimetres relative to the
// centroid. Negative IDs are rows of the local Open Buildings extract.
export type Use=''|'h'|'a'|'w'|'p'|'b'|'bakery'|'market'|'pharmacy'
export type Building=[x:number,z:number,id:number,halfMetres:number,use:Use,fronts:number[],...offsets:number[]]
export const modelRoofs=new Set([11838,5525,8084,13714,5992])

export function outline(row:Building) {
  const points:T.Vector2[]=[]
  const [x,z,,,,,...offsets]=row
  for(let i=0;i<offsets.length;i+=2)points.push(new T.Vector2((x+offsets[i])/100,(z+offsets[i+1])/100))
  return points
}

export function profile(row:Building,modern:boolean) {
  const [,,,halfMetres,kind]=row
  const use=modern?kind:''
  const shop=use==='b'||use==='market'||use==='pharmacy'||use==='bakery'
  const shed=use==='w'
  // Satellite height describes the whole roof, not an eaves or floor survey.
  // Unknown heights stay low. Do not project modern towers back into 1963.
  const height=modern&&halfMetres?Math.max(3.4,halfMetres/2):shed?5.5:shop||use==='p'?4.6:4.2
  const floors=shed?1:Math.max(1,Math.floor((height+.65)/3.3))
  return {height,floors,shop,shed,use}
}
