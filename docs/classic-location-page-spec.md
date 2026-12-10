# Classic Location Page — Strapi Content Spec (`section.*` components)

Reference for building Brandstory **location landing pages that use the original `section.*` components** (everything on the Location Page dynamic zone that is **not** prefixed `hash.`). Each component below lists every field, how the frontend actually renders it, and the exact content used on the reference pages.

Reference pages (content only, media omitted):

| Page | `fullPath` | Used for |
|---|---|---|
| **SEO Services in New York for Business Growth** (latest page built with these components) | `testing` | banner, client-logos, accordion1, our-process, card-slider, first-30-days, industry-results, services-sec, team-performance, testimonials, reviews-cta, whyyourpartner, vertical-tab, adv, faq |
| **Growth marketing agency, Denver** (classic AEO-style page) | `growth-marketing-agency-denver` | whystrategic, whyaeomatters, outcome, thepeople, casestudy, accordion2, yourbrandyourstrategy, horizontaltab |
| Hero draft (no live page uses it yet) | — | banner-consultation |

New pages must copy the reference structure, field usage, tone and length. Change only what has to be localised.

---

## 1. Output contract

Return **only** valid JSON, no markdown fences, no commentary:

```json
{
  "locationPages": [
    {
      "pageTitle": "…",
      "fullPath": "…",
      "seotitle": "…",
      "seodescription": "…",
      "sections": [ /* section.* components in a valid order from section 4 */ ]
    }
  ]
}
```

Each page is created in Strapi through the Document Service (create, then publish). The JSON must be valid on the first attempt.

### Page-level fields (collection type `location-page`)

| Field | Type | Rule |
|---|---|---|
| `pageTitle` | string | Page name, e.g. `SEO Services in New York`. |
| `fullPath` | uid / string | Unique kebab-case slug, no leading `/`. |
| `seotitle` | string | 50–60 characters. |
| `seodescription` | string | 140–160 characters. |
| `sections` | dynamic zone array | Ordered list of `section.*` components. |

Reference meta (`testing` page):

- `pageTitle`: `SEO Services in New York for Business Growth`
- `seotitle`: `Leading SEO Company in New York | BrandStory Global`
- `seodescription`: `BrandStory Global is a leading SEO company in New York, delivering customized SEO strategies that improve rankings, increase organic traffic, and generate quality leads.`

The site appends a **latest-blogs strip** and a **site-wide contact popup** to every page built with these components. Do not add either to `sections`.

---

## 2. Hard rules

1. **Exact names.** Use only the field names and `__component` UIDs in this document. Do not invent fields, components or UIDs.
2. **Every section object starts with** `"__component": "section.…"`.
3. **No media.** Never output `img`, `image`, `logos`, `avatar`, `icon`, `platformIcon`, `ctaImage`, `numImg`, or any media object. Do not invent URLs, IDs or `null` image keys. Omit the key. Images are attached later in Strapi Admin (section 7).
4. **No Strapi system keys.** Never output `id`, `documentId`, `createdAt`, `updatedAt`, `publishedAt`.
5. **Use the correct format per field type** (section 3). A plain string where `blocks` is required (or the reverse) breaks the seed or renders blank.
6. **No arrows in button labels.** The frontend adds the arrow icon itself.
7. **Omit empty optional fields** instead of sending empty strings.
8. **Do not invent facts.** No invented statistics, case-study metrics, client names, quotes or review text.
   - Case-study numbers and company numbers must come from the brief or the reference pages.
   - Testimonials must be real, supplied quotes. The two testimonials on the `testing` reference page are placeholders and must **not** be copied to other pages; if no real testimonials are supplied, omit `section.testimonials`.
   - Google reviews on `section.reviews-cta` are real company reviews and may be copied unchanged.
9. **No guarantees.** No promised rankings, traffic, revenue or AI citations. Use evidence wording ("helped", "reported", "can").
10. **Spelling and tone** follow the reference: British spelling (`optimise`, `prioritise`, `neighbourhood`, `enquiries`), short direct sentences, buyer-led language, no hype.
11. **Counts matter.** Keep the item counts shown in each component's "Reference length" column (rows marked `items`).
12. **Reference length.** The "Reference length" column is the word range (or item count) on the reference page. Stay inside that range ±15%. Do not return one-line copy where the reference uses full paragraphs.
13. **Plain text only in string fields.** Several string/text fields are injected as HTML by the frontend. Do not put tags, entities or markdown in them. Use plain words and punctuation only.
14. **Contact URL** used across the reference: `https://brandstoryglobal.com/contact-us` (site-relative `/contact-us` is also valid). Empty or `#` button links fall back to `/contact-us`.

---

## 3. Field formats

| Type | Format |
|---|---|
| `string` | Plain short text. |
| `text` | Plain long text. **Not** blocks. |
| `blocks` | Array of block nodes (below). **Never a plain string.** |
| `integer` | Number, e.g. `5`. |
| `boolean` | `true` or `false`. |
| `enumeration` | One of the listed values. |
| `media` | **Omit.** |
| `component` | Object (single) or array of objects (repeatable) with the nested fields listed. |

### `blocks` shape

One paragraph:

```json
[
  { "type": "paragraph", "children": [ { "type": "text", "text": "Paragraph text." } ] }
]
```

Several paragraphs: add more paragraph objects (one per paragraph, no `\n` inside `text`).

Paragraph followed by a bulleted list (used only by `section.vertical-tab` tabs):

```json
[
  { "type": "paragraph", "children": [ { "type": "text", "text": "Intro sentence." } ] },
  {
    "type": "list",
    "format": "unordered",
    "children": [
      { "type": "list-item", "children": [ { "type": "text", "text": "First point" } ] },
      { "type": "list-item", "children": [ { "type": "text", "text": "Second point" } ] }
    ]
  }
]
```

Use only paragraphs, except for the bulleted lists described above. No headings, bold or links.

---

## 4. Section catalogue and order

There are 24 components. Use only the ones the page needs; each is optional.

| UID | Role | Family |
|---|---|---|
| `section.banner` | Hero with H1, supporting line, intro, animated stats | classic |
| `section.banner-consultation` | Newer hero with audit card (not yet used on a live page) | new |
| `section.client-logos` | Client logo marquee (logos added in Admin) | new |
| `section.accordion1` | Intro + expandable list of services/challenges | classic |
| `section.our-process` | Numbered process timeline with CTA button | new |
| `section.card-slider` | Horizontal card carousel | new |
| `section.first-30-days` | Four-week timeline with outcome box | new |
| `section.industry-results` | Metric result cards with links | new |
| `section.services-sec` | Card grid of services or industries | classic |
| `section.team-performance` | Team/proof cards with image | new |
| `section.testimonials` | Client quotes | classic |
| `section.reviews-cta` | Google rating, review carousel, CTA panel | new |
| `section.whyyourpartner` | Three "why us" cards | classic |
| `section.vertical-tab` | Vertical tab list | classic |
| `section.adv` | Closing call to action | classic |
| `section.faq` | FAQ accordion | classic |
| `section.whystrategic` | Narrative block with checklist | classic |
| `section.whyaeomatters` | Three "why now" cards | classic |
| `section.outcome` | Two-column outcome cards | classic |
| `section.thepeople` | Team narrative with bullet list | classic |
| `section.casestudy` | Goal / solution / result cards | classic |
| `section.accordion2` | Step list with intro | classic |
| `section.yourbrandyourstrategy` | Three coloured pillar cards | classic |
| `section.horizontaltab` | Horizontal tab selector | classic |

### Layout A — newer service page (order used on the `testing` reference page)

`section.banner` → `section.client-logos` → `section.accordion1` → `section.our-process` → `section.card-slider` → `section.first-30-days` → `section.industry-results` → `section.services-sec` → `section.team-performance` → `section.testimonials` (only with real quotes) → `section.reviews-cta` → `section.whyyourpartner` → `section.vertical-tab` → `section.adv` → `section.faq`

### Layout B — classic AEO-style page (order used on the Denver reference page)

`section.banner` → `section.whystrategic` → `section.services-sec` → `section.whyaeomatters` → `section.outcome` → `section.thepeople` → `section.casestudy` → `section.accordion1` → `section.accordion2` → `section.yourbrandyourstrategy` → `section.whyyourpartner` → `section.vertical-tab` → `section.horizontaltab` → `section.faq` → `section.adv`

Use one layout per page and keep its order. Use each component at most once per page.

---

## 5. Component specs

