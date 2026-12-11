// Compare CDN assets against their pinned npm distributions. No credentials or user data.
const fs=require('node:fs/promises');
const crypto=require('node:crypto');
const assets=[
 ['https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js','node_modules/qrcode-generator/qrcode.js',false],
 ['https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js','node_modules/three/build/three.min.js',false],
 ['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','node_modules/jsqr/dist/jsQR.js',false]
];
(async()=>{const html=await fs.readFile('index.html','utf8');const tags=[...html.matchAll(/<script\b[^>]*\bsrc="(https:\/\/[^\"]+)"[^>]*>/g)];if(tags.length!==assets.length)throw Error('Unexpected external script count');for(const [url,path,minified] of assets){
 const actualUrl=minified?url.replace('qrcode.min.js','qrcode.js'):url;
 const res=await fetch(actualUrl,{signal:AbortSignal.timeout(30000)});if(!res.ok)throw Error(actualUrl+' HTTP '+res.status);
 const remote=Buffer.from(await res.arrayBuffer()),local=await fs.readFile(path);
 if(!remote.equals(local))throw Error('Dependency byte mismatch: '+actualUrl);
 const digest='sha384-'+crypto.createHash('sha384').update(local).digest('base64');const matching=tags.filter(t=>t[1]===actualUrl);if(matching.length!==1||!matching[0][0].includes('integrity="'+digest+'"')||!matching[0][0].includes('crossorigin="anonymous"'))throw Error('Missing or incorrect browser SRI: '+actualUrl);console.log(actualUrl+' '+digest+' (browser SRI verified)');
}})().catch(e=>{console.error(e.message);process.exitCode=1});
