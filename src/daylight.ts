import * as T from 'three'
import {getMoonIllumination,getMoonPosition,getPosition} from 'suncalc'
import {lat,lon,localInstant,localClock} from './looks'

const rad=Math.PI/180
function direction({azimuth,altitude}:{azimuth:number,altitude:number}) {
  const a=azimuth*rad,h=altitude*rad
  return new T.Vector3(Math.sin(a)*Math.cos(h),Math.sin(h),-Math.cos(a)*Math.cos(h))
}

export function lighting(now:Date,choice:string) {
  const live=choice==='Hora de Curvelo'
  const date=localInstant(now,choice)
  const solar=getPosition(date,lat,lon)
  const moon=getMoonPosition(date,lat,lon)
  const day=T.MathUtils.smoothstep(solar.altitude,-7,7)
  const sun=direction(solar),lunar=direction(moon)
  const high=T.MathUtils.smoothstep(solar.altitude,1,48)
  const moonlight=moon.altitude>0?getMoonIllumination(date).fraction:0
  const warm=new T.Color(0xffa26a).lerp(new T.Color(0xfff3d9),high)
  const sunColor=new T.Color(0x98bcff).lerp(warm,day)
  const key=solar.altitude>-3?sun.clone():lunar.clone()
  key.y=Math.max(.085,key.y);key.normalize()
  return {live,time:localClock(date),day,high,key,moonlight,sun,lunar,sunColor}
}

export function skyDome(texture:T.Texture) {
  const uniforms={
    sky:{value:texture},haze:{value:new T.Color()},solar:{value:new T.Vector3()},moon:{value:new T.Vector3()},
    daylight:{value:1},cover:{value:0},mist:{value:0},storm:{value:0},high:{value:1},litMoon:{value:0},realistic:{value:0}
  }
  const material=new T.ShaderMaterial({
    uniforms,side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 ray;
      void main(){
        ray = position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,
    fragmentShader:`varying vec3 ray;
      uniform sampler2D sky;
      uniform vec3 solar,moon,haze;
      uniform float daylight,high,cover,mist,storm,litMoon,realistic;
      float starlight(vec2 uv){
        vec2 grid=uv*vec2(224.,64.);
        vec3 seed=fract(floor(grid).xyx*vec3(.1031,.11369,.13787));
        seed+=dot(seed,seed.yzx+19.19);
        vec3 star=fract((seed.xxy+seed.yzz)*seed.zyx);
        float distance=length(fract(grid)-(.15+.7*star.xy));
        return (1.-smoothstep(.006,.056,distance))*smoothstep(.978,.999,star.z);
      }
      void main(){
        vec3 v=normalize(ray);
        float a=atan(v.z,v.x)-atan(solar.z,solar.x);
        vec2 uv=vec2(fract(a/6.2831853+.247),.5+asin(max(-.028,v.y))/.3e1);
        // The azimuth wraps at the panorama seam. Differentiate the
        // short arc across it to avoid a vertical line of low mip levels.
        vec2 du=dFdx(uv),dv=dFdy(uv);
        du.x-=round(du.x);
        dv.x-=round(dv.x);
        vec3 clouds=textureGrad(sky,uv,du,dv).rgb;
        float r=dot(v,solar);
        float sunDistance=length(v-solar);
        vec3 warm=mix(vec3(1.35,.72,.38),vec3(1.12,1.,.93),high);
        vec3 afternoon=clouds*mix(warm,vec3(1.),smoothstep(.06,.55,v.y));
        afternoon+=warm*(.47*pow(max(0.,r),16.)+.037/max(.006,sunDistance));
        afternoon+=warm*6.*(1.-smoothstep(.007,.011,sunDistance));
        if(realistic>.5){
          // Low-angle light scatters through more air than the zenith.
          float horizon=exp(-max(0.,v.y)*5.5);
          vec3 scatter=mix(vec3(.84,.41,.19),vec3(.48,.63,.76),high);
          afternoon=mix(afternoon,scatter,horizon*.37);
          afternoon+=warm*(.19*pow(max(0.,r),48.)+.014/max(.006,sunDistance));
        }
        vec3 night=clouds*.023+vec3(.003,.008,.025);
        if(daylight<.25&&cover<.7){
          vec2 skyPos=vec2(fract(a/6.2831853),asin(clamp(v.y,-1.,1.))/1.5708);
          night+=vec3(.75,.86,1.)*starlight(skyPos)*smoothstep(.08,.4,v.y)*(1.-.7*litMoon);
        }
        float m=length(v-moon);
        night+=vec3(.6,.75,1.)*litMoon*(.003/max(.006,m)+2.*(1.-smoothstep(.009,.012,m)));
        vec3 color=mix(night,afternoon,daylight);
        vec3 overcast=vec3(.53,.59,.65)*(.08+daylight*.78)*(.85+.32*clouds.g);
        overcast*=1.-.38*storm;
        color=mix(color,overcast,cover);
        color*=1.-.27*storm*smoothstep(.08,.7,v.y);
        color=mix(color,haze,mist*(1.-.24*smoothstep(.05,.65,v.y)));
        gl_FragColor=vec4(mix(haze,color,smoothstep(-.018,.095,v.y)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const dome=new T.Mesh(new T.SphereGeometry(345,40,24),material)
  dome.renderOrder=-100
  dome.frustumCulled=false
  return dome
}
