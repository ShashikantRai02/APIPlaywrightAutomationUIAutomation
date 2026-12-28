import { test, expect } from "@playwright/test";
import fs from "fs";
test("Extracting data from table", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/core/basic_init/zero_configuration.html",
  );
  // Define the output text file path
  const filepath = "./tests/Self-practice/testdata.txt";
  // Clear the file if it already exists from a previous run
  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
  const tableRowsLocator = page.locator("table#example tbody tr");
  const nextButtonLocator = page.getByRole("link", { name: "Next" });
  /* 
  if(tableRowsLocator.all.length!==0){
  --put everything inside the condition ...if you want to check no rows..
  }
  */
  let hasNextPage = true;
  let pageCount = 1;
  while (hasNextPage) {
    // wait for the table rows to be visible on the current page

    await tableRowsLocator.first().waitFor({ state: "visible" });
    console.log("Page number====>:", pageCount);
    const rows = await tableRowsLocator.all();
    let pageDataString = `---Page${pageCount}---\n`;
    for (const row of rows) {
      const cells = await row.locator("td").allInnerTexts();
      if (cells.length > 0) {
        //console.log(cells);
        pageDataString += cells.join(", ") + "\n"; // Join cellvalues with a comma or tab delimiter
        console.log(pageDataString);
      }
    }
    // 4. Append extracted page data to the text file immediately
    fs.appendFileSync(filepath, pageDataString);
    // check the next button visibility & Enable before clicking on it
    if (
      (await nextButtonLocator.isVisible()) &&
      (await nextButtonLocator.isEnabled())
    ) {
      await nextButtonLocator.click();
      pageCount++;
      await page.waitForTimeout(3000);
    } else {
      console.log("Reached end of the page....");
      hasNextPage = false;
    }
  }
});
