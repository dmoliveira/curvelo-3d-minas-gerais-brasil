import {pi,random,type Batch,type Walls} from './kit'
import type {Ground} from './landmarks'
import type {Pair} from './places'
import type {Surface} from './city'
import {aerialRoots} from './aerialRoots'
import {diagonal as axis} from './plazaRows'
import {arcade,bins,court,grove,parkObstacles,pergolaPosts,pergolaSeats,sides,walks} from './plazaPlan'

type Tree=(b:Batch,h:number,bloom:boolean,seed:number,d:number,near:boolean,clearance:number)=>void
const stone=0xe6ddc3,green=0x315c4a,grey=0x948774,iron=0x424748,steel=0x8c8983

function pergola(b:Batch){
  const {x,front,back,bay}=arcade
  const span=bay*5,mid=(front+back)*.5,depth=back-front
  for(const [i,[a,c]] of pergolaPosts.entries()){
    const post=b.at(a,0,c)
    post.add('wall',grey,0,.163,0,.49,.531,.49)
    post.add('wall',stone,0,1.506,0,.384,2.214,.384)
    post.box(0xc1b499,0,2.612,0,.455,.117,.455)
    post.box(stone,0,2.727,0,.561,.133,.561)
    if(i===6){
      post.box(0x553835,0,1.817,-.218,.473,.651,.056)
      post.box(0xb34c4c,0,1.556,-.248,.46,.081,.016)
      for(let j=0;j<5;j++)post.box(stone,0,1.693+j*.082,-.251,j%2?.215:.334,.022,.017)
    }
  }
  for(const z of [front,back])b.add('wall',stone,x,2.91,z,span+.95,.291,.306)
  for(let j=0;j<=20;j++){
    const a=x+bay*(j/4-2.5)
    b.add('wall',j%4?0xbeb195:stone,a,3.102,mid,.139,.224,depth+.998)
    for(const s of sides)b.box(grey,a,3.106,mid+s*(depth*.5+.503),.133,.216,.028)
  }
  for(const [i,[a,c]] of pergolaSeats.entries()){
    const end=b.at(a,0,c)
    if(i%2){
      end.add('wall',0xb19e89,0,.514,0,bay-.471,1.053,.544)
      end.box(0x836d59,0,1.054,0,bay-.45,.097,.591)
      end.box(0x56402e,0,1.103,0,bay-.581,.03,.46)
      for(let n=-5;n<=5;n++)end.add('blade',n%2?0x749645:0x57713c,n*.2,1.183,0,.165,.416,.216,0,Math.sin(n)*.784)
    }else{
      for(const s of sides)end.box(grey,s*1.07,.212,0,.132,.467,.444)
      for(let n=-1;n<=1;n++)end.add('wood',green,0,.482,.159*n,bay-.433,.105,.134)
    }
  }
}

function recycling(b:Batch){
  b.box(green,0,.933,0,2.298,.093,.091)
  for(const s of sides)b.add('post',green,s*1.092,.48,0,.078,1.122,.078)
  for(const [i,color] of [0x508950,0xe6ad36,0x3761a4,0xb84634].entries()){
    const basket=b.at((i-1.5)*.513,0,0)
    basket.add('arch',green,0,.938,0,.463,.493,.261)
    basket.add('body',color,0,.659,0,.391,.486,.377)
    basket.add('body',color,0,.921,0,.426,.085,.411)
    basket.add('body',iron,0,.969,0,.339,.023,.351)
    basket.box(stone,0,.671,-.204,.157,.124,.012)
    basket.box(iron,0,.671,-.212,.102,.041,.008)
  }
}

function undergrowth(b:Batch){
  const rng=random(9989)
  for(let j=0;j<21;j++){
    const a=j*2.399,r=.281+rng()*.751
    const stems=b.at(r*Math.cos(a),-.057,r*Math.sin(a),a)
    for(let i=0;i<6;i++){
      const c=i*1.047
      stems.add('blade',i%2?0x759045:0x98aa59,.163*Math.cos(c),.261,.163*Math.sin(c),.17,.736,.13,-c,-.85+rng()*.601)
    }
  }
}

export function volunteerPark(b:Batch,walls:Walls,ground:Ground,walk:Surface,sidewalk:Surface,plaza:Surface,lights:Pair[],tree:Tree,detail:boolean){
  const f=axis
  const base=(a:number,c:number)=>{
    const [x,z]=f.world(a,c)
    return b.at(x,ground(x,z),z,f.yaw)
  }
  plaza.patch(court.map(([a,c]):Pair=>{
    const [x,z]=f.world(a,c)
    return [x*100,z*100]
  }),ground,-.005,1.37)
  sidewalk.grid(...f.world(51.474,7.741),33.394,1.174,f.yaw,.007,ground,1.51)
  sidewalk.grid(...f.world(20.435,6.32),28.823,1.721,f.yaw,-.014,ground,1.269)
  for(const line of walks)for(let i=1;i<line.length;i++){
    const [a,c]=line[i-1],[u,v]=line[i]
    const yaw=f.yaw+Math.atan2(c-v,u-a)
    walk.grid(...f.world((a+u)/2,(c+v)/2),Math.hypot(u-a,v-c)+1.454,2.119,yaw,-.025,ground,1.56)
  }
  for(const [a,c,w,d] of parkObstacles)walls.add(...f.world(a,c),w,d,f.yaw)
  const level=ground(...f.world(arcade.x,arcade.front))
  pergola(b.at(f.east,level,f.south,f.yaw))
  recycling(base(...bins))
  for(const [i,[u,v,h,d]] of grove.entries()){
    const bed=base(u,v)
    if(i===0){
      aerialRoots(bed,detail)
      bed.add('shade',0x41230d,0,.029,0,7.845,1,6.217)
    }else if(i===1){
      // A second tall crown rises behind the one at the kerb.
      tree(bed,h,false,490,d,detail,4.088)
      for(const s of sides)bed.add('trunk',0x5e4c37,s*1.29,3.487,0,.912,7.829,.88,0,-s*.38)
    }else tree(bed,h,false,i*2366,d,detail,2.541)
    if(i===8||i===9){
      bed.box(0x786247,0,.003,0,2.229,.065,2.186)
      for(const s of sides){
        bed.box(stone,s*1.097,.049,0,.119,.144,2.286)
        bed.box(stone,0,.049,s*1.068,2.125,.144,.118)
      }
    }
  }
  for(const [a,c] of [[35.926,8.435],[44.675,15.296],[68.251,9.314],[5.479,12.527]]){
    const post=base(a,c)
    post.add('post',iron,0,3.239,0,.123,6.662,.123)
    for(const s of sides){
      post.box(iron,s*.616,6.625,0,1.356,.076,.089,0,s*.323)
      post.add('body',steel,s*1.298,6.872,0,.555,.106,.227)
      post.add('light',0xffefda,s*1.298,6.818,0,.486,.067,.208)
    }
    lights.push(f.world(a,c))
    walls.add(...f.world(a,c),.131,.131)
  }
  if(!detail)return
  for(const p of [[36.435,21.887],[33.325,19.088],[31.663,17.28],[67.334,22.109],
    [69.874,19.249],[69.286,17.482],[41.824,23.295],[70.765,21.253]])undergrowth(base(p[0],p[1]))
  const seed=random(61434)
  for(let i=0;i<136;i++){
    const x=seed()*13+19,v=seed()*9+5.622
    base(x,v).add('blade',i%2?0xa27843:0x996845,0,v<9?-.009:-.052,0,.095,.023,.202,seed()*pi)
  }
}
