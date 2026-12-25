const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',testMatch:'**/academybugs.spec.js',workers:2,timeout:60000,
expect:{timeout:14000},reporter:[['list'],['html',{open:'never',outputFolder:'ui-report'}],['json',{outputFile:'ui-results.json'}]],
use:{viewport:{width:1320,height:820},screenshot:'only-on-failure'},
projects:[{name:'chromium',use:{browserName:'chromium',channel:process.env.CI?undefined:'chrome'}},
{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}]});
