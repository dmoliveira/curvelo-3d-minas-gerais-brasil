// Emit crawlable translated menus. Each edition shares the root game files.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import messages from '../src/messages.json' with {type:'json'}
const page=await readFile('dist/index.html','utf8')
const root=page.match(/<link rel="canonical" href="([^"]+)"/)[1]
const locales=[
  ['pt-BR',root],
  ['en',root+'en/', 'Curvelo 3D | Virtual walking tour of Minas Gerais, Brazil',
    'Walk the streets of Curvelo in 3D. Visit the Basilica of São Geraldo and the old railway station, then compare today’s city with an imagined day in 1963.'],
  ['es',root+'es/', 'Curvelo 3D | Paseo virtual por Curvelo, Minas Gerais, Brasil',
    'Explora Curvelo en 3D. Visita la Basílica de São Geraldo y la antigua estación de tren. Compara la ciudad de hoy con una recreación de 1963.']
]
const links=[...locales,['x-default',root]].map(([lang,url])=>
  `<link rel="alternate" hreflang="${lang}" href="${url}">`).join('\n    ')
for(const [i,[lang,url,title,description]] of locales.entries()){
  const path='dist/'+url.slice(root.length)
  let html=page.replace('</head>',links+'\n  </head>')
  if(i){
    const translate=text=>messages[text]?.[i-1]??text
    const [head,body]=html.split('<body>')
    const localized=body.replace(/>([^<>]+)</g,(_,text)=>'>'+text.replace(text.trim(),translate(text.trim()))+'<')
      .replace(/(aria-label|title|placeholder)="([^"]+)"/g,(_,key,value)=>key+'="'+translate(value)+'"')
    html=head.replace('<base href="./">','<base href="../">')
      .replace('lang="pt-BR"',`lang="${lang}"`)
      .replace(/<title>[^<]+/,'<title>'+title)
      .replaceAll(head.match(/<meta name="description" content="([^"]+)"/)[1],description)
      .replace(/(<meta property="og:title" content=")[^"]+/, '$1'+title)
      .replace('content="pt_BR"',`content="${i===1?'en_US':'es_ES'}"`)
      .replace('rel="canonical" href="'+root,'rel="canonical" href="'+url)
      .replace('property="og:url" content="'+root,'property="og:url" content="'+url)
      .replace('"url":"'+root,'"url":"'+url)
      .replace('"inLanguage":"pt-BR"','"inLanguage":"'+lang+'"')+'<body>'+localized
  }
  await mkdir(path,{recursive:true})
  await writeFile(path+'index.html',html)
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  locales.map(([,url])=>`  <url><loc>${url}</loc></url>`).join('\n')+'\n</urlset>\n')
