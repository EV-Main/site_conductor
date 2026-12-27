import { createHash } from "node:crypto";
import {
  expect,
  test,
  type APIRequestContext,
  type Page,
} from "@playwright/test";
import { z } from "zod";

// What search engines, messengers and crawlers read: the head, the social
// cards, the JSON-LD graph and robots.txt. None of it depends on the viewport,
// so every test is desktop only.

// Crawlers and messengers read the server's HTML.
test.use({ javaScriptEnabled: false });

const BRAND = "Expected Value Investment";

const HOME = [
  {
    path: "/",
    locale: "en",
    title: "Expected value, on the ground.",
    description:
      "Expected Value Investment is a Quy Nhon–based fund for Vietnam’s coastal real estate.",
  },
  {
    path: "/ru",
    locale: "ru",
    title: "Ожидаемая ценность, на месте.",
    description:
      "Expected Value Investment — фонд из Куинёна, инвестирующий в прибрежную недвижимость Вьетнама.",
  },
  {
    path: "/vi",
    locale: "vi",
    title: "Giá trị kỳ vọng, ngay tại chỗ.",
    description:
      "Expected Value Investment là quỹ đặt tại Quy Nhơn, đầu tư vào bất động sản ven biển Việt Nam.",
  },
  {
    path: "/fr",
    locale: "fr",
    title: "Valeur attendue, sur le terrain.",
    description:
      "Expected Value Investment est un fonds basé à Quy Nhon, consacré à l’immobilier côtier du Vietnam.",
  },
  {
    path: "/de",
    locale: "de",
    title: "Erwarteter Wert, vor Ort.",
    description:
      "Expected Value Investment ist ein Fonds mit Sitz in Quy Nhon für Küstenimmobilien in Vietnam.",
  },
];

const meta = (page: Page, key: string) =>
  page.locator(`meta[property="${key}"], meta[name="${key}"]`);

for (const { path, locale, title, description } of HOME) {
  test(
    `should title ${path} with the hero slogan and describe it with the fund sentence`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(path);

      const full = `${title} | ${BRAND}`;
      await expect(page).toHaveTitle(full);
      await expect(meta(page, "og:title")).toHaveAttribute("content", full);
      await expect(meta(page, "twitter:title")).toHaveAttribute(
        "content",
        full
      );
      for (const key of [
        "description",
        "og:description",
        "twitter:description",
      ])
        await expect(meta(page, key)).toHaveAttribute("content", description);
      await expect(meta(page, "og:image")).toHaveAttribute(
        "content",
        new RegExp(`/og/home\\.${locale}\\.png\\?v=[0-9a-f]{10}$`)
      );
    }
  );
}

const SECTIONS = [
  { section: "home", path: "" },
  { section: "team", path: "/team" },
  { section: "hiring", path: "/hiring" },
  { section: "publications", path: "/publications" },
  { section: "whitepaper", path: "/publications/whitepaper" },
  { section: "contact", path: "/contact" },
];

// The page names the production origin, so only the path and query are used.
async function fetchCard(page: Page, request: APIRequestContext, path: string) {
  await page.goto(path);
  const content = await meta(page, "og:image").getAttribute("content");
  const url = new URL(content ?? "");
  await expect(meta(page, "twitter:image")).toHaveAttribute(
    "content",
    url.href
  );
  const response = await request.get(url.pathname + url.search);
  expect(response.status(), url.href).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
  return { url, png: await response.body() };
}

for (const { section, path } of SECTIONS) {
  test(
    `should give the ${section} page its own 1200x630 card in every locale`,
    { tag: "@desktop" },
    async ({ page, request }) => {
      // Five page compiles on a cold dev server.
      test.slow();
      const hashes: string[] = [];

      for (const { locale } of HOME) {
        const prefix = locale === "en" ? "" : `/${locale}`;
        const { url, png } = await fetchCard(
          page,
          request,
          prefix + path || "/"
        );

        expect(url.pathname).toBe(`/og/${section}.${locale}.png`);
        // PNG signature, then the width and height of the IHDR chunk.
        expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
        expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([
          1200, 630,
        ]);
        // The version follows the bytes, or a messenger keeps the old card.
        const hash = createHash("sha256").update(png).digest("hex");
        expect(url.searchParams.get("v")).toBe(hash.slice(0, 10));
        hashes.push(hash);
      }

      expect(new Set(hashes).size).toBe(HOME.length);
    }
  );
}

