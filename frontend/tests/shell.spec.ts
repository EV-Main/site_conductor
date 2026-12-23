import { expect, test, type Locator, type Page } from "@playwright/test";

// Behaviour of the redesign shell (header, mobile menu, footer, skip link) and
// of its pages' indexing rules. No screenshots: baselines are in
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

test.describe("mobile menu", () => {
  const trigger = (page: Page) =>
    page.getByRole("button", { name: "Menu", exact: true });
  const menu = (page: Page) => page.getByRole("dialog", { name: "Site menu" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/terms");
    await clickUntilVisible(trigger(page), menu(page));
  });

  test(
    "should close on Escape and return focus to the Menu button",
    { tag: "@mobile" },
    async ({ page }) => {
      await page.keyboard.press("Escape");

      await expect(menu(page)).toBeHidden();
      await expect(trigger(page)).toBeFocused();
    }
  );

  test(
    "should close on the Close button",
    { tag: "@mobile" },
    async ({ page }) => {
      await menu(page).getByRole("button", { name: "Close" }).click();

      await expect(menu(page)).toBeHidden();
    }
  );

  test(
    "should close when a navigation link is followed",
    { tag: "@mobile" },
    async ({ page }) => {
      await menu(page).getByRole("link", { name: "Contact" }).click();

      await expect(page).toHaveURL("/contact");
      await expect(menu(page)).toBeHidden();
    }
  );
});

const LOCALISED_HEADER = [
  {
    path: "/contact",
    nav: "Main",
    current: "Contact",
    other: "Team",
    nameField: "Your name",
    submit: "Send message",
  },
  {
    path: "/ru/contact",
    nav: "Основная навигация",
    current: "Контакты",
    other: "Команда",
    nameField: "Ваше имя",
    submit: "Отправить сообщение",
  },
];

for (const {
  path,
  nav,
  current,
  other,
  nameField,
  submit,
} of LOCALISED_HEADER) {
  test(
    `should mark the current page in the header nav and hydrate cleanly on ${path}`,
    { tag: "@desktop" },
    async ({ page }) => {
      const errors: string[] = [];
      page.on("console", message => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", error => errors.push(error.message));

      await page.goto(path);
      // An empty submit is rejected on the client, which proves that React has
      // hydrated the page before the console is read.
      const field = page.getByRole("textbox", { name: nameField });
      await clickUntilVisible(
        page.getByRole("button", { name: submit }),
        page.getByRole("alert").first()
      );
      await expect(field).toHaveAttribute("aria-invalid", "true");

      // Soft: a wrong `aria-current` below is reported along with its cause.
      expect.soft(errors.filter(text => /hydrat/i.test(text))).toEqual([]);

      const header = page.getByRole("navigation", { name: nav });
      await expect(header.getByRole("link", { name: current })).toHaveAttribute(
        "aria-current",
        "page"
      );
      await expect(
        header.getByRole("link", { name: other })
      ).not.toHaveAttribute("aria-current");
    }
  );
}

test.describe("footer", () => {
  test(
    "should give every link a destination and every column heading a link",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await page.goto("/contact");
      const footer = page.getByRole("contentinfo");
      const headings = footer.getByRole("heading", { level: 2 });

      await expect(headings).toHaveText([
        "Fund",
        "Company",
        "Investors",
        "Legal",
      ]);
      const linksPerColumn = await headings.evaluateAll(nodes =>
        nodes.map(
          node => node.parentElement?.querySelectorAll("a[href]").length ?? 0
        )
      );
      // "Portfolio" has no page, so "Fund" lists three of its four entries.
      expect(linksPerColumn).toEqual([3, 3, 2, 3]);
      const hrefs = await footer
        .getByRole("link")
        .evaluateAll(links => links.map(link => link.getAttribute("href")));
      expect(hrefs.length).toBeGreaterThan(0);
      expect(hrefs.filter(href => !href || href === "#")).toEqual([]);
    }
  );

  test(
    "should open the risk disclosure from its link",
    { tag: ["@desktop", "@mobile"] },
    async ({ page, request }) => {
      await page.goto("/contact");
      const link = page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Read the risk disclosure" });

      await expect(link).toHaveAttribute("href", "/risk");
      expect((await request.get("/risk")).status()).toBe(200);
      await link.click();

      await expect(page).toHaveURL("/risk");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  );
});

// The cabinet is another origin: the tests read the link and never follow it.
// The URL is written out, so that a change of CABINET_LOGIN_URL
// (shared/config/site.ts) is seen here.
const CABINET = "https://invest.evinvest.ltd/cabinet?login";

async function expectCabinetLinks(scope: Locator) {
  for (const name of ["Investor login", "Open an account"]) {
    const link = scope.getByRole("link", { name });

    await expect(link).toHaveAttribute("href", CABINET);
    await expect(link).not.toHaveAttribute("target");
  }
}

test.describe("cabinet links", () => {
  test.describe("in the wide header", () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test(
      "should point to the cabinet login in the same tab",
      { tag: "@desktop" },
      async ({ page }) => {
        await page.goto("/contact");

        await expectCabinetLinks(page.getByRole("banner"));
      }
    );
  });

  test(
    "should point to the cabinet login from the footer",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await page.goto("/contact");

      await expectCabinetLinks(page.getByRole("contentinfo"));
    }
  );

  test(
    "should point to the cabinet login from the mobile menu",
    { tag: "@mobile" },
    async ({ page }) => {
      await page.goto("/contact");
      const menu = page.getByRole("dialog", { name: "Site menu" });
      await clickUntilVisible(
        page.getByRole("button", { name: "Menu", exact: true }),
        menu
      );

      await expectCabinetLinks(menu);
    }
  );
});

