import {LatheGeometry,Vector2} from 'three'

// Hollow clay vessel, turned around its base. The lip returns into a
// narrower neck so an eye above the display can look into the pot.
export function pottery(){
  return new LatheGeometry([
    [0,0],[.23,0],[.24,.064],[.35,.166],[.461,.34],[.496,.51],[.47,.658],
    [.389,.761],[.226,.82],[.211,.904],[.266,.95],[.262,.998],[.18,1],
    [.163,.881],[.173,.801],[.332,.714],[.429,.592],[.436,.411],[.302,.213],[0,.104]
  ].map(([r,y])=>new Vector2(r,y)),24)
}
