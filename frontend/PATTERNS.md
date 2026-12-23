# Frontend patterns

Conventions for this Next.js 16 (App Router) + FSD codebase. Keep them — they're
what makes the app fast (small client bundle, SSR/streaming) and the code easy to
reason about.

Reference: Next.js — [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).

---

## 1. Server by default, `"use client"` at the leaf

**Server Components are the default. Add `"use client"` only to the smallest
piece that actually needs the client — never to a whole section "to be safe".**

A file needs `"use client"` only for:

- state / event handlers (`useState`, `onClick`, `onChange`)
- lifecycle (`useEffect`) or custom hooks
- browser-only APIs (`window`, `document`, `localStorage`)

Everything else stays a Server Component (zero JS shipped, server-rendered).

> `"use client"` marks a **boundary**: once a file has it, every module it imports
> and every component it _renders directly_ is pulled into the client bundle. So
> putting it high in the tree drags huge static subtrees client-side. Push it down.

### Server wraps client islands

The server is always the wrapper; client bits are **islands** inside it. Two ways
to keep server-rendered UI inside a client component (neither pulls the server
code into the client bundle):

- **`children` / props slot** — a Client Component renders `{children}`; the
  Server Component passes server-rendered elements in.
  Example: `Stagger` (client) wraps the server-rendered member cards in
  `views/home/ui/leadership.tsx`.
- **Extract the interactive leaf** — pull just the handler into a tiny client
  component and render it from the server parent.

**Litmus test:** if a section is static except for one button, the section is a
Server Component and the button is the client island — not the other way around.

The exception is a component that is interactive _throughout_ — that
legitimately is one Client Component. Even then, pass static sub-sections as
`ReactNode` props from the server wrapper so they stay out of the client bundle.

### Context providers

React context needs a Client Component. Put `"use client"` on the provider, have
it accept `children`, and render it from a Server Component as deep as possible.
Server-Component children rendered _inside_ the provider's subtree still reach
client consumers nested below.

---

## 2. A/B testing — sections own it, pages don't

**A page must not know its sections are tested.** It renders `<Hero/>`,
`<Team/>` uniformly. Each section resolves its own variant.

Flow:

1. There is no `proxy.ts`. `getVariant("<key>")`
   (`features/ab-variant/get-variant.ts`) returns the control (first) variant in
   production without reading a cookie, so tested routes stay static; in
   development it reads the `ab_<key>` cookie that `DevAbPanel` writes.
2. A section's **Server** entry calls `await getVariant("<key>")`
   (`features/ab-variant`) and gets a typed variant.
3. It picks the variant **element on the server**
   (`variant === "b" ? <X/> : <Y/>`), so only the served variant's chunk ships.
4. It wraps the chosen element in `<ExperimentTracker experiment="..." variant={v}>` —
   the thin client island that fires `${experiment}_exposed` on mount and provides
   variant context to all interactive islands in the subtree.

Add an experiment: add a key to `experiments`, build a server wrapper for the
section that branches on `getVariant` and wraps with `<ExperimentTracker>`, done.
The dev overlay (`DevAbPanel`) picks it up automatically.

> In development reading the cookie makes the route dynamic; production never reads it.

---

## 3. Analytics — one feature, event sink only

All instrumentation goes through `features/analytics` and `features/ab-variant`:

- `<PostHogProvider>` — mount once in the root layout.
- `<ExperimentTracker experiment="..." variant={v}>` — wraps a section's server
  wrapper; fires `${experiment}_exposed` on mount and provides context.
- `useExperimentEvent()` — inside any client island in the section, returns a
  `track(action, props?, handler?)` function that emits `${experiment}_${action}`:
  ```tsx
  // fire directly
  track("cta_clicked", { cta: "explore" })

  // fire + run a side effect; handler controls order
  track("cta_clicked", { cta: "explore" }, (fire) => {
    fire();
    doSomethingElse();
  })
  ```
- `useCapture()` / `useAnalytics()` — hooks returning `capture(event, props)` for
  one-off events unrelated to an experiment (`useAnalytics` no-ops without a provider).

Rules:

- **Never import `posthog-js` directly.** `@evinvest/analytics` (re-exported by
  `features/analytics`) owns init/consent in one place.
- Analytics **records**, it never **decides** what to render (bucketing is owned
  by `features/ab-variant/get-variant.ts`).
