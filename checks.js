const {chromium}=require('playwright'),fs=require('fs'),url=require('url'),path=require('path');
process.env.LOCAL_PORT='43115';const server=require('./server');
(async()=>{const browser=await chromium.launch({channel:'chrome'});try{
const page=await browser.newPage({viewport:{width:1150,height:740}});page.setDefaultTimeout(6500);
for(const [file,shot] of [['playwright-report/index.html','report'],['board.html','board']]){
if(fs.existsSync(file)){await page.goto(url.pathToFileURL(path.resolve(file)).href);await page.waitForTimeout(1000);await page.screenshot({path:'evidence/'+shot+'.png',fullPage:true})}}
const responses=[];
const pet={id:14001,name:'Mriia-14',photoUrls:[],status:'available'};
for(const [index,[op,body]] of [['createPet',pet],['getPet',14001],['updatePet',{...pet,status:'pending'}],['getPet',14001],['removePet',14001],['getPet',14001],['createPet',{id:14002,photoUrls:[]}],['createPet',{...pet,id:14003,photoUrls:['@@@!!!']}],['byStatus','sold']].entries()){
 await page.goto('http://127.0.0.1:43115/');
 if(index===0){await page.locator('.opblock').first().waitFor();await page.screenshot({path:'evidence/swagger.png'})}
 const block=page.locator('#operations-pet-'+op);
 await block.locator('.opblock-summary').click();await block.locator('.try-out__btn').click();
 if(typeof body==='object')await block.locator('textarea').first().fill(JSON.stringify(body));
 else if(op==='byStatus')await block.locator('select').first().selectOption('sold');
 else await block.locator('input[type=text]').first().fill(String(body));
 await block.locator('button.execute').click();
 const table=block.locator('.live-responses-table');await table.waitFor();
 const code=(await table.locator('tbody td.response-col_status').first().innerText()).trim().split(/\s/)[0];
 const answer=await table.locator('.response-col_description pre').first().innerText();
 console.log(index,op,code,answer.slice(0,42));responses.push({op,body,code,answer});
 await table.screenshot({path:'evidence/q'+index+'.png'});
}
const r=await page.request.get('http://127.0.0.1:43115/v2/pet/test');responses.push({op:'getPet',body:'test',code:r.status(),answer:await r.text()});
fs.writeFileSync('swagger-results.json',JSON.stringify(responses,null,2));
}finally{await browser.close();server.close()}})()


