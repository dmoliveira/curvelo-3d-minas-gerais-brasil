import type {Preferences} from './places'

export type Look=Pick<Preferences,'style'|'weather'|'time'>

export const styles:Record<string,number>={Aquarela:1,Natural:0,Filme:2,Nanquim:3}

export const weather:Record<string,{cloud:number,rain:number,fog:number}>={
  Sol:{cloud:0,rain:0,fog:.00296},
  Nublado:{cloud:.78,rain:0,fog:.005},
  Neblina:{cloud:.94,rain:0,fog:.033},
  Chuva:{cloud:.89,rain:1,fog:.012},
  Temporal:{cloud:1,rain:2,fog:.019}
}
export const timePresets=['Hora de Curvelo','Madrugada','Amanhecer','Manhã','Meio-dia','Tarde','Entardecer','Noite']

export function minutes(time:string){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return undefined
  return Number(time.slice(0,2))*60+Number(time.slice(3))
}

export function clockText(minute:number){
  const pad=(n:number)=>String(n).padStart(2,'0')
  return pad(Math.floor(minute/60))+':'+pad(minute%60)
}
