import { expect, test, type Page } from "@playwright/test";

// Visual-regression baselines: the coming-soon stub at `/` (views/coming-soon)
// and the pages that wear the redesign shell. One baseline per page and viewport
// (playwright.config.ts projects, matched by tag). Behaviour of the shell, which
// needs no screenshot, is in shell.spec.ts.
//
// The terrain canvas animates on every frame; under reduced motion it paints
// one still frame per layout and never animates (lib/terrain/scene.ts), which
// is what makes the canvas comparable at all.
test.use({ contextOptions: { reducedMotion: "reduce" } });

// The E[V] caption is placed by the terrain scene and only gets `data-on`
// once the scene has drawn a frame; before that it sits at opacity 0 in the
// corner. Its node is `aria-hidden` (pure decoration over the canvas), so it
// has no role or name to locate it by — the attribute is the scene's own
// "drawn" signal.
const SURFACE = '[data-surface="coming-soon"]';
const DRAWN_LABEL = `${SURFACE} [data-on]`;

// Web fonts shift glyph metrics, the headline refits itself and the scene
// relayouts once `document.fonts.ready` resolves — a baseline is only
// comparable after that.
async function gotoComingSoon(page: Page) {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
}

// The label fades in through a CSS transition, which surfaces through the Web
// Animations API — wait until nothing one-shot is running. Playwright's own
// `animations: "disabled"` only fast-forwards what is running at capture time.
async function waitForMotionToSettle(page: Page) {
  await page.waitForFunction(
    () =>
      document
        .getAnimations()
        .every(
          animation =>
            animation.playState !== "running" ||
            animation.effect?.getComputedTiming().iterations === Infinity
        ),
    undefined,
    { timeout: 15_000 }
  );
}

async function gotoShellPage(page: Page, path: string) {
  const response = await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  return response;
}

// Dev-only chrome fixed over the page: Next's dev indicator and the A/B dev
// panel (@evinvest/experiments, the only node at max z-index). Neither ships to
// production. Hidden rather than masked: a mask still records where they were.
async function hideDevChrome(page: Page) {
  await page.addStyleTag({
    content:
      "nextjs-portal, div[style*='2147483647'] { visibility: hidden !important; }",
  });
}

// The footer prints the build year; masked so the baseline survives January.
const copyright = (page: Page) =>
  page.getByRole("contentinfo").getByText("All rights reserved.");

test(
  "- mismatch on: contact",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoShellPage(page, "/contact");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Let's talk."
    );
    for (const name of ["Your name", "Email", "Message"]) {
      await expect(page.getByRole("textbox", { name })).toHaveValue("");
    }
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("contact.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);

// The first screen only: the document is many screens of prose, and a full-page
// baseline would change with every wording edit.
test(
  "- mismatch on: terms",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoShellPage(page, "/terms");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("terms.png");
  }
);

test(
  "- mismatch on: not-found",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    const response = await gotoShellPage(page, "/no-such-page");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "open water"
    );
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("not-found.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);

test(
  "- mismatch on: coming-soon",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoComingSoon(page);

    const surface = page.locator(SURFACE);
    await expect(surface).toBeVisible();
    // The owner dropped the Admin link and the "Illustrative" caption
    // (2026-10-18); a screenshot diff alone would not say which of them
    // crept back, so pin them explicitly next to the headline.
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Admin" })).toHaveCount(0);
    await expect(page.getByText("Illustrative")).toHaveCount(0);
    // A dead client bundle leaves the canvas blank and the label hidden — a
    // structurally valid but empty capture. Fail loud instead.
    await expect(page.locator(DRAWN_LABEL)).toBeVisible({ timeout: 15_000 });
    await waitForMotionToSettle(page);

    await hideDevChrome(page);
    await expect(surface).toHaveScreenshot("coming-soon.png");
  }
);
