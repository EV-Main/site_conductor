import { expect, test, type Page } from "@playwright/test";

// Visual-regression baselines: the home page at `/` (views/home) and the other
// pages that wear the redesign shell. One baseline per page and viewport
// (playwright.config.ts projects, matched by tag). Behaviour that needs no
// screenshot is in home.spec.ts and shell.spec.ts.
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
// Web fonts shift glyph metrics, the headline refits itself and the scene
// relayouts once `document.fonts.ready` resolves — a baseline is only
// comparable after that.
async function gotoHome(page: Page) {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  // Not `networkidle`: the drawn label is what proves hydration.
  await expect(page.getByRole("main").locator("[data-on]")).toBeVisible({
    timeout: 15_000,
  });
}

// A full-page capture does not scroll, so sections that reveal on scroll would
// be shot at opacity 0, and lazy images below the fold would be blank.
async function revealWholePage(page: Page) {
  await page.evaluate(async () => {
    const frame = () => new Promise(done => requestAnimationFrame(done));
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      // Two frames: IntersectionObserver reports after the next paint.
      await frame();
      await frame();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await Promise.all(
      [...document.images]
        .filter(image => image.getClientRects().length > 0)
        .map(image => {
          image.loading = "eager";
          return image.decode();
        })
    );
  });
  // The reveal wrappers carry their state as an inline opacity.
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll<HTMLElement>('main [style*="opacity"]')]
        .filter(node => node.getClientRects().length > 0)
        .every(node => getComputedStyle(node).opacity === "1"),
    undefined,
    { timeout: 15_000 }
  );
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

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact");
    await expect(
      page.getByRole("heading", { level: 2, name: "Let's talk." })
    ).toBeVisible();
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

// The terrain canvas and the logo marquee are not masked: reduced motion holds
// both still (scene.ts, redesign.css).
test(
  "- mismatch on: home",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoHome(page);
    // The owner dropped the Admin link; a screenshot diff alone would not say
    // that it came back.
    await expect(page.getByRole("link", { name: "Admin" })).toHaveCount(0);
    await revealWholePage(page);
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("home.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);

test(
  "- mismatch on: publications",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoShellPage(page, "/publications");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Publications"
    );
    await revealWholePage(page);
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("publications.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);

test(
  "- mismatch on: team",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoShellPage(page, "/team");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Team");
    await revealWholePage(page);
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("team.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);

test(
  "- mismatch on: hiring",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await gotoShellPage(page, "/hiring");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hiring");
    // The suite runs without a backend: the baseline is the empty board.
    await expect(
      page.getByText("There are no open roles right now.")
    ).toBeVisible();
    await revealWholePage(page);
    await waitForMotionToSettle(page);
    await hideDevChrome(page);
    await expect(page).toHaveScreenshot("hiring.png", {
      fullPage: true,
      mask: [copyright(page)],
    });
  }
);
