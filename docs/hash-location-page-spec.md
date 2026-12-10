# Hash Location Page — Strapi Content Spec

Reference for building **Hash-style location landing pages** in Brandstory Strapi (Location Page collection). Every section on these pages uses a component with the prefix `hash.` (UID `hash.hash-*`).

The **reference page** is `seo-services-new-york-consultation` (SEO Services in New York). It is the last completed Hash page. Every component section below includes its exact reference content. New pages must copy its structure, field usage, tone and level of detail, and change only what must be localised.

---

## 1. Output contract

Return **only** valid JSON, no markdown fences, no commentary:

```json
{
  "locationPages": [
    {
      "pageTitle": "SEO Services in <City>",
      "fullPath": "seo-services-<city>-consultation",
      "seotitle": "…",
      "seodescription": "…",
      "sections": [ /* hash.* components in the order from section 4 */ ]
    }
  ]
}
```

Each page is created in Strapi through the Document Service (create, then publish). The JSON must be valid on the first attempt.

### Page-level fields (collection type `location-page`)

| Field | Type | Rule |
|---|---|---|
| `pageTitle` | string | Page name, e.g. `SEO Services in New York`. |
| `fullPath` | uid / string | Unique kebab-case slug, no leading `/`. Reference: `seo-services-new-york-consultation`. |
| `seotitle` | string | 50–60 characters. |
| `seodescription` | string | 140–160 characters. |
| `sections` | dynamic zone array | Ordered list of `hash.*` components only. |

Reference values:

- `pageTitle`: `SEO Services in New York`
- `fullPath`: `seo-services-new-york-consultation`
- `seotitle`: `SEO Services in New York for Leads and Sales | BrandStory`
- `seodescription`: `BrandStory Global offers SEO services in New York for local businesses and online stores.` (the reference description is short; aim for 140–160 characters on new pages)

---

## 2. Hard rules

1. **Exact names.** Use only the field names and `__component` UIDs in this document. Do not invent fields, components or UIDs.
2. **Every section object starts with** `"__component": "hash.hash-…"`.
3. **No media.** Never output `logos`, `image`, `featuredImage` or any media object. Do not invent URLs, IDs or `null` image keys. Omit the key. Images are attached later in Strapi Admin (see section 7).
4. **No Strapi system keys.** Never output `id`, `documentId`, `createdAt`, `updatedAt`, `publishedAt`.
5. **Use the correct format per field type** (section 3). Wrong format (a string where `blocks` is required, or the reverse) breaks the seed or renders blank.
6. **No arrows in button labels.** The frontend appends `→` or `↗` itself. Write `Request an SEO Audit`, not `Request an SEO Audit →`.
7. **Omit empty optional fields** instead of sending empty strings. Exception: required rendering fields listed in each component.
8. **Do not invent facts.** No invented statistics, case-study metrics, client names, review text or sources.
   - Statistics need a named public source in the same item (the reference uses `Source: …` lines).
   - Case-study numbers must come from the supplied brief. The reference results (3.5×, 2.8×, +36%, +58.9%, +50%, +55%, +37%, +32%, 230%) belong to real Brandstory case studies and may be reused only where the same case studies are relevant.
   - If a fact is not supplied and cannot be sourced, write a general statement or omit the item.
9. **No guarantees.** No promised rankings, traffic, revenue or AI citations. Use evidence wording such as "BrandStory reported", "helped", "where tracking supports it".
10. **Spelling and tone** follow the reference: US spelling (`prioritize`, `optimize`, `neighborhood`), `enquiry / enquiries` as in the reference, short direct sentences, buyer-led language, no hype.
11. **Counts matter.** Keep the same item counts as the reference unless the brief says otherwise (stats 5, seo-gaps cards 4, results cards 6, services 6, search-intent 4, process steps 5, weeks 4, measurements 7, industries 10, city insights 4, team scenarios 4 with 4 steps each, reviews 4, consultation items 5, FAQ 6, popup services 5).
12. **Reference length.** Each field table lists the word range seen in the reference. Stay inside that range ±15%. Do not return one-line copy where the reference uses paragraphs.
13. **Internal anchors** you may link to: `#results`, `#services`, `#process`, `#industries`, `#new-york` (city section), `#boroughs`, `#team`, `#google-reviews`, `#pricing`, `#consultation-details`, `#faq`. Contact URL used across the reference: `https://brandstoryglobal.com/contact-us`.

---

## 3. Field formats

| Type | Format |
|---|---|
| `string` | Plain short text. |
| `text` | Plain long text (can be multi-sentence, may contain `\n\n`). **Not** blocks. |
| `blocks` | Array of block nodes (below). **Never a plain string.** |
| `integer` | Number, e.g. `12000`. |
| `email` | Valid email string. |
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

Several paragraphs: add more paragraph objects to the array (one per paragraph, no `\n` inside `text`).

Bold lead-in:

```json
[
  {
    "type": "paragraph",
    "children": [
      { "type": "text", "text": "Lead phrase. ", "bold": true },
      { "type": "text", "text": "Rest of the sentence." }
    ]
  }
]
```

Link inside a paragraph:

```json
[
  {
    "type": "paragraph",
    "children": [
      { "type": "text", "text": "Explore our " },
      { "type": "link", "url": "https://brandstoryglobal.com/seo", "children": [ { "type": "text", "text": "SEO services" } ] },
      { "type": "text", "text": " for the full approach." }
    ]
  }
]
```

The frontend also expands literal `<strong>`, `<em>` and `<u>` tags inside block text, but prefer real `bold` / `italic` / `underline` modifiers.

---

## 4. Section order and anchors

Use all 17 components, once each, in this order:

| # | UID | Role | Anchor id |
|---|---|---|---|
| 1 | `hash.hash-hero` | H1 + intro + two buttons + audit card | `#home` |
| 2 | `hash.hash-stats` | Animated headline numbers | — |
| 3 | `hash.hash-partners` | Client logo marquee (logos added in Admin) | — |
| 4 | `hash.hash-seo-gaps` | Cost of invisibility, 4 numbered pain points | — |
| 5 | `hash.hash-results` | Case-study proof: featured case, chart, 6 result rows, notes | `#results` |
| 6 | `hash.hash-services` | Service picker (6 services) | `#services` |
| 7 | `hash.hash-search-intent` | 4 numbered customer search intents | — |
| 8 | `hash.hash-process` | 5-step method, 30-day weeks, measurement table | `#process`, `#why` |
| 9 | `hash.hash-industries` | Industry picker (10 industries) | `#industries` |
| 10 | `hash.hash-city` | Local insights + borough/neighborhood filter | `#new-york`, `#boroughs` |
| 11 | `hash.hash-team` | Audit-to-fix relay (4 scenarios × 4 steps) | `#team` |
| 12 | `hash.hash-google-reviews` | Google rating, 4 reviews, CTA | `#google-reviews` |
| 13 | `hash.hash-pricing` | Pricing explainer + button | `#pricing` |
| 14 | `hash.hash-consultation` | Free consultation checklist + button | `#consultation-details` |
| 15 | `hash.hash-faq` | 6 FAQs | `#faq` |
| 16 | `hash.hash-closing-cta` | Closing call to action | — |
| 17 | `hash.hash-contact-popup` | Timed enquiry popup (not a page section) | — |

Rules: one instance of each; `hash.hash-contact-popup` is always last; if any section is skipped the page still renders (each component hides itself when empty) but the reference page always has all 17.

---

## 5. Component specs

Each table lists every field. `[]` marks a repeatable nested component. "Reference length" is the word count (or item count) seen in the reference page.

Shared notes that apply to every component with these fields:

- `eyebrow` — short UPPERCASE label above the heading.
- `title` + `orangeText` — the frontend joins them as `title + " " + orangeText`; `orangeText` is rendered in orange. The reference leaves `orangeText` empty on every section except the hero. Use it only when the heading has a deliberate highlighted ending.

### 5.1 Hash-Hero — `hash.hash-hero`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | — | UPPERCASE label above the heading. |
| `title` | string | 6 words | H1 lead-in. Joined with `orangeText`. |
| `orangeText` | string | 5 words | Highlighted H1 ending. |
| `intro` | blocks | 45 words | One paragraph, 45–60 words. |
| `heading` | string | — | Optional sub-heading under the intro. Reference: unused. |
| `description` | text | — | Optional line under `heading`. Reference: unused. |
| `buttons` | `hash.hash-button` [] | 2 items | Exactly two buttons. |
| `buttons[].buttonLabel` | string | 4 words |  |
| `buttons[].buttonUrl` | string | 1 word |  |
| `buttons[].variant` | enumeration (primary \| outline) | 1 word |  |
| `consultationEyebrow` | string | 2 words | Card label, UPPERCASE. |
| `consultationTitle` | string | 8 words | Card heading. |
| `consultationDescription` | text | 15 words | Sentence under the card heading. |
| `consultationItems` | `hash.hash-checklist-item` [] | 3 items | Three ticked lines. |
| `consultationItems[].title` | string | 7–9 words |  |
| `consultationItems[].description` | blocks | — |  |
| `consultationButtonLabel` | string | 4 words | Card button text. |
| `consultationButtonUrl` | string | 1 word |  |
| `consultationNote` | text | 8 words | Plain text. Phone number inside is auto-linked. |


**Behaviour**

