const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',workers:1,timeout:60000,
expect:{timeout:12000},reporter:[['list'],['html',{open:'never'}],['json',{outputFile:'results.json'}]],
use:{channel:process.env.CI?undefined:'chrome',viewport:{width:1320,height:820},screenshot:'only-on-failure'},
projects:[{name:'chromium',use:{browserName:'chromium'}}],
webServer:{command:'node server.js',url:'http://127.0.0.1:43114/spec',reuseExistingServer:false}});
