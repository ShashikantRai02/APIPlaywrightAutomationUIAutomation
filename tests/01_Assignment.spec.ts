import { test, expect } from "@playwright/test";
test("Validation tabs", async ({ page }) => {
  await page.goto("https://sdetqa.vercel.app/autoplay");
  const link = page.getByRole("link", { name: "Home" });
  await expect(link).toBeVisible();
  await link.click();
  await expect(
    page.getByText("Data Entry Form", { exact: true }),
  ).toBeVisible();
  const formlink = page.getByRole("link", { name: "Forms" });
  await expect(formlink).toBeVisible();
  await formlink.click();
  await expect(
    page.getByText("Data Entry Form", { exact: true }),
  ).toBeVisible();
  //   Tables tab
  const table = page.getByRole("link", { name: "Tables" });
  await expect(table).toBeVisible();
  await table.click();
  await expect(
    page.getByText(" Static Web Table", { exact: true }),
  ).toBeVisible();
  //   Popups tab
  const popup = page.getByRole("link", { name: "Popups" });
  await expect(popup).toBeVisible();
  await popup.click();
  await expect(page.getByText("Alerts", { exact: true })).toBeVisible();
  //   Files
  const files = page.getByRole("link", { name: "Files" });
  await expect(files).toBeVisible();
  await files.click();
  await expect(page.getByText(" File Upload", { exact: true })).toBeVisible();
  //   Advanced link
  const advancedlink = page.getByRole("link", { name: " Advanced" });
  await expect(advancedlink).toBeVisible();
  await advancedlink.click();
  await expect(
    page.getByText(" Interactive Tooltip", { exact: true }),
  ).toBeVisible();
  await page.waitForTimeout(5000);
  //   await page.pause();
});
