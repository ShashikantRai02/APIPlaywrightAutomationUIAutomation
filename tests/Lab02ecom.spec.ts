import { test, expect } from "@playwright/test";
test("Ecom", async ({ page }) => {
  await page.goto("https://www.bstackdemo.com/");
  await page.waitForTimeout(6000);
  //await expect(page.getByText("Order by")).toBeVisible();
  // Locate the "Order by" dropdown using CSS selector and select "Lowest to highest"

  const orderByDropdown = page.locator("div.sort>select");
  await expect(orderByDropdown).toBeVisible(); //Assert dropdown is visible
  await expect(orderByDropdown).toBeEnabled(); // Assert dropdown is enabled
  await orderByDropdown.selectOption({ label: "Lowest to highest" });
  //   Get all product price and name elements using CSS
  const priceElements = page.locator("div.val");
  const nameElements = page.locator("p.shelf-item__title");
  const prices = await priceElements.allInnerTexts();
  const names = await nameElements.allInnerTexts();
  expect(prices.length).toBe(names.length); // Assert that prices and names count are equal
  console.log("Printing product names along with their prices.......");
  for (let i = 0; i < names.length; i++) {
    console.log(`${names[i]}:${prices[i]}`);
  }
  console.log(`Lowest price product:${names[0]}:${prices[0]}`);
  console.log(
    `Highest price product:${names[names.length - 1]}:${prices[prices.length - 1]}`,
  );

  //await page.pause();
});
