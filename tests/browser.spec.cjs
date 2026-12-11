const { test, expect } = require('@playwright/test');
const fs=require('node:fs/promises');
const {execFileSync}=require('node:child_process');
test.use({ acceptDownloads:true, reducedMotion:'reduce' });
test('generate, transform, decode and download QR',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 await page.locator('#url').fill('https://example.org/voxel');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await page.locator('#morph').click();
 await page.locator('#validate-qr').click();
 await expect(page.locator('#status')).toContainText('validation passed');
 for(const format of ['png','jpg','svg']){
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-export="'+format+'"]').click()]);
  expect(download.suggestedFilename()).toMatch(new RegExp('\\.'+format+'$'));
  expect(await download.failure()).toBeNull();
  const data=await fs.readFile(await download.path());
  if(format==='png')expect(data.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
  if(format==='jpg')expect(data.subarray(0,2).toString('hex')).toBe('ffd8');
  if(format==='svg')expect(data.toString()).toContain('<svg');
  const decoded=await page.evaluate(async({base64,format})=>{const img=new Image();img.src='data:image/'+(format==='svg'?'svg+xml':format==='jpg'?'jpeg':'png')+';base64,'+base64;await img.decode();const c=document.createElement('canvas');c.width=c.height=768;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,768,768);x.drawImage(img,0,0,768,768);return jsQR(x.getImageData(0,0,768,768).data,768,768)?.data},{base64:data.toString('base64'),format});
  expect(decoded).toBe('https://example.org/voxel');
 }
});
test('Unicode text and invalid URL',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await page.locator('#content-type').selectOption('text');
 await page.locator('#url').fill('こんにちは മലയാളം');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await page.locator('#validate-qr').click();
 await expect(page.locator('#status')).toContainText('validation passed');
 await page.locator('#content-type').selectOption('url');
 await page.locator('#url').fill('ftp://example.org');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await expect(page.locator('#status')).toContainText('Unable to generate');
});
test('mobile layout and preview',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:8000/');
 await page.locator('#fullscreen').click();
 await expect(page.locator('#preview-panel')).toHaveClass(/expanded/);
 await page.keyboard.press('Escape');
 await expect(page.locator('#preview-panel')).not.toHaveClass(/expanded/);
 await page.locator('#dark-toggle').click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('GIF file signature and trailer',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 const [download]=await Promise.all([page.waitForEvent('download',{timeout:60000}),page.locator('#gif-export').click()]);
 const data=await fs.readFile(await download.path());
 expect(data.subarray(0,6).toString()).toBe('GIF89a');
 expect(data.readUInt16LE(6)).toBe(320);
 expect(data.readUInt16LE(8)).toBe(320);
 expect(data.at(-1)).toBe(59);
 execFileSync('ffmpeg',['-v','error','-xerror','-i',await download.path(),'-f','null','-']);
});

test('WebGL artwork and GLB integrity',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 expect(await page.evaluate(()=>typeof window.voxelModel)).toBe('function');
 for(const format of ['art','transparent']){
 const [d]=await Promise.all([page.waitForEvent('download'),page.locator('[data-export="'+format+'"]').click()]);
 const b=await fs.readFile(await d.path());
 expect(b.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
 expect(b.readUInt32BE(16)).toBe(1024);expect(b.readUInt32BE(20)).toBe(1024);
 if(format==='transparent'){const alpha=await page.evaluate(async base64=>{const i=new Image();i.src='data:image/png;base64,'+base64;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);return x.getImageData(0,0,1,1).data[3]},b.toString('base64'));expect(alpha).toBe(0)}
 }
 const [d]=await Promise.all([page.waitForEvent('download'),page.locator('#glb-export').click()]);
 const b=await fs.readFile(await d.path());expect(b.toString('ascii',0,4)).toBe('glTF');expect(b.readUInt32LE(4)).toBe(2);expect(b.readUInt32LE(8)).toBe(b.length);
 const len=b.readUInt32LE(12);expect(b.readUInt32LE(16)).toBe(0x4e4f534a);const j=JSON.parse(b.toString('utf8',20,20+len));expect(j.asset.version).toBe('2.0');expect(j.accessors[0].count).toBeGreaterThan(0);expect(b.readUInt32LE(20+len)).toBe(j.buffers[0].byteLength);expect(b.readUInt32LE(24+len)).toBe(0x004e4942);
 for(const v of j.bufferViews)expect(v.byteOffset+v.byteLength).toBeLessThanOrEqual(j.buffers[0].byteLength);
});
test('supported video formats decode',async({page})=>{
 test.setTimeout(90000);
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 for(const format of ['webm','mp4']){
 const supported=await page.evaluate(f=>!!HTMLCanvasElement.prototype.captureStream&&!!window.MediaRecorder&&MediaRecorder.isTypeSupported('video/'+f),format);
 if(!supported){await page.locator('[data-export="'+format+'"]').click();await expect(page.locator('#status')).toContainText('not supported');continue}
 const [d]=await Promise.all([page.waitForEvent('download',{timeout:30000}),page.locator('[data-export="'+format+'"]').click()]);
 const path=await d.path();const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',path],{encoding:'utf8'}));
 expect(info.streams.some(s=>s.codec_type==='video')).toBe(true);
 execFileSync('ffmpeg',['-v','error','-xerror','-i',path,'-f','null','-']);
 }
});

test('private text cannot be shared as a URL after changing content type',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await page.locator('#content-type').selectOption('text');
 await page.locator('#url').fill('https://example.org/private');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await page.locator('#content-type').selectOption('url');
 await page.locator('#share-design').click();
 await expect(page.locator('#status')).toContainText('Sharing is restricted');
});
test('untrusted design fragments do not navigate or execute',async({page})=>{
 const fragment=new URLSearchParams({design:JSON.stringify({theme:'Sakura',url:'javascript:alert(1)'})}).toString();
 await page.goto('http://127.0.0.1:8000/#'+fragment);
 await expect(page.locator('#status')).toContainText('Invalid design link');
 expect(await page.locator('#url').inputValue()).toBe('https://example.com');
});
