import type {Streets} from './places'

// IBGE sector 095, block faces 020-003 and 022-001. Project the ends
// of the lane onto the two existing street lines. The walking width is
// an estimate from the gap between the roofs, not a cadastral boundary.
export const beco='Beco Manuel Rocha'
export const viriato='Rua Doutor Viriato Mascarenhas Gonzaga'
export const roadAliases:Record<string,string>={
  'Rua Silveira Lobo':viriato,'Rua Dr. Viriato Mascarenhas Gonzaga':viriato,
  'Beco Manoel Rocha':beco
}
export const alley:Streets['roads'][number]=[
  2.78,[[8850,-44655],[15607,-45038]],beco,'ibge-095-020-003','paving_stones'
]

export function avenueRoads(atlas:Streets):Streets{
  const roads=atlas.roads.map((row):typeof row=>{
    const [width,line,,id,surface,dir]=row
    // EAU 32/33 use Silveira Lobo for the old inventory and
    // Dr. Viriato Mascarenhas Gonzaga for the current address.
    if(id==='w1502712073'||id==='w375220641')
      return [width,line,viriato,id,surface,dir]
    return row
  })
  roads.push(alley)
  return {...atlas,roads}
}
