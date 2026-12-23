import { expect, test, type Page } from "@playwright/test";

import {
  clickUntilVisible,
  describeShellPage,
  pressUntilPressed,
} from "./shell-page";

// Behaviour of /hiring. No screenshots: the baseline is in sections.spec.ts.
// The suite runs without a backend, so the board has no roles and no
// application can be sent.

describeShellPage("/hiring", { en: "Hiring", ru: "Вакансии" });

const board = (page: Page) => page.getByRole("region", { name: "Open roles" });
const tab = (page: Page, name: string) =>
  board(page)
    .getByRole("group", { name: "Filter roles by team" })
    .getByRole("button", { name, exact: true });
const search = (page: Page) =>
  board(page).getByRole("textbox", { name: "Search roles" });

test.describe("role board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hiring");
    // Pressing a tab proves that React has hydrated the board.
    await pressUntilPressed(tab(page, "Investment"));
    await tab(page, "All").click();
  });

  test(
    "should reach and select every role tab with the keyboard",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      await search(page).focus();

      for (const name of [
        "All",
        "Investment",
        "Development",
        "Advisory",
        "Operations",
      ]) {
        await page.keyboard.press("Tab");
        await expect(tab(page, name)).toBeFocused();
        await page.keyboard.press("Enter");

        await expect(tab(page, name)).toHaveAttribute("aria-pressed", "true");
      }
    }
  );

  test(
    "should show the empty state and reset the search on Clear filters",
    { tag: ["@desktop", "@mobile"] },
    async ({ page }) => {
      const none = board(page).getByText("There are no open roles right now.");
      const noMatch = board(page).getByText("No roles match your search.");
      const clear = board(page).getByRole("button", { name: "Clear filters" });
      await expect(none).toBeVisible();
      await expect(board(page).getByText("0 roles")).toBeVisible();
      await expect(clear).toHaveCount(0);
      await search(page).fill("analyst");
      await tab(page, "Advisory").click();
      await expect(noMatch).toBeVisible();

      await clear.click();

      await expect(search(page)).toHaveValue("");
      await expect(tab(page, "All")).toHaveAttribute("aria-pressed", "true");
      await expect(none).toBeVisible();
      await expect(noMatch).toBeHidden();
    }
  );
});

test(
  "should show validation messages and send nothing on an empty application",
  { tag: ["@desktop", "@mobile"] },
  async ({ page }) => {
    const sent: string[] = [];
    page.on("request", request => {
      if (request.url().includes("/applications")) sent.push(request.url());
    });
    await page.goto("/hiring");
    const form = page.getByRole("region", { name: "Tell us where you fit." });

    await clickUntilVisible(
      form.getByRole("button", { name: "Send application" }),
      form.getByRole("alert").first()
    );

    await expect(form.getByRole("alert")).toHaveText([
      "Name must be at least 2 characters.",
      "Enter a valid email address.",
      "Please write a message.",
    ]);
    for (const name of ["Your name", "Email", "Where you'd fit"]) {
      await expect(form.getByRole("textbox", { name })).toHaveAttribute(
        "aria-invalid",
        "true"
      );
    }
    expect(sent).toEqual([]);
  }
);
