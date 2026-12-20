import survey from './streets.json' with {type:'json'}
import type {Streets} from './places'

const directed=new Set(survey.oneway),building=new Set(survey.construction)
const split=new Set(['Avenida Angra dos Reis','Avenida Othon Bezerra de Mello','Rua Antônio Antonino Diniz'])

// The handoff assigns the full width of a main road to each separate
// carriageway. Keep room between them for the mapped central strip.
export function roadProfile([width,,name,id,,direction]:Streets['roads'][number]){
  const divided=split.has(name??'')
  const w=divided?Math.min(width,name==='Avenida Othon Bezerra de Mello'?5.95:5.35):width
  return {w,divided,works:building.has(id),direction:direction??(directed.has(id)?'oneway':undefined)}
}
