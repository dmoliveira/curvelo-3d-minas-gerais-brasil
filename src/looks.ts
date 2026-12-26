import type {Preferences} from './places'
import {getTimes,type SunTimeName} from 'suncalc'

export type Look=Pick<Preferences,'style'|'weather'|'time'>

export const styles:Record<string,number>={Aquarela:1,Natural:0,Realista:4,Filme:2,Nanquim:3,Quadrinhos:5}

export const weather:Record<string,{icon:string,cloud:number,rain:number,fog:number}>={
  Sol:{icon:'Sun',cloud:0,rain:0,fog:.00296},
  Nublado:{icon:'Cloud',cloud:.78,rain:0,fog:.005},
  Neblina:{icon:'CloudFog',cloud:.94,rain:0,fog:.033},
  Chuva:{icon:'CloudRain',cloud:.89,rain:1,fog:.012},
  Temporal:{icon:'CloudRainWind',cloud:1,rain:2,fog:.019}
}
export const timePresets=['Hora de Curvelo','Meia-noite','Madrugada','Nascer do sol','Amanhecer','Manhã','Meio-dia','Tarde','Entardecer','Pôr do sol','Noite']

export const lat=-18.755,lon=-44.43
const clock=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'})
const hours:Record<string,number>={'Meia-noite':0,'Madrugada':1,'Manhã':8,'Meio-dia':12,'Tarde':16,'Noite':20}
const events:Record<string,[SunTimeName,number]>={
  'Nascer do sol':['sunrise',0],'Amanhecer':['sunriseEnd',8],
  'Entardecer':['sunsetStart',-8],'Pôr do sol':['sunset',0]
}

// The menu, photo mode and 3D sun share the same Curvelo civil day, even
// during the three hours when the UTC calendar has already rolled over.
export function localInstant(now:Date,time:string) {
  if(time==='Hora de Curvelo')return now
  if(events[time]){
    const [name,offset]=events[time]
    const event=getTimes(now,lat,lon,0,-180)[name]
    if(event)return new Date((Math.round(event.getTime()/60_000)+offset)*60_000)
  }
  const minute=minutes(time)??(hours[time]??16)*60
  const date=new Date(now)
  date.setUTCHours(date.getUTCHours()-3)
  date.setUTCHours(3,minute,0,0)
  return date
}

export function localClock(date:Date){
  return clock.format(date)
}

export function minutes(time:string){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return undefined
  return Number(time.slice(0,2))*60+Number(time.slice(3))
}

export function clockText(minute:number){
  const pad=(n:number)=>String(n).padStart(2,'0')
  return pad(Math.floor(minute/60))+':'+pad(minute%60)
}
