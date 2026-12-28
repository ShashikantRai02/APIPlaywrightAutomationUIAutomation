import { test, expect } from "@playwright/test";
test("Comparing methods", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  let products = page.locator(".product-title");
  // allInnerText() Vs allTextContent()
  let productsNames = await products.allInnerTexts();
  // Preferable to use allInnerTexts() over allTextContents() because it trims the text and removes extra spaces and new lines.
  console.log("Product names captured by allInnerTexts():", productsNames);
  let ProductNames = await products.allTextContents();
  console.log("Product names after trimmed:", ProductNames);
  let productsnamestrims = ProductNames.map((text) => text?.trim());
  console.log("Product name after trimmed:", productsnamestrims);
  // all() - converts Locator----> Locator[]
  //Returns array of locators
  //Returns array of locators
  // (Stores locators of products)/Converts Locator to array of locators (for iteration)

  // Normal - without all()
  //normal Approach  1
  products = page.locator(".product-title");
  console.log(await products.nth(1).innerText());
  console.log(await products.nth(2).innerText());
  console.log(await products.nth(3).innerText());
  //   Using all()- it is return of array of locators
  //Approach 2
  let productLocators = await products.all();
  console.log(await productLocators[0].innerText());
  console.log(await productLocators[1].innerText());
  console.log(await productLocators[2].innerText());
  //   looping statement
  for (let prodlocator of productLocators) {
    console.log(await prodlocator.innerText());
  }
});