- `title` + `orangeText` form the H1. Reference: `SEO Services in New York for` + `More Calls, Bookings and Sales`. `title` holds the lead-in words (it may end mid-sentence, e.g. `… for`), and `orangeText` holds the highlighted payoff that completes the H1.
- Two buttons: first `variant: "primary"`, second `variant: "outline"`. The second links to `#results`.
- The right-hand card (`consultation*` fields) is the SEO audit card. Items render **`title` only** as ticked lines; `description` is not shown, so omit it. `consultationDescription` is the sentence under the card title.
- `consultationNote` is plain text; any phone number inside it is auto-linked as a `tel:` link.
- `eyebrow`, `heading`, `description` are optional; the reference leaves them empty.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-hero",
  "title": "SEO Services in New York for",
  "orangeText": "More Calls, Bookings and Sales",
  "intro": [
    {"type":"paragraph","children":[{"text":"BrandStory Global provides SEO services in New York for local businesses, online stores, multi-location brands, and professional firms. We improve your website, Google Business Profile where eligible, and search content so customers can find the right service, location, or product and take the next step.","type":"text"}]}
  ],
  "buttons": [
    {
      "buttonLabel": "Request an SEO Audit",
      "buttonUrl": "https://brandstoryglobal.com/contact-us",
      "variant": "primary"
    },
    {
      "buttonLabel": "See Our SEO Results",
      "buttonUrl": "#results",
      "variant": "outline"
    }
  ],
  "consultationEyebrow": "SEO AUDIT",
  "consultationTitle": "What we look at in your SEO audit",
  "consultationDescription": "Share your priority services and target areas so we can identify where to focus first.",
  "consultationItems": [
    {
      "title": "Which searches can bring in the right buyers"
    },
    {
      "title": "Which pages and technical fixes to prioritize"
    },
    {
      "title": "Whether your site tracks organic calls, bookings, and inquiries"
    }
  ],
  "consultationButtonLabel": "Request an SEO Audit",
  "consultationButtonUrl": "https://brandstoryglobal.com/contact-us",
  "consultationNote": "You can also call +1 714 599 0207."
}
```

### 5.2 Hash-Stats — `hash.hash-stats`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `items` | `hash.hash-stat-item` [] | 5 items |  |
| `items[].value` | string | 1 word |  |
| `items[].label` | string | 2–5 words |  |


**Behaviour**

- Five stats. `value` animates as a counter, so use a number with optional `+`, `%` or thousands comma (`500+`, `1,200+`, `92%`).
- These are company-wide Brandstory numbers. Copy the reference values unchanged on every page.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-stats",
  "items": [
    {
      "value": "500+",
      "label": "Brands served"
    },
    {
      "value": "1,200+",
      "label": "Web, brand, and marketing projects"
    },
    {
      "value": "150+",
      "label": "Experts across disciplines"
    },
    {
      "value": "12+",
      "label": "Countries served"
    },
    {
      "value": "92%",
      "label": "Client retention rate"
    }
  ]
}
```

### 5.3 Hash-Partners — `hash.hash-partners`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `label` | string | 5 words | UPPERCASE caption above the logo marquee. |
| `text` | text | — | Not rendered. Omit. |
| `logos` | media | — | Omit. Attach in Admin. |


**Behaviour**

- Only `label` is sent by the content JSON. The logo marquee shows **only when logos exist in Strapi**; with no logos the whole section is hidden.
- `logos` (media) and `text` are not part of the JSON output. After seeding, attach the same 12 client logos in Admin (White Gold, Secur-Ends, Sobha, Flipkart, Amazon Flex, Deloitte, Siemens, Mercedes-Benz, Warner Bros. Discovery, CrowdStrike, Decathlon, Apollo Hospitals) from the Media Library.
- Copy the label unchanged.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-partners",
  "label": "BRANDS BRANDSTORY HAS PARTNERED WITH"
}
```

### 5.4 Hash-Seo-Gaps — `hash.hash-seo-gaps`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 4 words | UPPERCASE label above the heading. |
| `title` | string | 9 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 27 words | One paragraph. |
| `cards` | `hash.hash-card-item` [] | 4 items |  |
| `cards[].number` | string | 1 word | Zero-padded string, e.g. `01`. |
| `cards[].title` | string | 4–6 words |  |
| `cards[].description` | blocks | 10–12 words |  |
| `cards[].label` | string | — |  |
| `cards[].outcome` | string | — |  |
| `cards[].iconText` | string | — |  |


**Behaviour**

- Four numbered cards: `number` is the zero-padded string `01`–`04`.
- `intro` is one paragraph. Cards are one short sentence each.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-seo-gaps",
  "eyebrow": "THE COST OF INVISIBILITY",
  "title": "Every missed search is a customer your rival wins.",
  "intro": [
    {"type":"paragraph","children":[{"text":"In New York, higher rankings alone will not close the gap. You need to find the valuable keywords, remove what blocks visibility and turn visits into enquiries.","type":"text"}]}
  ],
  "cards": [
    {
      "number": "01",
      "title": "Competitors own your high-intent searches",
      "description": [
        {"type":"paragraph","children":[{"text":"Keyword gaps hide the service searches where buyers are ready to act.","type":"text"}]}
      ]
    },
    {
      "number": "02",
      "title": "Key services are invisible",
      "description": [
        {"type":"paragraph","children":[{"text":"Slow pages, weak local rankings and content that misses intent cost enquiries.","type":"text"}]}
      ]
    },
    {
      "number": "03",
      "title": "Visitors never become leads",
      "description": [
        {"type":"paragraph","children":[{"text":"Traffic without conversion tracking is a cost, not an asset.","type":"text"}]}
      ]
    },
    {
      "number": "04",
      "title": "Budget goes to the wrong fixes",
      "description": [
        {"type":"paragraph","children":[{"text":"Every SEO investment needs a clear purpose and measurable impact.","type":"text"}]}
      ]
    }
  ]
}
```

### 5.5 Hash-Results — `hash.hash-results`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 1 word | UPPERCASE label above the heading. |
| `title` | string | 7 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 15 words | One paragraph. |
| `featuredEyebrow` | string | 5 words | UPPERCASE, `FEATURED CASE STUDY · <INDUSTRY>`. |
| `featuredTitle` | string | 7 words |  |
| `featuredDescription` | blocks | 25 words |  |
| `featuredButtonLabel` | string | 6 words | No arrow. Frontend adds `→`. |
| `featuredButtonUrl` | string | 1 word |  |
| `featuredImage` | media | — | Omit. Attach in Admin. |
| `chartBars` | `hash.hash-chart-bar` [] | 2 items |  |
| `chartBars[].title` | string | 2 words |  |
| `chartBars[].multiplier` | string | 1 word |  |
| `chartBars[].height` | string | 1 word |  |
| `chartBaselineLabel` | string | 2 words | `1× baseline`. |
| `chartResultLabel` | string | 1 word | `Result`. |
| `cards` | `hash.hash-result-card` [] | 6 items |  |
| `cards[].metric` | string | 1 word |  |
| `cards[].metricLabel` | string | 2–3 words |  |
| `cards[].title` | string | — |  |
| `cards[].description` | text | 9–13 words |  |
| `cards[].industry` | string | 1–2 words |  |
| `cards[].buttonLabel` | string | 5–6 words |  |
| `cards[].buttonUrl` | string | 1 word |  |
| `note` | text | 88 words | Plain text, three notes separated by `\n\n` (heading, paragraph, heading, paragraph …). |


**Behaviour**

