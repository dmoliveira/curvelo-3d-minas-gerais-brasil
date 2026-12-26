import {StreetLetters,letteringSheet,type Lettering} from './lettering'
import {signs} from './venues'
import {loadAsset} from './assets'
import {paintedLeaves} from './aquarela'
import {trades,type Trade} from './footprints'
import {azulejo,fieldstone,asphalt,glazing,gardenFloor,ripples,redPavers,hexBlocks} from './surfaces'
import {jkBoard,steppedCoping} from './jkArt'
import {fabric} from './tent'
import {caboclaStripes} from './felicioStores'
import {balconySlab} from './dinizTower'
import {rootWood,streetWood,splitWood} from './aerialRoots'
import {playParts} from './playArt'
import {wornGrass} from './fieldArt'
import {pantiles,rainMarks,diamondMesh,cloth} from './miltonArt'
import {paintWall,paintFlowerbed} from './idososArt'
import {pottery} from './pottery'
import {habit} from './friar'
import {basilicaArt} from './basilicaArt'
import {bellGeometry,decor,palmFrond,palmFan,strapLeaves,piercedGable,reliefs} from './decor'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {coachwork} from './motor'
import {stores,type Store} from './placement'

export const pi=Math.PI
export const clamp=T.MathUtils.clamp
export type Color=string|number|T.Color
export function random(seed:number) {
  let s=seed|0
  return ()=> ((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296
}
export async function materials() {
  const loader=new T.TextureLoader()
  const texture=(path:string)=>loadAsset(path,url=>loader.loadAsync(url))
  const brush=[paintedLeaves(),paintedLeaves(true)]
  // The custom surface shaders still require all their UV channels. A
  // single texel preserves the material's tint and a flat normal under sun.
  const muted:Record<string,number[]>={asphalt_04_base:[116,112,110],terra_base:[174,130,97],grama:[132,157,82],telha_base:[189,115,76],tijolo_base:[180,125,93]}
  const fallback=(name:string)=>{
    if(name==='leaves'||name==='ipe')return brush[name==='leaves'?0:1]
    const rgb=name.endsWith('_normal')?[128,128,255]:name.endsWith('_orm')?[255,224,0]:muted[name]??[210,204,196]
    const map=new T.DataTexture(new Uint8Array([...rgb,255]),1,1)
    map.needsUpdate=true
    return map
  }
  async function load(name:string,color=true) {
    const map=await texture(`./materials/${name}.webp`).catch(error=>{
      if(name==='sky')throw error
      console.warn('Using local material fallback:',name)
      return fallback(name)
    })
    if(color) map.colorSpace=T.SRGBColorSpace
    map.anisotropy=6
    map.wrapS=map.wrapT=T.RepeatWrapping
    return map
  }
  async function surface(name:string,scale:number) {
    const [map,normalMap,orm]=await Promise.all([
      load(name+'_base'),load(name+'_normal',false),
      name==='stone'?null:load(name+'_orm',false)
    ])
    for(const texture of [map,normalMap,orm])texture?.repeat.setScalar(1/scale)
    return new T.MeshStandardMaterial({map,normalMap,aoMap:orm,roughnessMap:orm,roughness:orm?1:.87})
  }
  const [stone,plaster,tile,paving,tar,leaves,flowers,sky,brick,soil,turf,wood,marble,terracotta,pavers,cover,land]=await Promise.all([
    surface('stone',3.6),surface('white_plaster_02',3.1),surface('telha',2),
    surface('concrete_pavement_02',2.5),surface('asphalt_04',5.15),load('leaves'),load('ipe'),load('sky'),
    surface('tijolo',1.6),surface('terra',3),load('grama'),
    surface('oak_wood_planks',1.9),surface('marble_01',2.2),surface('patterned_terracotta_tiling',2.85),
    surface('brick_pavement_02',3.2),texture('./city/cover.png'),texture('./city/land.png')
  ])
  wood.roughness=.61
  marble.roughness=.46
  terracotta.roughness=.68
  turf.repeat.setScalar(.25)
  const grass=new T.MeshStandardMaterial({map:turf,roughness:1})
  const {material:water,time:waterTime}=ripples()
  const pool=new T.MeshStandardMaterial({color:0x249dad,roughness:.29,metalness:.13})
  const panes=glazing(),rain=asphalt(tar)
  plaster.normalScale.setScalar(.32)
  plaster.aoMapIntensity=.64
  const stucco=plaster.clone()
  stucco.normalScale.setScalar(.14)
  stucco.aoMapIntensity=.296
  stucco.color.setScalar(1.657)
  stucco.customProgramCacheKey=()=> 'smoothStucco'
  plaster.customProgramCacheKey=()=> 'limewash'
  plaster.color.setScalar(1.94)
  tar.normalScale.setScalar(.76)
  tar.color.set(0x9b9ea5)
  pavers.color.setScalar(1.36)
  const plaza=pavers.clone()
  plaza.color.setRGB(2.93,2.21,1.56)
  paving.color.setScalar(1.39)
  sky.mapping=T.EquirectangularReflectionMapping
  // Scale tiled material UVs by the dimensions of each instanced wall or roof.
  for(const mat of [plaster,stucco,tile,brick,wood,marble,terracotta]) {
    mat.onBeforeCompile=shader=>{
      let uv=`
        #include <uv_vertex>
        vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec2 uvScale = abs(normal.y)>.5 ? size.xz : (abs(normal.x)>.5 ? size.zy : size.xy);
        vMapUv *= uvScale;
        vNormalMapUv *= uvScale;
        vAoMapUv *= uvScale;
        vRoughnessMapUv *= uvScale;
      `
      if(mat===plaster||mat===stucco){
        // Offset the plaster grain per wall. Heights are in metres, so
        // a shallow eave shadow stays narrow even on a two-storey front.
        const varying='varying vec2 wallHeight;\n'
        shader.vertexShader=varying+shader.vertexShader
        uv+=`
          vec2 phase=fract(instanceMatrix[3].xz*.317);
          vMapUv+=phase;
          vNormalMapUv+=phase;
          vAoMapUv+=phase;
          vRoughnessMapUv+=phase;
          wallHeight=abs(normal.y)>.5?vec2(2.):size.y*vec2(uv.y,1.-uv.y);
        `
        shader.fragmentShader=varying+shader.fragmentShader.replace('#include <map_fragment>',`
          vec3 grain=texture2D(map,vMapUv).rgb;
          vec3 wash=${mat===stucco?'vec3(.476,.479,.474)+.189*grain':'vec3(.206,.2,.188)+.51*grain'};
          float base=1.-smoothstep(.37,1.28,wallHeight.x+grain.r*.42);
          float eave=1.-smoothstep(0.,.49,wallHeight.y);
          diffuseColor.rgb*=wash*mix(vec3(1.),vec3(.78,.64,.56),base)*(1.-.25*eave);
        `)
      }
      shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',uv)
    }
  }
  const foliage=(map:T.Texture)=>new T.MeshLambertMaterial({map,alphaTest:.52,side:T.DoubleSide})
  const flat=new T.MeshStandardMaterial({roughness:.79})
  const glass=new T.MeshStandardMaterial({color:0x99c1d5,metalness:.5,roughness:.18})
  const metal=new T.MeshStandardMaterial({metalness:.64,roughness:.32})
  const lamp=new T.MeshStandardMaterial({emissive:0xffc478,emissiveIntensity:.35})
  const shape=new T.Shape()
  shape.moveTo(-.5,-.5);shape.lineTo(.5,-.5);shape.lineTo(0,.5);shape.closePath()
  const gable=new T.ExtrudeGeometry(shape,{bevelEnabled:false,depth:1}).translate(0,0,-.5)
  // Lintel above a clear half-elliptical opening. Local y=0 is the
  // spring line and y=1 is the apex. The soffit has real depth.
  const lintel=new T.Shape()
  lintel.moveTo(-.5,0)
  lintel.absellipse(0,0,.5,1,pi,0,true)
  lintel.lineTo(.5,1.04);lintel.lineTo(-.5,1.04);lintel.closePath()
  const vault=new T.ExtrudeGeometry(lintel,{depth:1,bevelEnabled:false,curveSegments:12}).translate(0,0,-.5)
  const cube=new T.BoxGeometry(), quad=new T.PlaneGeometry()
  // Prepare the shop lettering once across streamed cells.
  const names=Object.fromEntries(stores.map(shop=>[
    'shop'+shop.node,[quad,shop.roof===null
      ?lettering(shop.name,3.1,.46,'#9f372b','#fff9ee')
      :lettering(shop.name,6,.79,'#fff8de','#'+shop.trim.toString(16))]
  ])) as Record<`shop${Store['node']}`,[T.PlaneGeometry,T.MeshBasicMaterial]>
  const categories=Object.fromEntries(Object.entries(trades).map(([code,[label,tint]])=>[
    'trade'+code,[quad,lettering(label,5,.8,'#fff9e5','#'+tint.toString(16))]
  ])) as Record<`trade${Trade}`,[T.PlaneGeometry,T.MeshBasicMaterial]>
  const publicSigns=Object.fromEntries([...signs].map(([id,label])=>{
    const pale=id===16744||id===476
    const paint=id===15599?'#244f9c':id===1296||id===3058?'#144984':'#195955'
    return ['venue'+id,[quad,lettering(label,6,.72,pale?'#1e4778':'#fffefa',pale?'#fffefa':paint)]]
  })) as Record<`venue${number}`,[T.PlaneGeometry,T.MeshBasicMaterial]>
  const relief=reliefs()
  let field:T.MeshLambertMaterial|undefined
  const types=Object.assign({
    ...names,
    veterinaria:[quad,lettering('Clínica veterinária',6,.76,'#fff5dd','#ca6036')],
    ferragens:[quad,lettering('MUNDO DAS FERRAGENS',6,.73,'#252827','#f7f5ee')],
    laundry:[quad,lettering('LAVANDERIA',3.74,.615,'#ffffff',null)],
    company:[quad,lettering('& Companhia',2.62,.395,'#fff6d9',null)],
    pharmacy:[quad,lettering('Drogaria Centro Minas',3.13,.505,'#ffffff',null)],
    forte:[quad,lettering('FORTE',2.31,.53,'#283741',null)],
    civil:[quad,lettering('POLÍCIA CIVIL',3.61,.46,'#f8e6b7','#2e383c')],
    tent:[fabric(),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.854})],
    stripes:[caboclaStripes(),flat],
    dinizSlab:[balconySlab(),flat],
    jkCrown:[steppedCoping(),plaster],
    pantiles:pantiles(),rainMarks:[quad,rainMarks()],diamondMesh:[quad,diamondMesh()],cloth:cloth(),
    snackBoard:[quad,jkBoard()],grillBoard:[quad,jkBoard(true)],
    paintedHome:[quad,paintWall()],flowers:[quad,paintFlowerbed()],
    pot:[pottery(),flat],bell:[bellGeometry(),metal],habit:[habit(),flat],
    fronton:[relief.fronton,flat],ogive:[relief.arch,flat],ramp:[relief.rise,flat],crown:[relief.crown,metal],
    curl:[relief.curl,flat],architrave:[relief.architrave,flat],
    ...decor(),...basilicaArt(),...playParts(random(172)),
    wood:[cube,wood],marble:[cube,marble],terracotta:[cube,terracotta],
    ...coachwork(),
    brick:[cube,brick],azulejo:[cube,azulejo()],lozenge:[cube,azulejo(true)],fieldstone:[cube,fieldstone()],flagstone:[cube,fieldstone(true)],
    ...categories,
    box:[cube,flat],body:[new RoundedBoxGeometry(1,1,1,2,.18),new T.MeshStandardMaterial({roughness:.28,metalness:.28})],
    window:[cube,panes.material],stucco:[cube,stucco],wall:[cube,plaster],roof:[cube,tile],glass:[cube,glass],brass:[cube,metal],light:[cube,lamp],
    parapet:[piercedGable(),flat],
    balcony:[cube,new T.MeshStandardMaterial({roughness:.26,metalness:.13,transparent:true,opacity:.47,depthWrite:false})],
    apseTiles:[new T.ConeGeometry(.5,1,32,1,false,pi/2,pi),tile],
    vault:[vault,flat],gable:[gable,flat],plane:[quad,flat],ball:[new T.SphereGeometry(.5,12,9),flat],
    tapered:[new T.CylinderGeometry(.413,Math.SQRT1_2,1,4,1,false,pi/4),flat],
    octagon:[new T.CylinderGeometry(.5,.5,1,8,1,false,pi/8),flat],
    pyramid:[new T.ConeGeometry(Math.SQRT1_2,1,4,1,false,pi/4),flat],
    globe:[new T.SphereGeometry(.5,12,9),lamp],
    post:[new T.CylinderGeometry(.5,.5,1,12),flat],spire:[new T.ConeGeometry(.5,1,8),flat],
    produce:[new T.SphereGeometry(.5,7,5),flat],
    blade:[new T.OctahedronGeometry(.5),flat],
    tuft:[strapLeaves(),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})],
    trailing:[palmFrond(true),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})],
    fanFrond:[palmFan(),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})],
    frond:[palmFrond(),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})],
    rootWood:[rootWood(),new T.MeshLambertMaterial({vertexColors:true})],
    splitWood:[splitWood(),new T.MeshLambertMaterial({vertexColors:true})],
    streetWood:[streetWood(),new T.MeshLambertMaterial({vertexColors:true})],
    stump:[streetWood(true),new T.MeshLambertMaterial({vertexColors:true})],
    trunk:[new T.CylinderGeometry(.29,.5,1,9),flat],
    lightPane:[new T.CircleGeometry(.5,8,0,pi/3),lamp],
    fanlight:[new T.CircleGeometry(.5,32,0,pi),flat],disk:[new T.CircleGeometry(.5,32),flat],ring:[new T.TorusGeometry(.46,.04,8,32),flat],
    wireLoop:[new T.TorusGeometry(.481,.012,5,21),metal],
    arch:[new T.TorusGeometry(.46,.04,6,24,pi),flat],
    leaf:[quad,foliage(leaves)],ipe:[quad,foliage(flowers)]
  } as const, publicSigns)
  const concrete=new T.MeshStandardMaterial({color:0xafa99f,roughness:.9})
  const cement=plaster.clone()
  cement.color.setRGB(.976,.905,.805)
  cement.normalScale.setScalar(.72)
  const roof=tile.clone()
  roof.side=T.DoubleSide
  roof.vertexColors=true
  function finish(style:string){
    const painted=style==='Aquarela',real=style==='Realista'
    types.leaf[1].map=painted?brush[0]:leaves
    types.ipe[1].map=painted?brush[1]:flowers
    // Let grazing light pick out the plaster, roof tiles and paving joints.
    plaster.normalScale.setScalar(real?.61:.32)
    stucco.normalScale.setScalar(real?.29:.14)
    stucco.aoMapIntensity=real?.5:.296
    roof.normalScale.setScalar(real?1.28:1)
    tar.normalScale.setScalar(real?1.04:.76)
    panes.material.roughness=real?.19:.135
    panes.material.metalness=real?.31:.43
  }
  return {get pitchGrass(){return field??=wornGrass(random(188),turf)},
    types,letters:letteringSheet(),cover,land,finish,concrete,cement,stone,yards:gardenFloor(stone,turf,cover,land),paving,pavers,plaza,table:redPavers(pavers),hex:hexBlocks(paving),sky,tar,rain,panes,lamp,glass,roof,grass,water,waterTime,pool,soil}
}
export type Materials=Awaited<ReturnType<typeof materials>>
export type Part=keyof Materials['types']
interface Instance { matrix:T.Matrix4; color:Color }
const pose=new T.Object3D()
/** Work in local metres. Collapse like parts into a single draw per material. */
export class Batch {
  constructor(private words=new StreetLetters()){}
  parts=new Map<Part,Instance[]>()
  transform=new T.Matrix4()
  at(x:number,y:number,z:number,ry=0) {
    const group=new Batch(this.words)
    group.parts=this.parts
    group.transform.makeRotationY(ry).setPosition(x,y,z).premultiply(this.transform)
    return group
  }
  add(part:Part,color:Color,x:number,y:number,z:number,w:number,h:number,d:number,ry=0,rz=0,rx=0) {
    pose.position.set(x,y,z)
    pose.rotation.set(rx,ry,rz,'YXZ')
    pose.scale.set(w,h,d)
    pose.updateMatrix()
    if(!this.parts.has(part))this.parts.set(part,[])
    this.parts.get(part)!.push({matrix:pose.matrix.clone().premultiply(this.transform),color})
  }
  box(color:Color,x:number,y:number,z:number,w:number,h:number,d:number,ry=0,rz=0,rx=0){
    this.add('box',color,x,y,z,w,h,d,ry,rz,rx)
  }
  letters(text:Lettering,ink:number,x:number,y:number,z:number,w:number,h:number){
    this.words.add(this.transform,text,ink,x,y,z,w,h)
  }
  build(m:Materials) {
    const root=new T.Group()
    if(this.words.indices.length)root.add(this.words.mesh(m.letters))
    for(const [type,items] of this.parts) {
      const [geo,mat]=m.types[type]
      const mesh=new T.InstancedMesh(geo,mat,items.length)
      items.forEach(({matrix,color},i)=>{
        mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))
      })
      mesh.castShadow=!['rainMarks','diamondMesh','disk','plane','shade','mosaic','votive','aisle','lancet','ruby','sapphire','flame','balcony'].includes(type)
      mesh.receiveShadow=true
      mesh.name=type
      root.add(mesh)
    }
    return root
  }
}

