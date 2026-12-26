import type {Game} from './game'
import {localize,t} from './locale'
import {clockText,minutes,styles,timePresets,weather,type Look} from './looks'
import {prefs} from './places'
import './photo.css'

const skies=['Sun','Cloud','CloudFog','CloudRain','CloudRainWind']
const tabs=[['style','Palette','Estilo'],['weather','CloudSun','Clima'],['time','Clock3','Hora'],['zoom','ZoomIn','Zoom']]

function controls() {
  const choices=(key:keyof Look,values:string[],image:(value:string,i:number)=>string)=>values.map((value,i)=>
    `<button data-choice="${key}" data-value="${value}" aria-pressed="false">${image(value,i)}
      <span>${value==='Hora de Curvelo'?'Ao vivo':value}</span></button>`).join('')
  return `
    <div class="photo-view" aria-hidden="true"><div id="photo-thirds" hidden></div></div>
    <div class="photo-top">
      <button class="round" id="photo-exit" aria-label="Sair do modo foto" title="Sair do modo foto" aria-keyshortcuts="Escape"><i data-i="X"></i></button>
      <div class="photo-title"><span>Modo foto</span><b id="photo-clock"></b></div>
      <button class="round" id="photo-grid" aria-label="Grade de composição" title="Grade de composição" aria-pressed="false" aria-keyshortcuts="G"><i data-i="Grid3x3"></i></button>
      <button class="round" id="photo-hide" aria-label="Ocultar controles" title="Ocultar controles" aria-keyshortcuts="H"><i data-i="EyeOff"></i></button>
      <button id="photo-apply" title="Aplicar ao passeio"><i data-i="Check"></i>Aplicar</button>
    </div>
    <button id="photo-show" class="round" aria-label="Mostrar controles" title="Mostrar controles" aria-keyshortcuts="H" hidden><i data-i="Eye"></i></button>
    <div class="photo-dock">
      <div id="photo-status" role="status" hidden></div>
      <div id="photo-style" class="photo-options" role="group" aria-label="Estilo visual">
        ${choices('style',Object.keys(styles),s=>`<img alt="" src="./art/looks/${s.toLowerCase()}.webp" width="320" height="180">`)}
      </div>
      <div id="photo-weather" class="photo-options" role="group" aria-label="Clima" hidden>
        ${choices('weather',Object.keys(weather),(_,i)=>`<i data-i="${skies[i]}"></i>`)}
      </div>
      <div id="photo-time" class="photo-options" role="group" aria-label="Horário" hidden>
        <div>${choices('time',timePresets,()=>'')}</div>
        <label class="photo-range"><span>00:00</span><input id="photo-hour" type="range" min="0" max="1439" step="1" aria-label="Horário"><span>23:59</span></label>
      </div>
      <div id="photo-zoom" class="photo-options" role="group" aria-label="Zoom" hidden>
        <button id="photo-out" aria-label="Reduzir"><i data-i="Minus"></i></button>
        <input id="photo-lens" type="range" min="0.7" max="2.5" step="0.05" value="1" aria-label="Zoom">
        <button id="photo-in" aria-label="Ampliar"><i data-i="Plus"></i></button>
        <button id="photo-reset" title="Restaurar zoom">1×</button>
      </div>
      <div class="photo-actions">
        ${tabs.map(([key,icon,label])=>`<button data-tab="${key}" aria-controls="photo-${key}" aria-pressed="${key==='style'}"><i data-i="${icon}"></i><span>${label}</span></button>`).join('')}
        <button id="photo-save" class="gold" aria-keyshortcuts="Space"><i data-i="Camera"></i><span>Salvar PNG</span><kbd>Espaço</kbd></button>
      </div>
    </div>`
}

function download(blob:Blob){
  const a=document.createElement('a')
  const url=URL.createObjectURL(blob)
  a.href=url
  a.download='curvelo-'+new Date().toISOString().slice(0,19).replace(/:/g,'-')+'.png'
  a.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),30000)
}

