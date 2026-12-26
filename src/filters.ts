// These finishes work in display space. Grain is fixed to the image, so
// a still frame keeps the same texture when the shutter redraws it.
export const filters=`
  vec3 film(vec3 rgb){
    float lum=dot(rgb,vec3(.24,.66,.10));
    float light=smoothstep(.14,.9,lum);
    vec3 c=mix(vec3(lum),rgb,1.08);
    // A faded black point, cool shadows and the warm white of a print.
    c=c*c*(3.-2.*c);
    c=mix(vec3(.042,.085,.091),vec3(1.,.939,.809),c);
    c+=vec3(.055,.014,-.035)*light;
    vec2 frame=vUv*2.-1.;
    c*=1.-.19*dot(frame,frame);
    float grain=fleck(gl_FragCoord.xy)-.5;
    c+=grain*(.044+.054*(1.-light));
    return clamp(c,0.,1.);
  }

  vec3 comic(vec3 rgb,float dist){
    float lum=dot(rgb,vec3(.24,.65,.11));
    float sky=step(clip.y*.98,dist);
    float shade=lum*4.;
    // Broad blocks of colour with a softer transition on the sky.
    float bands=(floor(shade)+smoothstep(.32,.7,fract(shade)))/4.;
    vec3 c=mix(vec3(lum),rgb,1.42)+.92*(bands-lum)*(1.-.7*sky);
    c+=vec3(.047,.012,-.055)*smoothstep(.55,.95,lum);
    c+=vec3(-.017,.021,.092)*(1.-smoothstep(.1,.55,lum));
    float ink=outline(dist,clamp(1.1+.00053/pixel.y,1.12,2.1));
    float edge=length(vec2(dFdx(lum),dFdy(lum)));
    ink=max(ink,smoothstep(.056,.26,edge)*.92*(1.-sky));
    vec2 dots=fract(mat2(.8,.6,-.6,.8)*gl_FragCoord.xy/5.)-.5;
    float print=1.-smoothstep(.08,.26,length(dots));
    c*=1.-.24*print*smoothstep(.13,.56,1.-lum)*(1.-sky);
    return mix(clamp(c,0.,1.),vec3(.043,.082,.125),ink);
  }

  vec3 inkPrint(vec3 rgb,float dist){
    vec2 pos=gl_FragCoord.xy;
    float paper=fibre(pos*vec2(.29,.42))-.5;
    float lum=dot(rgb,vec3(.25,.63,.12));
    float sky=step(clip.y*.98,dist);
    float shade=clamp(1.-lum+paper*.069,0.,1.);
    // Ink collects along the silhouettes. A second, finer stroke follows
    // local contrast, bringing out window frames and lettering.
    float line=outline(dist,clamp(.96+.00055/pixel.y,.98,1.78));
    line=max(line,smoothstep(.057,.33,length(vec2(dFdx(lum),dFdy(lum)))));
    float weight=mix(.94,.23,sky);
    float scaleLine=clamp(pixel.y*720.,.58,1.);
    vec2 hatch=pos*scaleLine+paper*.39;
    float slant=abs(fract((hatch.x+hatch.y*.72)/5.)-.5);
    float crosswise=abs(fract((hatch.x-hatch.y*.86)/6.)-.5);
    float strokes=(1.-smoothstep(.047,.19,slant))*smoothstep(.32,.64,shade);
    strokes+=(1.-smoothstep(.059,.18,crosswise))*smoothstep(.61,.89,shade);
    float tone=smoothstep(.17,.91,shade);
    float coverage=max(line*weight,tone*.72+strokes*.32*(1.-sky));
    vec3 sheet=vec3(1.,.958,.852)+paper*.072;
    vec3 pigment=mix(vec3(.24,.37,.46),vec3(.047,.093,.16),tone);
    return mix(sheet,pigment,clamp(coverage,0.,1.));
  }
`
