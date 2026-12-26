import type {Batch} from './kit'
import type {Ground} from './landmarks'
import {club,clubEdges} from './arenaPlan'
import {milton} from './miltonPlan'
import {frontage} from './survey'
import {wall,damp} from './miltonDetails'
import {shutter} from './daviHouses'

const pi=Math.PI,plaster=0xe8e3bd,pale=0xf6f0c9,olive=0xb5b58b
const iron=0x304837,blue=0x5574a2

function awning(b:Batch,x:number,y:number,w:number,reach:number,detail:boolean){
  const p=b.at(x,y,0),fall=.397
  p.box(blue,0,-fall/2,reach/2,w,.054,Math.hypot(fall,reach),0,0,Math.atan2(fall,reach))
  p.box(0x485e86,0,-fall-.035,reach,w,.101,.058)
  const n=Math.ceil(w/1.757)
  for(let j=0;j<=n;j++){
    const a=w*(j/n-.5)
    p.box(0x343840,a,-fall-.068,reach/2,.031,.03,reach)
    if(detail)p.box(0xb0a98b,a,.116,reach/2,.016,.016,Math.hypot(reach,1.13),0,0,Math.atan2(1.13,reach))
  }
}

function grille(b:Batch,x:number,y:number,w:number,h:number,colour:number,n:number){
  b.box(0x262a23,x,y,-.516,w,h,.048)
  for(const s of [-1,1]){
    b.add('wall',plaster,x+s*w/2,y,-.284,.093,h+.281,.56)
    b.add('wall',olive,x,y+s*h/2,-.284,w,.094,.542)
    b.box(colour,x,y+s*(h/2-.056),-.055,w,.061,.054)
  }
  for(let j=1;j<n;j++)b.box(colour,x+w*(j/n-.5),y,-.055,.027,h,.041)
}

// The corner has a third metal shutter on a short, angled face to
// Indaiá. The long awning ends before the independent corner canopy.
export function clubhouse(batch:Batch,ground:Ground,detail:boolean){
  const k=ground(...club.world(6.36,0)),b=batch.at(club.east,k,club.south,club.yaw)
  const h=8.023
  b.add('wall',plaster,6.573,3.369,-1.072,13.108,8.997,.991)
  for(let i=1;i<clubEdges.length;i++){
    const face=frontage(milton.world(...clubEdges[i]),milton.world(...clubEdges[(i+1)%clubEdges.length]),0,0)
    const [u,v]=face.local(...milton.world(...clubEdges[(i+1)%clubEdges.length]))
    const p=batch.at(face.east,k,face.south,face.yaw),w=Math.hypot(u,v)
    if(i===1){
      wall(p,0,.239,h,plaster)
      wall(p,w-.245,w,h,plaster)
      wall(p,.23,w-.236,h,plaster,2.44,.37)
      shutter(p,w/2,-.274,w-.459,2.733,0xb49b7f,detail)
      p.box(0x764b3c,w/2,4.803,.02,w-.167,3.941,.093)
      p.box(0xbb4e34,w/2,4.828,.081,w-.263,3.759,.042)
      p.letters('CURVELO',0xffeddb,w/2,4.832,.108,w-.614,.297)
      awning(p,w/2,3.382,w+.412,1.574,detail)
    }else{
      wall(p,-.022,w+.021,h,i===4?0xdeddb5:plaster,-1.69,.361)
      if(i===2){
        for(let j=0;j<4;j++)p.add('window',0x534e3f,1.83+j*2.021,5.874,.013,.978,1.022,.037)
        damp(p,.188,w-.127,.318,1.227)
      }
      if(i===4){
        p.add('wall',pale,2.467,5.373,.015,1.264,2.453,.059)
        p.add('disk',0xf3c857,2.467,5.647,.066,.867,.868,1)
        p.letters('ARENA',iron,2.467,4.73,.077,1.042,.241)
      }
    }
    p.box(olive,w/2,7.205,.014,w+.098,.119,.693)
  }
  // Close the back of the parapet using stepped strips within the
  // angled plan. The near face retains the deep barred opening.
  for(let j=0;j<16;j++){
    const x=.416+j*.829,d=4.923+x*.414
    b.box(olive,x,7.587,-d/2-.104,.841,.189,d)
  }
  wall(b,0,.82,7.983,plaster)
  wall(b,2.7,9.297,2.238,plaster)
  wall(b,12.481,13.292,7.996,plaster)
  wall(b,.816,2.741,3.306,plaster,2.816,.581)
  shutter(b,1.758,.617,1.912,2.246,0xecdfcb,detail)
  shutter(b,10.889,-.125,3.223,2.683,0xc5aa8a,detail)
  b.box(0x857358,10.884,1.233,-.013,.052,2.717,.085)
  wall(b,9.231,12.56,3.664,plaster,2.532,.652)
  for(const [x1,x2] of [[2.611,3.946],[5.142,6.636],[7.859,9.312]])
    wall(b,x1,x2,3.328,plaster,2.161,.574)
  for(const x of [4.543,7.253])grille(b,x,2.766,1.206,1.136,iron,detail?10:4)
  wall(b,.591,12.763,3.738,plaster,3.243,.671)
  wall(b,.521,6.356,7.942,plaster,3.691,.737)
  wall(b,10.426,12.731,7.937,plaster,3.576,.615)
  grille(b,8.394,5.286,4.219,3.009,0xfffdf4,detail?38:16)
  for(const y of [3.799,5.302,6.763])b.box(0xf6ede0,8.411,y,-.022,4.242,.071,.074)
  b.box(plaster,8.416,3.719,-.052,4.458,.116,.263)
  wall(b,6.047,10.762,7.878,plaster,6.764,.62)
  for(const x of [1.844,4.622]){
    b.add('window',0x637879,x,6.189,.033,1.42,1.342,.069)
    b.box(iron,x,6.201,.082,.045,1.333,.045)
  }
  b.box(0x343a2e,11.898,6.255,.018,.438,.503,.066)
  b.add('wall',pale,3.192,4.584,.027,6.216,1.876,.195)
  b.add('wall',pale,6.611,7.722,-.108,13.343,1.041,.238)
  b.box(olive,6.67,7.153,.125,13.774,.148,.679)
  b.letters('ARENA FILHO DO VENTO',0x292e28,6.321,7.761,.062,9.964,.576)
  awning(b,6.659,3.539,13.382,1.334,detail)
  if(!detail)return
  damp(b,.024,13.275,7.246,.872,0x77714e)
  damp(b,2.78,9.209,.179,1.313,0x7b7855)
  b.add('rainMarks',0x3d3e32,6.649,7.852,.031,13.347,.524,1,0,pi)
  b.box(0x2d3a32,4.167,.774,.036,.457,.288,.078)
  for(const s of [-1,1])b.add('post',0xa29a87,9.069+s*.139,3.602,.268,.031,.89,.029,0,-s*.318,pi*.195)
  b.add('cloth',blue,9.527,3.165,1.511,1.727,.221,.659,0,.063,.981)
}
