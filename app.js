'use strict';
const $=id=>document.getElementById(id), canvas=$('scene'),ctx=canvas.getContext('2d');
const themes={Sakura:['#da759d','#f4afc6','#915438'],Autumn:['#b66922','#e4ae42','#68412b'],Summer:['#39884e','#8bc66d','#65452e'],Cyberpunk:['#6c49b7','#40c5bf','#35445c'],Island:['#278b76','#83b95b','#b58a54'],Winter:['#6e9da9','#d5e7ed','#47636c'],Galaxy:['#6651a6','#e28abd','#33385e']};
let encodedURL='';let theme='Sakura',matrix=[],voxels=[],progress=0,target=0,raf=0,recording=false;
function rng(i){let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function generate(){try{const url=new URL($('url').value);if(!['http:','https:'].includes(url.protocol))throw Error('Use an HTTP or HTTPS URL.');const qr=qrcode(0,'H');qr.addData(url.href,'Byte');qr.make();encodedURL=url.href;matrix=Array.from({length:qr.getModuleCount()},(_,r)=>Array.from({length:qr.getModuleCount()},(_,c)=>qr.isDark(r,c)));build();$('status').textContent='QR generated. Test with your phone camera.';return true}catch(e){$('status').textContent='Unable to generate: '+(e.message||String(e));return false}}
function build(){const n=matrix.length;voxels=[];let k=0;for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(matrix[r][c]){const i=k++,a=rng(i+1)*Math.PI*2,b=rng(i+2)*2-1,rad=Math.cbrt(rng(i+3)),p=themes[theme];let x,y,z,color=p[i%2];if(theme==='Cyberpunk'){const bx=Math.floor(rng(i+7)*6)-2.5,by=Math.floor(rng(i+9)*6)-2.5;x=bx*.13+(rng(i+11)-.5)*.1;y=by*.13+(rng(i+12)-.5)*.1;z=rng(i+6)*(.2+.7*rng(Math.floor(bx+5)*13+Math.floor(by+5)));}else if(theme==='Galaxy'){x=Math.cos(a)*rad*.55;y=Math.sin(a)*rad*.55;z=.34+Math.sin(rad*8+a)*.1+b*.08;}else{const trunk=i%9===0;if(trunk){x=(rng(i+4)-.5)*.09;y=(rng(i+5)-.5)*.09;z=rng(i+6)*.52;color=p[2]}else{let w=theme==='Winter'?(.43*(1-rad*.65)):.43;x=Math.cos(a)*Math.sqrt(1-b*b)*rad*w;y=Math.sin(a)*Math.sqrt(1-b*b)*rad*w;z=.55+b*rad*.30;if(theme==='Island'){x+=Math.sin(a)*.07;z=.55+b*rad*.12}}}voxels.push({x,y,z,r,c,color});}draw()}
function shade(hex,f){return '#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('')}
function poly(points,fill){ctx.fillStyle=fill;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
function flat(context,size,ink){const n=matrix.length,m=n+8,step=Math.floor(size/m),off=Math.floor((size-step*m)/2)+4*step;context.fillStyle='#fff';context.fillRect(0,0,size,size);context.fillStyle=ink;matrix.forEach((row,r)=>row.forEach((v,c)=>{if(v)context.fillRect(off+c*step,off+r*step,step,step)}))}
function drawLegacy(){const W=canvas.width,n=matrix.length;if(!n)return;if(progress>.999){flat(ctx,W,$('ink').value);return}ctx.fillStyle='#fff';ctx.fillRect(0,0,W,W);const t=progress*progress*(3-2*progress),s=W*.72,center=W/2;const project=(x,y,z)=>[center+s*((x-y)*.707),W*.70+s*((x+y)*.38-z*.83)];poly([project(-.5,-.5,0),project(.5,-.5,0),project(.5,.5,0),project(-.5,.5,0)],'#e5e4df');const ordered=voxels.slice().sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z));for(const v of ordered){const [px,py]=project(v.x,v.y,v.z),q=W/(n+8),fx=center+(v.c-(n-1)/2)*q,fy=center+(v.r-(n-1)/2)*q,x=px+(fx-px)*t,y=py+(fy-py)*t,d=(1-t)*Math.max(4,24/Math.sqrt(n/21))+t*q/2;const h=d*(1-t)*.65,c=v.color;if(t>.85){ctx.fillStyle=$('ink').value;ctx.fillRect(x-d,y-d,d*2,d*2)}else{poly([[x-d,y],[x,y-h],[x+d,y],[x,y+h]],c);poly([[x-d,y],[x,y+h],[x,y+h+d],[x-d,y+d]],shade(c,.78));poly([[x,y+h],[x+d,y],[x+d,y+d],[x,y+h+d]],shade(c,.62));}}}
let previousFrame=0;function animate(now=performance.now()){const dt=previousFrame?Math.min(100,Math.max(0,now-previousFrame)):16;previousFrame=now;progress+=Math.sign(target-progress)*Math.min(dt/1100,Math.abs(target-progress));draw();if(progress!==target)raf=requestAnimationFrame(animate);else{raf=0;previousFrame=0}}
function toggle(){if(recording||!matrix.length)return;target=target===1?0:1;$('morph').textContent=target?'Transform to artwork':'Transform to QR code';if(!raf){previousFrame=0;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){progress=target;draw()}else raf=requestAnimationFrame(animate)}}
function save(blob,name){if(!blob)throw Error('Export failed');const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function safeInk(){const h=$('ink').value;const rgb=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return (1.05/(.05+.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]))>=7?h:'#192c25'}
async function exportFile(type){if(!matrix.length||recording)return;const ink=safeInk();if(ink!==$('ink').value){$('ink').value=ink;draw();$('status').textContent='Foreground darkened to improve contrast.'}const size=Number($('resolution').value),n=matrix.length;const name='voxelqr-'+theme.toLowerCase();if(type==='svg'){let d='';matrix.forEach((row,r)=>row.forEach((v,c)=>{if(v)d+='M'+(c+4)+' '+(r+4)+'h1v1h-1z'}));save(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><path fill="white" d="M0 0h'+(n+8)+'v'+(n+8)+'H0z"/><path fill="'+ink+'" d="'+d+'"/></svg>'],{type:'image/svg+xml'}),name+'.svg');return}if(type==='webm'){if(!canvas.captureStream||!window.MediaRecorder||!MediaRecorder.isTypeSupported('video/webm'))throw Error('WebM recording is not supported by this browser.');recording=true;const stream=canvas.captureStream(30);try{if(raf)cancelAnimationFrame(raf);raf=0;progress=target=0;previousFrame=0;draw();const rec=new MediaRecorder(stream,{mimeType:'video/webm'}),chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};const done=new Promise((resolve,reject)=>{rec.onstop=resolve;rec.onerror=reject});rec.start();await new Promise(r=>setTimeout(r,500));target=1;animate();await new Promise(r=>setTimeout(r,2500));rec.stop();await done;save(new Blob(chunks,{type:'video/webm'}),name+'.webm')}finally{stream.getTracks().forEach(t=>t.stop());recording=false;$('morph').textContent='Transform to artwork'}return}const out=document.createElement('canvas');out.width=out.height=type==='art'?canvas.width:size;const c=out.getContext('2d');if(type==='art'){const old=progress;progress=0;draw();c.drawImage(canvas,0,0);progress=old;draw()}else flat(c,size,ink);const mime=type==='jpg'?'image/jpeg':'image/png';out.toBlob(b=>{if(b)save(b,name+'.'+(type==='jpg'?'jpg':'png'));else $('status').textContent='Export failed.'},mime,.98)}
for(const key of Object.keys(themes)){const b=document.createElement('button');b.textContent=key;b.setAttribute('aria-pressed',String(key===theme));b.onclick=()=>{if(recording)return;theme=key;for(const el of $('themes').children)el.setAttribute('aria-pressed',String(el===b));build()};$('themes').append(b)}
$('form').onsubmit=e=>{e.preventDefault();if(!recording)generate()};$('morph').onclick=canvas.onclick=toggle;$('ink').onchange=()=>{$('ink').value=safeInk();draw()};document.querySelectorAll('[data-export]').forEach(b=>b.onclick=()=>exportFile(b.dataset.export).catch(e=>$('status').textContent=e.message));if(typeof qrcode==='function')generate();else $('status').textContent='QR library could not load. Check your internet connection and reload.';

function draw(){
 const W=canvas.width,n=matrix.length;if(!n)return;
 if(progress>.999){flat(ctx,W,$('ink').value);return}
 const t=progress*progress*(3-2*progress),S=W*.66, pal=themes[theme];
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,W);
 const P=(x,y,z)=>[W/2+(x-y)*S*.78,W*.67+(x+y)*S*.40-z*S*.9];
 const mix=(a,b)=>a+(b-a)*t;
 const items=[];
 function cube(x,y,z,d,h,color,alpha=1){items.push({x,y,z,d,h,color,alpha})}
 function render(v){const {x,y,z,d,h,color,alpha}=v;ctx.globalAlpha=alpha;const a=P(x-d/2,y-d/2,z+h),b=P(x+d/2,y-d/2,z+h),c=P(x+d/2,y+d/2,z+h),e=P(x-d/2,y+d/2,z+h),bl=P(x+d/2,y-d/2,z),cl=P(x+d/2,y+d/2,z),el=P(x-d/2,y+d/2,z);poly([e,c,cl,el],shade(color,.68));poly([b,c,cl,bl],shade(color,.83));poly([a,b,c,e],color);ctx.globalAlpha=1}
 const base=1-t;
 if(base>.01){
 ctx.globalAlpha=base;const A=P(-.54,-.54,0),B=P(.54,-.54,0),C=P(.54,.54,0),D=P(-.54,.54,0);
 poly([B,C,P(.54,.54,-.045),P(.54,-.54,-.045)],'#a8a49a');poly([D,C,P(.54,.54,-.045),P(-.54,.54,-.045)],'#bab5aa');poly([A,B,C,D],'#e4e1db');ctx.globalAlpha=1;
 for(let i=0;i<19;i++)for(let j=0;j<19;j++){const x=(i-9)*.055,y=(j-9)*.055;const a=rng(i*19+j+6000);cube(x,y,0,.054,.005,['#e5e2db','#d1cec8','#efede8'][Math.floor(a*3)],base);if(a>.83 && (Math.abs(x)>.34||Math.abs(y)>.34))cube(x,y,.006,.015,.025+a*.035,theme==='Autumn'?'#b89a48':'#718e43',base);if(a<.12)cube(x,y,.007,.018,.006,pal[0],base)}
 if(!['Cyberpunk','Galaxy'].includes(theme)){
 for(let z=0;z<.55;z+=.035)cube(.013*Math.sin(z*12),0,z,.078-z*.065,.038,pal[2],base);
 for(let j=0;j<5;j++){const a=j*2.4;for(let k=0;k<9;k++){const u=k/9;cube(Math.cos(a)*u*.25,Math.sin(a)*u*.25,.31+u*.22,.048-u*.022,.045,pal[2],base)}}
 }
 }
 const tree=!['Cyberpunk','Galaxy'].includes(theme);
 const count=Math.max(1,voxels.length);
 if(tree&&base>.01){for(let i=0;i<1050;i++){const a=rng(i+811)*6.283,b=rng(i+1800)*2-1,r=Math.cbrt(rng(i+2600));const lobe=i%5,ang=lobe*2.4;const x=Math.cos(ang)*.13+Math.cos(a)*Math.sqrt(1-b*b)*r*.25,y=Math.sin(ang)*.13+Math.sin(a)*Math.sqrt(1-b*b)*r*.25,z=.56+b*r*.17+(lobe===0?.10:0);const d=.026+rng(i+4000)*.018;cube(x,y,z,d,d,pal[i%2],base)}}
 items.sort((a,b)=>(a.x+a.y+a.z*.35)-(b.x+b.y+b.z*.35));for(const v of items)render(v);
 const q=W/(n+8);
 const order=voxels.slice().sort((a,b)=>(a.x+a.y+a.z*.35)-(b.x+b.y+b.z*.35));
 for(let i=0;i<count;i++){const v=order[i],p=P(v.x,v.y,v.z),fx=W/2+(v.c-(n-1)/2)*q,fy=W/2+(v.r-(n-1)/2)*q;
 const x=mix(p[0],fx),y=mix(p[1],fy),d=mix(Math.max(3,W*.010),q/2),h=d*(1-t)*.54;
 if(t>.76){ctx.fillStyle=t>.94?$('ink').value:v.color;ctx.fillRect(x-d,y-d,d*2,d*2)}else{poly([[x-d,y],[x,y-h],[x+d,y],[x,y+h]],v.color);poly([[x-d,y],[x,y+h],[x,y+h+d],[x-d,y+d]],shade(v.color,.73));poly([[x,y+h],[x+d,y],[x+d,y+d],[x,y+h+d]],shade(v.color,.88))}
 }
}

const palettes=[['Pink','#d979a2','#f0b2cb'],['Purple','#8154b0','#b397db'],['Red','#bc4848','#e1766e'],['Gold','#bd812e','#e7b552'],['Blue','#437bb2','#8bb7e0'],['Silver','#9daeb8','#dce5eb']];
const leafBox=$('leaf-colors');
if(leafBox)for(const [name,a,b] of palettes){const button=document.createElement('button');button.type='button';button.style.background=a;button.title=name;button.setAttribute('aria-label',name+' leaves');button.setAttribute('aria-pressed','false');button.onclick=()=>{if(recording)return;themes[theme][0]=a;themes[theme][1]=b;for(const el of leafBox.children)el.setAttribute('aria-pressed',String(el===button));build()};leafBox.append(button)}

function validateQR(){if(!matrix.length)return;if(typeof jsQR!=='function'){$('status').textContent='QR decoder unavailable. Test with your phone camera.';return}const c=document.createElement('canvas');c.width=c.height=768;const context=c.getContext('2d',{willReadFrequently:true});flat(context,768,safeInk());const img=context.getImageData(0,0,768,768);const result=jsQR(img.data,768,768,{inversionAttempts:'dontInvert'});$('status').textContent=result&&result.data===encodedURL?'QR validation passed: decoded URL matches.':'QR validation failed. Try a shorter URL or darker colour.'}
$('validate-qr')?.addEventListener('click',validateQR);
