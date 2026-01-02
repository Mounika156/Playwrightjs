/*const{test, expect} =require('@playwright/test');
const{LoginPage}= require('../pageobjects/LoginPage');
const{DashboardPage} = require('../pageobjects/DashBoardPage');
const{OrderHistoryPage}=require('../pageobjects/OrderHistoryPage');

test('add to cart and orderhistory', async({page}) =>{
    const lp = new LoginPage(page);
    await lp.goTo();

    await lp.validLogin('mounikared6@gmail.com', 'Sairam@123');

    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');

    // add to cart
    const dbp = new DashboardPage(page);

    await dbp.searchProductAddCart("ZARA COAT 3");

    await dbp.navigateToCart();

    //await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();

    //checkout
    await page.locator("text = Checkout").click();

    await page.locator("input[placeholder='Select Country']").pressSequentially("Ind", {delay:200});
    const drpdown = await page.locator(".ta-results");
    await drpdown.waitFor();
    const opcount = await page.locator("button").count();
    console.log(opcount);

    for(let i=0;i<opcount;i++){
        const text = await drpdown.locator("button").nth(i).textContent();
        if (text == " India"){
            await drpdown.locator("button").nth(i).click();
            break;
        } 
    }

    await page.locator(".btnn.action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("label[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    //checking orderid in history page
    const rows = await page.locator("tbody tr");
    for(let i=0; i<await rows.count();i++){
        const roworderid =await rows.nth(i).locator("th").textContent();
        console.log(roworderid);
        if(orderId.includes(roworderid)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const email  = await page.locator(".text").first().textContent();
    console.log(email);


 



});*/

