import * as T from 'three'

// Plain painted lettering, without photographic textures or brand assets.
// Each cell is a mask. Ink colour comes from the vertices and the width
// of the panel is set in metres by the individual frontage.
const lines=[
  'ARENA FILHO DO VENTO','ARENA','ESCOLA','SESI','Educação','para a vida','CURVELO 3D','MINAS GERAIS','LAVA RÁPIDO','PÉ DE CANA','Bandeirantes','Santa Cruz','Praça Santa Rita',
  'ACADEMIA AO AR LIVRE',
  'SECRETARIA MUNICIPAL DE EDUCAÇÃO','Creche Municipal Santa Cruz','PRAÇA LARGO PADRE RENATO','817,58 m²','14','15',
  '80','90','115','129','38','51','79','88','41','55','59','50','68','76','91','J&T EXPRESS','165','210','229','239','201','187','177','SEM','SAÍDA','DR. MÁRCIO DE','CARVALHO LOPES',
  '48','57','55 G','77','87','DEPARTAMENTO','FISCALIZAÇÃO',
  '94','130','166','66','56','44','137','149','REAL','AUTOMOTIVO','LANTERNAGEM E PINTURA EM GERAL',
  'QUADRANGULAR','Som do Céu','215','193','Central Gás','NACIONALGÁS',
  'ESTAMPADORA DE PLACAS','AUTOMOTIVAS','Largo Padre Renato Van Gessel','C.Ss.R.','INÍCIO','FIM',
  '117','123','ESTAMPADORA','DE PLACAS','VEICULARES','CREDENCIADA','PELO DETRAN-MG',
  '89','97','107','HAMBURGUERIA','PÃO DE QUEIJO',
  'ÁGUA DE COCO','GELADA','TEMOS','PÃO','DE','QUEIJO','COM','SUCO','DE LARANJA',
  '42','20','Pça. Central do Brasil','Matriz de S. Antônio','Art. Dedo de Gente','Basílica de','São Geraldo',
  'PRAÇA','SÃO GERALDO','RUA','UBERABA',
  'RC','AGRO PET CENTER','ASSISTÊNCIA VETERINÁRIA','MÉDICO VETERINÁRIO',
  'ACESSÓRIOS','RAÇÕES','VACINAS','132','134',
  'NÚCLEO DE MEDICINA','21','CLISSOF','SERVIÇOS',
  'Casa dos Idosos','39','SSVP',
  'PROTEGE JP','EQUIPAMENTOS DE PROTEÇÃO INDIVIDUAL','49','101','102','KALIPSO','3M','VOLK','MARLUVAS','sayro','BOTAS','PROTEÇÃO',
  'Cooperativa','Dedo','de','Gente','Artesanato','Dedo de Gente','65',
  'GRIS','Eficaz','GALERIA','835','ESPAÇO LIVRE','DUARTE','DESPACHANTE',
  'VIMAIS','RESTAURANTE','SABOR NO PÃO','WL PLACAS','PLACAS VEICULARES',
  'Fazendo a Festa','7','9','4','E','MOTOTÁXI','Sacolão Santo Antônio','BAR DO ZALEM','ROTATIVO',
  'OAB','O','A','B','729','731','Odontologia','SUPER MINAS','699','CAIXA','Café','Pão de queijo',
  'Embala','BEM','ATACAREJO','742','Infantil','Mais Sorriso','CENTRO ODONTOLÓGICO','APARELHOS','DENTISTAS','651',
  'ED. ÁGATA','261','Micro','INTERNET FIBRA ÓPTICA','225','2','0',
  'BOM PALADAR','HORTIFRUTI','CENTRAL','ATACADO E VAREJO','MAIS','CELULAR','MANUTENÇÃO E ACESSÓRIOS',
  'CASA DE CARNES','ROCHA','PONTO','do Açaí','Lanchonete','689','675','Suco natural','PROMOÇÃO','TÁXI','ALUGA-SE','GARAGEM',
  'ATACADÃO DO BRÁS','DIRETO DE SÃO PAULO','CONFECÇÕES','Petshop','Sítios e Quintais','662','650',
  'HOTEL BANDEIRANTE','HB','H','T','L','DU SONO','COLCHÕES','Ortobom','615','BANCA','ÔNIBUS','TRAVESSIA','ELEVADA','MOTO',
  'magazineluiza','Móveis','Eletrodomésticos',
  'HABITAR IMÓVEIS','Aluguel • Venda','Financiamento','AQUI','614','Nelliu’s Lanches','Lanches','Café e sucos',
  'U','S','C','D','P','V','AUTO ESCOLA','DO POVO','MATRÍCULAS','PARE','R. Sete de Setembro','R. Des. Barata',
  'PETROBRAS','LUBRAX','G','LAVAMANIA','TROCA DE ÓLEO','ADMINISTRAÇÃO','Posto São Geraldo',
  'TRADIÇÃO','RESTAURANTE TRADIÇÃO','Restaurante Tradição','Comida caseira','Buffet','579','577',
  'TOK FINAL','Delícias da Empada','Empadas','Rota do Corpo','Atacado & Varejo','565',
  'GERÊNCIA DE RECURSOS HUMANOS','SECRETARIA MUNICIPAL','PREFEITURA DE CURVELO','ATENDIMENTO','Itaú','541',
  '507','INÍCIO DAS','FIM DAS','OBRAS',
  'Pastelaria','Oriental','Pastel','Yakisoba','Salgados','Pizza','GRÃO MOGOL','Loja Yan','Presentes','Infantil e adulto',
  'Celulares','Creditiva','SOLUÇÕES EM CRÉDITO','535','529',
  'MUSILAR','Instrumentos musicais','TECHNOS','17','Délcio','REFORMA DE CALÇADOS','ELETRÔNICA CURVELO','Consertos',
  'PARÓQUIA','Santo Antônio','Praça Tiradentes',
  'Bradesco','568','lojas Carvalho','MODA PARA TODA A FAMÍLIA',
  'ADVOCACIA','ED. SANTO ANTÔNIO','548','REDE','ALBATROZ','SICOOB','União Central',
  'R','DOCE & CIA','CAFÉ E SORVETERIA','540','Sorvetes','Bela Gula','524','LR','Celular & Acessórios','522',
  'SANTA HELENA','CENTRO DE FORMAÇÃO DE CONDUTORES','CATEGORIAS A E B','534',
  'SECRETARIA DE ESTADO DE FAZENDA','510','ADMINISTRAÇÃO FAZENDÁRIA',
  'LOJAS AMERICANAS','484','TIM','Telefonia','CHIP','N','I','27',
  'SANTO ANTÔNIO','CLÍNICA SANTO ANTÔNIO','Vantagens','CURVELO','Vamos Sorrir',
  'D E N T I S T A S','Centro Odontológico','RECEPÇÃO','Clínica Santo Antônio','CARGA E','DESCARGA',
  'PERNAMBUCANAS','LIQUIDA','436','Santander','424','PRECIOSA','420','416','16',
  'CALDEIRA','CONTABILIDADE','TÉRMINO','POLÍCIA',
  '446','CASAS','BAHIA','HOSPITAL','DO DENTE','HOSPITAL DO DENTE',
  'DROGARIA','A Ideal','MODAS','Cristina','MEDICAMENTOS','CONVENIÊNCIA','400','394','PCD',
  'Monfarma','M','405','FARMÁCIA','DE MANIPULAÇÃO','PRODUTOS NATURAIS','REGIÃO',
  'MEGA BEEF','FRIGORÍFICO','13','25','HOTEL','CHALÉ CENTRO','35','Cabocla','Modas',
  'RECEITA FEDERAL','POLÍCIA MILITAR','CORPO DE BOMBEIROS',
  'Passo Certo','BSW','CALÇADOS & ACESSÓRIOS','H fashion','HERING','OFERTA',
  'Triska','Moda Íntima','K','ASE','KASE','ACESSÓRIOS E ASSISTÊNCIA TÉCNICA','help!','BMG',
  'ED. GERALDO DINIZ','18','ELLEN','MODINHA','CORLAITE','Rabello','Calçados','429',
  'TECNO LOJA','outlet','ELETRÔNICOS E ACESSÓRIOS','VITRINE','DO JEANS','agibank','MOTOS','Estácio',
  '1875','1975','CEM ANOS','DE CIDADE','Tibira','Vila Nova','Hosp. Santo Antônio','Pronto Atend. Mun.',
  'OFERTAS','EM OFERTA','TV','41','53','CENTRAL IMAGEM','RADIOGRAFIA DIGITAL','TOMOGRAFIA','ODONTOLÓGICA'
] as const
export type Lettering=typeof lines[number]
// Tile the labels in two dimensions so adding a block of shops does
// not require an increasingly tall texture on mobile GPUs.
const width=512,height=80,columns=Math.max(4,Math.ceil(lines.length/51)),rows=Math.ceil(lines.length/columns)
const cells=new Map(lines.map((line,i)=>[line,[i%columns,Math.floor(i/columns)]]))
export function letteringSheet(){
  const canvas=document.createElement('canvas')
  canvas.width=width*columns;canvas.height=height*rows
  const ctx=canvas.getContext('2d')!
  ctx.font='bold 56px sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='white'
  cells.forEach(([column,row],text)=>{
    ctx.save()
    if(text==='RC')ctx.font='56px serif'
    if(text==='MEGA BEEF'||text==='Monfarma'||text==='130'||text==='94')ctx.font='bold 56px serif'
    if(text==='Casa dos Idosos'||text==='Cabocla'||text==='Modas'||text==='BSW'||text==='H fashion')ctx.font='italic bold 56px serif'
    if(text==='HOTEL'||text==='Cristina'||text==='A Ideal')ctx.font='italic bold 56px sans-serif'
    if(['Cooperativa','Dedo','de','Gente','Som do Céu'].includes(text))ctx.font='italic 57px cursive, serif'
    ctx.translate(width*(column+.5),height*(row+.525))
    ctx.scale((width-36)/ctx.measureText(text).width,1)
    ctx.fillText(text,0,0)
    ctx.restore()
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=6
  return new T.MeshBasicMaterial({map,vertexColors:true,alphaTest:.35})
}

// All words in a streamed area share one draw and one persistent atlas.
// Only the four vertices per word have to be replaced on a cell change.
export class StreetLetters{
  positions:number[]=[]
  colors:number[]=[]
  uvs:number[]=[]
  indices:number[]=[]
  add(transform:T.Matrix4,text:Lettering,ink:number,x:number,y:number,z:number,w:number,h:number){
    const [column,row]=cells.get(text)!,start=this.positions.length/3,tint=new T.Color(ink)
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const p=new T.Vector3(x+w*(u-.5),y+h*(v-.5),z).applyMatrix4(transform)
      this.positions.push(p.x,p.y,p.z)
      this.colors.push(tint.r,tint.g,tint.b)
      this.uvs.push((column+u)/columns,1-(row+1-v)/rows)
    }
    this.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  mesh(material:T.MeshBasicMaterial){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(this.uvs,2))
    geo.setIndex(this.indices)
    const mesh=new T.Mesh(geo,material)
    mesh.name='street lettering'
    return mesh
  }
}