Each table lists every field. `[]` marks a repeatable nested component. "Reference length" is the word count (or item count) on the reference page for that component.

### 5.1 banner — `section.banner`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `sectionHeading` | string | 9 words | Full H1 including the location. Plain text. |
| `orangeText` | string | 15 words | Highlighted supporting line under the H1. One sentence. |
| `bannerPara` | blocks | 92 words | Blocks. One paragraph block per paragraph. |
| `buttons` | `element.button` [] | 2 items | Not rendered (fixed hero buttons). Output two for completeness. |
| `buttons[].buttonLabel` | string | 2 words |  |
| `buttons[].buttonUrl` | string | 1 word |  |
| `stats` | `element.stat-item` [] | 4 items | Four animated counters. Copy reference values. |
| `stats[].value` | string | 1 word |  |
| `stats[].label` | string | 3–4 words |  |


**Behaviour**

- `sectionHeading` is the **full H1** including the location (e.g. `SEO Services in New York Built for Competitive Markets`). It is injected as HTML, so plain text only.
- `orangeText` renders as the highlighted supporting line directly under the H1. On the reference page it is one sentence about the opportunity (not a short tagline and not the city name).
- `bannerPara` is the intro (blocks). Write each paragraph as its own paragraph block (reference: three short paragraphs). Never put `\n` inside a text node.
- **`buttons` are not rendered.** The hero always shows the fixed buttons `Contact Us` and `Our Works`. Output them anyway for data completeness (reference: `Contact Us` → contact page, `Our Works` → `https://brandstoryglobal.com/our-works`).
- `stats` animate as counters: `value` is a number with an optional suffix (`11+`, `92%`, `10k+`), `label` the caption. Four stats. These are company-wide numbers; copy the reference values unchanged.

**Reference example (exact content)**

```json
{
  "__component": "section.banner",
  "sectionHeading": "SEO Services in New York Built for Competitive Markets",
  "orangeText": "Your New York competitors are capturing valuable searches. Turn those missed opportunities into qualified leads.",
  "bannerPara": [
    {"type":"paragraph","children":[{"type":"text","text":"Established in 2015, BrandStory Global brings over a decade of SEO expertise to competitive digital markets, combining strategic insight, industry knowledge, and measurable business outcomes."}]},
    {"type":"paragraph","children":[{"type":"text","text":"Our SEO services in New York combine technical audits, competitor intelligence, local search strategies, and AI search visibility to attract high-intent customers."}]},
    {"type":"paragraph","children":[{"type":"text","text":"We prioritise qualified leads, organic conversions, and transparent performance reporting, helping businesses build sustainable growth beyond keyword rankings. For competitive markets like New York, working with a professional SEO team helps businesses improve visibility, reduce dependency on paid ads, and attract more qualified organic leads."}]}
  ],
  "buttons": [
    {
      "buttonLabel": "Contact Us",
      "buttonUrl": "https://brandstoryglobal.com/contact-us"
    },
    {
      "buttonLabel": "Our Works",
      "buttonUrl": "https://brandstoryglobal.com/our-works"
    }
  ],
  "stats": [
    {
      "value": "11+",
      "label": "Years of SEO Expertise"
    },
    {
      "value": "92%",
      "label": "Client Retention Rate"
    },
    {
      "value": "10k+",
      "label": "Page One Rankings"
    },
    {
      "value": "50k+",
      "label": "Monthly Organic Traffic"
    }
  ]
}
```

### 5.2 BannerConsultation — `section.banner-consultation`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `sectionHeading` | string | 6 words | H1 lead-in. Joined with `orangeText`. |
| `orangeText` | string | 5 words | Highlighted H1 ending. |
| `bannerPara` | blocks | 45 words | Blocks, one paragraph. |
| `buttons` | `element.button` [] | 2 items | First = filled, rest = outline. |
| `buttons[].buttonLabel` | string | 4 words |  |
| `buttons[].buttonUrl` | string | 1 word |  |
| `caseStudyLabel` | string | 11 words | Small underlined link under the buttons. |
| `caseStudyUrl` | string | 1 word |  |
| `cardEyebrow` | string | 2 words | UPPERCASE card label. |
| `cardHeading` | string | 8 words |  |
| `cardDescription` | text | — | Optional. Omit if not needed. |
| `cardItems` | `element.text-item` [] | 3 items | Ticked lines. Objects with `text`, not plain strings. |
| `cardItems[].text` | string | 7–9 words |  |
| `cardButton` | `element.button` | 1 item |  |
| `cardButton.buttonLabel` | string | 4 words |  |
| `cardButton.buttonUrl` | string | 1 word |  |
| `phoneText` | string | 4 words | Shown as `Or call …` with a `tel:` link. |


**Behaviour**

- Newer hero with the heading on the left and an audit card on the right. `sectionHeading` and `orangeText` form the H1; `orangeText` is the highlighted ending (e.g. `SEO Services in New York for` + `More Calls, Bookings and Sales`).
- `bannerPara` is a blocks field (one paragraph). The first button is the filled button, later buttons are outlined.
- `caseStudyLabel` is a small underlined link under the buttons (`caseStudyUrl`).
- Card: `cardEyebrow` (UPPERCASE), `cardHeading`, optional `cardDescription`, `cardItems` (ticked lines, `text` only), `cardButton`, and `phoneText` (shown as `Or call <phone>` with a `tel:` link).
- The example below is the approved draft content; no live page uses this component yet.

**Reference example (exact content)**

```json
{
  "__component": "section.banner-consultation",
  "sectionHeading": "SEO Services in New York for",
  "orangeText": "More Calls, Bookings and Sales",
  "bannerPara": [
    {"type":"paragraph","children":[{"type":"text","text":"BrandStory Global provides SEO services in New York for local businesses, online stores, multi-location brands, and professional firms. We improve your website, Google Business Profile where eligible, and search content so customers can find the right service, location, or product and take the next step."}]}
  ],
  "buttons": [
    {
      "buttonLabel": "Request an SEO Audit",
      "buttonUrl": "https://brandstoryglobal.com/contact-us"
    },
    {
      "buttonLabel": "See Our SEO Results",
      "buttonUrl": "#results"
    }
  ],
  "caseStudyLabel": "Case study: 2.8× course inquiry growth for an online education platform",
  "caseStudyUrl": "#results",
  "cardEyebrow": "SEO AUDIT",
  "cardHeading": "What we look at in your SEO audit",
  "cardItems": [
    {
      "text": "Which searches can bring in the right buyers"
    },
    {
      "text": "Which pages and technical fixes to prioritize"
    },
    {
      "text": "Whether your site tracks organic calls, bookings, and inquiries"
    }
  ],
  "cardButton": {
    "buttonLabel": "Request an SEO Audit",
    "buttonUrl": "https://brandstoryglobal.com/contact-us"
  },
  "phoneText": "+1 714 599 0207"
}
```

### 5.3 clientLogos — `section.client-logos`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | — | Optional heading. Reference: unused. |
| `logos` | media | — | Media. Attach in Admin. Section is hidden without logos. |


**Behaviour**

- Only an optional `title` is text. The section **renders only when logos are attached in Strapi Admin**; with no logos the whole section is hidden.
- Output `{ "__component": "section.client-logos" }` (add `title` only if the brief gives a heading). Attach the client logos in Admin (section 7).

**Reference example (exact content)**

```json
{
  "__component": "section.client-logos"
}
```

### 5.4 accordion1 — `section.accordion1`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 10 words |  |
| `orangeText` | string | 17 words | Highlighted sub-heading. |
| `para` | blocks | 47 words | Blocks. |
| `accordion` | `element.accordion` [] | 6 items |  |
| `accordion[].title` | string | 2–5 words |  |
| `accordion[].para` | blocks | 28–36 words | Blocks. |
| `bottomPara` | blocks | 57 words | Blocks. |


**Behaviour**

- `title` is the heading, `orangeText` the highlighted sub-heading, `para` the intro, `bottomPara` the closing paragraph; `accordion` items expand/collapse (`title` + `para`).
- The reference uses six accordion items (service lines).

**Reference example (exact content)**

