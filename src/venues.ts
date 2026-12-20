import type {Pair,Viewpoint} from './places'

type Visit=Viewpoint & {square:string,at:Pair}
type Kind='hospital'|'clinic'|'school'|'hall'|'supermarket'|'office'|'workshop'
export type Site={
  kind:Kind
  floors?:number
  height?:number
  entrance?:{edge:number,fraction:number,sign?:string}
}

// Each position is independent of the source array order. The fraction
// runs along a measured roof edge from its first corner. See SOURCES.md.
export const sitesByRoof=new Map<number,Site>()
export const visits:Visit[]=[]
export const signs=new Map<number,string>()
function site(kind:Kind,ids:number[],floors?:number){
  for(const roof of ids)sitesByRoof.set(roof,{kind,floors})
}
function front(roof:number,edge:number,fraction:number,sign?:string){
  const site=sitesByRoof.get(roof)!
  site.entrance={edge,fraction,sign}
  if(sign)signs.set(roof,sign)
}
function visit(roof:number,name:string,square:string,at:Pair,spawn:Pair,pitch=.104){
  // Face the portal from a public approach. Stops are exterior views.
  const d=Math.hypot(spawn[0]-at[0],spawn[1]-at[1])
  const entry:Pair=[at[0]+(spawn[0]-at[0])*1.8/d,at[1]+(spawn[1]-at[1])*1.8/d]
  visits.push({name,square,at,look:at,spawn,entry,pitch})
  if(!signs.has(roof))throw Error('Missing street sign '+roof)
}

// B2, D4 and B5. Street photographs show one storey below the roof at
// the Imaculada frontage and the clinic, despite the satellite heights.
site('hospital',[13533,14594,14696,1681,15574,5287,13146,15284,14456,8150],1)
site('clinic',[15599],1)
sitesByRoof.get(15599)!.height=4.8
sitesByRoof.get(8150)!.height=5.4
front(13533,14,.165,'HOSPITAL SANTO ANTÔNIO')
front(8150,11,.88,'HOSPITAL IMACULADA CONCEIÇÃO')
front(14456,6,.32,'PRONTO ATENDIMENTO')
front(15599,1,.38,'UBS RUBENS LUCENA')
visit(13533,'Hospital Santo Antônio','Praça Dr. Márcio Carvalho Lopes Filho',[-277.4,-1265],[-261.4,-1273.3])
visit(8150,'Hospital Imaculada Conceição','Avenida dos Timbiras',[776.9,304.4],[763.6,293.8])
visit(14456,'Pronto Atendimento Municipal','Avenida dos Timbiras',[890.5,211.5],[878.2,195.7])
visit(15599,'UBS Rubens Lucena','Rua Manoel de Abreu · Bela Vista',[-885.3,1616.7],[-879.2,1610.1])

// D2 and C3. The two car parks face different sides of their blocks.
site('supermarket',[3058,1296],1)
front(3058,0,.30,'SUPERMERCADOS BH')
front(1296,4,.21,'SUPERMERCADOS BH')
visit(3058,'Supermercados BH · JK','Avenida Juscelino Kubitschek, 1051',[1075.8,-892.8],[1072.7,-861.9])
visit(1296,'Supermercados BH · Centro','Praça Coronel José Júlio Mascarenhas, 98',[400.1,-218.4],[386.6,-197.2])

// Separate school wings stay on their own roofs. No doors on neighbouring
// houses or fabricated storefronts on the classroom and service blocks.
site('school',[
  2824, // B2
  3771,8100,11656,4229,12216,3317, // B5
  17967,4985,1657,11527,15165, // C3
  18582,11835,2241,18481,3844, // C4
  16744,17220,14010,6982,4534, // C5
  476,1835,15648, // D5
  17361,9637 // E3
])
for(const id of [18582,16744,476]){
  const site=sitesByRoof.get(id)!
  site.height=id===18582?5.45:id===476?4.62:4.3
  site.floors=1
}
front(18582,2,.28,'E. E. BOLIVAR DE FREITAS')
front(16744,0,.58,'E. M. PADRE CELSO DE CARVALHO')
front(476,2,.47,'E. E. SÃO VICENTE DE PAULO')
visit(18582,'Escola Estadual Bolivar de Freitas','Rua Visconde de Ouro Preto',[7.7,197.5],[1,197],.188)
visit(16744,'Escola Municipal Padre Celso de Carvalho','Tibira',[284.6,924.1],[271.7,926])
visit(476,'Escola Estadual São Vicente de Paulo','Rua Nova Canaã',[692,1295.8],[687.1,1286.3],.158)
site('office',[5072])
site('hall',[1467,9757,2720,15309],1)
front(1467,0,.28)
front(9757,1,.5)
front(2720,1,.51)
site('workshop',[974,2172,12309],1)