const STRATEGY = [
  {
    home: "/",
    nav: "Main",
    strategy: "Strategy",
    others: ["Publications", "Team", "Hiring", "Contact"],
    whitepaper: "/publications/whitepaper",
  },
  {
    home: "/ru",
    nav: "Основная навигация",
    strategy: "Стратегия",
    others: ["Публикации", "Команда", "Вакансии", "Контакты"],
    whitepaper: "/ru/publications/whitepaper",
  },
];

for (const { home, nav, strategy, others, whitepaper } of STRATEGY) {
  test(
    `should lead from Strategy to the whitepaper and mark only it on ${home}`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(home);
      const header = page.getByRole("navigation", { name: nav });
      const link = header.getByRole("link", { name: strategy });
      await expect(link).toHaveAttribute("href", whitepaper);

      await link.click();

      await expect(page).toHaveURL(whitepaper);
      await expect(link).toHaveAttribute("aria-current", "page");
      // "Publications" is the parent path, so it must not be marked as well.
      for (const name of others) {
        await expect(header.getByRole("link", { name })).not.toHaveAttribute(
          "aria-current"
        );
      }
    }
  );
}

test(
  "should focus the first invalid field when the contact form is submitted",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/contact");
    const name = page.getByRole("textbox", { name: "Your name" });
    const email = page.getByRole("textbox", { name: "Email" });
    const submit = page.getByRole("button", { name: "Send message" });

    await clickUntilVisible(submit, page.getByRole("alert").first());

    await expect(name).toBeFocused();
    await expect(name).toHaveAccessibleDescription(
      "Name must be at least 2 characters."
    );

    await name.fill("Jane Doe");
    await submit.click();

    await expect(email).toBeFocused();
    await expect(email).toHaveAccessibleDescription(
      "Enter a valid email address."
    );
  }
);

// Below lg the header is sticky, so it can be used from the middle of a page
// without scrolling back first.
test(
  "should open a header link at the top and restore the scroll on Back",
  { tag: "@mobile" },
  async ({ page }) => {
    const scrollY = () => page.evaluate(() => window.scrollY);
    await page.goto("/");
    // The drawn terrain label means the client has hydrated the page.
    await expect(page.getByRole("main").locator("[data-on]")).toBeVisible({
      timeout: 15_000,
    });
    await page.evaluate(() =>
      window.scrollTo({ top: 1500, behavior: "instant" })
    );
    await expect.poll(scrollY).toBe(1500);
    const menu = page.getByRole("dialog", { name: "Site menu" });
    // Not `click()`: it first scrolls the sticky button out of the page's
    // `scroll-padding-top`, which moves the position under test. A tap does not.
    await page
      .getByRole("button", { name: "Menu", exact: true })
      .dispatchEvent("click");

    await menu.getByRole("link", { name: "Contact" }).click();

    await expect(page).toHaveURL("/contact");
    await expect(
      page.getByRole("heading", { level: 1, name: "Contact" })
    ).toBeVisible();
    await expect.poll(scrollY).toBe(0);

    await page.goBack();

    await expect(page).toHaveURL("/");
    await expect.poll(scrollY).toBe(1500);
  }
);

