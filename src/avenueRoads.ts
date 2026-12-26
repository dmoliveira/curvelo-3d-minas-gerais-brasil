import type {Streets} from './places'
import {squareJunction,diagonalWidth} from './plazaPlan.ts'

// IBGE sector 095, block faces 020-003 and 022-001. Project the ends
// of the lane onto the two existing street lines. The walking width is
// an estimate from the gap between the roofs, not a cadastral boundary.
export const beco='Beco Manuel Rocha'
export const viriato='Rua Doutor Viriato Mascarenhas Gonzaga'
export const raimunda='Rua Raimunda Souza Marques'
export const barata='Rua Desembargador Barata'
export const travessa='Travessa da Praça Tiradentes'
export const levindo='Rua Coronel Levindo Augusto Pereira'
export const marcio='Rua Doutor Márcio de Carvalho Lopes'
export const roadAliases:Record<string,string>={
  'Rua Dr. Márcio de Carvalho Lopes':marcio,'Rua Márcio de Carvalho Lopes':marcio,
  'Rua Davi Siqueira':'Rua Davi Pereira da Silva',
  'Rua Silveira Lobo':viriato,'Rua Dr. Viriato Mascarenhas Gonzaga':viriato,
  'Beco Manoel Rocha':beco,'Rua Levindo Augusto Pereira':levindo,
  'R. Des. Barata':barata,'Rua Cel. Levindo Augusto Pereira':levindo,'R. Raim Marq.':raimunda
}
export const alley:Streets['roads'][number]=[
  2.78,[[8850,-44655],[15607,-45038]],beco,'ibge-095-020-003','paving_stones'
]

// The two streets stop at different junctions on Diamante. These
// shared nodes follow the centre of the paved approaches in centimetres.
const gardenTurn:[number,number]=[40027,-97025]
const westTurn:[number,number]=[40178,-98464]

export function avenueRoads(atlas:Streets):Streets{
  const roads:Streets['roads']=[]
  for(const row of atlas.roads){
    const [width,line,,id,surface,dir]=row
    // EAU 32/33 use Silveira Lobo for the old inventory and
    // Dr. Viriato Mascarenhas Gonzaga for the current address.
    if(id==='w1502712073'||id==='w375220641')
      roads.push([width,line,viriato,id,surface,dir])
    // Addresses 11 through 45 use Barata on both sides of this block.
    // Its eastern endpoint is already the head of the named section.
    else if(id==='w261098679')
      roads.push([width,line,barata,id,surface,dir])
    // Both cross streets carry this name on the IBGE 201 sheet.
    // They flank the Matriz and are not a continuous through road.
    else if(id==='w261098606'||id==='w261098611')
      roads.push([width,line,travessa,id,surface,dir])
    // Sector 095 faces 022-003 and 021-002 meet at Viriato. Keep
    // the original travel direction and join on the very same node.
    else if(id==='w509922113'){
      roads.push([width,line.slice(0,2),raimunda,id,surface,dir],
        [width,line.slice(1),levindo,id+'-west',surface,dir])
    }else if(id==='w159181431'||id==='w1417281469')
      roads.push([width,line,levindo,id,surface,dir])
    // Praça São Geraldo. Keep all three approaches on the same node.
    // The old connection forced the diagonal into the edge of the garden.
    else if(id==='w261081386'||id==='w261080652'||id==='w261080653'){
      const approach=line.map(p=>p[0]===8645&&p[1]===-71435?squareJunction:p)
      roads.push([id==='w261081386'?diagonalWidth:width,approach,row[2],id,surface,dir])
    }else if(id==='w144977701'||id==='w261098011'){
      // Keep the two legs on one node. The old turning path brushed the
      // north kerb in front of number 97 on the way back to the church.
      roads.push([width,line.map(p=>p[0]===23803&&p[1]===-74326?[23835,-74180]:p),row[2],id,surface,dir])
    }else if(id==='w403564052'){
      // The branch at 239 runs onto the unsealed clearing beside
      // the trees. Preserve both shared nodes at the parking apron.
      roads.push([width,line,row[2],id,'unpaved',dir])
    }else if(id==='w901852033'){
      // The service way is behind the mesh gates of 38. Treat it as
      // parking under the flats, not a street or a through route.
      continue
    }else if(id==='w342203746'){
      // IBGE block 9 and the blue plate beside 229 identify this
      // dead end. The eastern branch uses Contria in the address list.
      roads.push([width,[line[0],westTurn],marcio,id,surface,dir])
    }else if(id==='w342203730'){
      roads.push([width,[gardenTurn,[41465,-96873],[43265,-96594],[45687,-96255],line.at(-1)!],row[2],id,surface,dir])
    }else if(id==='w342203740'||id==='w342203744'||id==='w342203783'){
      // The two Indaiá junctions are staggered. Move the shared nodes
      // and the point beside the garage together. Keep the raw survey.
      const centre=line.map(([x,z]):[number,number]=>{
        if(x===38857&&z===-87172)return [38934,-87308]
        if(x===39242&&z===-90905)return [39295,-90616]
        if(x===35048&&z===-91332)return [35021,-91113]
        if(x===39865&&z===-96951)return gardenTurn
        if(x===40022&&z===-98473)return westTurn
        return [x,z]
      })
      roads.push([width,centre,row[2],id,surface,dir])
    }else roads.push(row)
  }
  roads.push(alley)
  return {...atlas,roads}
}
