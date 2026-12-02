import { test, expect } from "@playwright/test";
/* 
Playwright Locator Filters 

    1.Verify "Add to cart" for Product 2   
    2.Count items not having "Out of stock"
    3.Find items with "In stock"
    4.Verify elements using data-testid
    5.Count all elements with test ids
    6.Find "Say goodbye" button for John
    7.Find "Say hello" button for Mary
    8.Find "Subscribe" buttons using multiple conditions
    9.Find "details" buttons for done tasks
    10.Verify stock status counts
*/
// Hooks - Runs before each test
// Open the practice page before every test
test.beforeEach(async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/filters_practice");
});

// Runs after all the tests completed
test.afterAll(async ({ page }) => {
  await page.close();
});

//Filter using hasText - filter by using text  - hasText

test('1.Verify "Add to cart" for Product 2', async ({ page }) => {
  // Step 1: Find all list items
  // Step 2: Filter the item which contains "Product 2"
  // Step 3: From that item, find the button "Add to cart"

  //await page.goto("https://sdetqa.vercel.app/filters_practice");
  const productButton2 = page
    .getByRole("listitem")
    .filter({ hasText: "Product 2" })
    .getByRole("button", { name: "Add to cart" });
  // Verify button is visible
  await expect(productButton2).toBeVisible();
  //   click ()
  await productButton2.click();
  //   page close
  //await page.close();
});
//Filter using hasText - filter by using text  - hasNOtText
test("2.Count items not having 'Out of stock' (in stock)", async ({ page }) => {
  const inStockItems = page
    .locator(".card")
    .nth(1) // css locators  go to second card then find list items in it
    .getByRole("listitem")
    .filter({ hasNotText: "Out of stock" });

  /*  const inStockItems = page
    .getByRole("listitem")
    .filter({ hasText: "In Stock" }); */
  // verify count 3
  await expect(inStockItems).toHaveCount(3);
});
//
test("3.Find items with 'In stock'", async ({ page }) => {
  // find all items containing "In stock"
  const instockItems = page
    .getByRole("listitem")
    .filter({ hasText: "In stock" });
  // verify count 3
  await expect(instockItems).toHaveCount(3);
});
//  getByTestId() usage
test("4.Verify elements using data-testid", async ({ page }) => {
  // Locate elements using test id
  const apple = page.getByTestId("apple");
  const banana = page.getByTestId("banana");
  const orange = page.getByTestId("orange");
  //   Verify visibility
  await expect(apple).toBeVisible();
  await expect(banana).toBeVisible();
  await expect(orange).toBeVisible();
  //   verify text content
  await expect(apple).toContainText("apple");
  await expect(banana).toContainText("banana");
  await expect(orange).toContainText("orange");
});
// first(), last(), nth()
test("5.Count all elements with test ids", async ({ page }) => {
  // Get all elements having data-testid
  const testIdElement = page.locator("[data-testid]");
  //Access different positions
  const Firstelement = testIdElement.first();
  const lastelement = testIdElement.last();
  const Nthelement = testIdElement.nth(3);
  console.log(
    "Fruits...",
    await Firstelement.innerText(),
    await lastelement.innerText(),
    await Nthelement.innerText(),
  );
  //   verify count
  await expect(testIdElement).toHaveCount(5);
});
//  Chaining filters
test("6.Find 'Say goodbye' button for John", async ({ page }) => {
  // Find "John" → then find "Say goodbye" button inside it
  const goodbyebutton = page
    .getByRole("listitem")
    .filter({ hasText: "John" })
    .getByRole("button", { name: "Say goodbye" });
  await expect(goodbyebutton).toBeVisible();
  await expect(goodbyebutton).toHaveText("Say goodbye");
});
// Chaining filters
test("7.Find 'Say hello' button for Mary", async ({ page }) => {
  const sayhellobutton = page
    .getByRole("listitem")
    .filter({ hasText: "Mary" })
    .getByRole("button", { name: "Say hello" });
  await expect(sayhellobutton).toBeVisible();
  await expect(sayhellobutton).toHaveText("Say hello");
});
//  Matching multiple locators using .and()
//Find "Subscribe" buttons using multiple conditions
// role="button" and have title "Subscribe"
test("8.Find 'Subscribe' buttons using multiple conditions", async ({
  page,
}) => {
  //Find buttons that are both role="button" and have title "Subscribe"
  const subscribebutton = page
    .getByRole("button") // condition 1
    .and(page.getByTitle("Subscribe", { exact: true })); // condition 2
  console.log("Subscribe button count:", await subscribebutton.count());
  await expect(subscribebutton).toHaveCount(2);
  await expect(subscribebutton.first()).toBeVisible();
  await expect(subscribebutton.last()).toBeVisible();
});
// Multiples condition
test("9.Find 'details' buttons for done tasks", async ({ page }) => {
  const donetaskdetailsbutton = page
    .getByRole("listitem")
    .filter({ hasText: "done" })
    .getByRole("button", { name: "details" });
  // donetaskdetailsbutton.first() // first details button
  await expect(donetaskdetailsbutton).toHaveCount(2);
});
//
test("10.Verify stock status counts", async ({ page }) => {
  const instock = page.getByRole("listitem").filter({ hasText: "In stock" });
  const outofstock = page
    .getByRole("listitem")
    .filter({ hasText: "Out of stock" });
  await expect(instock).toHaveCount(3);
  await expect(outofstock).toHaveCount(2);
});
