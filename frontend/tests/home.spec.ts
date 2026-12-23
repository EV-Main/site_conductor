import { expect, test, type Locator, type Page } from "@playwright/test";

// Behaviour of the home page. No screenshots: the baseline is in
// sections.spec.ts. Every test carries `@desktop` and/or `@mobile`: a test
// without a tag runs in no project (playwright.config.ts).

// A click before hydration does nothing, so it is repeated until it has an
// effect.
async function clickUntilVisible(button: Locator, effect: Locator) {
  await expect(async () => {
    await button.click({ timeout: 1000 });
    await expect(effect).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 20_000 });
}

test.describe("directions slider", () => {
  const slider = (page: Page) =>
    page.getByRole("region", { name: "Where the capital goes." });

  test(
    "should move from slide 01 to 02 on the next arrow and stop at both ends",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await page.goto("/");
      const previous = slider(page).getByRole("button", {
        name: "Previous direction",
      });
      const next = slider(page).getByRole("button", { name: "Next direction" });
      const second = slider(page).getByRole("heading", { name: "Trading." });
      await next.scrollIntoViewIfNeeded();
      await expect(slider(page).getByText("01 / 02")).toBeVisible();
      await expect(previous).toBeDisabled();
      await expect(next).toBeEnabled();

      await clickUntilVisible(next, slider(page).getByText("02 / 02"));

      // The second slide peeks in from the start, so it has to be whole.
      await second.scrollIntoViewIfNeeded();
      await expect(second).toBeInViewport({ ratio: 1 });
      await expect(next).toBeDisabled();
      await expect(previous).toBeEnabled();
    }
  );
});

test.describe("cabinet tour", () => {
  const trigger = (page: Page) =>
    page.getByRole("button", { name: "Explore the cabinet" });
  const tour = (page: Page) =>
    page.getByRole("dialog", {
      name: "Inside the cabinet — how your money moves",
    });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // The drawn terrain label means the client has hydrated the page. A retried
    // click would not do: once the dialog is open it covers the trigger.
    await expect(page.getByRole("main").locator("[data-on]")).toBeVisible({
      timeout: 15_000,
    });
    await trigger(page).click();
    await expect(tour(page)).toBeVisible();
  });

  test(
    "should close on Escape and return focus to the Explore button",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await expect(
        tour(page).getByRole("button", { name: "Close" })
      ).toBeFocused();

      await page.keyboard.press("Escape");

      await expect(tour(page)).toBeHidden();
      await expect(trigger(page)).toBeFocused();
    }
  );

  // The steps are hotspots on a desktop and a stepper on a phone; in both they
  // are the tab stops right after Close.
  test(
    "should select each step with the keyboard",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      const dialog = tour(page);
      const step = (name: string) =>
        dialog.getByRole("button", { name, exact: true });
      const title = dialog.getByRole("heading", { level: 2 });
      const steps = [
        ["Step 1: Sign in", "Sign in."],
        ["Step 2: Verify identity", "Verify identity."],
        ["Step 3: Deposit & custody", "Deposit & custody."],
        ["Step 4: Balance & ledger", "Balance & ledger."],
        ["Step 5: Subscribe", "Subscribe."],
      ];
      await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();

      for (const [name, heading] of steps) {
        await page.keyboard.press("Tab");
        await expect(step(name)).toBeFocused();
        await page.keyboard.press("Enter");

        await expect(step(name)).toHaveAttribute("aria-current", "step");
        await expect(title).toHaveText(heading);
      }

      // Step 1 was current before its Enter, so select it again from step 5.
      for (let back = 0; back < 4; back++) {
        await page.keyboard.press("Shift+Tab");
      }
      await page.keyboard.press("Space");

      await expect(step("Step 1: Sign in")).toHaveAttribute(
        "aria-current",
        "step"
      );
      await expect(title).toHaveText("Sign in.");
    }
  );
});

// The cabinet is another origin: the link is read, not followed.
test(
  "should link Open the cabinet to the cabinet login",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("main").getByRole("link", { name: "Open the cabinet" })
    ).toHaveAttribute("href", "https://invest.evinvest.ltd/cabinet?login");
  }
);

test(
  "should have exactly one h1",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  }
);

for (const width of [390, 320]) {
  test.describe(`at ${width} px`, () => {
    test.use({ viewport: { width, height: 844 } });

    test(
      "should not scroll sideways on a phone",
      { tag: "@mobile" },
      async ({ page }) => {
        await page.goto("/");
        await page.evaluate(() => document.fonts.ready);
        // The drawn terrain label means the client has laid the page out.
        await expect(page.getByRole("main").locator("[data-on]")).toBeVisible({
          timeout: 15_000,
        });

        // Against the configured width, not `clientWidth`: a phone viewport
        // grows to fit overflowing content.
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
          .toBeLessThanOrEqual(width);
      }
    );
  });
}

test(
  'should show no "As of" date on the home page',
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();

    await expect(main.getByText(/\bAs of\b/)).toHaveCount(0);
  }
);

