import * as T from 'three'

// One moving mesh for the whole flock. The flight path is set on takeoff,
// so turning back or looking up reveals the same birds in world space.
const capacity=7,triangles=19
const ink=new T.Color(0x27334b),feather=new T.Color(0x3e5062)
const throat=new T.Color(0xffdfb3),rust=new T.Color(0xb76339)

export class Flock {
  private vertices=new T.BufferAttribute(new Float32Array(capacity*triangles*9),3).setUsage(T.DynamicDrawUsage)
  private colors=new T.BufferAttribute(new Float32Array(this.vertices.array.length),3)
  private shape=new T.BufferGeometry()
  mesh=new T.Mesh(this.shape,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  private clock=-2
  private count=0
  private speed=0
  private depth=0
  private phase=0
  private next=0
  private rand:()=>number
  constructor(rand=Math.random){
    this.rand=rand
    this.shape.setAttribute('position',this.vertices)
    this.shape.setAttribute('color',this.colors)
    this.mesh.frustumCulled=false
    this.mesh.visible=false
    for(let i=0;i<capacity;i++){
      const palette=[ink,throat,throat,rust,rust,ink,ink]
      for(let j=0;j<2;j++)palette.push(feather,ink,feather,ink,ink,ink)
      for(const color of palette)for(let k=0;k<3;k++)
        this.colors.setXYZ(this.next++,color.r,color.g,color.b)
    }
  }

  update(dt:number,camera:T.Vector3,yaw:number,clear:boolean){
    this.mesh.visible=false
    if(this.count&&camera.distanceToSquared(this.mesh.position)>240**2){
      this.count=0
      this.clock=-3
    }
    if(!this.count&&!clear)return
    this.clock+=dt
    if(this.clock<0)return
    if(!this.count){
      this.count=3+Math.floor(this.rand()*5)
      this.speed=9+this.rand()*3
      this.depth=29+this.rand()*10
      this.phase=this.rand()*Math.PI*2
      this.mesh.position.copy(camera)
      this.mesh.position.y+=20+this.rand()*5
      this.mesh.rotation.y=yaw+(this.rand()-.5)*.42
      if(this.rand()<.5){
        this.mesh.rotation.y+=Math.PI
        this.depth*=-1
      }
    }
    const distance=this.speed*this.clock-80
    if(distance>126){
      this.count=0
      this.clock=-18-32*this.rand()
      return
    }
    if(!clear)return
    this.mesh.visible=true
    this.next=0
    const fade=Math.min(1,this.clock*.8,(126-distance)/20)
    for(let i=0;i<this.count;i++)this.bird(i,distance,fade)
    this.vertices.needsUpdate=true
    this.shape.setDrawRange(0,this.next)
  }

  private bird(i:number,distance:number,fade:number){
    const phase=this.phase+i*2.4,t=this.clock
    const x=distance-i*3.6+1.6*Math.sin(t*.73+phase)
    const y=2.3*Math.sin(t*.72+phase)+Math.sin(t*1.2+i)
    const turn=x*.037+this.phase
    const z=-this.depth+6.8*Math.sin(turn)+Math.sin(phase)*6.2
    const heading=Math.atan(.252*Math.cos(turn))
    const roll=-.71*Math.sin(turn)+.38*Math.cos(t+phase)
    const c=Math.cos(heading),s=Math.sin(heading),cr=Math.cos(roll),sr=Math.sin(roll)
    const size=fade*(1.18+.15*Math.cos(phase))
    // Long glides broken by bursts of wingbeats. Tips lag the wrists.
    const effort=T.MathUtils.smoothstep(Math.sin(t*1.59+phase),-.25,.53)
    const beat=19*t+phase
    const bend=.2+.1*Math.sin(t*2+phase)+effort*.78*Math.sin(beat)
    const tip=bend-.31-effort*.4*Math.cos(beat)
    const point=(u:number,v:number,w:number)=>{
      const side=w*cr+v*sr
      this.vertices.setXYZ(this.next++,x+size*(u*c-side*s),y+size*(v*cr-w*sr),z+size*(u*s+side*c))
    }
    const head=()=>point(.4,.06,0),tail=()=>point(-.37,0,0)
    const left=()=>point(.04,0,-.125),right=()=>point(.04,0,.125),breast=()=>point(.08,-.127,0)
    head();left();right()
    breast();left();tail()
    breast();tail();right()
    breast();right();head()
    breast();head();left()
    for(const k of [-1,1]){point(-.18,0,k*.094);point(-.66,.07,k*.19);tail()}
    for(const k of [-1,1]){
      const wrist=(u:number)=>point(u,.5*Math.sin(bend),k*.5*Math.cos(bend))
      const end=(u:number,d:number)=>point(u,.5*Math.sin(bend)+d*Math.sin(tip),k*(.5*Math.cos(bend)+d*Math.cos(tip)))
      point(.23,0,0);wrist(.14);point(-.21,0,0)
      point(-.21,0,0);wrist(.14);wrist(-.18)
      wrist(.14);end(-.05,.34);wrist(-.18)
      wrist(-.18);end(-.05,.34);end(-.28,.53)
      wrist(-.18);end(-.17,.35);end(-.35,.42)
      wrist(-.18);end(-.3,.34);end(-.27,.16)
    }
  }
}