export function photoMode(game:Game,done:()=>void){
  const look:Look={style:prefs.style,time:prefs.time,weather:prefs.weather}
  const {camera,canvas}=game
  let {yaw,pitch}=game
  const dialog=document.createElement('dialog')
  dialog.id='photo-mode'
  dialog.setAttribute('aria-label',t('Modo foto'))
  dialog.innerHTML=controls()
  localize(dialog)
  document.body.append(dialog)
  const $=<T extends HTMLElement=HTMLElement>(id:string)=>dialog.querySelector<T>('#photo-'+id)!
  const lens=$<HTMLInputElement>('lens'),hour=$<HTMLInputElement>('hour')
  const options=dialog.querySelectorAll<HTMLButtonElement>('[data-choice]')
  const shutter=$<HTMLButtonElement>('save'),status=$('status')
  const view=dialog.querySelector<HTMLElement>('.photo-view')!
  let frame=0,relight=true,message=0

  function render(){
    cancelAnimationFrame(frame)
    frame=0
    if(relight){
      const time=game.preview(look)
      $('clock').textContent=time
      hour.value=String(minutes(time))
      hour.setAttribute('aria-valuetext',time)
      options.forEach(b=>b.setAttribute('aria-pressed',String(look[b.dataset.choice as keyof Look]===b.dataset.value)))
      relight=false
    }
    camera.rotation.set(pitch,yaw,0,'YXZ')
    camera.zoom=lens.valueAsNumber
    camera.updateProjectionMatrix()
    $('reset').textContent=Number(camera.zoom.toFixed(2))+'×'
    game.render(look.style)
  }
  function refresh(light=false){
    relight||=light
    if(!frame)frame=requestAnimationFrame(render)
  }
  function resize(){
    game.resize(look.style,true)
    refresh()
  }
  function close(){
    if(!dialog.open)return
    cancelAnimationFrame(frame)
    clearInterval(clock)
    clearTimeout(message)
    window.removeEventListener('resize',resize)
    document.removeEventListener('keydown',onKey,true)
    dialog.close()
    dialog.remove()
    done()
  }
  $('exit').onclick=close
  dialog.oncancel=e=>{e.preventDefault();close()}
  $('apply').onclick=()=>{
    Object.assign(prefs,look)
    localStorage.setItem('curvelo-prefs',JSON.stringify(prefs))
    close()
  }
  dialog.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(button=>{
    button.onclick=()=>{
      dialog.querySelectorAll<HTMLElement>('.photo-options').forEach(panel=>panel.hidden=panel.id!==button.getAttribute('aria-controls'))
      dialog.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
    }
  })
  options.forEach(button=>{
    button.onclick=()=>{
      look[button.dataset.choice as keyof Look]=button.dataset.value!
      refresh(true)
    }
  })
  hour.oninput=()=>{
    look.time=clockText(hour.valueAsNumber)
    refresh(true)
  }
  lens.oninput=()=>refresh()
  function zoom(delta:number){
    if(delta>0)lens.stepUp(2)
    else lens.stepDown(2)
    refresh()
  }
  $('out').onclick=()=>zoom(-1)
  $('in').onclick=()=>zoom(1)
  $('reset').onclick=()=>{lens.value='1';refresh()}
  const grid=$('grid'),thirds=$('thirds')
  grid.onclick=()=>{
    thirds.hidden=!thirds.hidden
    grid.setAttribute('aria-pressed',String(!thirds.hidden))
  }
  $('hide').onclick=$('show').onclick=()=>{
    const hidden=dialog.classList.toggle('clean')
    $('show').hidden=!hidden
    $(hidden?'show':'hide').focus({preventScroll:true})
  }

  function pan(dx:number,dy:number){
    const speed=.0027*prefs.sensitivity/lens.valueAsNumber
    yaw-=dx*speed
    pitch=Math.max(-1.44,Math.min(1.44,pitch-dy*speed))
    refresh()
  }
  let drag:{id:number,x:number,y:number}|undefined
  view.onpointerdown=e=>{
    if(drag||e.button!==0)return
    view.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  }
  view.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return
    pan(e.clientX-drag.x,e.clientY-drag.y)
    drag.x=e.clientX;drag.y=e.clientY
  }
  view.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=undefined}
  view.onwheel=e=>{e.preventDefault();if(e.deltaY)zoom(-e.deltaY)}

  function capture(){
    if(shutter.getAttribute('aria-disabled')==='true')return
    shutter.setAttribute('aria-disabled','true')
    // WebGL may discard its drawing buffer after compositing. Render and
    // request the PNG in the same task, including the final filter pass.
    render()
    const {width,height}=canvas
    const saved=(blob:Blob|null)=>{
      shutter.removeAttribute('aria-disabled')
      if(blob)download(blob)
      if(!dialog.open)return
      status.textContent=blob?t('Foto pronta')+' · '+width+' × '+height:t('Não foi possível salvar a foto.')
      status.hidden=false
      clearTimeout(message)
      message=window.setTimeout(()=>status.hidden=true,3000)
    }
    try{canvas.toBlob(saved,'image/png')}catch{saved(null)}
  }
  shutter.onclick=capture
  function onKey(e:KeyboardEvent){
    if(e.metaKey||e.ctrlKey||e.altKey)return
    if(e.target instanceof HTMLInputElement&&e.code.startsWith('Arrow'))return
    switch(e.code){
      case 'KeyF':if(!e.repeat)close();break
      case 'KeyH':if(!e.repeat) $('hide').click();break
      case 'KeyG':if(!e.repeat)grid.click();break
      case 'Space':if(!e.repeat)capture();break
      case 'ArrowLeft':pan(-18,0);break
      case 'ArrowRight':pan(18,0);break
      case 'ArrowUp':pan(0,-18);break
      case 'ArrowDown':pan(0,18);break
      case 'Equal':case 'NumpadAdd':zoom(1);break
      case 'Minus':case 'NumpadSubtract':zoom(-1);break
      default:return
    }
    e.preventDefault()
    e.stopPropagation()
  }
  const clock=window.setInterval(()=>{if(look.time==='Hora de Curvelo')refresh(true)},10000)
  window.addEventListener('resize',resize)
  document.addEventListener('keydown',onKey,true)
  dialog.showModal()
  game.resize(look.style,true)
  render()
  return close
}
