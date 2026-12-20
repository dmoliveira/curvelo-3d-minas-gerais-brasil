import type {Pair} from './places'

export const west=-1640,north=-2160,east=1960,south=1640
export const columns=5,rows=5,cellWidth=(east-west)/columns,cellHeight=(south-north)/rows
export const sectors=Array.from({length:rows*columns},(_,i)=>{
  const col=i%columns,row=Math.floor(i/columns)
  const x=west+col*cellWidth,z=north+row*cellHeight
  return {id:String.fromCharCode(65+col)+(row+1),x,z,center:[x+cellWidth/2,z+cellHeight/2] as Pair}
})
export function sectorAt(x:number,z:number){
  if(!Number.isFinite(x)||!Number.isFinite(z)||x<west||x>east||z<north||z>south)return
  const col=Math.min(columns-1,Math.floor((x-west)/cellWidth))
  const row=Math.min(rows-1,Math.floor((z-north)/cellHeight))
  return sectors[row*columns+col]
}