- Call only from Client Components — never from Server Components / `next/headers`.
- Event names are `snake_case`, scoped `<surface>_<thing>_<action>`, and stable
  (they're the dashboard contract). Props are primitive and non-PII.

See `@evinvest/analytics`'s GUIDE (event taxonomy + recipes) for how to add an event.

---

## 4. Component size — 100–120 line cap

**A component file should not exceed 120 lines.** When it does, split it.

The cap forces the right decomposition: long components are almost always mixing
static layout with interactive logic, or cramming two distinct visual concerns
into one file. Splitting reveals the structure and usually also reduces the client
bundle (the static part becomes a Server Component).

Practical split strategies:

| Symptom | Split |
|---|---|
| Static block inside a client component | Extract as a Server Component, pass as `ReactNode` prop |
| Two independent visual regions | One file per region, compose in the parent |
| Reusable card / row layout | Move to `ui/` shared or a `*-shared.tsx` sibling |
| Complex hook logic | Extract to a `use*.ts` hook file |

> The 120-line budget includes imports and blank lines. JSDoc counts too.

---

## 5. FSD layering (where things go)

- `app/` — routing, root layout. Server by default.
- `views/` — page composition (e.g. `HomeView`). Agnostic of A/B.
- `features/` — behaviour slices: `analytics`, `ab-variant`, `error-monitoring`,
  `contact-message`, `job-application`, `publication-search`.
- `entities/` — domain data (`team`, …).
- `shared/` — reusable, app-agnostic: `ui/`, `lib/`, `config/`, `hooks/`.

Each slice exposes a public API via its `index.ts`; import from the slice root,
not deep paths.

---

## 6. Backend data — generated client behind entities

The Rust backend owns the HTTP contract. The flow is one-directional:

```
backend (utoipa) → backend/openapi.json → @hey-api/openapi-ts → shared/api/generated → entities/* → views/features
```

- **Never hand-edit `shared/api/generated/`** — regenerate with `nix run .#gen-api`
  (dumps `openapi.json`, then runs `npm run gen:api`). Commit both.
- **Consume via `@/shared/api`**, never reach into `generated/`. `shared/api/runtime.ts`
  injects `baseUrl: API_URL_INTERNAL` (else `NEXT_PUBLIC_API_URL`) on the server,
  `NEXT_PUBLIC_API_URL` in the browser, and is the only file codegen won't overwrite.
- **Entities wrap the transport in domain names** — `entities/vacancy` re-exports
  `listVacancies`/`getVacancy` + types; features/views depend on the entity, not `shared/api`.
- **Fetch in Server Components** — either `export const dynamic = "force-dynamic"` or
  ISR (`revalidate` + `vacancyCacheOptions`, as on `/hiring`) — and degrade
  gracefully (try/catch → empty state) so the build never needs the backend reachable.
  The hey-api client returns `{ data, error }` (no throw by default) — branch on it.

---

## 7. Gotcha — no two sibling `<Button asChild>`

Two sibling `@evinvest/uikit` `<Button asChild>` (Radix Slot → `<Link>`) **desync
hydration** under React 19 and one silently drops from the client DOM. For nav CTAs
(which are just links), use the uikit `<Button href>` (a plain `<a>`, no Slot), a
plain styled `<Link className={…}>` or a plain `<button onClick>` instead. A single `Button asChild`, or a non-`asChild`
`<Button onClick>`, is fine.

---

## 8. Microfrontends — never `<iframe>`

**Do not use `<iframe>` to embed another EV surface.** Iframes don't auto-size
(fixed-height hacks), trap their own scroll, can't share the host's tokens/fonts,
and bury their content in a separate document Google associates only weakly with
the page. Compose other surfaces **natively** through `@/shared/mfe` instead:

- **Document remote — `RemoteDocument`.** The remote is a self-contained static
  HTML document (the typst-built whitepaper / blog). Its `<body>` goes into the
  **light DOM**, its own `<style>` is stripped, and `document-body` in
  `redesign.css` styles it. It is a pure Server Component, so the text is in the
  first response. `/publications/whitepaper` and `/publications/[slug]` render it
  through `DocumentReader`, which streams it below the masthead behind a skeleton.

Notes that bite:
- **A document must not depend on its own CSS.** What a build needs beyond `prose`
  (formula glyphs, charts on paper, print-only lines) is restated in
  `document-body`. Check a changed build against it.
- **Keep the document routes dynamic.** A static route would let every `<Link>` to
  it prefetch the whole document, which is hundreds of kilobytes.
- **Trust boundary = treat as code.** Document HTML is operator-controlled (typst
  build), injected with no sandbox and **no sanitization** — doc sources are code.
  If it ever becomes user-/dynamically-sourced, gate it (DOMPurify).
- Degrade gracefully: a `RemoteDocument` whose source can't be loaded renders its
  `fallback` (a PDF link), so a missing doc build never breaks the page.

---

## 9. Motion — five primitives

Motion on this site is a **design system, not a set of one-off animations**.
Everything comes from `@/shared/ui/motion`, whose `tokens.ts` owns the curves and
durations the way `ev/color` owns colour. Never write an easing or a duration
inline; if a value is missing, add it to the tokens.

### Between pages

`RouteTransition` (application/layout) wraps the page in React's
`<ViewTransition>`, keyed by path: the old page fades out while the new one fades in
and settles. Header and footer stay. A filter or a search on the same path does not
animate. `RouteProgress` draws a line at the top of the window when a page takes
longer than 300ms; it starts from `onRouterTransitionStart` in
`instrumentation-client.ts`. Do not add a `loading.tsx` for this: it would commit the
status 200 before a page can answer 404.

### The primitives

| Primitive | Use for | Trigger |
|---|---|---|
| `Reveal` | one block arriving | scroll (`whileInView`), or `onMount` above the fold |
| `Settle` | a block that must be **there on first paint** (a primary CTA) and only firms up — opacity from `SETTLE_OPACITY`, half a `RISE`, no delay; instant under reduced motion | mount |
| `Stagger` + `StaggerItem` | a row/grid arriving in sequence | same |
| `Unveil` | a **framed picture** opening from its top edge down (the cabinet window) | scroll |
| `CountUp` | a figure counting up to its value, unless it is on screen at load | scroll |

Rules that are not negotiable:

- **One authored entrance per page.** It is the page title, which rises from behind
  its baseline (`title-rise` in `redesign.css`, CSS so that it starts with the first
  paint). On the home page the terrain rises with it. Section headings do not
  animate. Scroll reveals are for pictures and one lead block, not for every section.
- **`opacity` and `transform` only.** No `filter`, no `width`/`height`, no `top`.
  Anything else animates off the compositor and shows up as jank on the hero.
  The exception is `clip-path` on one box, in `Unveil` and `title-rise`.
- **Once.** `viewport={{ once: true }}` is the default and stays that way — a
  section that re-animates every time it scrolls back into view reads as broken.
- **`prefers-reduced-motion` puts content at rest from the start.** An element with
  a hidden start state carries `data-reveal`; `redesign.css` neutralises that state
  under reduced motion and without scripts. New CSS motion goes under
  `prefers-reduced-motion: no-preference`.
- **States are CSS.** `redesign.css` gives every control one transition. Use
  `link-line` (a rule that draws itself under a link), `tab-line` (the marker of a
  tab), `field-line` (the focus underline of a field) and `data-arrow` (an arrow
  that leans on hover) instead of a new effect.
- **Never wrap a `position: fixed` descendant in a moving `Reveal`.** An animated
  transform makes the wrapper that descendant's containing block. Use
  `from="none"` (pure fade).

### Visual tests

`tests/sections.spec.ts` waits for opacity **and** for `document.getAnimations()`
to have nothing one-shot still running — Playwright's `animations: "disabled"`
only freezes CSS animations, and `motion` drives these through the WAAPI. Adding
a reveal to a section needs no test change; adding a *looping* decoration does
(it is excluded by its infinite iteration count).

---

## 10. Redesigned site — shell, scope, type

- **Shell.** `SiteShell` (`application/layout`) renders the skip link, `SiteHeader`,
  `<main id="main">` and `SiteFooter`. The `app/[locale]/(site)` route group applies
  it without changing URLs. The 404, 403 and 401 files wrap themselves in it. The home
  page is in the group.
- **One `<main>`.** It is the shell's. A view renders no `<main>`, site header or
  site footer of its own. The header takes layout space, so a page adds no offset
  for it.
- **Scope.** The `data-redesign` attribute gives the subtree the gutter, section
  padding, grid, zero radius and no shadows
  (`application/styles/redesign.css`, see its header comment). A portal renders
  outside the scope, so it needs the attribute again, as the mobile menu does.
- **Fonts.** Inter for text and Source Serif 4 for headings, both on `<html>`
  (`application/layout/site-document.tsx`). The Source Serif Cyrillic faces are
  separate files with a `unicode-range`, so only a page with Cyrillic text
  downloads them.
- **Type.** Use the `type-*` utilities (`type-h1`, `type-body`, `type-nav`, …), not
  `text-*` sizes.
- **Page frame.** A page opens with `shared/ui/page-hero.tsx` (the one h1 and the
  lead). Form bands use `shared/ui/application-section.tsx` (`flushTop` right under the hero), offices use
  `shared/ui/offices-section.tsx`. Form controls are the underline `TextField` and
  `SubmitButton`. A link is an `ArrowLink` or an `OutlineButtonLink`.
- **Offices.** `shared/config/office-format.ts` formats every address on screen,
  from `OFFICES` in `shared/config/site.ts`.
- **Navigation lists.** `shared/config/navigation.ts` holds the header and footer
  links, with locale-free hrefs. An entry without `href` is not rendered;
  `resolveNav` applies that and `localePath`.
- **Logo.** `shared/ui/brand-logo.tsx` sets the wordmark as text in the heading
  face.
- **Status pages.** `shared/ui/status-page.tsx` is the body of the 404, 403, 401 and
  500 screens. `views/status` fills it for the first three; `error.tsx` takes its
  copy from `StatusCopyProvider`.

- **Paper band.** `data-surface="paper"` with `bg-background text-ink` turns a
  band inside the scope to ink on paper. Tokens keep their names.
