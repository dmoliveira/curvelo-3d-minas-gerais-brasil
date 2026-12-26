import type {Ground} from './landmarks'
import type {Batch} from './kit'
import {davi} from './miltonPlan'
import {number,painted as wall} from './miltonDetails'
import {featherPalm} from './miltonCorner'
import {wire} from './streetEdge'

const pi=Math.PI,white=0xf5f4ef,sage=0xc5d398,frame=0xd8d9d4,bars=0x39383a

function slider(p:Batch,x:number,y:number,left:boolean,close:boolean){
  const s=left?-1:1
  p.box(0x555758,x,y,.018,1.44,1.321,.052)
  p.add('glass',0x36404e,x,y,.053,1.369,1.269,.043)
  p.box(0xb6bdca,x+s*.321,y,.082,.69,1.246,.035)
  if(!close)return
  for(let i=0;i<16;i++)p.box(0xd9dee0,x+s*.321,y-.593+i*.079,.112,.681,.021,.049)
  p.box(frame,x,y-.667,.082,1.479,.069,.203)
  for(const k of [-.697,0,.697])p.box(frame,x+k,y,.12,.05,1.276,.049)
}

function hopper(b:Batch,x:number,y:number,open=true){
  b.box(frame,x,y,.023,.629,.994,.098)
  b.box(0x282931,x,y,.085,.549,.925,.049)
  const rake=open?-.221:0,z=open?.189:.142
  b.add('glass',0x2f3b46,x,y+.061,z,.514,.771,.055,0,0,rake)
  b.box(0xdadcd5,x,y-.319,z-.39*Math.sin(rake),.529,.043,.063)
  b.box(white,x,y-.509,.062,.718,.043,.214)
}

function glassEdge(p:Batch,w:number,close:boolean){
  p.box(0x555459,0,-.229,0,w,.623,.161)
  p.add('balcony',0x568d8a,0,.376,0,w,.634,.058)
  p.add('brass',frame,0,.727,0,w,.041,.062)
  if(!close)return
  const count=Math.ceil(w/1.437)
  for(let j=0;j<count;j++)p.box(0xd6d8d9,w*(j/count-.5),.388,.015,.031,.682,.052)
}

function balconies(q:Batch,close:boolean){
  for(let i=0;i<3;i++){
    const y=2.682+i*2.956
    const p=q.at(12.876,y,.029)
    p.box(0xefeee5,0,-.094,1.016,10.063,.249,2.062)
    p.box(0xd1c9b9,0,-.109,2.238,8.267,.228,.421)
    for(const s of [-1,1]){
      glassEdge(p.at(5*s,0,.817,s*pi/2),1.613,close)
      glassEdge(p.at(s*4.563,0,2.042,s*pi/4),1.231,close)
      p.box(white,s*4.332,i<2?1.397:1.049,1.083,.292,i<2?2.952:2.441,.314)
      p.box(0x747773,s*2.373,1.145,.013,3.831,2.337,.053)
      p.add('glass',0x454b4c,s*2.374,1.138,.059,3.722,2.218,.074)
      if(close)for(let j=0;j<4;j++)
        p.box(frame,s*2.373+(j-1.5)*1.236,1.161,.114,.049,2.281,.052)
    }
    glassEdge(p.at(0,0,2.475),8.297,close)
    if(i===2){
      p.box(0x6d6c68,0,2.318,.879,8.982,.138,2.181)
      p.box(0xb9b5a9,0,2.417,1.962,9.081,.224,.133)
    }
  }
  if(!close)return
  const a=q.at(3.795,3.076,.217)
  a.box(0xdecec2,0,0,0,.832,.556,.332)
  a.box(0x4e5356,0,0,.176,.723,.459,.022)
  for(let i=0;i<6;i++)a.box(frame,0,(i-2.5)*.068,.194,.777,.017,.021)
  for(let j=0;j<3;j++){
    const p=q.at(10.267+2.492*j,11.84,-2.44-j*.54,-j*.837)
    p.add('post',bars,0,0,0,.036,1.143,.035)
    p.add('disk',0xb6b7b9,0,.323,0,.749,.742,1,0,0,-.569)
    p.add('ring',frame,0,.324,0,.795,.787,.031,0,0,-.569)
  }
}

function meshGate(p:Batch,l:number,r:number,detail:boolean){
  const x=(l+r)/2,w=r-l
  for(const dx of [l,r])p.box(bars,dx,1.057,0,.077,2.186,.091)
  for(const y of [.041,1.998,2.133])p.box(bars,x,y,0,w,.063,.085)
  if(w>1.4)p.box(bars,x,.99,0,.043,1.967,.052)
  wire(p.at(x,0,0),w,.069,1.905,0,0x3f3933)
  if(detail&&w<1.4)p.box(bars,x,1.036,0,w,.069,.061)
}

