import {Group} from 'three'
import {Surface} from './surface.ts'
import type {Materials} from './kit'

type Area='fork'|'diamante'|'indaiaWest'|'diamanteRow'|'diamanteCrest'|'marcio'|'contriaGarden'|'creche'|'largo'|'policena'|'bridge'|'playground'|'campo'
type Layers=Record<'road'|'cement'|'earth'|'lawn'|'grass',Surface>
type Finish=Pick<Materials,'tar'|'cement'|'soil'|'grass'|'pitchGrass'>

// Street builders also place trees, markings and collision walls. Those
// change with viewing distance and still run on every scene refresh.
// Only the five fixed, terrain-following surfaces are retained.
const reuse=new class extends Surface {
  override patch(){}
  override grid(){}
}
const retained:Layers={road:reuse,cement:reuse,earth:reuse,lawn:reuse,grass:reuse}

export class FixedGround {
  private blocks=new Map<Area,Group>()
  private m:Finish
  private gravel:Materials['soil']
  constructor(m:Finish){
    this.m=m
    this.gravel=m.soil.clone()
    this.gravel.color.setRGB(.79,1.389,1.762)
    this.gravel.normalScale.setScalar(.396)
  }

  // Detach from the outgoing scene before it disposes its temporary
  // geometry. A block only rejoins the scene when in range and in era.
  detach(){
    for(const block of this.blocks.values())block.removeFromParent()
  }

  draw(parent:Group,key:Area,build:(layers:Layers)=>void){
    const cached=this.blocks.get(key)
    if(cached){
      build(retained)
      parent.add(cached)
      return
    }
    const layers={road:new Surface(),cement:new Surface(),earth:new Surface(),lawn:new Surface(),grass:new Surface()}
    build(layers)
    const block=new Group()
    block.name='paving-'+key
    const finish={road:this.m.tar,cement:this.m.cement,
      earth:key==='diamanteRow'||key==='creche'?this.gravel:this.m.soil,
      lawn:this.m.grass,grass:this.m.pitchGrass}
    for(const type of Object.keys(layers) as (keyof Layers)[]){
      const surface=layers[type]
      if(surface.indices.length)block.add(surface.mesh(finish[type]))
    }
    this.blocks.set(key,block)
    parent.add(block)
  }
}
