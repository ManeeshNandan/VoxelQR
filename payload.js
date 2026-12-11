(function(root){
'use strict';
function escapeWifi(s){return String(s).replace(/[\\;,:"]/g,'\\$&')}
function encode(type,value,options={}){
 const v=String(value||'').trim();if(!v)throw Error('Enter content first.');
 if(type==='url'){const u=new URL(v);if(!['http:','https:'].includes(u.protocol))throw Error('Use HTTP or HTTPS.');return u.href}
 if(type==='text')return v;
 if(type==='email'){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))throw Error('Enter a valid email address.');return 'mailto:'+v}
 if(type==='phone'){if(!/^\+?[\d ()-]{3,25}$/.test(v))throw Error('Enter a valid phone number.');return 'tel:'+v.replace(/[ ()-]/g,'')}
 if(type==='wifi'){const security=options.security||'WPA';if(!['WPA','WEP','nopass'].includes(security))throw Error('Invalid Wi-Fi security.');if(security!=='nopass'&&!options.password)throw Error('Enter the Wi-Fi password.');return 'WIFI:T:'+security+';S:'+escapeWifi(v)+';P:'+escapeWifi(security==='nopass'?'':options.password)+';H:'+(options.hidden?'true':'false')+';;'}
 throw Error('Unsupported content type.');
}
const api={encode,escapeWifi};if(typeof module==='object'&&module.exports)module.exports=api;else root.VoxelPayload=api;
})(typeof globalThis!=='undefined'?globalThis:this);