- `featuredEyebrow / featuredTitle / featuredDescription / featuredButton*` describe the featured case study. Without `featuredImage`, the frontend draws the bar chart from `chartBars`.
- `chartBars`: each bar has `title`, `multiplier` (e.g. `3.5×`) and `height` as a percentage string. **Height rule:** `height = multiplier ÷ 4 × 100%`, so `3.5×` → `87.5%`, `2.8×` → `70%`.
- `chartBaselineLabel` is `1× baseline`, `chartResultLabel` is `Result`. Keep both.
- `cards` are the six result rows: `metric` (e.g. `+36%`), `industry` (UPPERCASE), `metricLabel` (shown as the row heading), `description` (one sentence), `buttonLabel` + `buttonUrl`. Do not use `title` on result cards; `metricLabel` is the heading.
- Button labels follow the pattern `Read the <industry lowercase> case study`; the arrow is added by the frontend.
- `note` is **plain text** with `\n\n` between the heading line and its paragraph, repeated for three notes (one retail result, then "What changed in …" ×2). Keep that three-note structure.
- Use only real case studies supplied in the brief.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-results",
  "eyebrow": "PROOF",
  "title": "SEO Results Across Retail, Education and Services",
  "intro": [
    {"type":"paragraph","children":[{"text":"BrandStory reported these outcomes across multiple markets. Each case shows the work behind the result.","type":"text"}]}
  ],
  "featuredEyebrow": "FEATURED CASE STUDY · EDUCATION",
  "featuredTitle": "Building an organic lead channel from launch",
  "featuredDescription": [
    {"type":"paragraph","children":[{"text":"An online education platform launched with a search-ready site and course pages built around learner demand. BrandStory reported these results for the initial growth cycle.","type":"text"}]}
  ],
  "featuredButtonLabel": "Read the education SEO case study",
  "featuredButtonUrl": "https://brandstoryglobal.com/case-studies/seo-services-grow-organic-traffic-education-elearning",
  "chartBars": [
    {
      "title": "Organic traffic",
      "multiplier": "3.5×",
      "height": "87.5%"
    },
    {
      "title": "Course enquiries",
      "multiplier": "2.8×",
      "height": "70%"
    }
  ],
  "chartBaselineLabel": "1× baseline",
  "chartResultLabel": "Result",
  "cards": [
    {
      "metric": "+36%",
      "metricLabel": "Increase in inquiries",
      "description": "Built pages for specific warehouse services and improved how organic visitors request quotes.",
      "industry": "B2B WAREHOUSING",
      "buttonLabel": "Read the b2b warehousing case study",
      "buttonUrl": "https://brandstoryglobal.com/case-studies/expanding-high-intent-search-reach-for-a-warehouse-provider"
    },
    {
      "metric": "+58.9%",
      "metricLabel": "Organic traffic",
      "description": "Built pages for apartment-specific searches across Bangalore and Hyderabad.",
      "industry": "INTERIOR DESIGN",
      "buttonLabel": "Read the interior design case study",
      "buttonUrl": "https://brandstoryglobal.com/case-studies/securing-top-rankings-for-interior-design-searches"
    },
    {
      "metric": "+50%",
      "metricLabel": "Organic sessions",
      "description": "Aligned product pages with laboratory buyer searches and expanded technical content.",
      "industry": "LABORATORY FURNITURE",
      "buttonLabel": "Read the laboratory furniture case study",
      "buttonUrl": "https://brandstoryglobal.com/case-studies/seo-drove-50-percent-organic-growth-for-a-laboratory-furniture-brand"
    },
    {
      "metric": "+55%",
      "metricLabel": "Organic sessions",
      "description": "Restructured treatment pages around pre-booking questions and local search intent.",
      "industry": "WELLNESS",
      "buttonLabel": "Read the wellness case study",
      "buttonUrl": "https://brandstoryglobal.com/case-study/wellness-seo-organic-growth"
    },
    {
      "metric": "+37%",
      "metricLabel": "Course enquiries",
      "description": "Built pages around exam stages and improved CTA placement on preparation pages.",
      "industry": "EXAM PREPARATION",
      "buttonLabel": "Read the exam preparation case study",
      "buttonUrl": "https://brandstoryglobal.com/case-studies/strengthening-non-branded-upsc-search-visibility"
    },
    {
      "metric": "+32%",
      "metricLabel": "Landing page conversions",
      "description": "Improved landing page content and the enquiry flow during the platform launch.",
      "industry": "ONLINE EDUCATION",
      "buttonLabel": "Read the online education case study",
      "buttonUrl": "https://brandstoryglobal.com/case-studies/seo-services-grow-organic-traffic-education-elearning"
    }
  ],
  "note": "230% Sales Growth in Six Months for a Retail Client\n\nBrandStory Global helped a retail client reach shoppers through more relevant search snippets and improved internal links to key pages. The client’s sales grew 230% within six months.\n\nWhat changed in B2B warehousing\n\nService-specific pages attracted commercial searches. The case study reports a 47% rise in organic traffic and a 36% rise in qualified enquiries.\n\nWhat changed in interior design\n\nPages for specific apartment sizes helped the client reach top-three positions for priority searches in its target markets."
}
```

### 5.6 Hash-Services — `hash.hash-services`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 3 words | UPPERCASE label above the heading. |
| `title` | string | 10 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 39 words |  |
| `items` | `hash.hash-service-item` [] | 6 items |  |
| `items[].title` | string | 2–7 words |  |
| `items[].description` | blocks | 32–44 words |  |
| `items[].outcome` | string | 5–27 words |  |
| `items[].outcomeDetail` | text | — |  |


**Behaviour**

- Six services shown as a button picker with one panel at a time.
- `description` is `blocks` (one paragraph).
- `outcome` is **plain text**. First line is the outcome headline. Optional proof follows after `\n\n`: a bold-style stat line, then `\n`, then one sentence that names the Brandstory case study. Only include a proof line when a real case study supports it (reference: services 3, 4 and 6). `outcomeDetail` is optional and unused in the reference.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-services",
  "eyebrow": "WHAT WE DO",
  "title": "New York SEO That Takes Customers from Search to Sale",
  "intro": [
    {"type":"paragraph","children":[{"text":"A shopper checks pickup in Brooklyn. A patient looks for an appointment in Queens. A Midtown buyer compares firms before making a call. We build the pages and fix the gaps that help each customer take the next step.","type":"text"}]}
  ],
  "items": [
    {
      "title": "Technical SEO and Website Audits",
      "description": [
        {"type":"paragraph","children":[{"text":"Your most profitable service is buried behind three clicks or missing from Google. We check indexing, redirects, internal links, mobile performance, and JavaScript rendering, then fix the issues affecting your priority pages.","type":"text"}]}
      ],
      "outcome": "Make Your Best Pages Findable"
    },
    {
      "title": "Local SEO and Google Business Profile Optimization",
      "description": [
        {"type":"paragraph","children":[{"text":"When someone nearby needs an appointment today, they want to see where you are, when you’re open, and how to book. We update eligible Google Business Profiles and align categories, hours, and service details with your location pages.","type":"text"}]}
      ],
      "outcome": "Turn a Map Search into a Visit"
    },
    {
      "title": "Service Pages and SEO Content",
      "description": [
        {"type":"paragraph","children":[{"text":"Before a buyer requests a quote, they want to know what’s included and who you’ve helped. We build service pages, FAQs, and comparisons around those questions and look for relevant publications and directories where your business can earn links.","type":"text"}]}
      ],
      "outcome": "Answer the Questions That Hold Up a Sale\n\n47% more organic traffic\nBrandStory warehousing case study. Service-specific pages helped the client reach buyers searching for warehouse services."
    },
    {
      "title": "Ecommerce SEO",
      "description": [
        {"type":"paragraph","children":[{"text":"A Brooklyn shopper looking for pickup needs the right product, current availability, and a clear way to order. We sharpen category and product pages on Shopify, WooCommerce, and Magento, and clean up duplicate filter URLs.","type":"text"}]}
      ],
      "outcome": "Get Shoppers to the Right Shelf\n\n230% sales growth in six months\nBrandStory retail case study. The team improved shopper-focused content, search snippets, and internal links."
    },
    {
      "title": "SEO for AI Overviews and ChatGPT Search",
      "description": [
        {"type":"paragraph","children":[{"text":"When someone asks Google AI Overviews or ChatGPT Search for a provider, your pages should make the essentials clear. We check crawl access and publish useful details on services, coverage, and documented results, with structured data that matches the page.","type":"text"}]}
      ],
      "outcome": "Give AI Search Specifics It Can Cite"
    },
    {
      "title": "SEO Reporting and Conversion Tracking",
      "description": [
        {"type":"paragraph","children":[{"text":"If a page gets more clicks and bookings stay flat, we check the queries, the booking path, and whether tracking captured the right actions. We use Search Console and GA4 to connect page performance with calls, forms, bookings, or purchases where tracking supports them.","type":"text"}]}
      ],
      "outcome": "Follow the Click to the Sale\n\n32% increase in landing-page conversions\nBrandStory online education case study. The team improved page content and the enquiry flow during launch."
    }
  ]
}
```

### 5.7 Hash-Search-Intent — `hash.hash-search-intent`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 3 words | UPPERCASE label above the heading. |
| `title` | string | 7 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 37 words |  |
| `items` | `hash.hash-card-item` [] | 4 items |  |
| `items[].number` | string | 1 word | Zero-padded string, e.g. `01`. |
| `items[].title` | string | 4–7 words |  |
| `items[].description` | blocks | 15–18 words |  |
| `items[].label` | string | — |  |
| `items[].outcome` | string | — |  |
| `items[].iconText` | string | — |  |


**Behaviour**

