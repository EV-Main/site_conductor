import { expect, test } from "@playwright/test";

import { describeShellPage } from "./shell-page";

// Behaviour of /team. No screenshots: the baseline is in sections.spec.ts.

describeShellPage("/team", { en: "Team", ru: "Команда" });

const LOCALES = [
  {
    path: "/team",
    offices: "Offices",
    officeNames: ["Quy Nhon Head Office", "Ho Chi Minh Representative"],
    next: "Work with us, or talk to us.",
    links: [
      { name: "Hiring", href: "/hiring" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    path: "/ru/team",
    offices: "Офисы",
    officeNames: ["Головной офис в Куинёне", "Представительство в Хошимине"],
    next: "Работайте с нами или напишите нам.",
    links: [
      { name: "Вакансии", href: "/ru/hiring" },
      { name: "Контакты", href: "/ru/contact" },
    ],
  },
];

// Content and hrefs do not depend on the viewport, so one project is enough.
for (const { path, offices, officeNames, next, links } of LOCALES) {
  test(
    `should show both leaders and both offices on ${path}`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(path);

      // Names are not translated.
      for (const name of ["Elisey Zhikharev", "Valeriy Sakharov"]) {
        await expect(
          page.getByRole("heading", { level: 3, name })
        ).toBeVisible();
      }
      await expect(
        page
          .getByRole("region", { name: offices })
          .getByRole("heading", { level: 3 })
      ).toHaveText(officeNames);
    }
  );

  test(
    `should link to Hiring and Contact in the same locale on ${path}`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(path);
      const section = page.getByRole("region", { name: next });

      for (const { name, href } of links) {
        await expect(section.getByRole("link", { name })).toHaveAttribute(
          "href",
          href
        );
      }
    }
  );
}
