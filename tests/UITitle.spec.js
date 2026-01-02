/*const{test, expect} = require('@playwright/test');
const{LoginPage} = require('../pageobjects/LoginPage');
const { DashboardPage } = require('../pageobjects/DashBoardPage');

test('title and Url', async({page}) =>{
    const lp = new LoginPage(page);
    await lp.goTo();
    await expect(page).toHaveTitle("Let's Shop");

    await lp.validLogin('mmounikared6@gmail.com', 'Sairam@123');

    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');

    // add to cart
    const dbp = new DashboardPage(page);

    await dbp.searchProductAddCart("ZARA COAT 3");

    await dbp.navigateToCart();

    await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();

    //checkout
    await page.locator("text = Checkout").click();

    await page.locator("input[placeholder='Select Country']").pressSequentially("Ind", {delay:200});
    const drpdown = await page.locator(".ta-results");
    await drpdown.waitFor();
    const opcount = await page.locator("button").count();
    console.log(opcount);
});*/