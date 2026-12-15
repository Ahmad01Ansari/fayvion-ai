# SEO audit — https://www.fayvionai.com

_Generated 2026-12-15T11:57:20.733Z · 1 pages fetched, full sitemap coverage · seo-audit 2.2.1_

## SEO Score: 86/100 (1 pages fetched, full sitemap coverage)

1 pages scored · 0 capped at 60 by a P1 · site-level penalty 6.

| Severity | Count | Meaning |
|---|---:|---|
| P1 | 0 | Crawl or index blocker — the page may not be indexed at all |
| P2 | 2 | Indexed but misrepresented |
| P3 | 3 | Hygiene |

### Where the points went (`docs/11` rows)

| Category | P1 | P2 | P3 | ≈ points lost |
|---|---:|---:|---:|---:|
| Indexability & crawl foundation | 0 | 2 | 1 | 12 |
| Rendering & mobile parity | 0 | 0 | 0 | 0 |
| Structured data | 0 | 0 | 0 | 0 |
| Metadata quality | 0 | 0 | 0 | 0 |
| Internationalization | 0 | 0 | 0 | 0 |
| Headings, semantics & links | 0 | 0 | 1 | 2 |
| Images | 0 | 0 | 0 | 0 |

Core Web Vitals are not in this number: they come from CrUX field data, not from fetching a page (`docs/05`).

## GEO Score: 60/100 (provisional — automated) · capped at 60 by a GEO blocker

| Category | Points | / Max | Basis |
|---|---:|---:|---|
| AI crawler configuration | 0 | 20 | no explicit AI-crawler position in robots.txt |
| Extractable rendering | 20 | 20 | 1/1 pages carry their own subject in the raw HTML |
| Extractable content structure _(heuristic)_ | 15 | 15 | 1/1 pages have ≥2 h2/h3 and a list or table (heuristic — whether sections lead with a direct answer needs a reader) |
| Entity authority | 16 | 20 | homepage: Organization entity, 3 sameAs link(s), no WebSite node — About page and author bylines still need a human check |
| Classic-SEO prerequisite | 13 | 15 | round(SEO Score 86 × 0.15) |
| No wasted/counterproductive GEO effort _(heuristic)_ | 10 | 10 | not measurable by fetching pages — awarded provisionally; verify no unsourced 'AI SEO' tactics were shipped |

Caveat: these are technical SEO/GEO readiness scores, not a ranking or traffic guarantee. Off-page factors — backlinks, content quality, competition — are out of scope and are not measured here.

## Crawler access (robots.txt, resolved per RFC 9309)

| Crawler | Kind | Used by | Homepage | Rule group |
|---|---|---|---|---|
| Googlebot | Search engine | Google (and Brave, which follows Googlebot rules) | ✅ allowed | `*` |
| Bingbot | Search engine | Bing, plus DuckDuckGo and Yahoo results (largely Bing-sourced) and Copilot answers built on Bing | ✅ allowed | `*` |
| YandexBot | Search engine | Yandex | ✅ allowed | `*` |
| Applebot | Search engine | Apple — Siri, Spotlight, Safari Suggestions | ✅ allowed | `*` |
| DuckDuckBot | Search engine | DuckDuckGo's own crawler | ✅ allowed | `*` |
| Baiduspider | Search engine | Baidu | ✅ allowed | `*` |
| Yeti | Search engine | Naver | ✅ allowed | `*` |
| SeznamBot | Search engine | Seznam | ✅ allowed | `*` |
| OAI-SearchBot | AI search / answers | ChatGPT search | ✅ allowed | `*` |
| ChatGPT-User | AI, user-triggered | ChatGPT, fetching on a user's request | ✅ allowed | `*` |
| GPTBot | AI training | OpenAI model training | ✅ allowed | `*` |
| Claude-SearchBot | AI search / answers | Claude search | ✅ allowed | `*` |
| Claude-User | AI, user-triggered | Claude, fetching on a user's request | ✅ allowed | `*` |
| ClaudeBot | AI training | Anthropic model training | ✅ allowed | `*` |
| PerplexityBot | AI search / answers | Perplexity search index | ✅ allowed | `*` |
| Perplexity-User | AI, user-triggered | Perplexity, fetching on a user's request | ✅ allowed | `*` |
| Google-Extended | AI training | Gemini training & grounding (not Search) | ✅ allowed | `*` |
| Applebot-Extended | AI training | Apple model training (not Siri/Spotlight) | ✅ allowed | `*` |
| Meta-ExternalAgent | AI training | Meta model training | ✅ allowed | `*` |
| Meta-WebIndexer | AI search / answers | Meta AI search results and citations | ✅ allowed | `*` |
| Meta-ExternalFetcher | AI, user-triggered | Meta AI, fetching on a user's request (may bypass robots.txt) | ✅ allowed | `*` |
| Amazonbot | AI training | Amazon products and services; may train Amazon AI models | ✅ allowed | `*` |
| Amzn-SearchBot | AI search / answers | Alexa and Amazon search experiences (not AI training) | ✅ allowed | `*` |
| Amzn-User | AI, user-triggered | Alexa, fetching on a user's request | ✅ allowed | `*` |
| CCBot | AI training | Common Crawl (feeds many models) | ✅ allowed | `*` |
| Bytespider | AI training | ByteDance model training | ✅ allowed | `*` |
| DuckAssistBot | AI search / answers | DuckDuckGo AI answers | ✅ allowed | `*` |
| MistralAI-User | AI, user-triggered | Mistral Vibe, fetching on a user's request | ✅ allowed | `*` |
| MistralAI-Index | AI search / answers | Mistral search index (not AI training) | ✅ allowed | `*` |
| MistralAI-Training | AI training | Mistral model training | ✅ allowed | `*` |

Allowing or blocking an AI crawler is a policy decision (`docs/10`), not a defect. Blocking a search engine is a defect unless someone decided it.

## Findings

### P1 — blockers

None.

### P2 — misrepresentation (2)

- **No sitemap URLs found (none advertised in robots.txt, and /sitemap.xml is missing or empty). Only the homepage was audited.**
  - `/sitemap.xml`
  - Rule: `docs/06` · Indexability & crawl foundation
- **No `rel=canonical`. Without one, Google picks a canonical from the duplicate cluster itself — and it may not pick this URL.**
  - `/`
  - Rule: `docs/01` · Indexability & crawl foundation

### P3 — hygiene (3)

- **robots.txt takes no explicit position on AI crawlers. Training, AI-search and user-triggered fetching are three different decisions; defaulting silently is not one of them.**
  - `/robots.txt`
  - Rule: `docs/10` · GEO (AI search readiness)
- **`<priority>` / `<changefreq>` are ignored by Google. They only make the file bigger.**
  - `https://fayvionai.com/sitemap.xml`
  - Rule: `docs/06` · Indexability & crawl foundation
- **Heading level jumps from h2 to h4 ("Subscribe to our newsletter"). Headings are structure, not type size.**
  - `/`
  - Rule: `docs/04` · Headings, semantics & links


## Pages fetched

- `/` — 200 — FAYVION AI — Believe. Build. Beyond.