function lettering(text:string,w:number,h:number,ink:string,bg:string|null) {
  const sheet=document.createElement('canvas')
  // Individual letters of the cinema sign need much smaller textures than
  // full-width banners. Keep the same drawing coordinates for both.
  sheet.width=w<1?192:w<2?384:1024
  sheet.height=Math.round(sheet.width*h/w)
  const ctx=sheet.getContext('2d')!
  const height=1024*h/w
  ctx.scale(sheet.width/1024,sheet.height/height)
  if(bg){
    ctx.fillStyle=bg;ctx.fillRect(0,0,1024,height)
    ctx.strokeStyle=ink;ctx.lineWidth=4;ctx.strokeRect(10,10,1004,height-20)
  }
  ctx.fillStyle=ink
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=`bold ${height*.64}px ${bg?'Georgia':'sans-serif'}`
  ctx.fillText(text,512,height*.55,950)
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshBasicMaterial({map,alphaTest:bg?0:.4})
}

export function sign(parent:T.Object3D,text:string,x:number,y:number,z:number,w:number,h:number,angle=0,ink='#2e302a',bg:string|null='#f8dfac') {
  const obj=new T.Mesh(new T.PlaneGeometry(w,h),lettering(text,w,h,ink,bg))
  obj.rotation.y=angle;obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}

export {Walls} from './walls'
