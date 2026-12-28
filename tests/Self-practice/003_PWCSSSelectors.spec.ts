/* 

CSS (Cascading Style Sheets) 
===========================================

A web page is built using:
  HTML (Structure)
  CSS (Styling)
  JavaScript (Behavior)

Types of CSS Locators
-------------------------------------------
1) Absolute CSS Locator  (Not commonly used)
2) Relative CSS Locator  (Most commonly used)


Absolute CSS (Never prefer):
html > body > div:nth-of-type(4) > div > div > div:nth-of-type(3) > form > input[id="small-searchterms"]


Common CSS Selector Patterns
-------------------------------------------

tag with id
   tag#id    OR    #id

tag with class
   tag.class   OR   .class

tag with attribute
   tag[attribute=value]   OR   [attribute=value]

tag with class + attribute
   tag.class[attribute=value]   OR   .class[attribute=value]

In Playwright Syntax:
page.locator("css_selector")

Some more Advanced CSS:
---------
Contains    *
Starts-with ^
Ends with  $
Child Selector (parent > child)
Descendant Selector (parent child)

*/
import { test, expect } from "@playwright/test";

test.describe("user login feature", () => {
  const URL = "https://demowebshop.tricentis.com/";

  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });
  test.afterEach(async ({ page }) => {
    await page.close();
  });
  test("CSS locators with ID", async ({ page }) => {
    //   await page.goto(URL);
    const search_Box_Id = page.locator("input#small-searchterms");
    search_Box_Id.fill("$25 Virtual Gift Card");
    await page.locator('input[value="Search"]').click(); // clicking on search button used tag
    await expect(page.locator('h2[class="product-title"]>a')).toHaveText(
      "$25 Virtual Gift Card",
    );
    //   await page.close();
  });

  test("CSS with Class", async ({ page }) => {
    //   await page.goto(URL);
    const searchBox_with_class = page.locator(".search-box-text");
    searchBox_with_class.fill("$25 Virtual Gift Card");
    await page.locator('input[value="Search"]').click(); // clicking on search button used tag
    await page.waitForTimeout(5000);
    await expect(page.locator('h2[class="product-title"] >a')).toHaveText(
      "$25 Virtual Gift Card",
    );
    //   await page.close();
  });
  test("CSS with attribute", async ({ page }) => {
    //   await page.goto(URL);
    const searchBox_with_attribute = page.locator('[value="Search store"]');
    // or single attribute [name="q"] or multiple attribute[name="q"][value="Search store"] use any one
    searchBox_with_attribute.fill("$25 Virtual Gift Card");
    await page.locator('input[value="Search"]').click(); // clicking on search button used tag
    await page.waitForTimeout(5000);
    await expect(page.locator('h2[class="product-title"] >a')).toHaveText(
      "$25 Virtual Gift Card",
    );
    //   await page.close();
  });
  test("CSS with class+attribute", async ({ page }) => {
    //   await page.goto(URL);
    const searchBox = page.locator('.search-box-text[name="q"]');
    // or single attribute [name="q"] or multiple attribute[name="q"][value="Search store"] use any one
    searchBox.fill("$25 Virtual Gift Card");
    await page.locator('input[value="Search"]').click(); // clicking on search button used tag
    await page.waitForTimeout(5000);
    await expect(page.locator('h2[class="product-title"] >a')).toHaveText(
      "$25 Virtual Gift Card",
    );
    //   await page.close();
  });
});
