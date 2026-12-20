import type {Waypoint} from './places'
import editions from './editions.json'
import messages from './messages.json'

export type Language='pt-BR'|'en'|'es'
const languages=['pt-BR','en','es'] as const
const home=new URL('.',document.baseURI)
const base=document.querySelector('base')!
base.href=home.href
const strings:Record<string,string[]>=messages
const original=document.documentElement.lang as Language
export let language=original

export function t(text:string,lang=language){
  return lang==='pt-BR'?text:strings[text]?.[lang==='en'?0:1]??text
}

// Only descriptive wayfinding labels opt in. Keep names, custom pins and
// saved values stable even if their text also occurs in the UI dictionary.
export function waypointLabel(p:Waypoint){
  return p.translateLabel?t(p.name):p.name
}

// Translate UI copy only. Do not rewrite map names, saved option values,
// user input, the 3D scene or links to the original sources.
export function localize(root:HTMLElement,from:Language='pt-BR'){
  if(from===language)return
  const source=new Map(Object.keys(strings).map(pt=>[t(pt,from),pt]))
  function translated(s:string){
    const key=s.trim()
    const pt=source.get(key)
    return pt?s.replace(key,t(pt)):s
  }
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    if(node.parentElement?.closest('script,style,svg,[translate=no]'))continue
    const before=node.nodeValue!
    const after=translated(before)
    if(after!==before)node.nodeValue=after
  }
  for(const el of root.querySelectorAll('[aria-label],[title],[placeholder]')){
    for(const attr of ['aria-label','title','placeholder']){
      const s=el.getAttribute(attr)
      if(s)el.setAttribute(attr,translated(s))
    }
  }
}

function updateMetadata(){
  const {title,description,locale}=editions[language]
  const link=document.querySelector<HTMLLinkElement>('link[hreflang="'+language+'"]')
  const canonical=document.querySelector<HTMLLinkElement>('link[rel=canonical]')!
  const url=link?.href??canonical.href
  canonical.href=url
  document.title=title
  for(const [key,text] of Object.entries({title,description,locale,url}))
    document.querySelector<HTMLMetaElement>('meta[property="og:'+key+'"]')!.content=text
  document.querySelector<HTMLMetaElement>('meta[name=description]')!.content=description
  const schema=document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]')!
  schema.textContent=JSON.stringify({...JSON.parse(schema.textContent!),url,description,inLanguage:language})
}

export function setLanguage(next:string,remember=true){
  const previous=language
  language=languages.find(key=>key===next)??'pt-BR'
  document.documentElement.lang=language
  if(remember)localStorage.setItem('curvelo-language',language)
  if(language!==previous)updateMetadata()
  localize(document.body,previous)
  const picker=document.querySelector<HTMLSelectElement>('#language')!
  picker.value=language
  // A fixed base lets every locale share city assets and dynamic imports.
  const address=new URL(location.href)
  if(import.meta.env.PROD){
    address.pathname=home.pathname+(language==='pt-BR'?'':language+'/')
    address.searchParams.delete('lang')
  }else if(remember)address.searchParams.set('lang',language)
  if(address.href!==location.href)history.replaceState(null,'',address)
}
const requested=new URLSearchParams(location.search).get('lang')
const stored=localStorage.getItem('curvelo-language')
const oldEnglish=JSON.parse(localStorage.getItem('curvelo-prefs')||'{}').english
setLanguage(requested??(original==='pt-BR'?stored??(oldEnglish?'en':'pt-BR'):original),!!requested)
