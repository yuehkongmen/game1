// Only imported by the Taipei scene. Shared immutable buffers survive rematches.
let pending;
const vertexShader=`
attribute vec4 tint;
varying vec3 vLight;
varying float vDistance;
#ifdef TPE_LETTERS
attribute vec3 ink;
varying vec3 vInk;
varying vec2 vUV;
#endif
#ifdef TPE_BEACON
uniform float clock;
#endif
void main(){
  vec4 world=modelMatrix*vec4(position,1.);
  vec3 p=world.xyz;
  vec3 n=mat3(modelMatrix)*normal;
  vec3 ray=cameraPosition-p;
  vDistance=length(ray);
  float up=max(n.y,0.);
  float diffuse=max(dot(n,vec3(.42,.69,.59)),0.);
  float ambient=.105+.18*up+.21*diffuse;
  vec3 bounce=vec3(.66,.83,1.13)*ambient;
  float low=1.-smoothstep(2.,17.,p.y);
  bounce+=vec3(.24,.088,.044)*low;
  // Tie shopfronts and food stands into the light near street level.
  float ground=.52+.48*smoothstep(.06,1.65,p.y);
  bounce*=ground;
  bounce+=vec3(.025,.075,.13)*exp(-abs(p.y-4.1)*.94)*max(0.,1.-abs(n.y));
  vec2 market=(p.xz-vec2(43.,34.))*vec2(.075,.14);
  vec2 court=(p.xz+vec2(26.,26.))*.095;
  bounce+=vec3(.78,.15,.033)*low*ground*(max(0.,1.-dot(market,market))+max(0.,1.-dot(court,court)));
  vLight=tint.rgb*(bounce+tint.a*4.);
  float rim=1.-abs(dot(n,ray/max(vDistance,.01)));
  vLight+=vec3(.021,.046,.09)*rim*rim*(.46+up);
  #ifdef TPE_BEACON
  vLight+=vec3(.003,.039,.038)*(1.-up);
  if(tint.g>.68 && tint.r<.07 && tint.a>.1){
    float pulse=.5+.5*sin(p.y*.33-clock*1.9);
    vLight*=mix(vec3(.57,.91,1.),vec3(1.04,1.48,1.84),pulse);
  }
  #endif
  #ifdef TPE_LETTERS
  vInk=ink*4.;vUV=uv;
  #endif
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragmentShader=`
varying vec3 vLight;
varying float vDistance;
#ifdef TPE_LETTERS
uniform sampler2D typeSheet;
varying vec2 vUV;
varying vec3 vInk;
#endif
void main(){
  vec3 c=vLight;
  #ifdef TPE_LETTERS
  c=mix(c,vInk,texture2D(typeSheet,vUV).r);
  #endif
  float fog=1.-exp(-.0000065*vDistance*vDistance);
  gl_FragColor=vec4(mix(c,vec3(.043,.078,.162),fog),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

async function readAtlas(bytes){
  const url=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));
  try {
    const img=new Image();img.src=url;await img.decode();
    if(img.width!==2048||img.height!==2048)throw new Error("City atlas size");
    return img;
  } finally {URL.revokeObjectURL(url)}
}
async function loadCity({Geometry,Attribute,Material,Texture,DoubleSide}){
  const response=await fetch(new URL('taipei-night-v1.bin',import.meta.url));
  if(!response.ok)throw new Error("Taipei "+response.status);
  const bytes=await response.arrayBuffer();
  const buf=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const len=new DataView(buf).getUint32(0,true);
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,len)));
  if(meta.id!=='TPE1'||meta.batches.length<10)throw new Error('City data version');
  let at=4+len;
  function read(type,n){const a=new type(buf,at,n);at+=n*type.BYTES_PER_ELEMENT;return a}
  const batches=[];
  const col=meta.colours.map(([fg,bg])=>{
    const b=bg||fg;
    return [b[0]*255,b[1]*255,b[2]*255,b[3]*63.75,fg[0]*fg[3]*63.75,fg[1]*fg[3]*63.75,fg[2]*fg[3]*63.75].map(x=>Math.round(x));
  });
  for(const [tag,n,f] of meta.batches){
    const lettering=tag==='letters', pos=read(Int16Array,3*n),norm=read(Int8Array,3*f),ids=read(Uint8Array,f),sides=read(Uint8Array,f);
    const geo=new Geometry(), xyz=new Float32Array(n*3),normal=new Int8Array(n*3),tint=new Uint8Array(n*4);
    const ink=lettering?new Uint8Array(n*3):null;
    const index=n>65535?new Uint32Array((n-2*f)*3):new Uint16Array((n-2*f)*3);
    for(let j=0,v=0,offset=0;j<f;j++){
      const paint=col[ids[j]],q=sides[j];
      for(let u=2;u<q;u++){index[offset++]=v;index[offset++]=v+u-1;index[offset++]=v+u}
      for(let i=0;i<q;i++,v++){
        for(let axis=0;axis<3;axis++){
          xyz[v*3+axis]=pos[axis*n+v]*.01;normal[v*3+axis]=norm[axis*f+j];
          tint[v*4+axis]=paint[axis];
          if(ink)ink[v*3+axis]=paint[axis+4];
        }
        tint[v*4+3]=paint[3];
      }
    }
    geo.setAttribute('position',new Attribute(xyz,3));
    geo.setAttribute('normal',new Attribute(normal,3,true));
    geo.setAttribute('tint',new Attribute(tint,4,true));
    if(ink){
      geo.setAttribute('ink',new Attribute(ink,3,true));
      const uv=new Uint16Array(2*n);
      new Uint8Array(uv.buffer).set(read(Uint8Array,4*n));geo.setAttribute('uv',new Attribute(uv,2,true));
    }
    at+=at%2;
    geo.setIndex(new Attribute(index,1));geo.computeBoundingSphere();
    batches.push({tag,geo});
  }
  const sheet=new Texture(await readAtlas(new Uint8Array(buf,at)));
  sheet.needsUpdate=true;sheet.anisotropy=4;
  function mat(defines={},both=false){
    const m=new Material({vertexShader,fragmentShader,defines,uniforms:{typeSheet:{value:sheet},clock:{value:0}}});
    if(both)m.side=DoubleSide;
    return m;
  }
  const ordinary=mat(),eaves=mat({},true),type=mat({TPE_LETTERS:1}),tower=mat({TPE_BEACON:1});
  for(const item of batches){
    const k=item.tag;
    item.mat=k==='letters'?type:k==='101'?tower:k==='market'||k==='temple'?eaves:ordinary;
  }
  return batches;
}

