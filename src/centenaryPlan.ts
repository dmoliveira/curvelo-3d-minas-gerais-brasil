import type {Pair,Viewpoint} from './places'

// Local estimates around the two mapped patches of grass between
// Avenida Dom Pedro II and Praça Tiradentes. South is positive Z.
export const centenary={at:[159.676,-234.412] as Pair,yaw:-.522,width:.914,depth:.393,radius:4.246}
export const santo={at:[155.921,-215.63] as Pair,yaw:-.196,width:1.033,depth:1.037}
export const gardenPalms:[number,number,number,number][]=[
  [157.369,-242.734,9.758,4.197],[160.391,-243.792,10.139,4.583],[163.931,-241.583,9.317,4.389],
  [155.182,-226.858,8.033,3.714],[157.23,-226.324,8.128,3.866],[159.283,-225.968,7.842,3.896]
]
export type Memorial=typeof santo
function viewpoint(site:Memorial,name:string,offset:number,distance:number,pitch:number){
  const at=site.at,s=Math.sin(site.yaw),c=Math.cos(site.yaw)
  const point=(u:number,v:number):Pair=>[at[0]+u*c+v*s,at[1]-u*s+v*c]
  return {name,square:'Praça Tiradentes',at,look:at,entry:point(0,site.depth/2+.69),
    spawn:point(offset,distance),pitch}
}
export const gardenViews:(Viewpoint&{at:Pair,square:string})[]=[
  viewpoint(centenary,'Marco do Centenário',-.122,3.782,-.071),
  viewpoint(santo,'Imagem de Santo Antônio',.237,5.52,.159)
]
export const inGarden=(x:number,z:number)=>z> -251&&z< -206&&x>149.64&&x<174.51&&x<155.6-(z+205)*.443

// The two lawn outlines stop before the continuous paving. Keep the
// rounded approach to Joaquim Felício and the sides of the island clear.
export const island:Pair[]=[
  [152.243,-249.359],[172.506,-249.617],[164.304,-231.261],
  [161.349,-222.708],[157.801,-213.167],[156.978,-211.697],
  [155.923,-210.49],[154.34,-209.204],[152.237,-208.025],
  [151.259,-207.731],[150.679,-207.841],[150.254,-208.114],
  [149.966,-208.655],[149.92,-209.705],[150.172,-213.364],
  [151.013,-228.47],[151.422,-233.844]
]
export const border:Pair[]=[
  [153.549,-247.977],[169.497,-248.008],[169.921,-247.702],
  [162.988,-231.717],[159.963,-223.064],[156.714,-213.831],
  [156.046,-212.371],[155.492,-211.655],[151.557,-211.958],
  [151.591,-213.37],[152.39,-228.336],[152.754,-233.809]
]
export const crossPath:Pair[]=[[151.296,-222.888],[153.188,-222.759],[155.671,-222.146],
  [157.327,-221.453],[159.172,-220.943],[160.041,-220.949]]
export const centreExits:Pair[]=[[152.192,-231.476],[165.441,-236.775]]