const PAPER_SECTIONS = [
  "Capital leaving China is landing on Vietnam’s coast.",
  "From the research desk.",
];

for (const name of PAPER_SECTIONS) {
  test(
    `should put "${name}" on the paper surface`,
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await page.goto("/");

      await expect(page.getByRole("region", { name })).toHaveAttribute(
        "data-surface",
        "paper"
      );
    }
  );
}

// The figures have no values yet (views/home/model/why-now.ts): neither the
// block, a placeholder nor its footnote mark may reach a reader.
test(
  'should show no "Why now" block while its figures have no values',
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("region", { name: PAPER_SECTIONS[0] })
    ).toBeVisible();

    await expect(main.getByText(/why now/i)).toHaveCount(0);
    await expect(main.getByText(/\[figure\]/i)).toHaveCount(0);
    await expect(main.getByText(/\[3\]/)).toHaveCount(0);
  }
);

test.describe("research list", () => {
  const TAIL_RISK_DEK = /^The four exposures we model/;
  const YIELD_DEK = /^Operating data from eleven coastal estates/;

  const research = (page: Page) =>
    page.getByRole("region", { name: "From the research desk." });
  const row = (page: Page, title: string) =>
    research(page).getByRole("link", { name: title });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // The drawn terrain label means the client has hydrated the page.
    await expect(page.getByRole("main").locator("[data-on]")).toBeVisible({
      timeout: 15_000,
    });
  });

  // The panel is `aria-hidden`, so its text is located by text and not by role.
  test(
    "should show the focused report in the preview panel and add no tab stop",
    { tag: "@desktop" },
    async ({ page }) => {
      const section = research(page);
      await row(page, "Vietnam Coastal Macro Report 2026").focus();

      await page.keyboard.press("Tab");

      await expect(row(page, "Vietnam Tail Risk Analysis")).toBeFocused();
      await expect(section.getByText(TAIL_RISK_DEK)).toBeVisible();
      await expect(section.getByText(YIELD_DEK)).toBeHidden();

      await page.keyboard.press("Tab");

      await expect(
        row(page, "Post-Pandemic Hospitality Yield Shifts")
      ).toBeFocused();
      await expect(section.getByText(YIELD_DEK)).toBeVisible();
      await expect(section.getByText(TAIL_RISK_DEK)).toBeHidden();

      await page.keyboard.press("Tab");

      // The panel's link comes after the rows and would be next if it were a
      // tab stop.
      await expect(page.locator(":focus")).toHaveCount(1);
      await expect(section.locator(":focus")).toHaveCount(0);
    }
  );

  // The seed catalogue has no covers, so this bites once a cover is shipped.
  test(
    "should show no broken image in the preview panel",
    { tag: "@desktop" },
    async ({ page }) => {
      const section = research(page);
      await section.scrollIntoViewIfNeeded();
      await expect(row(page, "Vietnam Tail Risk Analysis")).toBeVisible();

      // The panel is `aria-hidden` and a cover has no alt text, so the images
      // have no role to be located by.
      await expect
        .poll(() =>
          section
            .locator("img")
            .evaluateAll(images =>
              (images as HTMLImageElement[])
                .filter(image => !image.complete || image.naturalWidth === 0)
                .map(image => image.src)
            )
        )
        .toEqual([]);
    }
  );

  test(
    "should be a plain list without the preview panel on a phone",
    { tag: "@mobile" },
    async ({ page }) => {
      await expect(row(page, "Vietnam Tail Risk Analysis")).toBeVisible();
      await expect(research(page).getByText(TAIL_RISK_DEK)).toBeHidden();
    }
  );
});

// The files keep their source name in the URL, which the first assertion
// relies on: without it the second one could not fail.
test(
  "should load no Playfair font file",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    const fonts: string[] = [];
    page.on("request", request => {
      if (request.resourceType() === "font") fonts.push(request.url());
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);

    expect(fonts.filter(url => /SourceSerif/i.test(url))).not.toEqual([]);
    expect(fonts.filter(url => /playfair/i.test(url))).toEqual([]);
  }
);

// Indexing does not depend on the viewport, so one project is enough.
test(
  "should list the home page in the sitemap with its language alternates",
  { tag: "@desktop" },
  async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const entries = [
      ...(await response.text()).matchAll(/<url>([\s\S]*?)<\/url>/g),
    ].map(([, entry]) => ({
      path: new URL(entry.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "").pathname,
      alternates: Object.fromEntries(
        [...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(
          ([, language, href]) => [language, new URL(href).pathname]
        )
      ),
    }));
    const alternates = {
      en: "/",
      ru: "/ru",
      vi: "/vi",
      fr: "/fr",
      de: "/de",
      "x-default": "/",
    };

    for (const path of ["/", "/ru", "/vi", "/fr", "/de"]) {
      expect(entries).toContainEqual({ path, alternates });
    }
  }
);