```json
{
  "__component": "section.accordion1",
  "title": "SEO Services in New York That Solve Real Search Challenges",
  "orangeText": "Reach the right New York audience with SEO solutions designed for every stage of the search journey.",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Losing valuable searches to competitors? Slow-loading pages, weak local rankings, and content that misses buyer intent can cost New York businesses qualified enquiries. BrandStory tackles these barriers with targeted SEO services that address technical issues, capture location-specific demand, and improve search visibility across Google and AI-powered platforms."}]}
  ],
  "accordion": [
    {
      "title": "Technical SEO",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Technical audits uncover indexing errors, Core Web Vitals issues, JavaScript rendering problems, and site architecture gaps that limit search performance. Fixes are prioritised based on their potential impact on visibility, user experience, and business goals."}]}
      ]
    },
    {
      "title": "Local SEO & Google Maps",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Google Business Profile optimisation, accurate local citations, and location-specific landing pages help strengthen visibility in relevant local searches. Targeting actual service areas connects New York businesses with nearby customers actively seeking their services."}]}
      ]
    },
    {
      "title": "Search Intent & Content SEO",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Competitor keyword analysis and buyer intent mapping reveal valuable content opportunities. Service pages are structured around relevant searches, customer questions, and commercial intent to attract qualified visitors throughout their decision-making journey."}]}
      ]
    },
    {
      "title": "E-commerce SEO",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Product page optimisation, category architecture, structured data, and strategic internal linking improve product discoverability. Search strategies prioritise purchase-intent keywords and smoother shopping journeys to support organic sales opportunities."}]}
      ]
    },
    {
      "title": "AI Search & GEO",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Clear content structures, entity relevance, structured data, and credible information help prepare websites for Google AI Overviews and emerging AI-powered search experiences. The focus remains on useful, authoritative content that supports discoverability across evolving search platforms."}]}
      ]
    },
    {
      "title": "SEO Analytics & CRO",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"GA4, Google Search Console, and conversion tracking provide insights into organic traffic quality, landing-page performance, and customer enquiries. These findings guide improvements that connect SEO investments with measurable business outcomes beyond keyword rankings."}]}
      ]
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"In New York's competitive search market, every missed high-intent search gives competitors another chance to win business. Higher rankings alone won't close that gap. Success depends on uncovering valuable keyword opportunities, removing barriers to visibility, and turning organic visits into qualified enquiries. Every SEO investment should have a clear purpose and a measurable impact on business performance."}]}
  ]
}
```

### 5.5 ourProcess — `section.our-process`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `label` | string | — | Optional small caption above the heading. |
| `title` | string | 10 words |  |
| `orangeText` | string | — |  |
| `para` | blocks | 75 words | Blocks. |
| `buttons` | `element.button` [] | 1 item | Only the first button shows. Output one. |
| `buttons[].buttonLabel` | string | 4 words |  |
| `buttons[].buttonUrl` | string | 1 word |  |
| `steps` | `element.steps` [] | 5 items |  |
| `steps[].number` | string | 1 word |  |
| `steps[].title` | string | 3–6 words |  |
| `steps[].description` | blocks | 16–19 words | Blocks. |


**Behaviour**

- Left column: optional `label` (small caption above the heading), `title` (+ optional `orangeText`), `para`, and a single CTA button. **Only the first entry in `buttons` is shown**; output one button.
- Right column: numbered timeline from `steps` (`number` `1`–`5`, `title`, `description` blocks). If `number` is missing the frontend numbers them `01`, `02` …
- The section hides if there is no `title`, no `orangeText` and no `steps`.

**Reference example (exact content)**

```json
{
  "__component": "section.our-process",
  "title": "Top 5-Step SEO Process for Measurable Growth in New York",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Turn valuable search opportunities into measurable business growth with a strategic, data-driven SEO process built for New York's competitive market."}]},
    {"type":"paragraph","children":[{"type":"text","text":"In New York's competitive search market, sustainable organic growth starts with a well-defined SEO strategy."}]},
    {"type":"paragraph","children":[{"type":"text","text":"A structured five-step process combines SEO competitor analysis, high-intent keyword research, and data-driven SEO planning to identify valuable opportunities."}]},
    {"type":"paragraph","children":[{"type":"text","text":"From establishing performance benchmarks to tracking organic lead generation and conversions, each stage prioritises measurable improvements that support long-term business growth."}]}
  ],
  "buttons": [
    {
      "buttonLabel": "Discuss Your SEO Goals",
      "buttonUrl": "https://brandstoryglobal.com/contact-us"
    }
  ],
  "steps": [
    {
      "number": "1",
      "title": "Establish Your Growth Baseline",
      "description": [
        {"type":"paragraph","children":[{"type":"text","text":"Evaluate current search performance, competing websites, and missed opportunities to establish measurable benchmarks and identify critical gaps."}]}
      ]
    },
    {
      "number": "2",
      "title": "Prioritise High-Value Opportunities",
      "description": [
        {"type":"paragraph","children":[{"type":"text","text":"Assess search demand, buyer intent, competition, and potential business impact to identify opportunities worth pursuing first."}]}
      ]
    },
    {
      "number": "3",
      "title": "Build an Accountable SEO Roadmap",
      "description": [
        {"type":"paragraph","children":[{"type":"text","text":"Define clear action plans, realistic timelines, responsible teams, and performance milestones to keep every activity aligned with business priorities."}]}
      ]
    },
    {
      "number": "4",
      "title": "Execute, Validate and Improve",
      "description": [
        {"type":"paragraph","children":[{"type":"text","text":"Implement planned changes, verify their technical accuracy, and assess completed work against agreed objectives before moving forward."}]}
      ]
    },
    {
      "number": "5",
      "title": "Measure Results and Scale What Works",
      "description": [
        {"type":"paragraph","children":[{"type":"text","text":"Compare organic enquiries, conversion performance, and search visibility against baseline data to refine priorities and guide future investment."}]}
      ]
    }
  ]
}
```

### 5.6 cardSlider — `section.card-slider`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `label` | string | — |  |
| `title` | string | 10 words |  |
| `orangeText` | string | — |  |
| `para` | blocks | 51 words | Blocks. |
| `slides` | `element.slide-item` [] | 5 items |  |
| `slides[].number` | string | 1 word |  |
| `slides[].title` | string | 3–4 words |  |
| `slides[].orangeText` | string | — |  |
| `slides[].para` | blocks | 20–22 words | Blocks. |


**Behaviour**

- Heading (`label`, `title`, `orangeText`, `para`) above a swipeable card slider. Each `slides[]` item: `number` (string), `title`, optional `orangeText`, `para`.
- Reference has five slides. With more than four slides the slider loops.

**Reference example (exact content)**

```json
{
  "__component": "section.card-slider",
  "title": "How SEO Drives Leads and Business Growth in New York",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Reach high-value buyers, strengthen brand credibility, and turn organic visibility into meaningful business opportunities."}]},
    {"type":"paragraph","children":[{"type":"text","text":"In New York's competitive market, reaching potential customers requires more than higher search rankings. A business-focused SEO strategy connects high-intent searches with qualified enquiries, supports buyer decisions, and helps companies measure the commercial value of organic traffic."}]}
  ],
  "slides": [
    {
      "number": "1",
      "title": "Reach Decision Makers Early",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Capture industry-specific searches and solution comparisons before buyers shortlist providers, positioning your business for consideration during the early stages of research."}]}
      ]
    },
    {
      "number": "2",
      "title": "Generate Qualified Leads",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Attract buyers searching for relevant services, comparing providers, or requesting proposals through high-intent keywords and landing pages built around their needs."}]}
      ]
    },
    {
      "number": "3",
      "title": "Build Trust With Buyers",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Support vendor evaluation with credible case studies, verified client reviews, service credentials, and clear answers to the questions that influence purchasing decisions."}]}
      ]
    },
    {
      "number": "4",
      "title": "Support Longer Sales Cycles",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Stay relevant to multiple stakeholders with content addressing service capabilities, operational requirements, and investment concerns throughout complex B2B purchasing decisions."}]}
      ]
    },
    {
      "number": "5",
      "title": "Measure SEO's Revenue Impact",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Connect organic enquiries with CRM data, lead quality, and sales opportunities to evaluate SEO's contribution to pipeline growth and customer acquisition."}]}
      ]
    }
  ]
}
```

### 5.7 first30Days — `section.first-30-days`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `label` | string | — |  |
| `title` | string | 8 words |  |
| `orangeText` | string | — |  |
| `para` | blocks | 19 words | Blocks. |
| `weeks` | `element.week-item` [] | 4 items |  |
| `weeks[].label` | string | 2 words |  |
| `weeks[].title` | string | 3–4 words |  |
| `weeks[].para` | blocks | 20–21 words | Blocks. |
| `weeks[].theme` | enumeration (red \| yellow \| blue \| green) | 1 word |  |
| `weeks[].icon` | media | — | Omit. Attach in Admin. |
| `outcomeLabel` | string | 3 words | Outcome box label. |
| `outcomeText` | string | 10 words | Plain string (not blocks). |


