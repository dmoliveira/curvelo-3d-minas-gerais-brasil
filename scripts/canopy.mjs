import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector2} from 'three'
import {outline} from '../src/footprints.ts'
import atlas from '../public/city/blocks.json' with {type:'json'}
import streets from '../public/city/streets.json' with {type:'json'}

const land=readFileSync('public/city/land.png')
assert.equal(land.readUInt32BE(16),720)
assert.equal(land.readUInt32BE(20),760)
assert.equal(land[25],2,'expected RGB land-cover weights')
const mask=readFileSync('public/city/cover.png')
assert.equal(mask.readUInt32BE(16),900)
assert.equal(mask.readUInt32BE(20),950)
const key=(x,z)=>Math.floor(x/128)+':'+Math.floor(z/128)
let count=0
for(const [cell,trees] of Object.entries(atlas.canopy)){
  for(const [x,z,h,d] of trees){
    assert.equal(key(x,z),cell)
    assert(x>=-1640&&x<1960&&z>=-2160&&z<1640)
    assert(h>=40&&h<=300&&d>=40&&d<=110)
    count++
  }
}
assert(count>8000)

// Check the distributed, rounded data without needing the satellite tile.
function check(points,gap,closed){
  const xs=points.map(p=>p.x),zs=points.map(p=>p.y)
  for(let i=Math.floor((Math.min(...xs)-gap)/128);i<=Math.floor((Math.max(...xs)+gap)/128);i++){
    for(let j=Math.floor((Math.min(...zs)-gap)/128);j<=Math.floor((Math.max(...zs)+gap)/128);j++){
      for(const [x,z] of atlas.canopy[i+':'+j]??[]){
        const p=new Vector2(x+.5,z+.5)
        let inside=false
        for(let n=closed?0:1;n<points.length;n++){
          const a=points[(n+points.length-1)%points.length],b=points[n]
          const axis=b.clone().sub(a)
          const t=p.clone().sub(a).dot(axis)/(axis.lengthSq()||1)
          const nearest=a.clone().addScaledVector(axis,Math.min(1,Math.max(t,0)))
          assert(nearest.distanceTo(p)>=gap-.01)
          if((a.y>p.y)!==(b.y>p.y)&&p.x<a.x+axis.x*(p.y-a.y)/axis.y)inside=!inside
        }
        if(closed)assert(!inside)
      }
    }
  }
}
for(const row of Object.values(atlas.cells).flat())check(outline(row),1.65,true)
for(const [w,line] of [...streets.roads,[4,streets.route]])check(line.map(([x,z])=>new Vector2(x/100,z/100)),w/2+1.25,false)
console.log(count,'canopy candidates clear of buildings, streets and Centro walk')
