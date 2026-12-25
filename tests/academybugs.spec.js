const {test,expect}=require('@playwright/test');
async function open(page,route){
 await page.goto('https://academybugs.com/'+route,{waitUntil:'domcontentloaded'});
 const cookie=page.getByText('Functional only',{exact:true}).first();
 if(await cookie.isVisible())await cookie.click();
}
test('UI-01 • DNK Yellow Shoes',async({page})=>{
 await open(page,'find-bugs/');
 await page.getByRole('link',{name:'DNK Yellow Shoes',exact:true}).first().click();
 await expect(page.locator('h1').first()).toHaveText('DNK Yellow Shoes');
 await expect(page.locator('input[id^=ec_quantity]').first()).toBeVisible();
 await page.screenshot({path:'evidence/shoes-'+test.info().project.name+'.png'});
});
test('UI-02 • Blue Tshirt',async({page})=>{
 await open(page,'store/blue-tshirt/');
 await page.getByRole('button',{name:'ADD TO CART',exact:true}).first().click();
 await expect(page).toHaveURL(/my-cart/);
 await expect(page.getByRole('link',{name:'Blue Tshirt',exact:true}).first()).toBeVisible();
 await page.screenshot({path:'evidence/cart-'+test.info().project.name+'.png'});
});