**Behaviour**

- Heading (`label`, `title`, `orangeText`, `para`) then four `weeks` as a timeline, then an outcome box (`outcomeLabel` + `outcomeText`, plain text).
- Each week: `label` (`Week 1` … `Week 4`), `title`, `para` (blocks) and `theme` (`red`, `yellow`, `blue` or `green`; if missing it cycles red → yellow → blue → green). Reference themes: red, yellow, blue, yellow.
- Weeks are auto-numbered `01`–`04` by position.

**Reference example (exact content)**

```json
{
  "__component": "section.first-30-days",
  "title": "From SEO Strategy to Action in 30 Days",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Four weeks of focused research, strategic planning, and targeted improvements that establish a clear direction for long-term SEO growth."}]}
  ],
  "weeks": [
    {
      "label": "Week 1",
      "title": "Audit and Competitive Insights",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Evaluate indexing, website performance, competitor rankings, and organic traffic trends to identify technical barriers, search visibility gaps, and growth opportunities."}]}
      ],
      "theme": "red"
    },
    {
      "label": "Week 2",
      "title": "Keyword Strategy and Priorities",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Map high-intent keywords to buyer needs, assess search competition, and prioritise landing pages based on commercial relevance and potential business impact."}]}
      ],
      "theme": "yellow"
    },
    {
      "label": "Week 3",
      "title": "Implementation and Optimisation",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Address approved technical issues, optimise priority pages, and improve internal linking while validating changes against SEO requirements and user experience."}]}
      ],
      "theme": "blue"
    },
    {
      "label": "Week 4",
      "title": "Performance Review and Planning",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Review completed improvements, monitor early search signals, and compare available performance data against benchmarks to guide the next phase of SEO."}]}
      ],
      "theme": "yellow"
    }
  ],
  "outcomeLabel": "Your First-Month Outcome",
  "outcomeText": "Clear SEO benchmarks, priority improvements, and a roadmap for growth."
}
```

### 5.8 industryResults — `section.industry-results`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words |  |
| `orangeText` | string | — |  |
| `subtitle` | string | 14 words | Plain string under the heading. |
| `cards` | `element.industry-result-card` [] | 6 items |  |
| `cards[].metric` | string | 1 word |  |
| `cards[].metricLabel` | string | 3–4 words |  |
| `cards[].para` | blocks | 14–20 words | Blocks. |
| `cards[].industry` | string | 2–4 words |  |
| `cards[].buttonLabel` | string | 3–4 words |  |
| `cards[].buttonUrl` | string | 1 word |  |


**Behaviour**

- `title` (+ optional `orangeText`) and `subtitle` form the heading. `cards` render as a grid.
- Each card: `metric` (large number, e.g. `+50%`, `4.5×`), `metricLabel`, `para` (blocks), `industry`, `buttonLabel` + `buttonUrl`. The arrow after the label is added by the frontend.
- Use only real case-study results from the brief or the reference page. Do not invent metrics.

**Reference example (exact content)**

```json
{
  "__component": "section.industry-results",
  "title": "The Numbers Behind BrandStory's SEO Success Stories",
  "subtitle": "Real client results highlighting measurable gains in organic traffic, keyword rankings, and qualified leads.",
  "cards": [
    {
      "metric": "+50%",
      "metricLabel": "Website Traffic Growth",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"150+ keywords ranked in search results, with an 80%+ reported improvement in lead quality over six months."}]}
      ],
      "industry": "Technology / SaaS",
      "buttonLabel": "View Tech Results",
      "buttonUrl": "https://brandstory.in/resources/casestudies/seocasestudies/technology-company/"
    },
    {
      "metric": "+200%",
      "metricLabel": "Organic Traffic Growth",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"140+ keywords reached Google's first two pages, alongside an average of 100+ qualified organic leads reported over a six-month campaign."}]}
      ],
      "industry": "Real Estate",
      "buttonLabel": "View Real Estate Results",
      "buttonUrl": "https://brandstory.in/resources/casestudies/seocasestudies/real-estate-company/"
    },
    {
      "metric": "4.5×",
      "metricLabel": "Monthly Organic Enquiries",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Monthly organic enquiries increased from 10 to 45, with 50 target keywords reaching Google's top three positions within six months."}]}
      ],
      "industry": "Interior Design",
      "buttonLabel": "View SEO Growth",
      "buttonUrl": "https://brandstory.in/resources/casestudies/seocasestudies/interior-design-company/"
    },
    {
      "metric": "3.4×",
      "metricLabel": "Organic Lead Conversions",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Microgenesis reported 68K+ organic impressions and 14+ high-intent keywords ranking on Google's first page."}]}
      ],
      "industry": "IT Services / Software",
      "buttonLabel": "View IT Results",
      "buttonUrl": "https://brandstory.in/microgenesis-portfolio/"
    },
    {
      "metric": "120+",
      "metricLabel": "Qualified Leads Per Month",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"The campaign reported over 120 qualified monthly leads and 30+ keywords in Google's top two positions within one year."}]}
      ],
      "industry": "Luxury Interior Design",
      "buttonLabel": "View Lead Growth",
      "buttonUrl": "https://brandstory.in/resources/casestudies/seocasestudies/interior-design-company-seo/"
    },
    {
      "metric": "+300%",
      "metricLabel": "Reported Organic Traffic Growth",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"10+ industry-specific keywords reached Google's first page, with monthly organic traffic growing from 2,000 to 6,000."}]}
      ],
      "industry": "Pharmaceuticals / Life Sciences",
      "buttonLabel": "View Pharma Results",
      "buttonUrl": "https://brandstory.in/resources/casestudies/seocasestudies/lifesciences-pharma-company/"
    }
  ]
}
```

### 5.9 services_sec — `section.services-sec`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 8 words |  |
| `para` | blocks | 19 words | Blocks. |
| `imgcards` | `element.imgcard` [] | 6 items |  |
| `imgcards[].img` | media | — | Omit. Attach in Admin. |
| `imgcards[].title` | string | 2–4 words |  |
| `imgcards[].para` | blocks | 26–31 words | Blocks. |
| `bottomPara` | blocks | 16 words | Blocks. |


**Behaviour**

- `title`, `para`, a card grid from `imgcards` (`title` + `para`, optional icon image) and a closing `bottomPara`.
- On the reference page the cards are six industries. In Layout B they are six services. Keep one card per entry; the icon image is optional and added in Admin.

**Reference example (exact content)**

```json
{
  "__component": "section.services-sec",
  "title": "SEO Strategies Built for Your Industry's Biggest Challenges",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"From complex B2B sales cycles to local customer searches, we address the unique SEO priorities shaping each industry's growth."}]}
  ],
  "imgcards": [
    {
      "title": "SaaS & Technology Companies",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Reach decision-makers comparing software solutions with product-led SEO, integration pages, and high-intent comparison content. Attract qualified demo requests and build visibility throughout complex B2B buying journeys."}]}
      ]
    },
    {
      "title": "E-commerce & Retail Businesses",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Turn product searches into sales opportunities with optimised category pages, product content, and structured data. Improve product discoverability, address purchase barriers, and attract shoppers ready to buy."}]}
      ]
    },
    {
      "title": "Healthcare Providers",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Help New York patients find relevant treatments and nearby providers through local SEO, accurate service pages, and medically reviewed content. Build trust and attract appointment enquiries from patients seeking appropriate care."}]}
      ]
    },
    {
      "title": "Financial Services Firms",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Reach clients researching financial advice, lending, and investment services with expert-reviewed, compliance-conscious content. Strengthen visibility for high-intent searches while helping prospective clients evaluate complex financial decisions."}]}
      ]
    },
    {
      "title": "Real Estate Firms",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Reach buyers, renters, and investors searching across New York neighbourhoods with location-specific SEO, optimised property pages, and relevant market insights. Capture high-intent property searches and generate qualified enquiries."}]}
      ]
    },
    {
      "title": "Professional Services Firms",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Help law firms, accountants, and consultants compete for specialised service searches through targeted landing pages, local SEO, and expertise-led content. Build credibility with prospective clients and generate relevant consultation enquiries."}]}
      ]
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"Turn industry-specific search demand into a competitive advantage that brings the right customers to your business."}]}
  ]
}
```