// Light artwork only for the lower quality presets. Realistic mode already
// computes wet asphalt and reflections, so leave its material completely alone.
let streetLight;
function nightLighting(stage,Texture){
  if(stage.scene.userData.realistic)return;
  if(!streetLight){
    const surface=document.createElement('canvas');
    surface.width=surface.height=768;
    const ctx=surface.getContext('2d');
    ctx.fillStyle='#000';ctx.fillRect(0,0,768,768);
    ctx.translate(384,384);ctx.scale(768/220,768/220);
    ctx.globalCompositeOperation='lighter';
    function glow(x,z,r,col){
      const g=ctx.createRadialGradient(x,z,0,x,z,r);
      g.addColorStop(0,col);g.addColorStop(.52,col+'50');g.addColorStop(1,col+'00');
      ctx.fillStyle=g;ctx.fillRect(x-r,z-r,2*r,2*r);
    }
    for(const v of stage.lampHeads)glow(v.x,v.z,7,'#803b19');
    for(let i=0;i<12;i++)glow(5.8*Math.cos(i*Math.PI/6),5.8*Math.sin(i*Math.PI/6),4.6,'#003742');
    for(let j=0;j<5;j++){
      glow(35+j*4.4,34,6,'#c8310b');
      glow(-26+j*1.85,-17-j*1.85,7,'#a32105');
    }
    for(const [x,z,c] of [[38,-7,'#056073'],[47,-6,'#0e397c'],[40,7,'#9e1844'],[-45,-7,'#852413'],[19,-37,'#954218'],[-10,-38,'#921542'],[10,38,'#850e37']])glow(x,z,9,c);
    ctx.globalCompositeOperation='source-over';
    ctx.lineWidth=.29;
    for(let r=7;r<26;r+=2.1){ctx.strokeStyle='#03060b';ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()}
    streetLight=new Texture(surface);
  }
  const mat=stage.pavement.material;
  mat.color.setRGB(.127,.166,.238);mat.roughness=.49;mat.metalness=.19;
  mat.emissiveMap=streetLight;mat.emissive.setRGB(.30,.26,.27);mat.needsUpdate=true;
  const sky=stage.duskSky.material;
  sky.fragmentShader=sky.fragmentShader.replace('float star = step(0.992, hash(suv));',`
    vec2 offset=fract(vDir.xz/(vDir.y+.15)*95.)-.5;
    float star=step(.992,hash(suv))*(1.-smoothstep(.028,.21,length(offset)));
  `);
  sky.needsUpdate=true;
}

export async function install(stage,original,active,three){
  if(!active()||!('DecompressionStream' in window))return;
  if(!pending)pending=loadCity(three).catch(err=>{pending=null;throw err});
  const meshes=await pending;
  if(!active())return;
  // Keep original Three.js grappling surfaces and Cannon bodies in place.
  // Swap visuals in one frame and attach rolling stock to the original motion groups.
  const trains=stage.trains.map(t=>t.mesh);
  if(trains.length!==2||!trains.every(t=>t.isGroup))return;
  const old=original.filter(obj=>!trains.includes(obj)).concat(...trains.map(t=>t.children.slice()));
  const fresh=meshes.map(({tag,geo,mat})=>{
    const mesh=new three.Mesh(geo,mat);
    mesh.name='Taipei • '+tag;
    if(tag==='101')mesh.onBeforeRender=()=>{mat.uniforms.clock.value=performance.now()*.001};
    return [tag==='train0'?trains[0]:tag==='train1'?trains[1]:stage.scene,mesh];
  });
  for(const [owner,mesh] of fresh)owner.add(mesh);
  for(const obj of old)obj.visible=false;
  nightLighting(stage,three.Texture);
  stage.scene.userData.taipeiCity='night-v1';
}
