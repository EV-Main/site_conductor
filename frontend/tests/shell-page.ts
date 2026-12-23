import { expect, test, type Locator } from "@playwright/test";

// Checks shared by the behaviour specs of the redesign's inner pages. Not a
// spec itself: each spec calls `describeShellPage` for its own page.

// A click before hydration does nothing, so it is repeated until it has an
// effect.
export async function clickUntilVisible(button: Locator, effect: Locator) {
  await expect(async () => {
    await button.click({ timeout: 1000 });
    await expect(effect).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 20_000 });
}

// The same for a toggle button, whose effect is its own pressed state.
export async function pressUntilPressed(button: Locator) {
  await expect(async () => {
    await button.click({ timeout: 1000 });
    await expect(button).toHaveAttribute("aria-pressed", "true", {
      timeout: 1000,
    });
  }).toPass({ timeout: 20_000 });
}

const CHROME = {
  en: { nav: "Main", menu: "Menu", dialog: "Site menu" },
  ru: {
    nav: "Основная навигация",
    menu: "Меню",
    dialog: "Меню сайта",
  },
};

export function describeShellPage(
  path: string,
  names: { en: string; ru: string }
) {
  const locales = [
    { path, name: names.en, chrome: CHROME.en },
    { path: `/ru${path}`, name: names.ru, chrome: CHROME.ru },
  ];

  for (const { path, name, chrome } of locales) {
    test.describe(path, () => {
      test(
        "should answer 200 with exactly one h1 and one main",
        { tag: ["@desktop", "@mobile"] },
        async ({ page }) => {
          const response = await page.goto(path);

          expect(response?.status()).toBe(200);
          await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
          await expect(page.getByRole("heading", { level: 1 })).toHaveText(
            name
          );
          await expect(page.getByRole("main")).toHaveCount(1);
        }
      );

      test(
        "should mark the current page in the header nav",
        { tag: "@desktop" },
        async ({ page }) => {
          await page.goto(path);

          await expect(
            page
              .getByRole("navigation", { name: chrome.nav })
              .getByRole("link", { name })
          ).toHaveAttribute("aria-current", "page");
        }
      );

      test(
        "should mark the current page in the mobile menu",
        { tag: "@mobile" },
        async ({ page }) => {
          await page.goto(path);
          const menu = page.getByRole("dialog", { name: chrome.dialog });
          await clickUntilVisible(
            page.getByRole("button", { name: chrome.menu, exact: true }),
            menu
          );

          await expect(menu.getByRole("link", { name })).toHaveAttribute(
            "aria-current",
            "page"
          );
        }
      );

      test(
        "should not scroll sideways on a phone",
        { tag: "@mobile" },
        async ({ page }) => {
          await page.goto(path);
          await page.evaluate(() => document.fonts.ready);
          await page.waitForLoadState("networkidle");

          // Against the configured width, not `clientWidth`: a phone viewport
          // grows to fit overflowing content.
          await expect
            .poll(() =>
              page.evaluate(() => document.documentElement.scrollWidth)
            )
            .toBeLessThanOrEqual(390);
        }
      );
    });
  }
}
