import type { MetadataRoute } from "next";
import { SITE } from "@/shared/config/site";

// Static route — reads only build-time env, so it stays statically generated
// (and cached) even though the page is dynamic via the layout's await cookies().
export const dynamic = "force-static";

// The owner's policy: assistants that answer a reader with a link to us are
// welcome, crawlers that collect training data are not. Names are those the
// vendors document. The CDN prepends its own block to this file in production.

// AI search indexes and fetches made on a user's request.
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

// Model training. `Google-Extended` and `Applebot-Extended` are opt-out tokens,
// not crawlers: search indexing by Googlebot and Applebot is unaffected.
// `anthropic-ai` and `Claude-Web` are Anthropic's retired names.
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

// Repeated into the assistants' group rather than written once, because
// robots.txt has no inheritance: a crawler obeys the group that names it and
// ignores the `*` group entirely, so without this it would be exempt from the
// `/api/` disallow.
//
// The retired landing paths are not disallowed: they answer 404,
// and a crawler barred from a URL never sees its status — the old entries
// would linger in the index instead of dropping out.
const DISALLOW = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: ASSISTANTS, allow: "/", disallow: DISALLOW },
      { userAgent: TRAINERS, disallow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