### 5.10 teamPerformance — `section.team-performance`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `label` | string | — | Optional. Reference: unused. |
| `title` | string | 8 words |  |
| `orangeText` | string | — | Optional. Reference: unused. |
| `titleSuffix` | string | — | Optional. Reference: unused. |
| `para` | blocks | 31 words | Blocks. |
| `cards` | `element.feature-card` [] | 4 items |  |
| `cards[].icon` | media | — | Omit. Attach in Admin. |
| `cards[].title` | string | 2–3 words |  |
| `cards[].description` | text | 11–14 words |  |
| `footerText` | string | 8 words |  |
| `footerOrangeText` | string | — |  |
| `footerNote` | text | 22 words | Plain string. |
| `image` | media | — | Media. Attach in Admin. |
| `imageAlt` | string | 5 words |  |


**Behaviour**

- Left: `label`, `title` (+ `orangeText`, `titleSuffix`), `para`, `cards`, then a footer block (`footerText`, `footerOrangeText`, `footerNote`). Right: image (media, added in Admin) with `imageAlt`.
- Each card: `title` (all words but the last are accent-coloured, so write a short title of 2–3 words) and `description` (plain text, one sentence). The card icon is optional media.
- `footerNote` is plain text.
- Company claims in the reference cards (150+ professionals etc.) are real company facts; copy them unchanged.

**Reference example (exact content)**

```json
{
  "__component": "section.team-performance",
  "title": "The Experts Turning Search Challenges Into Business Opportunities",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Behind every SEO strategy is a team of specialists who understand search, technology, content, and business growth. BrandStory Global brings these skills together to tackle complex challenges and deliver measurable outcomes."}]}
  ],
  "cards": [
    {
      "title": "150+ Professionals",
      "description": "A multidisciplinary team combining technical expertise, creative thinking, and strategic insight."
    },
    {
      "title": "Multi-Industry Experience",
      "description": "Specialised knowledge across technology, real estate, healthcare, and other competitive industries."
    },
    {
      "title": "Global Market Expertise",
      "description": "Experience navigating diverse markets, regional search trends, and international customer behaviour."
    },
    {
      "title": "B2B Marketing Expertise",
      "description": "Focused on reaching key decision-makers, addressing complex buying journeys, and attracting qualified business leads."
    }
  ],
  "footerText": "One Team. One Commitment. Your Next Growth Opportunity.",
  "footerNote": "BrandStory Global delivers SEO services in New York that connect your business with high-intent buyers and turn search demand into qualified opportunities.",
  "imageAlt": "SEO services in New York"
}
```

### 5.11 testimonials — `section.testimonials`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 2 words |  |
| `testimonials` | `element.testimonials` [] | 2 items |  |
| `testimonials[].author` | string | 2 words |  |
| `testimonials[].position` | string | 6 words |  |
| `testimonials[].review` | text | 35–38 words |  |


**Behaviour**

- `title` plus quote cards: `author`, `position` (role and company/location), `review` (plain text).
- Use only real, supplied quotes. See hard rule 8.

**Reference example (exact content)**

```json
{
  "__component": "section.testimonials",
  "title": "Client Testimonials",
  "testimonials": [
    {
      "author": "Sarah Mitchell",
      "position": "CEO, FinTech Startup – New York",
      "review": "Working with this SEO team helped our company significantly improve search visibility in the competitive New York market. Their strategic keyword research and technical optimization increased our organic traffic and helped generate consistent inbound leads from search engines."
    },
    {
      "author": "Daniel Rodriguez",
      "position": "Marketing Director, Ecommerce Brand – NYC",
      "review": "Our website struggled to compete in search results before partnering with this SEO agency. Their content optimization and link building strategy improved keyword rankings and helped us attract more qualified customers through organic search traffic."
    }
  ]
}
```

### 5.12 reviewsCta — `section.reviews-cta`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `ratingValue` | string | 1 word | String, e.g. `4`. |
| `ratingLabel` | string | 2 words |  |
| `reviewsCount` | string | 1 word | String, e.g. `111`. |
| `reviewsCountLabel` | string | 2 words |  |
| `reviews` | `element.review-card` [] | 4 items |  |
| `reviews[].avatar` | media | — | Omit. Attach in Admin. |
| `reviews[].authorName` | string | 1–3 words |  |
| `reviews[].reviewDate` | string | 2–3 words |  |
| `reviews[].rating` | integer | — |  |
| `reviews[].review` | text | 41–53 words |  |
| `reviews[].platformIcon` | media | — | Omit. Attach in Admin. |
| `ctaTitle` | string | 6 words |  |
| `ctaOrangeText` | string | — |  |
| `ctaPara` | blocks | 28 words | Blocks. |
| `ctaButtonLabel` | string | 5 words | No arrow. Frontend adds `→`. |
| `ctaButtonUrl` | string | 1 word |  |
| `ctaImage` | media | — | Omit. Attach in Admin. |
| `ctaImageAlt` | string | — |  |


**Behaviour**

- Top panel: rating (`ratingValue` + star, `ratingLabel`), a divider and `reviewsCount` + `reviewsCountLabel`, then a review carousel from `reviews` (`authorName`, `reviewDate`, `rating` 1–5 as an integer, `review` text; avatar and platform icon are optional media).
- Bottom panel: CTA with `ctaTitle` (+ `ctaOrangeText`), `ctaPara` (blocks), `ctaButtonLabel` + `ctaButtonUrl` (arrow added by the frontend) and an optional image.
- The reviews are the real Brandstory Google reviews. Copy the reference reviews unchanged on every page.

**Reference example (exact content)**

```json
{
  "__component": "section.reviews-cta",
  "ratingValue": "4",
  "ratingLabel": "Google Ratings",
  "reviewsCount": "111",
  "reviewsCountLabel": "Client Reviews",
  "reviews": [
    {
      "authorName": "Yashwanth",
      "reviewDate": "2 weeks",
      "rating": 5,
      "review": "Had a good experience working with BrandStory. The team was responsive, understood what we were looking for, and communicated clearly throughout the process. They were helpful with digital marketing and SEO requirements, and overall the experience was smooth. Would recommend them to businesses looking for digital marketing support."
    },
    {
      "authorName": "Ajeet Kumar Pal",
      "reviewDate": "1 year old",
      "rating": 5,
      "review": "After going through multiple agencies, I chose BrandStory and they proved to be the best website development company in Bangalore. They are affordable, responsive and extremely professional from day one. Within two months, our organic traffic went up by 35% and conversion rates improved noticeably. Great job by a knowledgeable and supportive team."
    },
    {
      "authorName": "Namadev R",
      "reviewDate": "1 Year old",
      "rating": 5,
      "review": "BrandStory stands out as the top website development company in Bangalore. Their service is responsive, affordable and highly skilled. Raj patiently guided us throughout the project and he made sure that we understood how to manage the backend. Currently, our website is not only faster but also much more user friendly."
    },
    {
      "authorName": "Gowtham Cintu",
      "reviewDate": "1 year ago",
      "rating": 5,
      "review": "BrandStory is one of the best web development companies in Bangalore. Their team delivers modern, responsive websites with great attention to design and performance. Very professional, supportive, and reliable – highly recommended for businesses looking to build a strong online presence."
    }
  ],
  "ctaTitle": "Turn Missed Searches Into Business Opportunities",
  "ctaPara": [
    {"type":"paragraph","children":[{"type":"text","text":"Find out where your website loses visibility, which competitors attract your potential customers, and how a targeted SEO strategy can help you reach high-intent buyers in New York."}]}
  ],
  "ctaButtonLabel": "Get Your SEO Growth Consultation",
  "ctaButtonUrl": "https://brandstoryglobal.com/contact-us"
}
```

### 5.13 whyyourpartner — `section.whyyourpartner`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 11 words |  |
| `para` | blocks | 23 words | Blocks. |
| `cards` | `element.card1` [] | 3 items |  |
| `cards[].img` | media | — | Omit. Attach in Admin. |
| `cards[].title` | string | 4–6 words |  |
| `cards[].para` | blocks | 24–29 words | Blocks. |
| `cards[].bgcolor` | string | — |  |
| `bottomPara` | blocks | 17 words | Blocks. |


**Behaviour**

- `title`, `para`, three `cards` (`title` + `para`, optional `bgcolor` hex and icon image) and a closing `bottomPara`.
- Exactly three cards.

**Reference example (exact content)**

