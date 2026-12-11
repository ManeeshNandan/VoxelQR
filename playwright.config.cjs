const {defineConfig,devices}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',testMatch:'browser.spec.cjs',timeout:90000,retries:1,workers:1,projects:[
{name:'chromium',use:{browserName:'chromium',launchOptions:{args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}}},
{name:'firefox',grepInvert:/WebGL artwork and GLB integrity|supported video formats decode/,use:{browserName:'firefox'}},
{name:'webkit-mobile',grepInvert:/WebGL artwork and GLB integrity|supported video formats decode/,use:{...devices['iPhone 13'],browserName:'webkit'}}
],webServer:{command:'python3 -m http.server 8000 --bind 127.0.0.1',url:'http://127.0.0.1:8000',reuseExistingServer:false}});
