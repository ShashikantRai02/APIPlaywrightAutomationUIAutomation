import { test, expect } from "@playwright/test";
test("Bootstrap dropdown", async ({ page }) => {
  // Open the browser and navigate to OrangeHRM Demo Application
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  //   enter un
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await expect(page.getByRole("textbox", { name: "Username" })).toHaveValue(
    "Admin",
  );
  //   enter password
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await expect(page.getByRole("textbox", { name: "Password" })).toHaveValue(
    "admin123",
  );
  // click on Login button
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("link", { name: "PIM" })).toBeVisible();
  // click on PIM menu
  await page.getByRole("link", { name: "PIM" }).click();
  await expect(page.getByRole("heading", { name: "PIM" })).toBeVisible();
  // click on job title dropdown (hidden/bootstrap dropdown)
  const jobTitleDropDown = page.locator("form i").nth(2); //nth(2) means 2nd index of dropdown
  await jobTitleDropDown.click();
  // check dropdown options are visible
  const options = page.locator('div[role="listbox"] span'); //capturing the options
  await expect(options.first()).toBeVisible();
  // Count number of options
  const Count = await options.count();
  console.log("Number of options in a drop down:", Count);
  // Get text of all the options
  const optionTexts = await options.allTextContents();
  console.log("Dropdown options:", optionTexts);
  // 10. Iterate through options and print each one
  for (let i = 0; i < Count; i++) {
    const option = options.nth(i);
    const optiontext = await option.textContent();
    console.log(optionTexts);
    if (optiontext === "Automaton Tester") {
      await option.click();
      break;
    }
  }
  // Verification selected value in the dropdown
  await expect(page.locator(".oxd-select-text-input").nth(2)).toHaveText(
    "Automaton Tester",
  );
  await page.waitForTimeout(5000);

  // await page.pause();
});