```json
{
  "__component": "section.whyyourpartner",
  "title": "What Makes BrandStory Global Different for Businesses Competing in New York?",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"BrandStory Global delivers SEO services in New York focused on business goals, backed by industry experience, proven client results, and clear performance insights."}]}
  ],
  "cards": [
    {
      "title": "SEO Decisions Driven by Business Value",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Focus on searches that bring potential customers, not just website traffic. Keyword research, competitor insights, and buyer intent guide priorities that support business growth."}]}
      ]
    },
    {
      "title": "Industry Experience Backed by Real Results",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"BrandStory Global's published case studies span technology, real estate, and design. One real estate campaign reported an average of 100+ qualified organic leads, showing the value of targeted SEO."}]}
      ]
    },
    {
      "title": "Performance Measured Beyond Rankings",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Understand how SEO contributes to business goals through qualified leads, organic conversions, and search visibility. Clear performance insights help identify what works and where to improve."}]}
      ]
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"Our affordable SEO services in New York focus on long term search visibility and measurable digital growth."}]}
  ]
}
```

### 5.14 verticalTab — `section.vertical-tab`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 8 words |  |
| `para` | blocks | 34 words | Blocks. |
| `tabs` | `element.tabs` [] | 4 items |  |
| `tabs[].title` | string | 5–6 words |  |
| `tabs[].para` | blocks | 46–55 words | Blocks. |


**Behaviour**

- `title` and `para` heading, then tabs from `tabs` (`title` + `para`). Reference: four tabs.
- Each tab `para` is one intro paragraph followed by one **unordered list of three short items** (the only component that uses list blocks).

**Reference example (exact content)**

```json
{
  "__component": "section.vertical-tab",
  "title": "Where Is Your Business Losing High-Intent Search Opportunities?",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"In New York's competitive market, valuable customers may find your competitors before they find you. Identifying missed searches, weak service pages, and lost leads helps reveal where SEO investment can deliver greater business value."}]}
  ],
  "tabs": [
    {
      "title": "High-Intent Searches Your Competitors Capture",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Competitors may rank for valuable service searches where your website has little visibility. Comparing keyword gaps, buyer intent, and search demand helps identify opportunities to reach customers closer to making a decision."}]},
        {"type":"list","format":"unordered","children":[{"type":"list-item","children":[{"type":"text","text":"Competitor keywords driving relevant traffic"}]},{"type":"list-item","children":[{"type":"text","text":"High-intent searches with limited visibility"}]},{"type":"list-item","children":[{"type":"text","text":"Existing keywords close to page one"}]}]}
      ]
    },
    {
      "title": "High-Value Services Missing From Search Results",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"A business may offer the right service but lack a page that meets the buyer's search intent. Dedicated service pages, clear answers, and relevant location details can help close these gaps."}]},
        {"type":"list","format":"unordered","children":[{"type":"list-item","children":[{"type":"text","text":"Priority services without dedicated pages"}]},{"type":"list-item","children":[{"type":"text","text":"Unanswered questions from potential buyers"}]},{"type":"list-item","children":[{"type":"text","text":"Missed borough and neighbourhood searches"}]}]}
      ]
    },
    {
      "title": "Organic Visitors Who Never Become Leads",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Traffic alone cannot show whether SEO is working. Pages with strong visibility but few enquiries may have unclear offers, weak calls to action, or forms that prevent visitors from taking the next step."}]},
        {"type":"list","format":"unordered","children":[{"type":"list-item","children":[{"type":"text","text":"High-traffic pages with low conversion rates"}]},{"type":"list-item","children":[{"type":"text","text":"Mobile usability and enquiry form issues"}]},{"type":"list-item","children":[{"type":"text","text":"Gaps between search intent and page content"}]}]}
      ]
    },
    {
      "title": "SEO Investments With Greater Business Potential",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Not every keyword or page needs equal attention. For example, improving a service page already ranking on page two may offer a better opportunity than creating new content. Search demand, lead data, and competition should guide each decision."}]},
        {"type":"list","format":"unordered","children":[{"type":"list-item","children":[{"type":"text","text":"Existing pages with ranking potential"}]},{"type":"list-item","children":[{"type":"text","text":"Keywords linked to qualified enquiries"}]},{"type":"list-item","children":[{"type":"text","text":"Priorities based on effort and business impact"}]}]}
      ]
    }
  ]
}
```

### 5.15 adv — `section.adv`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 8 words |  |
| `para` | blocks | 24 words | Blocks. |
| `button1Label` | string | 6 words | No arrow. |
| `button1Url` | string | 1 word | Use `/contact-us`. |
| `button2Label` | string | — | Not rendered. Omit. |
| `button2Url` | string | — | Not rendered. Omit. |


**Behaviour**

- `title`, `para` (blocks) and the call-to-action button.
- **Only button 1 is rendered** (`button1Label` + `button1Url`). Leave button 2 out. An empty or `#` URL falls back to `/contact-us`.

**Reference example (exact content)**

```json
{
  "__component": "section.adv",
  "title": "Turn Search Demand Into Your Next Business Opportunity",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Your next customer is already searching. Build a stronger presence in New York's competitive market and capture the opportunities that matter to your business."}]}
  ],
  "button1Label": "Book Your New York SEO Consultation",
  "button1Url": "/contact-us"
}
```

### 5.16 faq — `section.faq`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 1 word | Not displayed (heading is fixed `FAQs`). Reference: `FAQ`. |
| `faq` | `element.faq` [] | 7 items |  |
| `faq[].question` | string | 9–12 words |  |
| `faq[].answer` | blocks | 24–36 words | Blocks. |


**Behaviour**

- The section heading is fixed as `FAQs`; `title` is not displayed. Still output `title` (reference: `FAQ`).
- Each `faq` item: `question` (string) and `answer` (blocks, one paragraph). Reference has seven items.
- One answer must state that results vary and cannot be guaranteed.

**Reference example (exact content)**

```json
{
  "__component": "section.faq",
  "title": "FAQ",
  "faq": [
    {
      "question": "How long does SEO take to show measurable results in New York?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"The first 30 days typically focus on audits, technical fixes, and keyword priorities. Early improvements may appear within 60–90 days, while meaningful lead growth often takes 3–6 months or longer, depending on competition and website performance."}]}
      ]
    },
    {
      "question": "How can SEO help my business generate more qualified leads?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"SEO targets potential customers actively searching for relevant products or services. High-intent keywords, optimised landing pages, and clear conversion paths help turn organic traffic into qualified enquiries, demo requests, and sales opportunities."}]}
      ]
    },
    {
      "question": "What is the difference between local SEO and traditional SEO?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"Local SEO focuses on Google Maps and location-based searches, while broader SEO targets organic visibility across larger markets. New York businesses often benefit from both approaches to reach local customers and wider audiences."}]}
      ]
    },
    {
      "question": "Can SEO help my business compete with established New York companies?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"Yes. Targeting specialised services, underserved search queries, and neighbourhood-specific keywords creates opportunities to compete with established brands without relying solely on highly competitive terms."}]}
      ]
    },
    {
      "question": "How is the success of an SEO campaign measured?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"SEO success is measured through qualified leads, organic enquiries, calls, demo bookings, keyword visibility, and relevant traffic. Conversion tracking helps identify which search activities contribute to business outcomes."}]}
      ]
    },
    {
      "question": "What SEO strategies work best for businesses in competitive New York markets?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"Effective SEO prioritises keywords based on buyer intent, competition, and conversion potential. Technical improvements, relevant content, and local search optimisation support visibility where valuable business opportunities exist."}]}
      ]
    },
    {
      "question": "Can SEO generate leads for businesses targeting customers outside New York?",
      "answer": [
        {"type":"paragraph","children":[{"type":"text","text":"Yes. SEO can target customers across the US or international markets through location-specific landing pages, relevant keywords, and market-focused content. This helps New York businesses reach qualified prospects beyond their local market."}]}
      ]
    }
  ]
}
```

### 5.17 Why Strategic — `section.whystrategic`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 10 words | Heading. |
| `subtitle` | text | 10 words | Top paragraph. Plain text. |
| `para` | text | 26 words | Fallback for `subtitle`. |
| `text1` | text | 25 words | Highlighted lead line above the checklist. |
| `text2` | text | 28 words | Closing paragraph after the checklist. |
| `bottomPara` | text | 25 words | Fallback for `text2`. |
| `orangeText` | text | 8 words | Fallback for `text1`. |
| `img` | media | — | Media. Attach in Admin. |
| `imageAlt` | string | 8 words | Alt text for the image added in Admin. |
| `imageReverse` | boolean | — | `true` puts the image on the other side. |
| `points` | `element.list` [] | 5 items |  |
| `points[].point` | text | 7–12 words |  |


**Behaviour**

