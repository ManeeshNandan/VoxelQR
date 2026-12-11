const test=require('node:test'),assert=require('node:assert/strict'),{encode}=require('../payload.js');
test('URL normalization',()=>assert.equal(encode('url','https://example.com'),'https://example.com/'));
test('reject unsafe protocol',()=>assert.throws(()=>encode('url','javascript:alert(1)')));
test('text and unicode',()=>assert.equal(encode('text','こんにちは'),'こんにちは'));
test('email and phone',()=>{assert.equal(encode('email','a@example.com'),'mailto:a@example.com');assert.equal(encode('phone','+91 123-456'),'tel:+91123456')});
test('wifi escaping',()=>assert.equal(encode('wifi','a;b',{password:'x:y'}),'WIFI:T:WPA;S:a\\;b;P:x\\:y;H:false;;'));
test('open wifi',()=>assert.equal(encode('wifi','Guest',{security:'nopass'}),'WIFI:T:nopass;S:Guest;P:;H:false;;'));
test('invalid input',()=>{assert.throws(()=>encode('wifi','Guest'));assert.throws(()=>encode('email','bad'));assert.throws(()=>encode('text',' '))});
