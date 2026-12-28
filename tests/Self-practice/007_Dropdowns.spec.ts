import { test, expect } from "@playwright/test";
const pageurl = "https://sdetqa.vercel.app/autoplay";
test.describe(" Handling Dropdown", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(pageurl);
    await expect(page.getByText("AutoPlay", { exact: true })).toBeVisible();
  });
  test("single select drop-down", async ({ page }) => {
    const countrySelect = page.locator("#country");
    await expect(countrySelect).toBeVisible();
    // Default selection should be India
    await expect(countrySelect).toHaveValue("india");
    // 3 ways to select option from drop-down
    /* 
    1. using label 
    2. using attribute or option value (if it is available in nth dom)
    3. using index
    */
    //    selectOption() method--> selects option from the drop-down
    // select by visible label
    await countrySelect.selectOption({ label: "USA" }); //Best approach
    // await countrySelect.selectOption("USA"); // this is also a label
    await expect(countrySelect).toHaveValue("usa");
    // await expect(countrySelect).toHaveText("USA"); not working

    // Select by option value
    await countrySelect.selectOption({ value: "uk" });
    await expect(countrySelect).toHaveValue("uk");
    // Select by index--> index start with 0 zero
    await countrySelect.selectOption({ index: 4 });
    await expect(countrySelect).toHaveValue("france");
    // Select by a combination of "value" and "label"
    await countrySelect.selectOption({ value: "france", label: "France" });
    await expect(countrySelect).toHaveValue("france");
    // Validate drop-down options count
    // Approach 1
    // this is a chaining locator because in countryselect variable already selected country id
    const options = countrySelect.locator("option"); // locator chaining using css
    await expect(options).toHaveCount(5);
    // Approach 2
    // below is direct write locator and count without chaining locator
    const multipleoptions = page.locator("#country option"); // directly capturing all the options using css locators
    await expect(multipleoptions).toHaveCount(5);
    // Approach 3
    const dropdcount = await page.locator("#country option").count();
    expect(dropdcount).toBe(5);
    // Validate options contains Germany
    const optionTexts = await options.allTextContents(); //capture text from all the options
    expect(optionTexts).toContain("Germany");
    // Printing option texts
    for (const option of optionTexts) {
      console.log(option);
    }
    // await page.pause();
  });
  test("Multi select drop-down", async ({ page }) => {
    const colorSelect = page.locator("#colors");
    await expect(colorSelect).toBeVisible();
    // The initial selected value should include blue as the first selected option
    await expect(colorSelect).toHaveValue("blue");
    // Select multiple options  by labels-->most preferable
    // await colorSelect.selectOption([
    //   { label: "Red" },
    //   { label: "Green" },
    //   { label: "Yellow" },
    // ]);
    // Select multiple options by values
    // await colorSelect.selectOption([
    //   { value: "red" },
    //   { value: "green" },
    //   { value: "yellow" },
    // ]);
    // Select multiple options by index
    await colorSelect.selectOption([{ index: 0 }, { index: 2 }, { index: 3 }]);
    // await page.waitForTimeout(5000);
  });
  test.only("sorted options in a dropdown", async ({ page }) => {
    /* const dropdownOptions = await page
      .locator("#sorted option")
      .allTextContents(); */
    const dropdownOptions = page.locator("#colors option");
    const optionText = await dropdownOptions.allTextContents();
    console.log("Options in the dropdowns:", optionText);
    // console.log("Options in the dropdowns:", dropdownOptions); //[ 'Apple', 'Banana', 'Mango', 'Orange' ]
    // original array backup
    //const originalList = dropdownOptions;
    const originalList = optionText;
    console.log("original list:", originalList); // [ 'Apple', 'Banana', 'Mango', 'Orange' ]
    // sort the options list
    // const sortedList=optionText.sort() // this is wrong  
    const sortedList = [...optionText].sort(); //(spread operator)->created a new copy of the array
    console.log("Original list:", originalList);
    console.log("Sorted list:", sortedList);
    expect(originalList).toEqual(sortedList);
  });
});