- Narrative block. Rendering map: `title` → heading; `subtitle` → top paragraph (falls back to `para` if `subtitle` is empty); `text1` → highlighted lead line (falls back to `orangeText`); `points` → checklist; `text2` → closing paragraph (falls back to `bottomPara`).
- Fill `title`, `subtitle`, `text1`, `points` and `text2`. `para`, `orangeText` and `bottomPara` are only fallbacks; the Denver reference fills them as well.
- `img` is optional media (added in Admin); `imageAlt` is its alt text; `imageReverse` flips image side (default `false`).
- All text fields are plain text. They are inserted as HTML, so no tags.

**Reference example (exact content)**

```json
{
  "__component": "section.whystrategic",
  "title": "Why Denver businesses need growth marketing tied to customer behaviour",
  "subtitle": "Create measurable growth without losing the brand people connect with.",
  "para": "Denver businesses often combine digital products, service growth and strong community or category identity. Growth marketing can connect brand relevance with measurable acquisition, conversion and retention.",
  "text1": "A capable growth marketing agency in Denver should look beyond campaign activity and understand how traffic, messaging, conversion, CRM and customer behaviour influence one another.",
  "text2": "For Denver businesses, the practical goal is to find the growth levers that matter most now, test them clearly and build a repeatable operating rhythm around what works.",
  "bottomPara": "BrandStory brings strategy, creative, media, content, technology and data together so growth marketing in Denver stays connected to business outcomes rather than channel activity alone.",
  "orangeText": "Growth works better when the funnel is connected.",
  "imageAlt": "Growth marketing strategy planning for businesses in Denver",
  "imageReverse": true,
  "points": [
    {
      "point": "Prioritise growth opportunities around SaaS growth, local acquisition, community-led demand and lifecycle."
    },
    {
      "point": "Map primary, secondary and supporting demand across paid, organic and lifecycle channels."
    },
    {
      "point": "Improve conversion journeys before increasing spend blindly."
    },
    {
      "point": "Use structured experiments so each campaign produces useful learning."
    },
    {
      "point": "Connect campaign, website and CRM data to make budget decisions clearer."
    }
  ]
}
```

### 5.18 Why AEO Matters — `section.whyaeomatters`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 8 words |  |
| `para` | blocks | 45 words | Blocks. |
| `imgcards` | `element.imgcard` [] | 3 items |  |
| `imgcards[].img` | media | — | Omit. Attach in Admin. |
| `imgcards[].title` | string | 4–6 words |  |
| `imgcards[].para` | blocks | 14–18 words | Blocks. |
| `bottomPara` | blocks | 23 words | Blocks. |


**Behaviour**

- `title`, `para`, three `imgcards` (`title` + `para`, optional icon image) and a closing `bottomPara`. Exactly three cards.

**Reference example (exact content)**

```json
{
  "__component": "section.whyaeomatters",
  "title": "Why modern growth requires stronger measurement and experimentation",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Customer journeys in Denver rarely happen inside one channel. People search, compare, click ads, read content, revisit the website and respond to follow-up before making a decision. Growth marketing connects those moments so the business can improve the journey instead of optimising each channel separately."}]}
  ],
  "imgcards": [
    {
      "title": "Conversion Matters as Much as Traffic",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"A stronger landing page or nurture journey can improve growth without increasing media spend."}]}
      ]
    },
    {
      "title": "Retention Changes Acquisition Economics",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"When more customers activate, return or expand, the business can make better acquisition decisions upstream."}]}
      ]
    },
    {
      "title": "Acquisition Costs Need Better Control",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"More channel spend does not automatically create better growth. Teams need clearer audience, creative, conversion and retention economics."}]}
      ]
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"A connected growth programme helps Denver teams see whether the real constraint sits in audience quality, channel mix, messaging, conversion, nurture or retention."}]}
  ]
}
```

### 5.19 outcome — `section.outcome`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words |  |
| `para` | blocks | 32 words | Blocks. |
| `orangeText` | string | 7 words | Highlighted sub-heading. |
| `card` | `element.card` [] | 3 items | Field name is `card` (singular). |
| `card[].title` | string | 3 words |  |
| `card[].para` | blocks | 14–15 words | Blocks. |
| `bottomPara` | blocks | 32 words | Blocks. Centred closing paragraph. |


**Behaviour**

- `title` (heading), `orangeText` (highlighted sub-heading), `para` (intro), three `card` items (`title` + `para`) in a two-column layout, and a centred `bottomPara`.
- The repeatable field is named **`card`** (singular), not `cards`.

**Reference example (exact content)**

```json
{
  "__component": "section.outcome",
  "title": "Business outcomes from growth marketing in Denver",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Good growth marketing creates better decisions across the funnel. The exact outcome depends on the business model, but the work should make acquisition, conversion and customer value easier to understand and improve."}]}
  ],
  "orangeText": "Measure the journey, not just the click.",
  "card": [
    {
      "title": "Clearer Growth Decisions",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Bring channel, website and CRM data together so teams can see where to invest next."}]}
      ]
    },
    {
      "title": "Faster Experiment Learning",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Run focused tests with defined hypotheses so each campaign or journey creates useful learning."}]}
      ]
    },
    {
      "title": "More Qualified Acquisition",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Focus budget and content on audiences and search intent more likely to become valuable customers."}]}
      ]
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"We define success around agreed growth metrics and track how channel, website and lifecycle changes affect them. Commercial results vary based on market conditions, product fit, budget, sales execution and customer behaviour."}]}
  ]
}
```

### 5.20 The People — `section.thepeople`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 9 words |  |
| `para` | text | 30 words | Plain string. |
| `subtext` | string | 4 words | Plain string. |
| `bottomPara` | text | 19 words | Plain string. Highlighted closing line. |
| `points` | `element.list` [] | 5 items |  |
| `points[].point` | text | 10–13 words |  |


**Behaviour**

- `title`, `para`, `subtext`, `points` (bullet list, each `point` plain text) and `bottomPara` (highlighted closing line).
- All strings are inserted as HTML: plain text only. Five points.

**Reference example (exact content)**

```json
{
  "__component": "section.thepeople",
  "title": "The team behind BrandStory growth marketing services in Denver",
  "para": "Growth marketing needs coordinated decisions across strategy, media, content, design, technology and analytics. BrandStory brings those disciplines together so your team is not left managing separate specialists with conflicting priorities.",
  "subtext": "One connected growth team",
  "bottomPara": "For Denver businesses, this creates one operating rhythm across acquisition, conversion, retention and measurement instead of disconnected channel reports.",
  "points": [
    {
      "point": "Growth strategists map audiences, funnels, growth levers and experiment priorities."
    },
    {
      "point": "Performance marketers manage paid acquisition around quality, conversion and efficiency."
    },
    {
      "point": "SEO and content specialists build organic demand around real search and buyer intent."
    },
    {
      "point": "Design and development teams improve landing pages, conversion journeys and testing velocity."
    },
    {
      "point": "Analytics specialists connect campaign, website and CRM signals so decisions stay measurable."
    }
  ]
}
```

### 5.21 casestudy — `section.casestudy`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words |  |
| `para` | blocks | 25 words | Blocks. |
| `casestudyCard` | `element.casestudy-card` [] | 3 items |  |
| `casestudyCard[].image` | media | — | Omit. Attach in Admin. |
| `casestudyCard[].title` | string | 2–3 words |  |
| `casestudyCard[].goal` | string | 17 words |  |
| `casestudyCard[].solution` | string | 12–14 words |  |
| `casestudyCard[].result` | string | 20 words |  |
| `bottomPara` | blocks | 23 words | Blocks. |


**Behaviour**

- `title`, `para`, `casestudyCard` items and a closing `bottomPara`.
- Each card shows `title` with **Goal / Solution / Result** blocks built from `goal`, `solution`, `result` (plain strings). The card image is optional media.
- Use only real results from the brief. With no real results, write illustrative use cases and state it in `bottomPara` (reference: "These are illustrative use cases, not claimed client results…"). No guaranteed outcomes.

**Reference example (exact content)**