test(
  "should move focus to main through the skip link",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/contact");
    const skip = page.getByRole("link", { name: "Skip to content" });

    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page.getByRole("main")).toBeFocused();
  }
);

// The titles of shared/seo/locale-metadata.ts under the template of
// application/metadata.ts. The head does not depend on the viewport.
const TITLES = [
  { path: "/", title: "Coastal real estate in Quy Nhon, Vietnam" },
  { path: "/publications", title: "Publications" },
  { path: "/team", title: "Team" },
  { path: "/hiring", title: "Hiring" },
  { path: "/contact", title: "Contact" },
];

for (const { path, title } of TITLES) {
  test(
    `should set the document title on ${path}`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveTitle(`${title} | Expected Value Investment`);
    }
  );
}

test(
  "should show the Gia Lai address of the head office on the contact page",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    await page.goto("/contact");

    const office = page
      .getByRole("region", { name: "Offices" })
      .getByRole("listitem")
      .filter({
        has: page.getByRole("heading", { name: "Quy Nhon Head Office" }),
      });

    await expect(office).toContainText("01 Nguyễn Tất Thành");
    await expect(office).toContainText("Quy Nhơn, Gia Lai 590000");
  }
);

test.describe("llms.txt", () => {
  test(
    "should serve a plain text map of the live pages",
    { tag: "@desktop" },
    async ({ request }) => {
      const response = await request.get("/llms.txt");

      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("text/plain");
      // The origin is configurable, so only the paths are compared.
      const linked = [
        ...(await response.text()).matchAll(/\]\(([^)]+)\)/g),
      ].map(match => new URL(match[1]).pathname);
      expect(linked).toEqual(
        expect.arrayContaining([
          "/",
          "/publications",
          "/publications/whitepaper",
          "/team",
          "/hiring",
          "/contact",
        ])
      );
    }
  );

  test(
    "should redirect the /en form to the unprefixed file",
    { tag: "@desktop" },
    async ({ request }) => {
      const response = await request.get("/en/llms.txt", { maxRedirects: 0 });

      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe("/llms.txt");
    }
  );
});

// Indexing rules do not depend on the viewport, so one project is enough.
// A meta tag has no role or name, hence the CSS locator.
test.describe("search indexing", () => {
  for (const path of ["/terms", "/privacy", "/risk"]) {
    test(
      `should keep the draft page ${path} out of search indexes`,
      { tag: "@desktop" },
      async ({ page }) => {
        await page.goto(path);

        await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
          "content",
          /noindex/
        );
      }
    );
  }

  test(
    "should let search engines index the contact page",
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto("/contact");

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.locator('meta[name="robots"][content*="noindex"]')
      ).toHaveCount(0);
    }
  );

  test(
    "should list the contact page and no legal page in the sitemap",
    { tag: "@desktop" },
    async ({ request }) => {
      const response = await request.get("/sitemap.xml");
      expect(response.status()).toBe(200);
      const paths = [
        ...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ].map(match => new URL(match[1]).pathname);

      expect(paths).toContain("/contact");
      expect(
        paths.filter(path => /\/(terms|privacy|risk)$/.test(path))
      ).toEqual([]);
    }
  );

  // The articles are those of the committed seed
  // (entities/publication/model); each exists in English only.
  test(
    "should list each publication article once and neither the whitepaper nor a legal draft",
    { tag: "@desktop" },
    async ({ request }) => {
      const response = await request.get("/sitemap.xml");
      expect(response.status()).toBe(200);
      const paths = [
        ...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ].map(match => new URL(match[1]).pathname);

      expect(
        paths.filter(path => path.includes("/publications/")).sort()
      ).toEqual([
        "/publications/hospitality_yield_shifts",
        "/publications/vietnam_coastal_2026",
        "/publications/vietnam_tail_risk",
      ]);
      expect(
        paths.filter(path => /\/(terms|privacy|risk)$/.test(path))
      ).toEqual([]);
    }
  );

  for (const page of ["/publications", "/team", "/hiring"]) {
    test(
      `should list ${page} in the sitemap with its language alternates`,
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
          en: page,
          ru: `/ru${page}`,
          vi: `/vi${page}`,
          fr: `/fr${page}`,
          de: `/de${page}`,
          "x-default": page,
        };

        for (const path of [
          page,
          `/ru${page}`,
          `/vi${page}`,
          `/fr${page}`,
          `/de${page}`,
        ]) {
          expect(entries).toContainEqual({ path, alternates });
        }
      }
    );
  }
});
