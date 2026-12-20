import {Check,createElement,MapPin,Pencil,Star,Trash2} from 'lucide'
import {inCity} from './arrivals'
import {t} from './locale'
import {distance, type Pair, type Viewpoint} from './places'

const key='curvelo-favorites-v1'
const limit=10
type Favorite={label:string,view:Viewpoint}
const same=(a:Viewpoint,b:Viewpoint)=>distance(a.spawn,b.spawn)<2
const pair=(p:unknown):p is Pair=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
const icon=(shape:typeof Star)=>createElement(shape,{'aria-hidden':'true'})
function namedView(p:Viewpoint){
  const {name,spawn,entry,pitch,look,custom,road}=p
  return {name,spawn,entry,pitch,look,custom,road}
}
function read(landmarks:Viewpoint[]):Favorite[]{
  const rows:Favorite[]=[]
  try{
    const data=JSON.parse(localStorage.getItem(key)??'[]')
    if(!Array.isArray(data))return []
    for(const row of data){
      // Re-anchor named favorites when a site moves in a map revision.
      // A personal camera position always stays at its saved coordinates.
      const stored=row?.view
      const p=stored&&!stored.custom?landmarks.find(v=>v.name===stored.name)??stored:stored
      if(!p||typeof p.name!=='string'||typeof row.label!=='string'||!row.label.trim()
         ||!pair(p.spawn)||!inCity(p.spawn)||!pair(p.entry)||!inCity(p.entry)
         ||(p.look&&!pair(p.look))||!Number.isFinite(p.pitch)||Math.abs(p.pitch)>1.45
         ||rows.some(r=>same(r.view,p)))continue
      rows.push({label:row.label.slice(0,64),view:namedView(p)})
      if(rows.length===limit)break
    }
  }catch{ /* An unavailable or invalid store must not prevent map travel. */ }
  return rows
}

export const savedPanel=`
  <div class="map-tabs">
    <button id="tour-tab" aria-pressed="true">Roteiro</button>
    <button id="saved-tab" aria-pressed="false"><i data-i="Star"></i>Favoritos <span id="saved-count">0/10</span></button>
  </div>
  <div id="saved-panel" hidden>
    <button class="ingame" id="save-here"><i data-i="LocateFixed"></i>Salvar onde estou</button>
    <p class="fine" id="saved-help">Marque uma estrela para salvar um lugar neste navegador.</p>
    <div id="saved-list"></div>
  </div>`

export function favorites(root:HTMLElement,stops:Viewpoint[],sights:Viewpoint[],here:Viewpoint|undefined,
                          visit:(v:Viewpoint)=>void,redraw:()=>void){
  const find=(id:string)=>root.querySelector<HTMLElement>('#'+id)!
  const list=find('saved-list'),save=root.querySelector<HTMLButtonElement>('#save-point')!,info=find('pin-feedback')
  const landmarks=[...stops,...sights]
  let selected:Viewpoint|undefined,rows=read(landmarks),timer=0
  const index=(p:Viewpoint)=>rows.findIndex(r=>same(r.view,p))
  const toggle=(saved:boolean)=>{
    find('tour-tab').setAttribute('aria-pressed',String(!saved))
    find('saved-tab').setAttribute('aria-pressed',String(saved))
    find('tour-panel').hidden=saved
    find('saved-panel').hidden=!saved
  }
  function notice(message:string){
    info.hidden=false;info.textContent=t(message)
    clearTimeout(timer)
    timer=window.setTimeout(()=>{info.hidden=true},3100)
  }
  function commit(next:Favorite[],message:string){
    try{localStorage.setItem(key,JSON.stringify(next))}
    catch{notice('Não foi possível salvar neste navegador.');return}
    rows=next;refresh();notice(message)
  }
  function add(p:Viewpoint){
    if(index(p)>=0){notice('Já está nos favoritos.');return}
    if(rows.length===limit){notice('Limite de 10. Remova um favorito para salvar outro.');return}
    // Keep only the arrival data, never copies of story text or DOM nodes.
    const {name}=p
    const label=rows.some(r=>r.label===name)?name+' · '+(rows.length+1):name
    commit([...rows,{label,view:namedView(p)}],'Lugar salvo nos favoritos.')
  }
  function remove(i:number){
    commit(rows.filter((_,j)=>i!==j),'Lugar removido dos favoritos.')
  }
  function star(button:HTMLButtonElement,p:Viewpoint){
    const i=index(p),label=t(i<0?'Salvar nos favoritos':'Remover dos favoritos')
    button.disabled=false
    button.title=label
    button.setAttribute('aria-label',label+' · '+p.name)
    button.setAttribute('aria-pressed',String(i>=0))
    button.onclick=()=>i<0?add(p):remove(i)
  }
  const quick=Array.from(root.querySelectorAll<HTMLButtonElement>('.stop-star'))
  function select(view?:Viewpoint){
    selected=view
    save.hidden=!view
    if(view)star(save,view)
  }
  function refresh(){
    find('saved-count').textContent=rows.length+'/'+limit
    find('saved-help').textContent=t(rows.length?'Toque no nome para ir até lá.':'Marque uma estrela para salvar um lugar neste navegador.')
    quick.forEach((b,i)=>star(b,stops[i]))
    select(selected)
    list.replaceChildren()
    rows.forEach(({label,view},i)=>{
      const row=document.createElement('div')
      const action=(title:string,shape:typeof Star,click:()=>void)=>{
        const button=document.createElement('button')
        button.append(icon(shape))
        button.title=t(title)
        button.setAttribute('aria-label',t(title)+' · '+label)
        button.onclick=click
        row.append(button)
        return button
      }
      const go=action('Ir para o favorito',MapPin,()=>visit(view))
      const name=document.createElement('span')
      name.textContent=label
      go.append(name);go.className='warp'
      const edit=action('Renomear',Pencil,()=>{
        const field=document.createElement('input')
        field.value=label;field.maxLength=48;field.autocomplete='off'
        field.setAttribute('aria-label',t('Nome do favorito'))
        go.replaceWith(field);field.select()
        const done=()=>{
          if(!field.value.trim()){field.focus();return}
          commit(rows.map((r,j)=>i===j?{...r,label:field.value.trim()}:r),'Nome atualizado.')
        }
        edit.replaceChildren(icon(Check));edit.setAttribute('aria-label',t('Salvar nome'))
        edit.onclick=done
        field.onkeydown=e=>{
          if(e.key==='Enter'){e.preventDefault();done()}
          if(e.key==='Escape'){e.preventDefault();refresh()}
        }
      })
      action('Remover dos favoritos',Trash2,()=>remove(i))
      list.append(row)
    })
    redraw()
  }
  find('tour-tab').onclick=()=>toggle(false)
  find('saved-tab').onclick=()=>toggle(true)
  if(here)find('save-here').onclick=()=>add(here)
  const sync=(e:StorageEvent)=>{if(e.key===key||e.key===null){rows=read(landmarks);refresh()}}
  window.addEventListener('storage',sync)
  refresh()
  return {select,items:()=>rows,dispose(){
    clearTimeout(timer)
    window.removeEventListener('storage',sync)
  }}
}