```json
{
  "__component": "section.casestudy",
  "title": "Growth marketing use cases for Denver businesses",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"Every growth constraint is different. These example programmes show how growth marketing services in Denver can be structured around practical acquisition, conversion and retention needs."}]}
  ],
  "casestudyCard": [
    {
      "title": "Community-to-Customer Programme",
      "goal": "Help a Denver business improve a defined growth stage while keeping channel, conversion and measurement decisions connected.",
      "solution": "Turn content and community interest into clearer product or service conversion journeys.",
      "result": "A clearer growth programme with measurable experiments, stronger funnel visibility and a defined basis for deciding what to scale next."
    },
    {
      "title": "SaaS Growth Programme",
      "goal": "Help a Denver business improve a defined growth stage while keeping channel, conversion and measurement decisions connected.",
      "solution": "Connect demand generation, trial acquisition and lifecycle nurture around activation and expansion.",
      "result": "A clearer growth programme with measurable experiments, stronger funnel visibility and a defined basis for deciding what to scale next."
    },
    {
      "title": "Local Demand Programme",
      "goal": "Help a Denver business improve a defined growth stage while keeping channel, conversion and measurement decisions connected.",
      "solution": "Improve search visibility, campaign targeting and landing page conversion across priority Denver service areas.",
      "result": "A clearer growth programme with measurable experiments, stronger funnel visibility and a defined basis for deciding what to scale next."
    }
  ],
  "bottomPara": [
    {"type":"paragraph","children":[{"type":"text","text":"These are illustrative use cases, not claimed client results. Actual outcomes depend on the market, product, budget, data quality, sales process and execution."}]}
  ]
}
```

### 5.22 accordion2 — `section.accordion2`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words |  |
| `para` | blocks | 24 words | Blocks. |
| `accordion` | `element.accordion` [] | 5 items |  |
| `accordion[].title` | string | 4–5 words |  |
| `accordion[].para` | blocks | 14–18 words | Blocks. |


**Behaviour**

- `title` and `para` heading, then `accordion` items (`title` + `para`) as a two-column list. Reference: five items.
- No `orangeText` or `bottomPara` on this component.

**Reference example (exact content)**

```json
{
  "__component": "section.accordion2",
  "title": "Our growth marketing process for Denver businesses",
  "para": [
    {"type":"paragraph","children":[{"type":"text","text":"The process is designed to identify the biggest growth constraint, test improvements in a clear sequence and move resources towards what the data supports."}]}
  ],
  "accordion": [
    {
      "title": "1. Define the Growth Goal",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Agree on the business outcome, audience, funnel stage and metrics that matter before deciding which channels to scale."}]}
      ]
    },
    {
      "title": "2. Audit the Current Funnel",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Review traffic sources, messaging, landing pages, conversion paths, CRM journeys and tracking to find the biggest gaps."}]}
      ]
    },
    {
      "title": "3. Build the Growth Plan",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Prioritise channels, experiments, content, creative and journey improvements based on expected impact and effort."}]}
      ]
    },
    {
      "title": "4. Execute & Test",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Launch campaigns and improvements in a structured rhythm so every test has a clear hypothesis and measurable outcome."}]}
      ]
    },
    {
      "title": "5. Measure & Improve",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Review acquisition, conversion, retention and revenue signals, then shift budget and effort towards the strongest opportunities."}]}
      ]
    }
  ]
}
```

### 5.23 yourbrandyourstrategy — `section.yourbrandyourstrategy`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 10 words |  |
| `cards` | `element.card1` [] | 3 items |  |
| `cards[].img` | media | — | Omit. Attach in Admin. |
| `cards[].title` | string | 1–3 words |  |
| `cards[].para` | blocks | 16–17 words | Blocks. |
| `cards[].bgcolor` | string | 1 word |  |


**Behaviour**

- `title` and three `cards` (`title` + `para`, `bgcolor` hex, optional icon image). There is no section-level `para`.
- Reference `bgcolor` values: `#FFF5EE`, `#F0F7FF`, `#F5FFF0`. Exactly three cards.

**Reference example (exact content)**

```json
{
  "__component": "section.yourbrandyourstrategy",
  "title": "Three pillars of a stronger growth marketing strategy in Denver",
  "cards": [
    {
      "title": "Acquisition",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Build the right mix of paid, organic, content and campaign activity around audiences with real business potential."}]}
      ],
      "bgcolor": "#FFF5EE"
    },
    {
      "title": "Conversion",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Improve messaging, landing pages and journey steps so more relevant visitors take the next meaningful action."}]}
      ],
      "bgcolor": "#F0F7FF"
    },
    {
      "title": "Retention & Learning",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Use lifecycle data, CRM signals and experiments to improve customer value and make future acquisition smarter."}]}
      ],
      "bgcolor": "#F5FFF0"
    }
  ]
}
```

### 5.24 horizontaltab — `section.horizontaltab`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words |  |
| `description` | blocks | 23 words | Not rendered. Output anyway. |
| `tabs` | `element.tabs` [] | 4 items |  |
| `tabs[].title` | string | 1–4 words |  |
| `tabs[].para` | blocks | 11–13 words | Blocks. |


**Behaviour**

- `title` and four `tabs` (`title` + `para`) as a horizontal selector.
- **`description` is not rendered** on the page. Still output it (reference does) but do not rely on it for essential content.

---

## 6. Localisation guide

| Component | Treatment on a new location page |
|---|---|
| `banner` | Rewrite for the location and service. Copy the four `stats` unchanged. |
| `client-logos` | Copy. Attach logos in Admin. |
| `accordion1` | Rewrite items for the location and service. |
| `our-process` | Keep the five-step method; localise wording. |
| `card-slider` | Localise. |
| `first-30-days` | Keep the four-week structure; light local wording. |
| `industry-results` | Keep real results. Do not invent metrics. |
| `services-sec` | Localise industries/services with local examples. |
| `team-performance` | Copy company facts; localise intro and footer note. |
| `testimonials` | Only real quotes. Otherwise omit. |
| `reviews-cta` | Copy reviews unchanged; localise the CTA copy. |
| `whyyourpartner`, `vertical-tab`, `adv`, `faq` | Rewrite for the location. |
| Layout B sections | Rewrite with local examples. Vary copy between cities; do not clone with only the city name swapped. |

---

## 7. After seeding (manual steps in Strapi Admin)

1. `section.client-logos` → attach client logos (without logos the section is hidden).
2. `section.team-performance` → attach the team image.
3. Optional card/icon images on `services-sec`, `whyaeomatters`, `whyyourpartner`, `yourbrandyourstrategy`, `whystrategic`, `casestudy`, review avatars.
4. Publish, then check the live page: banner counters, accordion, slider, tabs, FAQ.

---

## 8. Common mistakes

| Mistake | Fix |
|---|---|
| String where `blocks` is required | Use the paragraph block array. |
| Blocks where `text` is required (`whystrategic.*`, `thepeople.para/subtext/points/bottomPara`, `first-30-days.outcomeText`, `team-performance.footerNote`, card descriptions, `reviews-cta.reviews[].review`) | Plain string. |
| `cards` on `section.outcome` | Field is `card`. |
| Relying on banner `buttons` or `adv` button 2 | They are not rendered. |
| Expecting `faq.title` or `horizontaltab.description` to display | They do not. |
| More than one button in `our-process` | Only the first shows. |
| Tags or entities in string fields | Plain text only. |
| Output includes `img`, `image`, `logos`, `icon`, `avatar` | Omit; add in Admin. |
| Invented testimonials, stats or case-study results | Use supplied facts only. |
| Duplicate `fullPath` / leading `/` | Unique; no leading slash. |
| Mixing Layout A and B orders | Pick one layout. |

---

## 9. Full reference pages

The complete reference pages are the concatenation of the component examples above in the order of Layout A (testing page) and Layout B (Denver page), wrapped in the output contract from section 1. Examples contain the exact reference content; only media is omitted.

**Reference example (exact content)**

```json
{
  "__component": "section.horizontaltab",
  "title": "Growth marketing services for key Denver industries",
  "description": [
    {"type":"paragraph","children":[{"type":"text","text":"BrandStory adapts channel strategy, messaging, conversion and lifecycle work to different buying journeys. These are relevant growth areas for businesses operating in Denver."}]}
  ],
  "tabs": [
    {
      "title": "SaaS & Technology",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Build acquisition, activation and lifecycle programmes around product value, trials and qualified demand."}]}
      ]
    },
    {
      "title": "Clean Energy",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Use educational content, search and targeted campaigns to reach technical and commercial stakeholders."}]}
      ]
    },
    {
      "title": "Travel & Outdoor Brands",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Connect community, content, paid acquisition and retention around strong customer interests."}]}
      ]
    },
    {
      "title": "Healthcare",
      "para": [
        {"type":"paragraph","children":[{"type":"text","text":"Improve local discovery, patient acquisition and follow-up around relevant service journeys."}]}
      ]
    }
  ]
}
```