- Four numbered items (`01`–`04`). Each describes one customer search intent and the page/next step that serves it.
- Items use the shared card shape (`number`, `title`, `description`); `label`, `outcome`, `iconText` are unused here.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-search-intent",
  "eyebrow": "CUSTOMER SEARCH INTENT",
  "title": "Find the Searches Worth Showing Up For",
  "intro": [
    {"type":"paragraph","children":[{"text":"A customer in Astoria wants an appointment today. A shopper in Brooklyn checks whether an item is available for pickup. A buyer in Midtown compares three firms. Each search calls for a different page and next step.","type":"text"}]}
  ],
  "items": [
    {
      "number": "01",
      "title": "Find a nearby provider",
      "description": [
        {"type":"paragraph","children":[{"text":"Make coverage, availability, and booking options easy to find across your website and eligible Google Business Profile.","type":"text"}]}
      ]
    },
    {
      "number": "02",
      "title": "Check hours or visit a store",
      "description": [
        {"type":"paragraph","children":[{"text":"Give shoppers current hours, directions, and pickup details on the location page they land on.","type":"text"}]}
      ]
    },
    {
      "number": "03",
      "title": "Compare providers before asking for a quote",
      "description": [
        {"type":"paragraph","children":[{"text":"Explain what’s included, show relevant work, and make the next step clear on each priority service page.","type":"text"}]}
      ]
    },
    {
      "number": "04",
      "title": "Buy a specific product",
      "description": [
        {"type":"paragraph","children":[{"text":"Guide shoppers from category pages and buying guides to the right product, then track organic purchases and revenue.","type":"text"}]}
      ]
    }
  ]
}
```

### 5.8 Hash-Process — `hash.hash-process`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 3 words | UPPERCASE label above the heading. |
| `title` | string | 8 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | text | — | Not rendered. Omit. |
| `steps` | `hash.hash-step-item` [] | 5 items |  |
| `steps[].number` | string | 1 word | Zero-padded string, e.g. `01`. |
| `steps[].title` | string | 3–4 words |  |
| `steps[].description` | text | 5–7 words |  |
| `timelineLabel` | string | 4 words | Calendar heading, `Your first 30 days`. |
| `timelineTitle` | string | — | Alternative calendar heading. Unused. |
| `weeks` | `hash.hash-week-item` [] | 4 items |  |
| `weeks[].label` | string | 2 words |  |
| `weeks[].title` | string | 2–4 words |  |
| `weeks[].description` | text | 7–9 words |  |
| `note` | text | 29 words | Closing sentence under the weeks. |
| `measurementTitle` | string | 5 words | Measurement block heading. |
| `measurementEyebrow` | string | 1 word | `MEASUREMENT`. |
| `measurementIntro` | blocks | 34 words | One paragraph. |
| `measurementCaption` | string | 11 words | Table caption. |
| `measurementCol1` | string | 2 words | `Reporting area`. |
| `measurementCol2` | string | 3 words | `What we measure`. |
| `measurementCol3` | string | 4 words | `How we use it`. |
| `reportingExample` | blocks | 41 words | Bold lead-in `How this works in practice` + sentence. |
| `measurements` | `hash.hash-measurement-item` [] | 7 items |  |
| `measurements[].title` | string | 2 words |  |
| `measurements[].points` | `hash.hash-text-item` [] | 2 items |  |
| `measurements[].points[].title` | string | 3–4 words |  |
| `measurements[].points[].description` | blocks | 12–15 words |  |


**Behaviour**

- `steps`: five steps, `number` `01`–`05`, `description` is plain text, one short sentence.
- `timelineLabel` (`Your first 30 days`) is the heading of the calendar; `weeks` are four items with `label` (`WEEK 1`…`WEEK 4`), `title`, `description` (plain text). `note` is the closing sentence under the weeks.
- The measurement block is the dark section below the steps:
  - `measurementEyebrow`, `measurementTitle`, `measurementIntro` (blocks) form its heading.
  - `measurementCaption`, `measurementCol1`, `measurementCol2`, `measurementCol3` are the table caption and column headers. Reference values: caption `What we track and how it informs your next SEO decision`, columns `Reporting area` / `What we measure` / `How we use it`.
  - `measurements` build the table rows. **Each measurement is one row:** `title` = reporting area; its `points` must be exactly two items titled **`What we measure`** and **`How we use it`**, in that order, each with a `description` (blocks). Wrong titles produce empty table cells.
  - `reportingExample` is the bold-lead paragraph under the table (`How this works in practice` as a bold lead, then the sentence).
- `intro` (text) is not rendered on the page; omit it.
- Reference has 7 reporting areas: Search visibility, Local discovery, Technical progress, Organic conversions, Lead quality, Pipeline contribution, Next priorities.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-process",
  "eyebrow": "HOW WE WORK",
  "title": "How We Build and Improve Your SEO Plan",
  "steps": [
    {
      "number": "01",
      "title": "Establish your baseline",
      "description": "Current performance, competitors and missed opportunities."
    },
    {
      "number": "02",
      "title": "Prioritize high-value wins",
      "description": "Demand, intent, competition and business impact."
    },
    {
      "number": "03",
      "title": "Build an accountable roadmap",
      "description": "Actions, timelines, owners and milestones."
    },
    {
      "number": "04",
      "title": "Execute, validate, improve",
      "description": "Ship changes and verify technical accuracy."
    },
    {
      "number": "05",
      "title": "Measure and scale",
      "description": "Compare enquiries and visibility against the baseline."
    }
  ],
  "timelineLabel": "Your first 30 days",
  "weeks": [
    {
      "label": "WEEK 1",
      "title": "Audit & competitive insights",
      "description": "Indexing, performance, competitor rankings and traffic trends."
    },
    {
      "label": "WEEK 2",
      "title": "Keyword strategy",
      "description": "Map high-intent keywords to buyer needs and prioritize pages."
    },
    {
      "label": "WEEK 3",
      "title": "Implement & optimize",
      "description": "Approved technical fixes, priority pages and internal linking."
    },
    {
      "label": "WEEK 4",
      "title": "Review & plan",
      "description": "Early signals against benchmarks, then the next phase."
    }
  ],
  "note": "By the end of week four, you’ll have clear benchmarks, priority improvements and a roadmap for growth. The schedule depends on site access, approvals, and what the audit finds.",
  "measurementTitle": "What We Measure Beyond Rankings",
  "measurementEyebrow": "MEASUREMENT",
  "measurementIntro": [
    {"type":"paragraph","children":[{"type":"text","text":"We compare results with the baseline established in week one. Search Console shows how buyers find you, GA4 tracks actions on the site, and available CRM records show which inquiries turn into qualified leads."}]}
  ],
  "measurementCaption": "What we track and how it informs your next SEO decision",
  "measurementCol1": "Reporting area",
  "measurementCol2": "What we measure",
  "measurementCol3": "How we use it",
  "reportingExample": [
    {"type":"paragraph","children":[{"type":"text","text":"How this works in practice ","bold":true},{"type":"text","text":"If a New York service page gains organic clicks while enquiries stay flat, we check which queries brought visitors in, verify form and call tracking, and review the path to enquiry before deciding what to change."}]}
  ],
  "measurements": [
    {
      "title": "Search visibility",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Impressions and clicks for priority services, location terms and non-branded queries in Search Console.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Identify pages gaining traction and decide where to improve search snippets or expand content.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Local discovery",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Google Business Profile interactions and organic visits to location pages, where applicable.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"See which service areas attract interest and where to investigate gaps in local visibility.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Technical progress",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Indexing and page performance for priority URLs, alongside the fixes shipped during the reporting period.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Verify changes on key pages and prioritize unresolved issues by likely impact.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Organic conversions",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Tracked form submissions, bookings and calls from organic visits, based on your measurement setup.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Identify which landing pages generate enquiries and which need a clearer next step.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Lead quality",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Qualified enquiries and booked meetings when source and outcome are available in your CRM.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Focus on services and pages that attract buyers your sales team can serve.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Pipeline contribution",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Sales opportunities and pipeline value associated with organic enquiries where CRM attribution is available.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Use the available pipeline evidence to decide where to expand SEO investment.","type":"text"}]}
          ]
        }
      ]
    },
    {
      "title": "Next priorities",
      "points": [
        {
          "title": "What we measure",
          "description": [
            {"type":"paragraph","children":[{"text":"Agreed actions, owners and measures to revisit in the next reporting period.","type":"text"}]}
          ]
        },
        {
          "title": "How we use it",
          "description": [
            {"type":"paragraph","children":[{"text":"Make it clear what to fix, what to test and how to assess the result.","type":"text"}]}
          ]
        }
      ]
    }
  ]
}
```

### 5.9 Hash-Industries — `hash.hash-industries`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 2 words | UPPERCASE label above the heading. |
| `title` | string | 7 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 56 words | Two paragraphs: industry hook, then company proof line. |
| `items` | `hash.hash-text-item` [] | 10 items |  |
| `items[].title` | string | 2–4 words |  |
| `items[].description` | blocks | 80–120 words |  |


**Behaviour**

- Ten industries: SaaS & technology, Ecommerce & retail, Healthcare providers, Financial services, Real estate, Professional services, Home and local services, Restaurants and hospitality, Education and training, Logistics and warehousing. Keep this list unless the brief changes it.
- Each `description` is `blocks` with exactly 3 paragraphs:
  1. A sourced statistic plus the practical implication, ending with `Source: <publisher, report, year>` in the same paragraph.
  2. What to build and track for that industry.
  3. A closing paragraph on how the team reviews the path to enquiry, or a relevant BrandStory case result.
