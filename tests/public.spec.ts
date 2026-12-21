import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/", "/services", "/contact"]) {
  test(`public layout and accessibility on ${path}`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("main h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    await info.attach("first-screen", { body: await page.screenshot(), contentType: "image/png" });

    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    await info.attach("accessibility", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
    const critical = violations.filter(v => v.impact === "critical").map(v => v.id);
    expect(critical).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("navigation and keyboard focus", async ({ page }, info) => {
  await page.goto("/");
  if (info.project.name === "desktop") {
    const company = page.getByRole("button", { name: "Company" });
    await company.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.locator("#desktop-nav-company a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(company).toBeFocused();
    await expect(company).toHaveAttribute("aria-expanded", "false");
  } else {
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const menu = page.getByRole("dialog", { name: "Mobile navigation" });
    const quote = menu.getByRole("link", { name: "Request a quote" });
    await expect(quote).toHaveAttribute("href", "/request-quote");
    await quote.click({ trial: true });
    await menu.getByRole("button", { name: "Solutions" }).click();
    await expect(menu.getByRole("link", { name: "Services", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    await expect(page.locator("main")).toHaveJSProperty("inert", false);
  }
});
