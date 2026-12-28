import { test, expect } from "@playwright/test";
test("Validate product table", async ({ page }) => {
  // open the page
  await page.goto("https://sdetqa.vercel.app/autoplay");
  // Functional validation count number of rows and columns
  const Table = page.locator("table").first(); // base table capture
  const headers = Table.locator("thead th"); // headers means column capture
  const rows = Table.locator("tbody tr"); // rows capture

  //   please avoid unnecessory console beacuse it is reduced the performance of the code
  console.log("Number of Rows:", await rows.count());
  console.log("Number of Columns:", await headers.count());

  // 1 & 2. Verify row and column count
  await expect(headers).toHaveCount(5);
  await expect(rows).toHaveCount(4);
  // 3. Read all data from 3rd row
  // index 2 means means 3rd row → 3rd row including header
  // Expected: Keyboard | Electronics | $79 | 0 | Out of Stock
  // chaining locator
  const thirdRowCells = rows.nth(2).locator("td");
  console.log("third row data:", await thirdRowCells.allInnerTexts());
  await expect(thirdRowCells).toHaveText([
    "Keyboard",
    "Electronics",
    "$79",
    "0",
    "Out of Stock",
  ]);
  //4. Read all data from the table (excluding header)
  // Expected: 4 rows of product data

  const tabledata: string[][] = [];
  const rowscount = await rows.count();
  console.log("Product Name \t Category \t Price \t Stock \t Status");
  for (let r = 0; r < rowscount; r++) {
    const cellvalues = await rows.nth(r).locator("td").allInnerTexts(); // Get all cell values for the current row
    // cellvalues contain entire row data
    tabledata.push(cellvalues); // Store the cell values in the tableData array
    console.log(`Row ${r + 1}:`, cellvalues);
  }
  console.log("Particular row print:", tabledata[1]);
  //5. Print/Get all product names → Expected: Laptop, Mouse, Keyboard, Monitor

  // creating one empty array
  const productNames = [];
  for (let r = 0; r < tabledata.length; r++) {
    //console.log(tabledata[r][0]);  //[represent row][represent  column]
    productNames.push(tabledata[r][0]);
  }
  console.log("Product Names:", productNames);
  expect(productNames).toEqual(["Laptop", "Mouse", "Keyboard", "Monitor"]);
  //6. Print products where Stock = 0 → Expected: Keyboard
  const outofstock = [];
  for (let r = 0; r < tabledata.length; r++) {
    if (tabledata[r][3] === "0") {
      outofstock.push(tabledata[r][0]);
    }
  }
  console.log("Out of stock products:", outofstock);
  expect(outofstock).toEqual(["Keyboard"]);
  //7. Print products where Status = "In Stock" → Expected: Laptop, Mouse, Monitor

  const instock = [];
  for (let r = 0; r < tabledata.length; r++) {
    if (tabledata[r][4] === "In Stock") {
      instock.push(tabledata[r][0]);
    }
  }
  console.log("In stock products:", instock);
  expect(instock).toEqual(["Laptop", "Mouse", "Monitor"]);
  //8 & 9
  //8. Count number of products "In Stock" → Expected: 3
  //9. Count number of products "Out of Stock" → Expected: 1
  expect(instock.length).toBe(3);
  expect(outofstock.length).toBe(1);
  //Get price of a specific product (e.g., Mouse) → Expected: $29
  let mousePrice;
  for (let r = 0; r < tabledata.length; r++) {
    if (tabledata[r][0] === "Mouse") {
      mousePrice = tabledata[r][2];
      break;
    }
  }
  console.log("specific product:", mousePrice);
  expect(mousePrice).toBe("$29");
  //Data Processing
  //-----

  //11.Calculate total price of all products → Expected: 999 + 29 + 79 + 349 = 1456

  let totalPrice = 0;
  for (let i = 0; i < tabledata.length; i++) {
    totalPrice += Number(tabledata[i][2].replace("$", "")); // Convert the price string to a number and add it to totalPrice
  }
  console.log("Total Price:", totalPrice);
  expect(totalPrice).toBe(1456);
  //12, 13 & 14 ---> Assignment
  //----------------------------

  // 12 & 13. Highest and Lowest price

  let maxPrice = Number(tabledata[0][2].replace("$", "")); // Initialize maxPrice with the price of the first product
  let minimumPrice = Number(tabledata[0][2].replace("$", "")); // Initialize minPrice with the price of the first product
  for (let i = 1; i < tabledata.length; i++) {
    const Price = Number(tabledata[i][2].replace("$", "")); // Convert the price string to a number
    if (Price > maxPrice) {
      maxPrice = Price;
    }
    if (Price < minimumPrice) {
      minimumPrice = Price;
    }
  }
  console.log("Maxprice:", maxPrice);
  expect(maxPrice).toBe(999);
  console.log("Min Price:", minimumPrice);
  expect(minimumPrice).toBe(29);
  // 14. Products above $100
  const expensiveProducts = [];
  for (let i = 0; i < tabledata.length; i++) {
    const price = Number(tabledata[i][2].replace("$", "")); //convert price string into a number
    if (price > 100) {
      expensiveProducts.push(tabledata[i][0]);
    }
  }
  console.log("ExpensiveProducts:", expensiveProducts);
  expect(expensiveProducts).toEqual(["Laptop", "Monitor"]);

  //   await page.pause();
});