test(
  "should not share a home card with a section",
  { tag: "@desktop" },
  async ({ page, request }) => {
    test.slow();
    const hashes: string[] = [];

    for (const { path } of SECTIONS) {
      const { png } = await fetchCard(page, request, path || "/");
      hashes.push(createHash("sha256").update(png).digest("hex"));
    }

    expect(new Set(hashes).size).toBe(SECTIONS.length);
  }
);

const GRAPHS = [
  { path: "/", language: "en" },
  { path: "/ru", language: "ru" },
  { path: "/vi", language: "vi" },
  { path: "/fr", language: "fr" },
  { path: "/de", language: "de" },
  { path: "/team", language: "en" },
  { path: "/vi/team", language: "vi" },
  { path: "/ru/hiring", language: "ru" },
  { path: "/fr/publications", language: "fr" },
  { path: "/de/publications/whitepaper", language: "de" },
  { path: "/ru/contact", language: "ru" },
  { path: "/terms", language: "en" },
  { path: "/privacy", language: "en" },
  { path: "/risk", language: "en" },
  // The legal text is English only, so its graph says so under any prefix.
  { path: "/ru/terms", language: "en" },
];

const GraphSchema = z.object({
  "@graph": z.array(z.record(z.string(), z.unknown())),
});

// An object with only an "@id" points at a node; anything more defines one.
function collectIds(
  value: unknown,
  defined: Set<string>,
  referenced: Set<string>
) {
  if (typeof value !== "object" || value === null) return;
  if ("@id" in value && typeof value["@id"] === "string")
    (Object.keys(value).length === 1 ? referenced : defined).add(value["@id"]);
  for (const child of Object.values(value))
    collectIds(child, defined, referenced);
}

for (const { path, language } of GRAPHS) {
  test(
    `should serve one self-contained JSON-LD graph in "${language}" on ${path}`,
    { tag: "@desktop" },
    async ({ page }) => {
      await page.goto(path);
      const script = page.locator('script[type="application/ld+json"]');
      await expect(script).toHaveCount(1);

      const data = GraphSchema.parse(
        JSON.parse((await script.textContent()) ?? "")
      );
      const defined = new Set<string>();
      const referenced = new Set<string>();
      collectIds(data["@graph"], defined, referenced);

      expect(referenced.size).toBeGreaterThan(0);
      expect([...referenced].filter(id => !defined.has(id))).toEqual([]);
      // The page's own node is first; WebSite lists every locale.
      expect(data["@graph"][0]).toMatchObject({ inLanguage: language });
    }
  );
}

const ASSISTANTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "Amzn-SearchBot",
  "Amzn-User",
];

const TRAINERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "Bytespider",
  "meta-externalagent",
  "MistralAI-Training",
  "cohere-ai",
];

// The rules each agent obeys: those of the group that names it.
function robotsRules(text: string) {
  const rules = new Map<string, string[]>();
  for (const group of text.split(/\n\s*\n/)) {
    const lines = group.split("\n").map(line => line.trim());
    const own = lines.filter(line => /^(dis)?allow:/i.test(line));
    for (const line of lines)
      if (line.startsWith("User-Agent: "))
        rules.set(line.slice("User-Agent: ".length), own);
  }
  return rules;
}

test(
  "should let answering assistants in and keep training crawlers out",
  { tag: "@desktop" },
  async ({ request }) => {
    const rules = robotsRules(await (await request.get("/robots.txt")).text());

    for (const agent of ["*", ...ASSISTANTS])
      expect(rules.get(agent), agent).toEqual(["Allow: /", "Disallow: /api/"]);
    for (const agent of TRAINERS)
      expect(rules.get(agent), agent).toEqual(["Disallow: /"]);
    expect(rules.size).toBe(1 + ASSISTANTS.length + TRAINERS.length);
  }
);
