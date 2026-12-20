import { test, expect } from "@playwright/test";
const pageurl = "https://sdetqa.vercel.app/autoplay";

test.describe("Data entry form validation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(pageurl);
    // await expect(page.getByText("AutoPlay", { exact: true })).toBeVisible();
  });
  //   page load validation
  test("1st page load validation", async ({ page }) => {
    // 1.open the url and verify the page loaded
    await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
    // 2. verfiy the autoplay heading is visisble
    await expect(page.getByText("AutoPlay", { exact: true })).toBeVisible();
    // await page.pause();
  });
  //   2. Input fields validation
  test("2. Input fields validation", async ({ page }) => {
    const namefield = page.getByLabel("Full name", { exact: true });
    const emailField = page.getByLabel("Email", { exact: true });
    const phoneField = page.getByLabel("Phone", { exact: true });
    const addressField = page.getByLabel("Address", { exact: true });
    // Full name Field should be visible & enabled
    await expect(namefield).toBeVisible();
    await expect(namefield).toBeEnabled();
    // verify "maxlength" attribute - should be 15
    await expect(namefield).toHaveAttribute("maxlength", "15");
    // enter and verify full name value

    await namefield.fill("Shashikant Rai");
    await expect(namefield).toHaveValue("Shashikant Rai");
    // Email field should be visible and accept a value
    await expect(emailField).toBeVisible();
    await emailField.fill("shashikantrai@gmail.com");
    await expect(emailField).toHaveValue("shashikantrai@gmail.com");
    // Phone field should be visible and accept a value
    await expect(phoneField).toBeVisible();
    await phoneField.fill("+91 2234567865");
    await expect(phoneField).toHaveValue("+91 2234567865");
    //  Address field should be visible and accept multi-line text
    await expect(addressField).toBeVisible();
    await addressField.fill("111,anans nagar, jail road,\n delhi India");
    await expect(addressField).toHaveValue(
      "111,anans nagar, jail road,\n delhi India",
    );
    // await page.pause();
    await page.waitForTimeout(3000); // waiting for timeout
  });
  //   3. Radio button (Gender) Validation
  test("3. Radio button validation", async ({ page }) => {
    const maleradio = page.getByLabel("Male", { exact: true });
    const femaleradio = page.getByLabel("Female", { exact: true });
    // Locate both tadio buttons
    await expect(maleradio).toBeVisible();
    await expect(femaleradio).toBeVisible();
    // Select female and verify
    await femaleradio.check();
    await expect(femaleradio).toBeChecked();
    await expect(maleradio).not.toBeChecked();
  });
  //4.  Check boxes validation
  test.only("Check boxes validation", async ({ page }) => {
    // select sunday
    const sundayCheckbox = page.getByLabel("Sun", { exact: true });
    await sundayCheckbox.check(); // check checkbox
    // await sundayCheckbox.setChecked(true); // true means checked checkbox,false means unchecked  checkbox
    await expect(sundayCheckbox).toBeChecked(); // assertion
    // Select all checkboxes (Mon-Sun)
    const alldays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    // with map
    const allCheckboxes = alldays.map((day) => {
      return page.getByLabel(day);
    });

    for (const checkbox of allCheckboxes) {
      await checkbox.check();
      await expect(checkbox).toBeChecked(); // assertions
    }

    // without using map (prefer loop)
    for (const day of alldays) {
      const checkbox = page.getByLabel(day);
      await checkbox.check();
      await expect(checkbox).toBeChecked();
    }
    // Uncheck Fri,Sat,Sun and verify
    for (const day of ["Fri", "Sat", "Sun"]) {
      const checkbox = page.getByLabel(day);
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    }
    // Toggle all checkboxes Checked->unchecked , unchecked->checked

    for (const day of alldays) {
      const checkbox = page.getByLabel(day);

      if (await checkbox.isChecked()) {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
      } else {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      }
    }
    // Select checkboxes using index (1,3,6->Tue,Thu,Sun) only those indexes should be checked
    const index = [1, 3, 6];
    for (const i of index) {
      await allCheckboxes[i].check();
      await expect(allCheckboxes[i]).toBeChecked();
    }
    // Select checkbox with label "Fri"

    const fridaycheckbox = page.getByLabel("Fri");
    await fridaycheckbox.check();
    await expect(fridaycheckbox).toBeChecked();
    await page.waitForTimeout(5000);
  });
  // Submit button validation
  test("Submit button validation", async ({ page }) => {
    const submitbutton = page.getByRole("button", { name: "Submit" }).first(); // capture 1st submit button
    // visibility
    await expect(submitbutton).toBeVisible();
    // click on submit button

    await submitbutton.click();
    // enabled or clickable
    await expect(submitbutton).toBeEnabled();
  });
  // Additional test (field level functional validations )
  // Leave all fields empty and click submit
  test("Empty form submission should show validation message", async ({
    page,
  }) => {
    const namefield = page.getByLabel("Full name", { exact: true });
    const emailfield = page.getByLabel("Email", { exact: true });
    const phonefield = page.getByLabel("Phone", { exact: true });
    const addressfield = page.getByLabel("Address", { exact: true });
    const submitbutton = page.getByRole("button", { name: "Submit" }).first();
    const errormessage = page.getByText("Please fix the following:", {
      exact: true,
    });
    await namefield.fill("");
    await emailfield.fill("");
    await phonefield.fill("");
    await addressfield.fill("");
    await submitbutton.click();
    await expect(errormessage).toBeVisible();
    await expect(errormessage).toContainText("Please fix the following:");
    await page.close();
  });
  // Enter invalid email format => error should be shown
  test("Invalid email format should show an error", async ({ page }) => {
    const emailField = page.getByLabel("Email", { exact: true });
    const Submitbutton = page.getByRole("button", { name: "Submit" }).first();
    const errorMessage = page.getByText("Please enter a valid email address.", {
      exact: true,
    });
    await emailField.fill("invalid.com");
    await Submitbutton.click();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(
      "Please enter a valid email address.",
    );
  });
  // Enter more than 15  characters in name input should be restricted
  test("full name input should restrict more than 15 characters", async ({
    page,
  }) => {
    const fullNamefield = page.getByLabel("Full name", { exact: true });
    await fullNamefield.fill("gtrfderfgtyuiohjk");
    await expect(fullNamefield).toHaveValue("gtrfderfgtyuioh");
    await expect(fullNamefield).toHaveValue(/.{15}/);
  });
  // Enter alphabets in phone field
  test("Phone input should retsrict alphabets characters", async ({ page }) => {
    const phoneField = page.getByLabel("Phone", { exact: true });
    await phoneField.fill("abcdefgrhi12345");
    //await expect(phoneField).toHaveValue("abcdefgrhi12345");
    await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/);
  });
});
/* 
Regular expression notes-
1. /.../ [these are just delimeters used in many languages (like javascript) to define a regex]
2. ^ (Start anchor): Ensures  the match starts from the begining of the string 
3. [^A-Za-z] this is a negated character class 
A-Za-z ->all uppercase and lowercase english letters 
[^A-Za-z] ->anything that is NOT a letter
✅ Matches:

Digits (0-9)
Symbols (@ # $ %)
Spaces
Special characters

❌ Does NOT match:

A–Z
a–z


*/