function forecourt(q:Batch,detail:boolean){
  // Same axis as the window wall, from c=173.55 to c=158.968.
  const p=q.at(0,0,.014)
  for(const [l,r] of [[0,.387],[9.281,9.856],[10.767,11.29],[14.027,14.582]])
    wall(p,l,r,2.392,white,-.548,.326)
  for(const [l,r] of [[.387,3.155],[3.189,5.981],[6.038,9.281],[9.856,10.767],[11.29,14.027]])
    meshGate(p.at(0,0,-.137),l,r,detail)
  p.box(0x605f56,7.285,-.139,-.048,14.56,.246,.185)
  number(p,'38',9.563,1.813,.272,.201,.388)
  // Keep the pavement outside the wall separate from the ramps in
  // the yard. A sliver of planted ground is visible through the mesh.
  p.box(0x9e9d89,12.636,-.116,-12.771,2.731,.24,25.193)
  p.box(0x667346,4.828,-.132,-1.79,9.132,.248,3.349)
  for(let j=0;j<2;j++)p.box(0xcdbe98,12.633+(j-.5)*1.473,.022,-10.877,.618,.028,21.582)
  p.box(0xc0b191,10.161,-.031,-2.656,1.173,.085,5.227)
  p.box(0x86836f,10.271,.089,-4.162,1.286,.218,.412)
  p.box(white,14.469,1.041,-13.754,.234,2.706,27.565)
  featherPalm(p.at(5.913,.012,-1.364),1.696,.113)
  if(!detail)return
  for(let i=0;i<4;i++)p.box(0x57504a,7.18,2.337+i*.112,-.154,14.291,.012,.012)
  for(const x of [.224,5.888,9.553,11.035,14.249])p.box(bars,x,2.55,-.142,.021,.636,.021)
  for(let j=0;j<12;j++)p.add('leaf',0x768543,11.416,.468,-3.459,.591,1.122,1,j*.53,.154,-.66)
}

// The short front over the gates only has two rows of shutters.
// A set-back floor wraps the balconies on the long, south-facing wall.
export function indaiaFlats(b:Batch,g:Ground,detail:boolean){
  const [x,z]=davi.world(-30.61,163.25)
  const base=g(...davi.world(-27.08,163.25))+.156
  const p=b.at(x,base,z,davi.yaw+pi)
  const short=p.at(0,0,-8.38,-pi/2)
  const long=p.at(24.42,0,-8.38,pi)
  p.box(0x8f9087,12.207,-.345,-4.19,24.507,.712,8.627)
  for(let i=0;i<6;i++){
    const x=.181+i*4.817
    for(const z of [-.211,-8.189])p.add('wall',white,x,1.29,z,.32,2.828,.347)
    p.box(0xd3d3cf,x,2.302,-4.177,.33,.433,8.374)
  }
  p.add('stucco',white,12.21,5.656,-4.19,24.42,6.281,8.38)
  p.box(white,12.185,8.791,-4.206,24.489,.158,8.438)
  p.add('stucco',white,12.174,10.118,-4.234,14.461,2.554,8.359)
  p.box(white,12.17,11.416,-4.262,14.563,.143,8.457)
  p.box(0x939582,12.009,11.736,-6.192,3.313,.793,3.25)
  p.add('wall',0xe1dfd1,9.187,1.309,-4.227,4.441,2.628,3.374)
  p.add('wall',white,22.401,1.369,-4.82,4.044,2.811,6.29)
  short.add('stucco',sage,1.246,5.634,.004,2.518,6.226,.08)
  for(const y of [3.729,6.564]){
    slider(short,1.642,y,true,detail)
    slider(short,4.784,y,y<5,detail)
    hopper(short,7.464,y+.215,y<5)
    hopper(p,1.768,y+.188)
    slider(p,4.765,y,true,detail)
    slider(p,21.936,y,false,detail)
  }
  short.box(0xd3d7d2,5.423,8.697,.068,5.924,.063,.134)
  short.box(0xf0efea,5.412,8.987,.028,5.971,.052,.061)
  for(let i=0;i<=5;i++)short.box(frame,2.49+i*1.156,8.879,.074,.038,.216,.038)
  balconies(p,detail)
  // The opposite face is visible above the still-unfinished wall.
  long.add('wall',sage,21.897,5.65,.019,5.078,6.31,.098)
  long.add('wall',sage,18.389,6.908,.019,2.031,8.915,.199)
  long.add('wall',0xabaea5,13.12,6.899,.224,1.132,8.954,.738)
  for(let i=0;i<3;i++){
    const y=3.849+i*2.954
    for(const u of [6.074,8.738,11.026,15.185])slider(long,u,y,i===2,detail)
    for(const u of [13.146,16.746,18.335])hopper(long.at(0,0,u===13.146?.577:.093),u,y+.141,i===1)
  }
  if(detail){
    short.add('rainMarks',0xbbbdb5,5.422,8.318,.012,5.822,.641,1,0,pi)
    for(let i=0;i<3;i++)p.box(0x9da28e,2.554+i*.976,9.036,-.046,.041,.398,.042)
    p.box(frame,3.534,9.242,-.04,2.059,.041,.042)
  }
  const [u,v]=davi.world(-27.08,173.55)
  forecourt(b.at(u,base,v,davi.yaw+pi/2),detail)
}
