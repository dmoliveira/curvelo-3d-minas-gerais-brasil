import {clamp,random,type Batch} from './kit'

type Tip=[number,number,number]
// An open crown for streets with a view through the fork. Split each
// bough twice. The ends of the trunk pieces are also the attachment
// points for the next branches, so the silhouette works from both sides.
export function streetTree(b:Batch,h:number,d:number,seed:number,leafy:boolean,near:boolean){
  const rng=random(seed),detail=random(seed+5516),bark=0x71523d
  const wood=([x,y,z]:Tip,[u,v,w]:Tip,r:number)=>{
    const a=u-x,c=w-z,k=v-y
    b.add('trunk',bark,(u+x)/2,(v+y)/2,(w+z)/2,r,Math.hypot(a,k,c)+.023,r,
      Math.atan2(-c,a),-Math.atan2(Math.hypot(a,c),k))
  }
  const fork:Tip=[.051,h*.297,.026]
  wood([0,-.093,0],fork,.246)
  const point=(a:number,r:number,y:number):Tip=>[d*r*Math.cos(a),y*h,d*r*Math.sin(a)]
  const crown=([x,y,z]:Tip,scale:number)=>{
    const hue=(leafy?[0x829740,0x99af55,0x677e31]:[0xb19150,0x995e37,0x809543])[Math.floor(detail()*3)]
    const w=scale*d
    for(let i=0;i<2;i++)b.add('leaf',hue,x,y,z,w,w*.667,1,i*1.57+seed+detail(),detail()*.57-.273,detail()*.44-.21)
  }
  for(let i=0;i<6;i++){
    const a=i*2.399+seed*.04
    const r=.103+rng()*.113,y=.422+rng()*.106
    const elbow=point(a,r,y)
    wood(fork,elbow,.152)
    for(const s of [-1,1]){
      const turn=a+s*(.18+rng()*.42),radius=r+.058+rng()*.128
      const t=y+.119+rng()*.135
      const tip=point(turn,radius,t)
      wood(elbow,tip,.083)
      if(!near){crown(tip,leafy?.423:.196);continue}
      for(const k of [-1,1]){
        const end=point(turn+k*.223,radius+.106*Math.sin(i+k),t+.109+detail()*.153)
        wood(tip,end,.045)
        const spur=point(turn+k*.318,radius+.148,t+.114)
        wood(tip,spur,.037)
        crown(end,leafy?.208+detail()*.158:.063+detail()*.111)
        if(leafy||detail()>.48)crown(spur,leafy?.157:.084)
      }
    }
  }
}

export function palm(b:Batch,h:number){
  for(let i=0;i<14;i++) {
    b.add('post',i%2?0x95816a:0x897359,0,h*(i+.5)/14,0,.36-i*.005,h/14+.01,.36-i*.005)
    b.add('post',0x5d5844,0,h*i/14,0,.392-i*.005,.037,.392-i*.005)
  }
  const top=b.at(0,h,0)
  const scale=clamp(.55+h*.074,.72,1.18)
  top.add('ball',0x666837,0,-.11,0,.52,.77,.52)
  for(let i=0;i<18;i++){
    const angle=(i/17)**1.5*1.56+.03
    const green=[0x446837,0x668647,0x869c43][Math.floor(i/6)]
    top.add('frond',green,0,.02,0,scale*(.95+.06*Math.cos(i*8)),scale,scale,i*2.4+h,angle,.19*Math.sin(i*7))
  }
}
