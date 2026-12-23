import { SITE } from "@/shared/config/site";

// /llms.txt — a concise, AI-crawler-friendly description of the site (the
// llms.txt proposal). Honest expectation: most AI providers don't fetch it yet,
// so this is cheap future-proofing. Config-driven + static.
export const dynamic = "force-static";

const body = `# ${SITE.name} (${SITE.alternateName})

> ${SITE.description}

## About
- Focus: coastal real estate in Quy Nhon, Vietnam.
- Offices: Quy Nhon (head office) and Ho Chi Minh City (representative office).

## Pages
- [Home](${SITE.url}/): the fund, its thesis and the latest research.
- [Publications](${SITE.url}/publications): research and field notes.
- [Publications feed](${SITE.url}/publications/feed.xml): RSS of the above, newest first.
- [Whitepaper](${SITE.url}/publications/whitepaper): the standing thesis, also as [PDF](${SITE.url}/whitepaper.pdf).
- [Team](${SITE.url}/team): leadership and offices.
- [Hiring](${SITE.url}/hiring): open roles.
- [Contact](${SITE.url}/contact): form, email and offices.

## Legal (drafts pending legal review, not binding)
- [Terms of Service](${SITE.url}/terms)
- [Privacy Policy](${SITE.url}/privacy)
- [Risk Disclosure](${SITE.url}/risk)

## Notes
- All figures are targets, not guarantees; investing carries risk.
`;

export function GET() {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
