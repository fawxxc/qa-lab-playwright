const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:43114/v2/pet';
test('API-01 • CRUD та читання у Swagger UI',async({request,page})=>{
 const data={id:14019,name:'Mriia-14',photoUrls:[],status:'available'};
 const url=base+'/'+data.id;
 const created=await request.post(base,{data});
 expect(created.status()).toBe(200);
 try{
 const read=await request.get(url);
 expect(read.status()).toBe(200);
 expect(await read.json()).toEqual(data);
 data.status='pending';
 const changed=await request.put(base,{data});
 expect(changed.status()).toBe(200);
 await page.goto('http://127.0.0.1:43114/');
 const block=page.locator('#operations-pet-getPet');
 await block.locator('.opblock-summary').click();
 await block.locator('.try-out__btn').click();
 await block.locator('input[type=text]').first().fill(String(data.id));
 await block.locator('button.execute').click();
 const response=block.locator('.live-responses-table');
 await expect(response).toContainText('pending');
 const actual=JSON.parse(await response.locator('.response-col_description pre').first().innerText());
 expect(actual).toEqual(data);
 console.log('Swagger UI:',actual);
 await response.screenshot({path:'evidence/sync.png'});
 }finally{
 const removed=await request.delete(url);
 expect(removed.status()).toBe(200);
 }
 expect((await request.get(url)).status()).toBe(404);
});
