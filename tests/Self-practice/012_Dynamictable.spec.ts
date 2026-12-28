import { test, expect } from "@playwright/test";
test.describe("Dynamic table validations", () => {
  test.beforeEach("Navigate to file upload page", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/autoplay");
    await expect(page.getByText("AutoPlay")).toBeVisible();
  });
  test.afterEach("Closing the page", async ({ page }) => {
    await page.close();
  });
  //   Verify Chrome CPU load in the table matches the value in the red label
  test("Test case 1:Chrome CPU Load Validation ", async ({ page }) => {
    // Locator convert into array[Locator] by .all() method
    const rows = await page.locator("#taskTable tbody tr ").all();
    //actual validation atleast one row in a table
    expect(rows.length).toBeGreaterThan(0);
    let cpuLoad = "";
    for (const row of rows) {
      const processName = await row.locator("td").nth(0).innerText();
      if (processName === "Chrome") {
        cpuLoad = await row.locator("td", { hasText: "%" }).innerText(); // captured from table
        const expcpuLoad = await page.locator("strong.chrome-cpu").innerText(); // captured from red label
        expect(cpuLoad).toBe(expcpuLoad);
      }
    }
    // Validate Chrome row found
    expect(cpuLoad).not.toBe(""); //cpuLoad is a Playwright/Jest assertion that checks whether the cpuLoad variable is not an empty string.
    // Validate format
    expect(cpuLoad).toContain("%");
    const label = page.locator("strong.chrome-cpu");
    // Validate label visible
    await expect(label).toBeVisible();
    // Final validation
    await expect(label).toContainText(cpuLoad);
  });
  //    Verify Firefox memory usage in the table matches the value in the blue label
  test("Test cases 2 : Firefox memory usage validation", async ({ page }) => {
    const rows = await page.locator("#taskTable tbody tr").all();
    expect(rows.length).toBeGreaterThan(0);
    let memoryUsage = "";
    for (const row of rows) {
      const processName = await row.locator("td").nth(0).innerText();
      if (processName === "Firefox") {
        //const memoryUsage = await row.locator("td", {hasText: 'MB' }).innerText();//Here MB is matching with 3 elements. so use regex like below
        memoryUsage = await row.locator("td", { hasText: /MB$/ }).innerText();
        const expectedMemory = await page
          .locator("strong.firefox-memory")
          .innerText();
        expect(memoryUsage).toBe(expectedMemory);
        break;
      }
    }
    expect(memoryUsage).not.toBe("");
    expect(memoryUsage).toContain("MB");
    const label = page.locator("strong.firefox-memory");
    await expect(label).toBeVisible();
    await expect(label).toContainText(memoryUsage);
  });
  //   Assignment
  test("Test cases 3: Chrome network speed validation", async ({ page }) => {
    const rows = await page.locator("table#taskTable tbody tr").all();
    expect(rows.length).toBeGreaterThan(0);
    let networkSpeed = "";
    for (const row of rows) {
      const processName = await row.locator("td").nth(0).innerText();
      if (processName === "Chrome") {
        networkSpeed = await row.locator("td", { hasText: "Mbps" }).innerText();
        const expectedNetwork = await page
          .locator("strong.chrome-network")
          .innerText();
        expect(networkSpeed).toBe(expectedNetwork);
        break;
      }
    }
    expect(networkSpeed).not.toBe("");
    expect(networkSpeed).toContain("Mbps");
    const label = page.locator("strong.chrome-network");
    await expect(label).toBeVisible();
    await expect(label).toContainText(networkSpeed);
  });
  test("Test cases 4: Firefox disk usage validation", async ({ page }) => {
    const rows = await page.locator("table#taskTable tbody tr").all();
    expect(rows.length).toBeGreaterThan(0);
    let diskSpace = "";
    for (const row of rows) {
      const processName = await row.locator("td").nth(0).innerText();
      if (processName === "Firefox") {
        diskSpace = await row.locator("td", { hasText: "MB/s" }).innerText();
        const expectedDisk = await page
          .locator("strong.firefox-disk")
          .innerText();
        expect(diskSpace).toBe(expectedDisk);
        break;
      }
    }
    expect(diskSpace).not.toBe("");
    expect(diskSpace).toContain("MB/s");
    const label = page.locator("strong.firefox-disk");
    await expect(label).toBeVisible();
    await expect(label).toContainText(diskSpace);
  });
});
