import type {Game} from './game'
import {clockText,localClock,localInstant,minutes,styles,weather,type Look} from './looks'
import {prefs} from './places'
import './lookPicker.css'

export function choice(key:keyof Look,value:string,content=''){
  const label=value==='Hora de Curvelo'?'Ao vivo':value
  return `<button data-choice="${key}" data-value="${value}" aria-pressed="false">${content}<span>${label}</span></button>`
}

export const swatches=Object.keys(styles).map(style=>
  choice('style',style,`<img alt="" src="./art/looks/${style.toLowerCase()}.webp" width="320" height="180">`)).join('')
export const skies=Object.entries(weather).map(([name,{icon}])=>
  choice('weather',name,`<i data-i="${icon}"></i>`)).join('')

// Both pickers edit a draft. Only Apply or Start writes to the walk.
export function bindChoices(root:HTMLElement,look:Look,changed:()=>void){
  const options=root.querySelectorAll<HTMLButtonElement>('[data-choice]')
  options.forEach(button=>{
    button.onclick=()=>{
      look[button.dataset.choice as keyof Look]=button.dataset.value!
      changed()
    }
  })
  return ()=>options.forEach(button=>{
    const key=button.dataset.choice as keyof Look
    button.setAttribute('aria-pressed',String(look[key]===button.dataset.value))
  })
}

export function applyLook(look:Look){
  Object.assign(prefs,look)
  localStorage.setItem('curvelo-prefs',JSON.stringify(prefs))
}

const periods={'Nascer do sol':'Sunrise','Meio-dia':'Sun','Pôr do sol':'Sunset','Meia-noite':'Moon'}

export function walkPanel(playing:boolean){
  const now=new Date()
  const times=Object.entries(periods).map(([time,icon])=>{
    const hour=localClock(localInstant(now,time))
    return choice('time',time,`<i data-i="${icon}"></i><b>${hour}</b>`)
  }).join('')
  return `<section id="walk-settings">
    <div class="look-options look-weather" role="group" aria-label="Clima">${skies}</div>
    <div class="look-options walk-times" role="group" aria-label="Horário">${times}</div>
    <div class="walk-hour">
      ${choice('time','Hora de Curvelo','<i data-i="Clock3"></i>')}
      <input id="walk-hour" type="range" min="0" max="1439" step="1" aria-label="Horário">
      <output id="walk-clock" for="walk-hour"></output>
    </div>
    <div class="look-options look-style" role="group" aria-label="Estilo visual">${swatches}</div>
    <div class="walk-actions">
      <button id="walk-apply" class="${playing?'gold':''}"><i data-i="Check"></i>Aplicar</button>
      ${playing?'':'<button id="walk-start" class="gold"><i data-i="Play"></i>Iniciar jornada</button>'}
    </div>
  </section>`
}

export function editWalk(root:HTMLElement,game:Game|undefined,close:()=>void,start:()=>void){
  const look:Look={style:prefs.style,time:prefs.time,weather:prefs.weather}
  const hour=root.querySelector<HTMLInputElement>('#walk-hour')!
  const clock=root.querySelector<HTMLOutputElement>('#walk-clock')!
  const selected=bindChoices(root,look,update)
  function update(){
    const time=game?game.preview(look):localClock(localInstant(new Date(),look.time))
    game?.render(look.style)
    hour.value=String(minutes(time))
    hour.setAttribute('aria-valuetext',time)
    clock.value=time
    selected()
  }
  hour.oninput=()=>{
    look.time=clockText(hour.valueAsNumber)
    update()
  }
  root.querySelector<HTMLButtonElement>('#walk-apply')!.onclick=()=>{
    applyLook(look)
    close()
  }
  const play=root.querySelector<HTMLButtonElement>('#walk-start')
  if(play)play.onclick=()=>{
    applyLook(look)
    start()
  }
  update()
}
