import { test, expect } from "@playwright/test";
test("XPATH demo with playwright", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  // 1. Absolute XPath (Full XPath) - Not recomended
  const logo = page.locator("//html/body/div[4]/div[1]/div[1]/div[1]/a/img");
  await expect(logo).toBeVisible(); // Expect the logo to be visible

  // 2. Relative XPath (Partial XPath) // with Single attribute
  // Syntax - //tagname[@attribute=value]
  const relativeLogo = page.locator('//img[@alt="Tricentis Demo Web Shop"]');
  await expect(relativeLogo).toBeVisible(); // Expect the logo to be visible
  // 3. XPath with contains(), for dynamic element those element keep change
  let products = page.locator('//h2/a[contains(@href,"computer")]');
  const productsCount = await products.count();
  console.log("Number of products:", productsCount);
  expect(productsCount).toBeGreaterThan(0);
  //   console.log(await products.textContent());
  console.log(await products.nth(1).textContent()); //Build your own computer[this is for single element]
  console.log(await products.allTextContents()); //Build your own computer[for group of element]
  //await products.click();  // Error: strict mode violation //trying to performn single action on group of elements
  await products.nth(1).click();
  await page.goBack();
  // 4. XPath with starts-with() this also for dynamic element means those element keep changeing
  let buildingProducts = page.locator('//h2/a[starts-with(@href,"/build")]');
  const Count = await buildingProducts.count();
  expect(Count).toBeGreaterThan(0);
  expect(Count).toBe(3); // if you know exact count
  //   5. XPath with text()

  let registerLink = page.locator('//a[text()="Register"]');
  await expect(registerLink).toBeVisible();
  // 6. XPath with last()

  /* 

//div[@class="column my-account"]//li[2]
//div[@class="column my-account"]//li[last()]
*/
  // const wishlist=page.locator("//div[@class='column my-account']//li").last()
  const wishlist = await page
    .locator('//div[@class="column my-account"]//li[last()]')
    .textContent();
  expect(wishlist).toBe("Wishlist");
  //         7. XPath with position()

  const addressesText = await page
    .locator('//div[@class="column my-account"]//li[position()=3]')
    .textContent(); //single element return textcontent()
  expect(addressesText).toBe("Addresses");
  const twittertext = await page
    .locator('//div[@class="column follow-us"]//li[position()=2]')
    .textContent();
  expect(twittertext).toBe("Twitter");
  await page.close();
});
