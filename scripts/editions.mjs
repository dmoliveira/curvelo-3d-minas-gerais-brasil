// Emit crawlable translated menus. Each edition shares the root game files.
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import editions from '../src/editions.json' with {type:'json'}
import messages from '../src/messages.json' with {type:'json'}
const page=await readFile('dist/index.html','utf8')
const root=page.match(/<link rel="canonical" href="([^"]+)"/)[1]
const locales=Object.keys(editions).map(lang=>[lang,lang==='pt-BR'?root:root+lang+'/'])
const pt=editions['pt-BR']
if(!page.includes('<title>'+pt.title+'</title>')||!page.includes('name="description" content="'+pt.description+'"'))
  throw new Error('Portuguese search metadata in index.html and editions.json must agree')
const links=[...locales,['x-default',root]].map(([lang,url])=>
  `<link rel="alternate" hreflang="${lang}" href="${url}">`).join('\n    ')
for(const [i,[lang,url]] of locales.entries()){
  const {title,description,locale}=editions[lang]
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
      .replaceAll(pt.description,description)
      .replace(/(<meta property="og:title" content=")[^"]+/, '$1'+title)
      .replace('content="pt_BR"',`content="${locale}"`)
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
