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

test("services directory works in both themes", async ({ page }) => {
  await page.goto("/services");
  await page.locator('.service-index a[href="#services-list"]').click();
  await expect(page.locator("#catalogue-heading")).toBeInViewport();
  const links = page.locator("#services-list .content-card > a");
  await expect(links).toHaveCount(8);
  expect(new Set(await links.allTextContents()).size).toBe(8);
  for (const theme of ["dark", "light"]) {
    await expect(page.locator("html")).toHaveAttribute("data-public-theme", theme);
    await page.evaluate(() => Promise.all(document.getAnimations().filter(a => a instanceof CSSTransition).map(a => a.finished.catch(() => {}))).then(() => true));
    const results = await new AxeBuilder({ page }).include("main").withRules(["color-contrast"]).analyze();
    expect(results.violations.flatMap(v => v.nodes.map(n => n.target))).toEqual([]);
    if (theme === "dark") await page.locator(".header-actions .theme-toggle").click();
  }
});

for (const [path, intent] of [["/request-quote", "quote"], ["/book-demo", "demo"], ["/contact", "contact"]]) {
  test(`${intent} form retains input after failure and clears on success`, async ({ page }) => {
    const payloads: unknown[] = [];
    // Keep test data and analytics off the network, including on retries.
    await page.route("**/*", async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.pathname === "/api/v1/leads" && request.method() === "POST") {
        payloads.push(request.postDataJSON());
        return route.fulfill({ status: payloads.length === 1 ? 503 : 200, json: {} });
      }
      if (url.hostname !== "127.0.0.1" || request.method() !== "GET") return route.abort();
      return route.continue();
    });
    await page.goto(path);
    await page.locator('a[href="#enquiry"]').click();
    const form = page.locator("#enquiry");
    await expect(form).toBeInViewport();
    await form.locator('[name="name"]').fill("Test User");
    await form.locator('[name="email"]').fill("test@example.invalid");
    const message = form.locator("textarea");
    await message.fill("Sample request");
    await form.locator('[name="consent"]').check();
    const submit = form.getByRole("button");
    await submit.click();
    await expect(form.getByRole("alert")).toBeVisible();
    await expect(message).toHaveValue("Sample request");
    await submit.click();
    await expect(form.getByRole("status")).toBeVisible();
    await expect(message).toHaveValue("");
    expect(payloads).toHaveLength(2);
    expect(payloads[1]).toMatchObject({ intent, consent: true });
  });
}

test("clearing the article search restores keyboard focus", async ({ page }) => {
  await page.goto("/blog");
  const search = page.getByLabel("Search articles", { exact: true }).and(page.getByRole("searchbox"));
  await search.fill("computer vision");
  await page.getByRole("button", { name: "Clear filters" }).first().click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
});

test("application showcase switches on request and keeps the project link", async ({ page }) => {
  await page.goto("/");
  const showcase = page.locator(".field-showcase");
  for (const [name, href] of [["Private AI", "/private-ai-assistants"], ["Edge AI", "/iot-edge-ai"], ["Computer vision", "/custom-ai-ml"]]) {
    const button = showcase.getByRole("button", { name: new RegExp(name) });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(showcase.locator(".field-caption")).toHaveAttribute("href", href);
    await expect.poll(() => showcase.locator("img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(showcase.getByRole("link", { name: "Discuss your project" })).toHaveAttribute("href", "/request-quote");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await showcase.getByText("Watch our brand film").click();
  await expect(showcase.locator("video")).toBeVisible();
});
