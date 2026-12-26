// A broad level playing area bounded by trees, a wire fence and the
// stream. Keep the small fall under the pavement separate from the
// coarse height samples on the other bank.
export const halfway=-158.388,midfield=-41.733
export const halfLength=40.391,halfWidth=33.051
export const pitchTurn=.03522
const cos=Math.cos(pitchTurn),sin=Math.sin(pitchTurn)
export function fieldLevel(s:number,d:number,height:number,origin:number){
  if(s> -68||s< -253||d< -101||d>32)return height
  const u=s-halfway,v=d-midfield
  const along=u*cos-v*sin,across=u*sin+v*cos
  const roadFall=Math.max(0,(s+102)/34,(-206-s)/25,(d-9)/23,(-12-d)/21)
  if(roadFall<1){
    const level=origin-3.496-.0092*(s+106)+.002*Math.min(0,s+145)+.009*d
    height=level+(height-level)*roadFall*roadFall*(3-2*roadFall)
  }
  // The bottom of the valley is below the deck. Hold the short run
  // between the four piers straight, then blend up into the junction.
  if(s< -191){
    const taper=Math.max(0,(s+213)/22,(-231-s)/22,(Math.abs(d-3)-6.52)/14.28)
    const deck=origin-2.656-.0018*(s+222)
    if(taper<1)height=deck+(height-deck)*taper*taper*(3-2*taper)
  }
  const blend=Math.max(0,(Math.abs(along)-halfLength-1.791)/17,
    (across-halfWidth-.586)/4.99,(-across-halfWidth-1.32)/23)
  if(blend>=1)return height
  const flat=origin-2.908
  return flat+(height-flat)*blend*blend*(3-2*blend)
}
