import { expect, test, type Page } from "@playwright/test";

import { describeShellPage, pressUntilPressed } from "./shell-page";

// Behaviour of /publications. No screenshots: the baseline is in
// sections.spec.ts. The expected entries are the committed seed
// (entities/publication/model): three research reports, the whitepaper and no
// field notes.

describeShellPage("/publications", {
  en: "Publications",
  ru: "Публикации",
});

const MACRO = "Vietnam Coastal Macro Report 2026";
const TAIL_RISK = "Vietnam Tail Risk Analysis";
const YIELD = "Post-Pandemic Hospitality Yield Shifts";
const WHITEPAPER = "Expected Value Investment — Fund Whitepaper";

const titles = (page: Page) =>
  page.getByRole("main").getByRole("article").getByRole("heading");

// On a desktop the accessible name also carries the entry count, hence the
// anchored patterns.
const tab = (page: Page, name: RegExp) =>
  page
    .getByRole("group", { name: "Filter publications by kind" })
    .getByRole("button", { name });

test.describe("publication index", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/publications");
    // Pressing a tab proves that React has hydrated the index.
    await pressUntilPressed(tab(page, /^Research/));
  });

  test(
    "should filter the list when a tab is selected",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await expect(titles(page)).toHaveText([MACRO, TAIL_RISK, YIELD]);

      await tab(page, /^Whitepaper/).click();

      await expect(titles(page)).toHaveText([WHITEPAPER]);

      await tab(page, /^All/).click();

      await expect(titles(page)).toHaveText([
        MACRO,
        TAIL_RISK,
        YIELD,
        WHITEPAPER,
      ]);
    }
  );

  // A kind with no entries is `aria-disabled`, not removed: it keeps focus and
  // ignores activation. A click is not used: Playwright itself refuses to click
  // an `aria-disabled` element.
  test(
    "should keep the current filter when the empty Field notes tab is activated",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      const fieldNotes = tab(page, /^Field notes/);
      await expect(fieldNotes).toHaveAttribute("aria-disabled", "true");

      await fieldNotes.focus();
      await expect(fieldNotes).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");

      await expect(fieldNotes).toHaveAttribute("aria-pressed", "false");
      await expect(tab(page, /^Research/)).toHaveAttribute(
        "aria-pressed",
        "true"
      );
      await expect(titles(page)).toHaveText([MACRO, TAIL_RISK, YIELD]);
    }
  );

  test(
    "should narrow the list on search and restore it when the search is cleared",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await tab(page, /^All/).click();
      const search = page.getByRole("searchbox", {
        name: "Search publications",
      });

      await search.fill("typhoon");

      await expect(titles(page)).toHaveText([TAIL_RISK]);
      await expect(page.getByText("Showing 1–1 of 4")).toBeVisible();

      await search.fill("");

      await expect(titles(page)).toHaveText([
        MACRO,
        TAIL_RISK,
        YIELD,
        WHITEPAPER,
      ]);
    }
  );
});

test(
  "should keep the locale when Enter opens a search result",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/ru/publications");
    const kind = (name: RegExp) =>
      page
        .getByRole("group", { name: "Фильтровать публикации по типу" })
        .getByRole("button", { name });
    // Pressing a tab proves that React has hydrated the index.
    await pressUntilPressed(kind(/^Исследования/));
    await kind(/^Все/).click();
    const search = page.getByRole("searchbox", {
      name: "Поиск по публикациям",
    });
    await search.fill("тайфун");
    await expect(titles(page)).toHaveCount(1);

    await search.press("Enter");

    await expect(page).toHaveURL("/ru/publications/vietnam_tail_risk");
  }
);

test(
  "should open the whitepaper from its band",
  { tag: ["@desktop", "@mobile"] },
  async ({ page, request }) => {
    await page.goto("/publications");
    const link = page
      .getByRole("main")
      .getByRole("article")
      .filter({ has: page.getByRole("heading", { name: WHITEPAPER }) })
      .getByRole("link", { name: "Read the whitepaper" });

    await expect(link).toHaveAttribute("href", "/publications/whitepaper");
    expect((await request.get("/publications/whitepaper")).status()).toBe(200);
    await link.click();

    await expect(page).toHaveURL("/publications/whitepaper");
  }
);

// The document is a build product that a checkout may lack, so the page shows
// either it or the fallback. The PDF comes from the same build: its link is
// read, not followed.
test(
  "should show the whitepaper hero and then the document or the PDF fallback",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    const response = await page.goto("/publications/whitepaper");

    expect(response?.status()).toBe(200);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      "Expected Value Investment Whitepaper"
    );
    const pdf = main.getByRole("link", { name: "Download PDF", exact: true });
    await expect(pdf).toHaveAttribute("href", "/whitepaper.pdf");
    await expect(pdf).toHaveAttribute("download");

    // A built document brings its own section headings.
    const document = main.getByRole("heading", { level: 2 }).first();
    const fallback = main.getByRole("link", {
      name: "download the PDF",
      exact: true,
    });
    await expect(document.or(fallback).first()).toBeVisible();
  }
);
