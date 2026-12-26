// A broad level playing area bounded by trees, a wire fence and the
// stream. Keep the small fall under the pavement separate from the
// coarse height samples on the other bank.
export const halfway=-158.388,midfield=-41.733
export const halfLength=40.391,halfWidth=33.051
export const pitchTurn=.03522
const cos=Math.cos(pitchTurn),sin=Math.sin(pitchTurn)
export function fieldLevel(s:number,d:number,height:number,origin:number){
  if(s> -68||s< -253||d< -101||d>113)return height
  // The coarse grid has a bump almost a metre high *inside* the paved
  // forecourt. Carry the avenue's fall to the cross lane, easing back
  // before the older sheds on Davi and the trees along the bank.
  if(d>5&&s< -92){
    const west=Math.max(0,(d+.413*s+7.5)/13.51)*Math.max(0,Math.min(1,(s+156)/19))
    const fade=Math.max(0,west,(s+138)/46,(-s-200)/24,(d-79)/34,(11-d)/6)
    const apron=origin-2.867-.0064*(s+160)+.0023*(Math.min(24,d)-9)
    if(fade<1)height=apron+(height-apron)*fade*fade*(3-2*fade)
  }
  if(s< -176&&s> -203&&d>10&&d<32){
    const fade=Math.max(0,(s+180.79)/4.79,(-197.18-s)/5.82,(d-26.83)/5.17,(14.894-d)/4.894)
    const pad=origin-2.633
    height=pad+(height-pad)*fade*fade*(3-2*fade)
  }
  if(d>32)return height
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