- Statistics must be real and attributable. If no real statistic exists for the new location, use a general industry insight without a number and keep the structure.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-industries",
  "eyebrow": "INDUSTRY SEO",
  "title": "SEO by Industry for New York Businesses",
  "intro": [
    {"type":"paragraph","children":[{"text":"A clinic needs booked appointments. A retailer needs shoppers to find products in stock. A software company needs demos from buyers with the right use case. BrandStory Global builds SEO around the searches, pages, and actions that matter to your industry.","type":"text"}]},
    {"type":"paragraph","children":[{"text":"500+ brands served and 1,200+ projects delivered across BrandStory Global’s web, brand, and marketing work.","type":"text"}]}
  ],
  "items": [
    {
      "title": "SaaS & technology",
      "description": [
        {"type":"paragraph","children":[{"text":"31% of surveyed software buyers consulted review sites more often than other sources. Keep product positioning and integrations consistent between review profiles and the comparison pages buyers find in search. Source: G2 2024 Buyer Behavior Report","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Build use-case, integration, and comparison pages that answer questions about compatibility, rollout, and reporting. Track qualified demo requests by landing page, then expand the content that attracts buyers your product can serve.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"For a product with a long buying cycle, we also review which searches bring buyers to documentation or pricing before they request a demo. That helps decide whether to expand integration content, make pricing easier to find, or strengthen the demo page.","type":"text"}]}
      ]
    },
    {
      "title": "Ecommerce & retail",
      "description": [
        {"type":"paragraph","children":[{"text":"Ecommerce accounted for 16.7% of U.S. retail sales in Q4 2025 on a seasonally adjusted basis. Build category pages for how buyers shop, then make availability and pickup details easy to find. Source: U.S. Census Bureau Quarterly Retail E-Commerce Sales","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Improve category and product pages around what shoppers compare, such as size, materials, and price. Show store pickup and stock information where available, and measure organic purchases and revenue alongside clicks to location pages.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"For stores with physical locations, we also review how customers move from a product page to a store page or pickup option. BrandStory retail result: A client recorded 230% sales growth in six months after work on shopper-focused content, search snippets, and internal links.","type":"text"}]}
      ]
    },
    {
      "title": "Healthcare providers",
      "description": [
        {"type":"paragraph","children":[{"text":"48% of recent movers surveyed looked for digital tools such as online scheduling and electronic health records when choosing a provider. Put booking options and available patient tools on the clinic pages people find through local search. Source: Tebra 2024 survey on finding healthcare after a move","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Create clinic and service pages that explain which appointments are offered, how to book, and what patients should bring. Keep location details consistent across eligible Google Business Profiles and the website, then track appointment requests.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"We check whether patients can see accepted insurance, access information, and location-specific booking options where applicable. BrandStory wellness result: Organic sessions increased 55% after the team reorganized treatment pages around local searches and questions people ask before booking.","type":"text"}]}
      ]
    },
    {
      "title": "Financial services",
      "description": [
        {"type":"paragraph","children":[{"text":"45% of Americans surveyed sought financial information or advice from finance-focused websites. Publish expert-reviewed answers to the questions clients ask before they book a consultation. Source: CFP Board 2025 Financial Misinformation Report","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Build separate pages for services such as bookkeeping and tax preparation. Explain who each service is for, which documents clients need, and what happens during a consultation. Have subject-matter experts review the copy and track qualified enquiries for each service.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"For seasonal services, we separate time-sensitive questions from year-round service pages. A buyer can then find current deadlines or document checklists without losing a clear path to request help.","type":"text"}]}
      ]
    },
    {
      "title": "Real estate",
      "description": [
        {"type":"paragraph","children":[{"text":"43% of homebuyers surveyed first looked online for properties for sale. For sales campaigns, keep neighborhood and listing pages searchable and up to date with details that help buyers decide whether to request a viewing. Source: National Association of REALTORS® 2024 Profile of Home Buyers and Sellers","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Build neighborhood and property pages around the details renters actually compare, including floor plans, pet policies, and transit access. Keep availability current, manage duplicate filter URLs, and measure viewing requests from organic visitors.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"We review how visitors move between neighborhood pages, active listings, and viewing forms. When a listing comes off the market, we check whether the page still serves a useful purpose and where to point renters next.","type":"text"}]}
      ]
    },
    {
      "title": "Professional services",
      "description": [
        {"type":"paragraph","children":[{"text":"80.8% of professional services buyers surveyed reviewed a provider’s website before hiring. Make relevant experience, service scope, and the consultation process easy to find on service pages. Source: Hinge Research Institute, The Visible Expert","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Create pages for specific matters or engagements. Describe who the firm works with, what the first meeting covers, and relevant experience the firm can publish. Review which pages generate consultations that match the firm’s practice.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"We use the questions clients bring to an initial call to identify gaps in service pages. Where the firm can share examples, we add relevant matters or engagements to help potential clients judge fit before they enquire.","type":"text"}]}
      ]
    },
    {
      "title": "Home and local services",
      "description": [
        {"type":"paragraph","children":[{"text":"77% of consumers surveyed used at least two review platforms when evaluating local businesses. Monitor the profiles customers use to check your service area and reputation, and keep business details consistent across them. Source: BrightLocal 2024 Local Consumer Review Survey","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Publish the areas you actually cover, the appliances you service, and appointment windows you can meet. Align those details with your eligible Business Profile and track calls or quote requests by service.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"For urgent jobs, we put the phone number, coverage, and available time windows near the top of the page. For planned work, we explain what a quote requires and show relevant project examples so customers can make a more informed enquiry.","type":"text"}]}
      ]
    },
    {
      "title": "Restaurants and hospitality",
      "description": [
        {"type":"paragraph","children":[{"text":"53% of surveyed U.S. diners who had recently made a restaurant reservation used search engines to discover restaurants. Give menus, private dining, and booking information dedicated pages where they warrant distinct searches. Source: Tock 2024 Restaurant Discovery Survey","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Create pages for private dining, group bookings, and other distinct offers. Include capacity, sample menus, hours, and accessibility details where relevant, then track reservations and event enquiries separately.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"We create separate paths for someone booking a table and someone comparing venues for an event. For private dining, we surface room layouts, minimum spend if available, and capacity for seated or standing events before the enquiry form.","type":"text"}]}
      ]
    },
    {
      "title": "Education and training",
      "description": [
        {"type":"paragraph","children":[{"text":"73% of surveyed online students looked for available programs on school websites, and 72% looked for tuition. Put course options and costs on pages prospective students can find directly from search. Source: EducationDynamics 2024 Online College Students Report","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Build course pages around the qualification, format, schedule, and start date. Give learners a way to compare options, check entry requirements, and ask about enrollment.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"BrandStory online education case study. 3.5× organic traffic and 2.8× course enquiries in the initial growth cycle.","type":"text"}]}
      ]
    },
    {
      "title": "Logistics and warehousing",
      "description": [
        {"type":"paragraph","children":[{"text":"Company websites ranked among the three most-used touchpoints in a cross-industry B2B buyer survey. Give buyers who land on a storage or fulfillment page enough detail to check fit and request a quote. Source: McKinsey 2024 B2B Pulse Survey","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Build separate pages for storage, fulfillment, and other services. Show which areas you cover, what inventory you can handle, and what information customers need to request a quote.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"BrandStory warehousing case study. 36% increase in qualified enquiries after building pages for specific warehouse services and improving the quote request path.","type":"text"}]}
      ]
    }
  ]
}
```

### 5.10 Hash-City — `hash.hash-city`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 4 words | UPPERCASE label above the heading. |
| `title` | string | 9 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 28 words | One paragraph. |
| `image` | media | — | Omit. Attach in Admin. |
| `insights` | `hash.hash-city-insight` [] | 4 items |  |
| `insights[].title` | string | 5–9 words |  |
| `insights[].description` | blocks | 25–42 words |  |
| `insights[].source` | string | 5–7 words |  |
| `boroughsEyebrow` | string | 3 words | UPPERCASE. |
| `boroughsTitle` | string | 8 words | Heading of the sub-area block. |
| `boroughsIntro` | blocks | 13 words | One sentence. |
| `boroughs` | `hash.hash-borough-item` [] | 4 items |  |
| `boroughs[].title` | string | 1 word |  |
| `boroughs[].description` | blocks | 24–43 words |  |
| `boroughs[].neighborhoods` | `hash.hash-neighborhood-item` [] | 0–4 items |  |
| `boroughs[].neighborhoods[].title` | string | 1–2 words |  |
| `boroughs[].neighborhoods[].description` | blocks | 15–16 words |  |
| `boroughs[].neighborhoods[].linkLabel` | string | 4–5 words |  |
| `boroughs[].neighborhoods[].linkUrl` | string | — |  |
| `boroughs[].buttonLabel` | string | 7–8 words |  |
| `boroughs[].buttonUrl` | string | 1 word |  |
| `boroughsAllLabel` | string | 2 words | Label of the first filter pill, e.g. `All boroughs`. |
| `browseLocalLabel` | string | 5 words | Optional. Needs `browseLocalUrl`. |
| `browseLocalUrl` | string | — | Optional. Never reuse the New York URL. |


**Behaviour**

- Left column: `eyebrow`, `title`, `intro` and four `insights` (`title` = headline stat, `description` blocks, `source` plain text starting `Source: …`).
- `image` is optional media. **If no image is attached the frontend shows the New York image**, so new city pages must get their own image in Admin (see section 7).
- Borough block (`boroughsEyebrow`, `boroughsTitle`, `boroughsIntro`):
  - `boroughsAllLabel` (`All boroughs`) adds the first filter pill. Without it there is no "all" filter.
  - Each `boroughs[]` item is a filter pill + card: `title`, `description` (blocks), `buttonLabel` + `buttonUrl` (reference: `Talk to us about SEO in <borough>` → `#consultation-details`).
  - When a borough pill is selected, its `neighborhoods[]` cards appear below it. Only Manhattan has neighborhoods in the reference (4). Each neighborhood: `title`, `description` (blocks), optional `linkLabel` + `linkUrl`.
- `browseLocalLabel` + `browseLocalUrl` render one extra link under the cards. The live reference page links to a New York location directory and links each Manhattan neighborhood and the Manhattan card to it; those external links are left out of the examples below because they are optional. Only include `browseLocalLabel/Url`, `linkLabel/linkUrl` or in-text links when the brief supplies a URL for the new page; **never reuse the New York URLs on another city page.**
- For a city that is not divided into boroughs, rename the sub-areas (districts, neighborhoods, suburbs), update `boroughsEyebrow/Title/Intro` and `boroughsAllLabel` accordingly, and keep the same card structure.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-city",
  "eyebrow": "BUILT FOR NEW YORK",
  "title": "Local SEO for the New York Neighborhoods You Serve",
  "intro": [
    {"type":"paragraph","children":[{"text":"New York customers search by neighborhood when distance, travel time, or availability matters. We build around the details that help them decide where to call, book, or shop.","type":"text"}]}
  ],
  "insights": [
    {
      "title": "183,000+ small businesses in NYC",
      "description": [
        {"type":"paragraph","children":[{"text":"In a crowded local market, give buyers a quick way to check your service area, hours, and availability from your website and Google Business Profile.","type":"text"}]}
      ],
      "source": "Source: NYC Small Business Services"
    },
    {
      "title": "65 million NYC visitors in 2025",
      "description": [
        {"type":"paragraph","children":[{"text":"If you run a hotel, restaurant, or attraction, put directions, opening hours, and a direct booking link where visitors can find them on a phone.","type":"text"}]}
      ],
      "source": "Source: NYC Tourism + Conventions"
    },
    {
      "title": "47.7% speak a language other than English at home",
      "description": [
        {"type":"paragraph","children":[{"text":"The U.S. Census Bureau recorded this share among NYC residents aged 5 and older for 2020–2024. Use your own search and inquiry data to decide which languages to support, and give customers a way to inquire in each language you publish in.","type":"text"}]}
      ],
      "source": "Source: U.S. Census Bureau QuickFacts"
    },
    {
      "title": "15.8% more NYC tech establishments from 2022 to 2024",
      "description": [
        {"type":"paragraph","children":[{"text":"If you sell software or services to New York tech companies, build pages around the problems buyers search for, with relevant integrations, implementation details, and a clear demo or consultation link.","type":"text"}]}
      ],
      "source": "Source: NYCEDC State of the NYC Economy"
    }
  ],
  "boroughsEyebrow": "NEW YORK BOROUGHS",
  "boroughsTitle": "SEO Across Manhattan, Brooklyn, Queens and the Bronx",
  "boroughsIntro": [
    {"type":"paragraph","children":[{"text":"Choose a borough to see where you could focus your local SEO first.","type":"text"}]}
  ],
  "boroughs": [
    {
      "title": "Manhattan",
      "description": [
        {"type":"paragraph","children":[{"text":"Storefronts and advisory firms in Manhattan attract customers who search for a nearby option or a specialist before they decide. BrandStory Global builds SEO around the neighborhoods and service pages those searches lead to.","type":"text"}]},
        {"type":"paragraph","children":[{"text":"Explore our ","type":"text"},{"text":"Manhattan SEO services","type":"text"},{"text":" for the full approach.","type":"text"}]}
      ],
      "neighborhoods": [
        {
          "title": "Financial District",
          "description": [
            {"type":"paragraph","children":[{"text":"Help businesses find your legal, financial, or advisory services when they’re ready to contact a firm.","type":"text"}]}
          ],
          "linkLabel": "Explore SEO in Financial District"
        },
        {
          "title": "SoHo",
          "description": [
            {"type":"paragraph","children":[{"text":"Help shoppers find your storefront, check opening hours, and see whether you offer in-store pickup.","type":"text"}]}
          ],
          "linkLabel": "Explore SEO in SoHo"
        },
        {
          "title": "Midtown Manhattan",
          "description": [
            {"type":"paragraph","children":[{"text":"Show office managers which buildings you serve and how to request a quote for on-site work.","type":"text"}]}
          ],
          "linkLabel": "Explore SEO in Midtown Manhattan"
        },
        {
          "title": "Hudson Yards",
          "description": [
            {"type":"paragraph","children":[{"text":"Give commercial buyers relevant project examples and a clear way to arrange a site visit.","type":"text"}]}
          ],
          "linkLabel": "Explore SEO in Hudson Yards"
        }
      ],
      "buttonLabel": "Talk to us about SEO in Manhattan",
      "buttonUrl": "#consultation-details"
    },
    {
      "title": "Brooklyn",
      "description": [
        {"type":"paragraph","children":[{"text":"A Williamsburg retailer can add pickup and availability details to its location and category pages. A Park Slope provider can show appointment availability alongside its services.","type":"text"}]}
      ],
      "buttonLabel": "Talk to us about SEO in Brooklyn",
      "buttonUrl": "#consultation-details"
    },
    {
      "title": "Queens",
      "description": [
        {"type":"paragraph","children":[{"text":"An Astoria clinic can show which appointments it offers and how to book. A Flushing business can publish local pages in the languages it supports.","type":"text"}]}
      ],
      "buttonLabel": "Talk to us about SEO in Queens",
      "buttonUrl": "#consultation-details"
    },
    {
      "title": "Bronx",
      "description": [
        {"type":"paragraph","children":[{"text":"A Riverdale home-service company can show coverage and appointment windows. A Fordham business can put hours, directions, and contact details on one location page.","type":"text"}]}
      ],
      "buttonLabel": "Talk to us about SEO in the Bronx",
      "buttonUrl": "#consultation-details"
    }
  ],
  "boroughsAllLabel": "All boroughs",
  "browseLocalLabel": "Browse local SEO by location"
}
```

### 5.11 Hash-Team — `hash.hash-team`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 3 words | UPPERCASE label above the heading. |
| `title` | string | 7 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 37 words | One paragraph. |
| `relayIntro` | blocks | 15 words | One sentence. |
| `scenarios` | `hash.hash-relay-scenario` [] | 4 items |  |
| `scenarios[].label` | string | 4–5 words |  |
| `scenarios[].steps` | `hash.hash-relay-step` [] | 4 items |  |
| `scenarios[].steps[].number` | string | 1 word | Zero-padded string, e.g. `01`. |
| `scenarios[].steps[].title` | string | 1–3 words |  |
| `scenarios[].steps[].description` | blocks | 6–11 words |  |
| `scenarios[].outcomeTitle` | string | 4 words |  |
| `scenarios[].outcomeText` | blocks | 19–24 words |  |
| `promisesHeading` | string | — | Do not output. Promises were removed. |
| `promises` | `hash.hash-promise-item` [] | 0 items | Do not output. |
| `promises[].title` | string | — |  |
| `promises[].orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `promises[].description` | blocks | — |  |


**Behaviour**

- `intro` and `relayIntro` are one paragraph each. The four `scenarios` are pill tabs; each has a `label`, four `steps` (`number` `1`–`4`, `title` = discipline, `description` blocks, one sentence) and an outcome box.
- Outcome box: `outcomeTitle` is always `How we judge progress`; `outcomeText` (blocks) is the measurement sentence(s). **Do not put the long sentence in `outcomeTitle`.**
- Scenario labels in the reference: `Traffic, but no leads`, `Pages not ranking or indexed`, `Missing from AI answers`, `Nearby customers can’t find us`. Keep them on every page.
- **Promises were removed from the reference.** Do not output `promisesHeading` or `promises` (the component still supports them; leave them out).
- `orangeText` is unused.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-team",
  "eyebrow": "YOUR SEO TEAM",
  "title": "One team from audit to shipped fix.",
  "intro": [
    {"type":"paragraph","children":[{"text":"Most SEO work stalls between the report and the build. At BrandStory, strategy, development, design, content, video and analytics sit in the same team, so the fix found in your audit is the fix that goes live.","type":"text"}]}
  ],
  "relayIntro": [
    {"type":"paragraph","children":[{"text":"The audit-to-fix relay. Pick a problem and see which disciplines pick it up, in order.","type":"text"}]}
  ],
  "scenarios": [
    {
      "label": "Traffic, but no leads",
      "steps": [
        {
          "number": "1",
          "title": "Analytics",
          "description": [
            {"type":"paragraph","children":[{"text":"Find the organic landing pages that bring traffic but few enquiries.","type":"text"}]}
          ]
        },
        {
          "number": "2",
          "title": "Design and UX",
          "description": [
            {"type":"paragraph","children":[{"text":"Simplify the path from landing page to enquiry.","type":"text"}]}
          ]
        },
        {
          "number": "3",
          "title": "Content",
          "description": [
            {"type":"paragraph","children":[{"text":"Rewrite the page around buyer intent and common questions.","type":"text"}]}
          ]
        },
        {
          "number": "4",
          "title": "Analytics",
          "description": [
            {"type":"paragraph","children":[{"text":"Compare enquiry rates with the baseline.","type":"text"}]}
          ]
        }
      ],
      "outcomeTitle": "How we judge progress",
      "outcomeText": [
        {"type":"paragraph","children":[{"text":"Compare the share of organic visitors who enquire before and after the changes. If it stays flat, review where visitors still drop off.","type":"text"}]}
      ]
    },
    {
      "label": "Pages not ranking or indexed",
      "steps": [
        {
          "number": "1",
          "title": "Technical SEO",
          "description": [
            {"type":"paragraph","children":[{"text":"Check whether Google can find, crawl and index the affected URLs.","type":"text"}]}
          ]
        },
        {
          "number": "2",
          "title": "Development",
          "description": [
            {"type":"paragraph","children":[{"text":"Fix confirmed blocks, canonical conflicts or weak internal links.","type":"text"}]}
          ]
        },
        {
          "number": "3",
          "title": "Content",
          "description": [
            {"type":"paragraph","children":[{"text":"Align priority pages with the searches each page should serve.","type":"text"}]}
          ]
        },
        {
          "number": "4",
          "title": "Analytics",
          "description": [
            {"type":"paragraph","children":[{"text":"Check indexing and impressions for the affected pages.","type":"text"}]}
          ]
        }
      ],
      "outcomeTitle": "How we judge progress",
      "outcomeText": [
        {"type":"paragraph","children":[{"text":"Check which priority pages are indexed and earning impressions. Investigate pages that remain excluded before investing in more content.","type":"text"}]}
      ]
    },
    {
      "label": "Missing from AI answers",
      "steps": [
        {
          "number": "1",
          "title": "Strategy",
          "description": [
            {"type":"paragraph","children":[{"text":"Identify buyer questions relevant to the brand’s expertise.","type":"text"}]}
          ]
        },
        {
          "number": "2",
          "title": "Content",
          "description": [
            {"type":"paragraph","children":[{"text":"Add direct answers and link to the evidence behind each claim.","type":"text"}]}
          ]
        },
        {
          "number": "3",
          "title": "Technical SEO",
          "description": [
            {"type":"paragraph","children":[{"text":"Check that priority content is accessible and structured clearly.","type":"text"}]}
          ]
        },
        {
          "number": "4",
          "title": "Analytics",
          "description": [
            {"type":"paragraph","children":[{"text":"Track visibility for a defined set of queries over time.","type":"text"}]}
          ]
        }
      ],
      "outcomeTitle": "How we judge progress",
      "outcomeText": [
        {"type":"paragraph","children":[{"text":"Recheck the same buyer questions over time to see whether your pages are cited. Use recurring gaps to decide which answers need clearer evidence.","type":"text"}]}
      ]
    },
    {
      "label": "Nearby customers can’t find us",
      "steps": [
        {
          "number": "1",
          "title": "Local SEO",
          "description": [
            {"type":"paragraph","children":[{"text":"Review service areas and eligible Google Business Profiles.","type":"text"}]}
          ]
        },
        {
          "number": "2",
          "title": "Content",
          "description": [
            {"type":"paragraph","children":[{"text":"Clarify which services are available in each confirmed area.","type":"text"}]}
          ]
        },
        {
          "number": "3",
          "title": "Development",
          "description": [
            {"type":"paragraph","children":[{"text":"Improve the path from local pages to calls and enquiries.","type":"text"}]}
          ]
        },
        {
          "number": "4",
          "title": "Analytics",
          "description": [
            {"type":"paragraph","children":[{"text":"Track calls and enquiries from relevant local pages and profiles.","type":"text"}]}
          ]
        }
      ],
      "outcomeTitle": "How we judge progress",
      "outcomeText": [
        {"type":"paragraph","children":[{"text":"Compare calls and enquiries across service areas. Use the results to decide which local pages or profiles to improve next.","type":"text"}]}
      ]
    }
  ]
}
```

### 5.12 Hash-Google-Reviews — `hash.hash-google-reviews`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `ratingValue` | string | 1 word | Star number as string. |
| `ratingLabel` | string | 2 words | `Google rating`. |
| `reviewsCount` | string | 3 words | `111 Client reviews`. |
| `reviewsCountLabel` | string | — | Unused. |
| `reviews` | `hash.hash-review-card` [] | 4 items |  |
| `reviews[].quote` | text | 5–10 words |  |
| `reviews[].author` | string | 1–3 words |  |
| `reviews[].sourceLabel` | string | 3 words |  |
| `reviews[].sourceUrl` | string | 1 word |  |
| `ctaTitle` | string | 6 words |  |
| `ctaDescription` | blocks | 26 words |  |
| `ctaButtonLabel` | string | 5 words | No arrow. |
| `ctaButtonUrl` | string | 1 word |  |


**Behaviour**

- `ratingValue` is the star number (`4`), `ratingLabel` `Google rating`, `reviewsCount` `111 Client reviews`.
- Four `reviews`: `quote` (keep the curly quotes as in the reference), `author`, `sourceLabel` (relative date), `sourceUrl`. All four use `https://www.google.com/maps/place/BrandStory+Global`.
- These are real company reviews. Copy them unchanged on every page; never invent reviews.
- CTA: `ctaTitle`, `ctaDescription` (blocks), `ctaButtonLabel`, `ctaButtonUrl`.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-google-reviews",
  "ratingValue": "4",
  "ratingLabel": "Google rating",
  "reviewsCount": "111 Client reviews",
  "reviews": [
    {
      "quote": "“The team was responsive, understood what we were looking for”",
      "author": "Yashwanth",
      "sourceLabel": "2 weeks ago",
      "sourceUrl": "https://www.google.com/maps/place/BrandStory+Global"
    },
    {
      "quote": "“Affordable, responsive and extremely professional”",
      "author": "Ajeet Kumar Pal",
      "sourceLabel": "1 year ago",
      "sourceUrl": "https://www.google.com/maps/place/BrandStory+Global"
    },
    {
      "quote": "“Responsive, affordable and highly skilled”",
      "author": "Namadev R",
      "sourceLabel": "1 year ago",
      "sourceUrl": "https://www.google.com/maps/place/BrandStory+Global"
    },
    {
      "quote": "Praised the team’s attention to responsive design and website performance.",
      "author": "Gowtham Cintu",
      "sourceLabel": "1 year ago",
      "sourceUrl": "https://www.google.com/maps/place/BrandStory+Global"
    }
  ],
  "ctaTitle": "Turn Missed Searches Into Business Opportunities",
  "ctaDescription": [
    {"type":"paragraph","children":[{"text":"See where your website loses visibility, which competitors attract your potential customers, and how a focused SEO strategy can help you reach buyers in New York.","type":"text"}]}
  ],
  "ctaButtonLabel": "Get Your SEO Growth Consultation",
  "ctaButtonUrl": "https://brandstoryglobal.com/contact-us"
}
```

### 5.13 Hash-Pricing — `hash.hash-pricing`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 1 word | UPPERCASE label above the heading. |
| `title` | string | 8 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 40 words | One paragraph on cost drivers. |
| `buttonLabel` | string | 4 words | No arrow. Frontend adds `→`. |
| `buttonUrl` | string | 1 word |  |
| `factors` | `hash.hash-pricing-factor` [] | 0 items | Unused. Omit. |
| `factors[].title` | string | — |  |
| `factors[].description` | blocks | — |  |
| `note` | blocks | — | Unused. Omit. |


**Behaviour**

- `intro` is one paragraph explaining what drives cost. `buttonLabel` + `buttonUrl` is the proposal button.
- `factors` and `note` are optional and empty in the reference. Leave them out.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-pricing",
  "eyebrow": "PRICING",
  "title": "What Determines the Cost of New York SEO?",
  "intro": [
    {"type":"paragraph","children":[{"text":"Pricing depends on website size, number of locations, and technical or content needs. A single-location business might start with its Google Business Profile and a few service pages. A large store may need its categories, filters, and product templates reviewed.","type":"text"}]}
  ],
  "buttonLabel": "Get a tailored proposal",
  "buttonUrl": "https://brandstoryglobal.com/contact-us"
}
```

### 5.14 Hash-Consultation — `hash.hash-consultation`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 2 words | UPPERCASE label above the heading. |
| `title` | string | 9 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | 35 words | One paragraph. |
| `items` | `hash.hash-checklist-item` [] | 5 items |  |
| `items[].title` | string | 3–5 words |  |
| `items[].description` | blocks | 16–26 words |  |
| `tableHeaders` | `hash.hash-table-row` | 0 items | Unused. Omit. |
| `tableHeaders.col1` | string | — |  |
| `tableHeaders.col2` | string | — |  |
| `tableHeaders.col3` | string | — |  |
| `tableRows` | `hash.hash-table-row` [] | 0 items | Unused. Omit. |
| `tableRows[].col1` | string | — |  |
| `tableRows[].col2` | string | — |  |
| `tableRows[].col3` | string | — |  |
| `buttonLabel` | string | 4 words | No arrow. |
| `buttonUrl` | string | 1 word |  |


**Behaviour**

- `intro` + five `items` (each `title` + `description` blocks) in the checklist column; `buttonLabel` + `buttonUrl` is the call to action.
- `tableHeaders` and `tableRows` are unused in the reference; omit them. (A comparison table renders only when `tableRows` has entries.)
- Item titles in the reference: What to bring, Which market to start with, What your team can handle, What to tackle first, What the proposal will cover. Keep them; localise "market" wording in the descriptions.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-consultation",
  "eyebrow": "FREE CONSULTATION",
  "title": "Know what to prioritize before you commit to SEO",
  "intro": [
    {"type":"paragraph","children":[{"text":"Bring your website, the New York markets you want to reach, and one business goal. We’ll discuss where SEO fits, what your team can handle internally, and what a realistic first phase could look like.","type":"text"}]}
  ],
  "items": [
    {
      "title": "What to bring",
      "description": [
        {"type":"paragraph","children":[{"text":"Your website URL, the services you want to grow, and the locations you serve are enough to start. Recent reports are helpful if you have them.","type":"text"}]}
      ]
    },
    {
      "title": "Which market to start with",
      "description": [
        {"type":"paragraph","children":[{"text":"Discuss whether it makes sense to focus on one borough, several service areas, or a wider New York audience.","type":"text"}]}
      ]
    },
    {
      "title": "What your team can handle",
      "description": [
        {"type":"paragraph","children":[{"text":"Clarify who can approve copy, update the site, and implement technical fixes so the proposed scope fits your resources.","type":"text"}]}
      ]
    },
    {
      "title": "What to tackle first",
      "description": [
        {"type":"paragraph","children":[{"text":"Discuss which work belongs in the first phase and what can wait if budget or development time is limited.","type":"text"}]}
      ]
    },
    {
      "title": "What the proposal will cover",
      "description": [
        {"type":"paragraph","children":[{"text":"Get a clear view of the recommended scope, responsibilities, timeline, and how progress would be measured.","type":"text"}]}
      ]
    }
  ],
  "buttonLabel": "Request a free consultation",
  "buttonUrl": "https://brandstoryglobal.com/contact-us"
}
```

### 5.15 Hash-Faq — `hash.hash-faq`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 1 word | UPPERCASE label above the heading. |
| `title` | string | 7 words | Heading text. |
| `orangeText` | string | — | Optional orange ending of the heading. Leave out unless the heading has a deliberate highlight. |
| `intro` | blocks | — | Unused. Omit. |
| `items` | `hash.hash-faq-item` [] | 6 items |  |
| `items[].question` | string | 6–12 words |  |
| `items[].answer` | blocks | 23–30 words |  |


**Behaviour**

- Six items. `answer` is `blocks`, one paragraph of 2 sentences. `intro` and `orangeText` are unused.
- Keep the six question themes: what is included, cost, timeline, multi-location, AI-driven search (AI Overviews and conversational search), measuring success. Localise the wording to the page's location. One answer must state that results vary.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-faq",
  "eyebrow": "FAQ",
  "title": "Common questions about SEO in New York",
  "items": [
    {
      "question": "What does BrandStory Global include in its New York SEO services?",
      "answer": [
        {"type":"paragraph","children":[{"text":"BrandStory Global offers technical SEO, local SEO, Google Business Profile optimization, service and location page content, ecommerce SEO, link building, and conversion reporting.","type":"text"}]}
      ]
    },
    {
      "question": "How much do SEO services in New York cost?",
      "answer": [
        {"type":"paragraph","children":[{"text":"Pricing depends on website size, the number of locations, and the technical or content work involved. We discuss your priorities and share a proposal for the recommended scope.","type":"text"}]}
      ]
    },
    {
      "question": "How long does SEO take to show results?",
      "answer": [
        {"type":"paragraph","children":[{"text":"Many businesses start seeing improvements in three to six months. Timing depends on your starting point, how quickly changes go live, and how competitive the target searches are.","type":"text"}]}
      ]
    },
    {
      "question": "Can you help a business with several New York locations?",
      "answer": [
        {"type":"paragraph","children":[{"text":"Yes. We can plan distinct location pages and optimize eligible Google Business Profiles. Each page answers branch-specific questions about services, hours, booking, and pickup.","type":"text"}]}
      ]
    },
    {
      "question": "How do you prepare content for Google AI Overviews and ChatGPT Search?",
      "answer": [
        {"type":"paragraph","children":[{"text":"We provide direct answers and put service details, coverage, and documented results where readers can find them. Placement and recommendations vary by query.","type":"text"}]}
      ]
    },
    {
      "question": "How do you measure SEO success?",
      "answer": [
        {"type":"paragraph","children":[{"text":"We use Google Search Console and GA4 to track relevant clicks and supported conversions such as forms, bookings, and purchases. Where CRM records are available, we also assess lead quality.","type":"text"}]}
      ]
    }
  ]
}
```

### 5.16 Hash-Closing-Cta — `hash.hash-closing-cta`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `title` | string | 7 words | Heading text. |
| `description` | text | 29 words | Plain text (not blocks). |
| `buttonLabel` | string | 6 words | No arrow. |
| `buttonUrl` | string | 1 word |  |


**Behaviour**

- Note: `description` here is `text` (plain string, not blocks).
- Button URL is the contact page. Localise the title/description to the page's location and audience.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-closing-cta",
  "title": "Show Us Where You Want More Customers",
  "description": "Share your website, your priority services or products, and the neighborhoods you want to reach. We’ll start with the searches your customers make and the pages they land on.",
  "buttonLabel": "Request a New York SEO Audit",
  "buttonUrl": "https://brandstoryglobal.com/contact-us"
}
```

### 5.17 Hash-Contact-Popup — `hash.hash-contact-popup`

| Field | Type | Reference length | Notes |
|---|---|---|---|
| `eyebrow` | string | 2 words | UPPERCASE label above the heading. |
| `title` | string | 8 words | Required or the popup is hidden. |
| `description` | text | 20 words |  |
| `nameLabel` | string | 1 word |  |
| `namePlaceholder` | string | 2 words |  |
| `emailLabel` | string | 2 words |  |
| `emailPlaceholder` | string | 1 word |  |
| `phoneLabel` | string | 2 words |  |
| `phonePlaceholder` | string | 3 words |  |
| `companyLabel` | string | 2 words |  |
| `companyPlaceholder` | string | 1 word |  |
| `servicesLabel` | string | 6 words |  |
| `services` | `hash.hash-text-item` [] | 5 items | Selectable pills. Title only. |
| `services[].title` | string | 1–2 words |  |
| `services[].description` | blocks | — |  |
| `helpLabel` | string | 4 words |  |
| `helpPlaceholder` | text | 9 words |  |
| `privacyNotice` | text | 22 words | Must contain the exact `privacyPolicyLabel` text. |
| `privacyPolicyLabel` | string | 2 words |  |
| `privacyPolicyUrl` | string | 1 word |  |
| `marketingConsentLabel` | text | 10 words |  |
| `buttonLabel` | string | 3 words |  |
| `note` | text | 9 words |  |
| `phoneNote` | string | 8 words | Must contain the exact `contactPhone` text. |
| `contactEmail` | email | 1 word | Required or the popup is hidden. |
| `contactPhone` | string | 4 words |  |
| `emailSubject` | string | 2 words | Subject of the generated email draft. |
| `openDelayMs` | integer | — | Milliseconds before auto-open. |


**Behaviour**

- Opens automatically once per browser session after `openDelayMs` (reference `12000` = 12 s) when the tab is visible. It does not render unless **`title` and `contactEmail` are both set**.
- The form (name, email, phone, company, service pills, help text, privacy notice, marketing checkbox) builds a pre-filled email draft addressed to `contactEmail` with `emailSubject`. Every label and placeholder comes from Strapi, so **all label/placeholder fields must be filled**; blank values render blank labels.
- `services` are the selectable pills (the reference has 5; at least one must be chosen to submit). Each item uses `title` only.
- `privacyNotice` should contain the exact text of `privacyPolicyLabel` so the frontend links that phrase to `privacyPolicyUrl`.
- `phoneNote` should contain the exact `contactPhone` value so it becomes a `tel:` link.
- Copy this component unchanged on every page unless the location needs a different contact email or phone.

---

## 6. Localisation guide for new pages

| Component | Treatment on a new location page |
|---|---|
| `hash-hero` | Rewrite for the new location and service. Keep the structure (title + orangeText, two buttons, audit card). |
| `hash-stats` | **Copy unchanged.** |
| `hash-partners` | **Copy label unchanged.** Attach the same logos in Admin. |
| `hash-seo-gaps` | Rewrite intro for the location; keep four cards and tone. |
| `hash-results` | Keep real case studies. Localise only the intro wording and the featured/summary sentences that mention New York. Do not invent metrics. |
| `hash-services` | Keep six service names; rewrite intro and descriptions with local examples (neighborhoods, customer types). Keep proof lines only where a real case study applies. |
| `hash-search-intent` | Rewrite the four intents with local examples. |
| `hash-process` | Keep the method, weeks and table structure. Localise the `reportingExample` and `note` wording. |
| `hash-industries` | Keep ten industries; refresh local examples; every statistic needs a real source. |
| `hash-city` | **Fully rewrite:** insights, sub-areas, neighborhoods, links. Attach a city image in Admin. |
| `hash-team` | Copy structure and scenarios; light local wording only. |
| `hash-google-reviews` | **Copy unchanged** except the CTA copy mentioning the city. |
| `hash-pricing` | Localise the intro (cost drivers for that market). |
| `hash-consultation` | Localise "markets / locations" wording. |
| `hash-faq` | Localise answers. Keep six themes. |
| `hash-closing-cta` | Localise. |
| `hash-contact-popup` | **Copy unchanged** except `description` (mention the city team). |

Vary sentences between cities. Do not clone the reference with only the city name swapped; local examples, neighborhoods, industries and sourced figures must differ.

---

## 7. After seeding (manual steps in Strapi Admin)

1. `hash.hash-partners` → attach the 12 client logos (Media Library). Without them the section is hidden.
2. `hash.hash-city` → attach the city image (otherwise the New York image shows).
3. `hash.hash-results` → `featuredImage` is optional; without it the bar chart shows (reference behaviour).
4. Publish the page, then open the live page and test: hero buttons, services/industries pickers, borough filter, team tabs, contact popup.

---

## 8. Common mistakes

| Mistake | Fix |
|---|---|
| String where `blocks` is required (e.g. `intro`, `description`) | Use the paragraph block array. |
| Blocks where `text` is required (`process.steps[].description`, `weeks[].description`, `results.cards[].description`, `results.note`, `services.items[].outcome`, `closing-cta.description`, `popup.description`) | Plain string. |
| Arrow in a button label | Remove it; the frontend adds it. |
| Process measurement points not titled `What we measure` / `How we use it` | Use those exact titles, in that order. |
| `outcomeTitle` holding the long sentence | `outcomeTitle` = `How we judge progress`, long text in `outcomeText`. |
| Empty `steps` on a Team scenario | Four steps per scenario. |
| Missing `chartBars` | Add both bars; height = multiplier ÷ 4 × 100%. |
| Reusing New York directory links (`browseLocalUrl`, `linkUrl`) | Use the new city's URL or omit. |
| Output includes `logos`, `image` or `featuredImage` | Omit; add in Admin. |
| Popup missing `contactEmail` / `title` | Popup will not render. |
| Invented stats, reviews, case metrics | Use supplied or sourced facts only. |
| Duplicate `fullPath` | Must be unique. |
| Leading `/` in `fullPath` | No leading slash. |

---

## 9. Full reference page

The complete page (all 17 sections, content only) is the concatenation of the component examples above, in the order of section 4, wrapped in the output contract from section 1. Component examples already contain the exact reference content; nothing is omitted except media.

**Reference example (exact content)**

```json
{
  "__component": "hash.hash-contact-popup",
  "eyebrow": "BRANDSTORY GLOBAL",
  "title": "Tell us what you want SEO to achieve",
  "description": "Share your website and top priority so our New York SEO team can focus on what matters to your business.",
  "nameLabel": "Name",
  "namePlaceholder": "Your name",
  "emailLabel": "Work email",
  "emailPlaceholder": "you@company.com",
  "phoneLabel": "Phone number",
  "phonePlaceholder": "+1 (555) 000-0000",
  "companyLabel": "Company Name",
  "companyPlaceholder": "Company",
  "servicesLabel": "Which services are you interested in?",
  "services": [
    {
      "title": "SEO"
    },
    {
      "title": "Paid Ads"
    },
    {
      "title": "Social Media"
    },
    {
      "title": "Content Marketing"
    },
    {
      "title": "Other"
    }
  ],
  "helpLabel": "How can we help?",
  "helpPlaceholder": "Tell us about your project or type a service.",
  "privacyNotice": "By submitting this form, you agree that BrandStory Global may use your information to respond to your enquiry. See our Privacy Policy.",
  "privacyPolicyLabel": "Privacy Policy",
  "privacyPolicyUrl": "/privacy-policy",
  "marketingConsentLabel": "Email me marketing insights and updates. I can unsubscribe anytime.",
  "buttonLabel": "Open email draft",
  "note": "Review and send the draft from your email app.",
  "phoneNote": "You can also call +1 714 599 0207.",
  "contactEmail": "contact@brandstoryglobal.com",
  "contactPhone": "+1 714 599 0207",
  "emailSubject": "SEO enquiry",
  "openDelayMs": 12000
}
```

