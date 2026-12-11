// Optional WebGL renderer; the existing 2D canvas remains the export surface.
(function(){
if(!window.THREE)return;
const T=window.THREE;
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});}catch(e){return}
renderer.setSize(canvas.width,canvas.height,false);
renderer.setClearColor(0xffffff);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.OrthographicCamera(-.9,.9,.9,-.9,.01,20);
scene.add(new T.HemisphereLight(0xffffff,0x9b9086,2));
const light=new T.DirectionalLight(0xffffff,2.2);light.position.set(-2,4,3);light.castShadow=true;light.shadow.mapSize.set(matchMedia('(pointer: coarse)').matches?512:1024,matchMedia('(pointer: coarse)').matches?512:1024);Object.assign(light.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:.1,far:10});scene.add(light);
const geo=new T.BoxGeometry(1,1,1),mat=new T.MeshStandardMaterial({roughness:.85}),dummy=new T.Object3D(),color=new T.Color();
let mesh,decor,particles,signature='',start=[],end=[],extra=[],angle=.78,zoom=1,drag=null;
const fallback=draw;renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=fallback;fallback();$('status').textContent='Graphics context lost; using Canvas fallback.'});let lastMatrix=null,lastPalette='',clock=0;const inkColor=new T.Color();
function rebuild(){
 const p=themes[theme],n=matrix.length;
 start=[];end=[];extra=[];
 const add=(x,y,z,s,c,h=s)=>extra.push({x,y,z,s,h,c});
 add(0,-.045,0,1.16,'#bcb6aa',.08);
 for(let r=0;r<19;r++)for(let c=0;c<19;c++){let x=(c-9)*.06,z=(r-9)*.06,a=rng(r*19+c+500);add(x,.002,z,.059,['#ddd9d0','#ece9e2','#c9c7bf'][Math.floor(a*3)],.009);if(a>.85&&Math.max(Math.abs(x),Math.abs(z))>.36)add(x,.025,z,.012,theme==='Autumn'?'#bd9a47':'#7a964a',.05);}
 const tree=!['Cyberpunk','Galaxy','Heart','Castle','Pyramid','Flower'].includes(theme);
 if(tree){for(let j=0;j<15;j++)add(Math.sin(j*.4)*.012,j*.035+.02,0,.075-j*.002,p[2],.043);for(let j=0;j<5;j++)for(let k=0;k<7;k++){const a=j*2.4,u=k/7;add(Math.cos(a)*u*.22,.32+u*.19,Math.sin(a)*u*.22,.045,p[2]);}}
 const count=voxels.length, foliage=Math.max(matchMedia('(pointer: coarse)').matches?900:1500,count);
 for(let i=0;i<foliage;i++){const v=voxels[i%count],a=rng(i+22)*Math.PI*2,b=rng(i+900)*2-1,r=Math.cbrt(rng(i+1900)),l=i%5,la=l*2.4;let x=v.x,y=v.z,z=v.y;
 if(tree){const w=theme==='Winter'?.20:.25;x=Math.cos(la)*.15+Math.cos(a)*Math.sqrt(1-b*b)*r*w;z=Math.sin(la)*.15+Math.sin(a)*Math.sqrt(1-b*b)*r*w;y=.57+b*r*.18+(l===0?.10:0);if(theme==='Winter'){y=.19+rng(i+500)*.65;const width=.38*(1-(y-.19)/.75);x=Math.cos(a)*rad*width;z=Math.sin(a)*rad*width;}}
 const o={x,y,z,s:tree?.032:.045,c:tree?p[i%2]:v.color};if(i<count){start.push(o);end.push({x:(v.c-(n-1)/2)*1.5/(n+8),y:.02,z:(v.r-(n-1)/2)*1.5/(n+8)})}else add(x,y,z,o.s,o.c);
 }
 for(const m of [mesh,decor])if(m){scene.remove(m);m.dispose();}
 mesh=new T.InstancedMesh(geo,mat,start.length);decor=new T.InstancedMesh(geo,mat,extra.length);
 for(const m of [mesh,decor]){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;scene.add(m)}
}
function put(m,i,x,y,z,s,h,c){dummy.position.set(x,y,z);dummy.scale.set(s,h,s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,color.set(c))}
draw=function(){
 if(!matrix.length)return;
 if(progress>=.999){fallback();return}
 try{
 const key=theme+'|'+themes[theme].join('|');
 if(key!==lastPalette||matrix!==lastMatrix){rebuild();lastPalette=key;lastMatrix=matrix}
 inkColor.set($('ink').value);
 const t=progress*progress*(3-2*progress),lerp=T.MathUtils.lerp,q=1.5/(matrix.length+8);
 camera.zoom=lerp(zoom,1.18,t);camera.updateProjectionMatrix();
 const elevation=lerp(.58,Math.PI/2-.0001,t),az=lerp(angle,0,t);
 camera.position.set(3*Math.cos(elevation)*Math.sin(az),3*Math.sin(elevation),3*Math.cos(elevation)*Math.cos(az));camera.lookAt(0,lerp(.32,0,t),0);
 for(let i=0;i<start.length;i++){const a=start[i],b=end[i];put(mesh,i,lerp(a.x+Math.sin(clock*1.5+a.y*8)*.008*a.y,b.x,t),lerp(a.y,b.y,t),lerp(a.z,b.z,t),lerp(a.s,q,t),lerp(a.s,.006,t),color.set(a.c).lerp(inkColor,t))}
 for(let i=0;i<extra.length;i++){const a=extra[i],s=Math.max(.00001,1-t);put(decor,i,a.x,a.y*s,a.z,a.s*s,a.h*s,a.c)}
 for(const m of [mesh,decor]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 if(!particles){particles=new T.InstancedMesh(geo,mat,72);particles.frustumCulled=false;scene.add(particles)}
 const weather=$('weather')?.value||'auto',kind=weather==='auto'?(theme==='Winter'?'snow':theme==='Autumn'?'rain':'leaves'):weather;
 particles.visible=kind!=='off'&&t<.95&&$('motion')?.checked;
 if(particles.visible){for(let i=0;i<72;i++){const speed=kind==='rain'?.95:kind==='snow'?.12:.20,phase=(rng(i+3100)+clock*speed)%1,x=(rng(i+4200)-.5)*1.25+Math.sin(clock+i)*.045,z=(rng(i+5300)-.5)*1.25,y=1.15*(1-phase);const size=(kind==='rain'?.004:.012)*(1-t);put(particles,i,x,y,z,size,kind==='rain'?size*9:size,kind==='snow'?'#dce8ef':kind==='rain'?'#a8c6d4':themes[theme][i%2])}particles.instanceMatrix.needsUpdate=true;particles.instanceColor.needsUpdate=true}
 renderer.setClearColor($('art-bg')?.value||'#ffffff',1);renderer.render(scene,camera);ctx.drawImage(renderer.domElement,0,0,canvas.width,canvas.height);
 }catch(e){draw=fallback;fallback();$('status').textContent='3D renderer unavailable; using Canvas fallback.'}
};
const fingers=new Map();let pinch=null,suppressClick=false;
canvas.style.touchAction='none';
canvas.addEventListener('pointerdown',e=>{if(progress!==0||recording)return;canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(fingers.size===1)drag={x:e.clientX,angle,moved:false};if(fingers.size===2){const [a,b]=[...fingers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),zoom};suppressClick=true}});
canvas.addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId)||progress!==0)return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(fingers.size===2&&pinch){const [a,b]=[...fingers.values()];zoom=Math.max(.65,Math.min(1.5,pinch.zoom*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(1,pinch.distance)));draw();return}if(drag&&!pinch){const dx=e.clientX-drag.x;if(Math.abs(dx)>5){drag.moved=true;suppressClick=true}if(drag.moved){angle=drag.angle-dx*.009;draw()}}});
function release(e){fingers.delete(e.pointerId);if(!fingers.size){drag=null;pinch=null;setTimeout(()=>{suppressClick=false},350)}else drag=null}
canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);
canvas.addEventListener('click',e=>{if(suppressClick){e.stopImmediatePropagation();e.preventDefault();suppressClick=false}},{capture:true});
const controls=document.createElement('div');controls.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px';
for(const [label,fn] of [['Reset view',()=>{angle=.78;zoom=1}],['Rotate left',()=>angle-=.3],['Rotate right',()=>angle+=.3],['Zoom −',()=>zoom=Math.max(.75,zoom-.1)],['Zoom +',()=>zoom=Math.min(1.3,zoom+.1)]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='font-size:12px;padding:8px';b.onclick=()=>{if(!recording&&progress===0){fn();draw()}};controls.append(b)}
canvas.after(controls);draw();
window.voxelArtwork=function(size,transparent){if(draw===fallback||!matrix.length)throw Error('WebGL artwork export unavailable');const max=renderer.capabilities.maxTextureSize;if(size>max)throw Error('Resolution exceeds GPU limit');const old=progress;try{progress=0;draw();if(draw===fallback)throw Error('WebGL rendering failed');renderer.setSize(size,size,false);renderer.setClearColor($('art-bg').value,transparent?0:1);renderer.render(scene,camera);const out=document.createElement('canvas');out.width=out.height=size;out.getContext('2d').drawImage(renderer.domElement,0,0);return out;}finally{renderer.setSize(canvas.width,canvas.height,false);progress=old;draw()}};
window.voxelModel=function(){if(draw===fallback||!matrix.length)throw Error('WebGL model unavailable');const old=progress;try{progress=0;draw();if(draw===fallback)throw Error('WebGL rendering failed');return [...start.map(a=>({...a,h:a.s})),...extra].map(a=>({...a}));}finally{progress=old;draw()}};
$('art-bg')?.addEventListener('input',()=>draw());

let lastTick=0;function idle(now){requestAnimationFrame(idle);if(document.hidden||recording||progress!==0||raf||draw===fallback||now-lastTick<50)return;const motion=$('motion');if(matchMedia('(prefers-reduced-motion: reduce)').matches||(!motion?.checked&&!$('orbit')?.checked))return;if(motion?.checked)clock=now/1000;if($('orbit')?.checked&&!drag&&!pinch)angle+=.004;lastTick=now;draw()}requestAnimationFrame(idle);
for(const id of ['weather','motion','orbit'])$(id)?.addEventListener('change',()=>draw());
})();
