# AI assistants and Bing: how a small Indian food and farm site gets cited, recommended and ranked (research notes, 29 Nov 2026)

Evidence grades used on every line: **[L1]** = documented by the platform operator; **[L2]** = controlled study or large data analysis (almost all are vendor studies and correlational unless stated); **[L3]** = practitioner opinion or secondary reporting. "(via search summary)" means the figure came from a search-result summary and the primary page was not opened in this session, so verify before quoting. Sources older than 12 months (before Nov 2025) are flagged **[OLD]**. All pages were accessed 29 Nov 2026.

## 1. Where each assistant's answers come from, which agents fetch pages, and whether blocking GPTBot, ClaudeBot or PerplexityBot costs visibility

### Takeaway
Every operator now splits its agents into a training crawler, a search-index crawler and a user-triggered fetcher, and documents that only the search crawler decides inclusion in answers. Blocking GPTBot and ClaudeBot is documented as a training opt-out only, but **PerplexityBot is documented by Perplexity as its search indexer, not a training crawler**, so HariLeaf's current block on it probably reduces Perplexity visibility.

### Cited Findings

**ChatGPT (OpenAI)**
- [L1] OAI-SearchBot surfaces sites in ChatGPT search; "Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers", though they "can still appear as navigational links". Undated page. — [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- [L1] GPTBot crawls content "that may be used to train" foundation models; each robots.txt setting is "independent of the others", and the page gives allowing OAI-SearchBot while disallowing GPTBot as the example. It does not say blocking GPTBot affects search. "If your site has allowed both bots, we may use the results from just one crawl for both use cases." — [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- [L1] ChatGPT-User handles user-initiated visits; "robots.txt rules may not apply" and it "is not used to determine whether content may appear in Search". A fourth agent, OAI-AdsBot, only visits pages submitted as ads. Robots.txt changes take about 24 hours to register. — [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- [L1] ChatGPT search "sometimes partners with other search providers", rewrites the user query into one or more targeted queries sent to them, and names Microsoft and Shopify through privacy links. Ranking uses "multiple factors"; "Placement is not guaranteed". The host or CDN must also "allow traffic from OpenAI's published searchbot IP addresses". Page shows "Updated: 2 days ago". — [OpenAI Help: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)
- [L3] A Semrush blog argues ChatGPT also draws on Google results; not confirmed by OpenAI (via search summary). — [Semrush blog](https://www.semrush.com/blog/chatgpt-definitely-uses-google)

**Google AI Overviews, AI Mode and Gemini**
- [L1] To be a supporting link in AI Overviews or AI Mode "a page must be indexed and eligible to be shown in Google Search with a snippet"; "There are no additional technical requirements." Crawling is by Googlebot; controls are `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`. Undated page. — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [L1] Google-Extended is a robots.txt token controlling training of future Gemini models and grounding in Gemini Apps and Vertex AI; it "does not impact a site's inclusion in Google Search nor is it used as a ranking signal". Google says it intends to support the AIPREF training-preference signal in early 2027. — [Google crawler docs](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)
- [L1] A Search Console toggle lets a site opt out of generative AI Search features; "Sites that opt out will not receive traffic or impressions from our generative AI features." Post dated 3 Jun 2026, updated 31 Aug 2026. — [Google blog](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/)

**Microsoft Copilot and Bing**
- [L1 via L3 reporting] The Bing Webmaster Guidelines (rewritten Feb 2026) say they describe how Bing "discovers, crawls, indexes, evaluates, and surfaces content across Bing search experiences, Copilot, and grounding API results"; non-compliance may mean "reduced eligibility for grounding experiences, or delisting". Article dated 26 Feb 2026. — [Search Engine Roundtable](https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html)
- [L1 via L3 reporting] NOARCHIVE prevents content being used in Copilot responses and grounding; NOCACHE limits Copilot to URL, title and snippet. Article dated 27 Feb 2026. — [Search Engine Journal](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/)
- [L1 via L3 reporting] Microsoft is replacing those tags with separate AI Training, AI Grounding and Limited Grounding preferences: temporary controls in Bing Webmaster Tools from 15 Dec 2026, new preferences honoured from 1 Feb 2027, old-directive users must reconfigure by 1 Mar 2027. Blocking grounding reduces AI visibility but not classic Bing rankings. Article dated 30 Oct 2026. — [Search Engine Roundtable](https://seroundtable.com/microsoft-bing-ai-controls-42429.html)
- [L1] Microsoft states "Microsoft grounding powers nearly every major AI assistant in the market" (no products named). Post dated 12 Feb 2026. — [Bing blog](https://blogs.bing.com/search/February-2026/Elevating-the-Role-of-Grounding-on-the-AI-Web)

**Perplexity**
- [L1] PerplexityBot is "designed to surface and link websites in search results on Perplexity" and "is not used to crawl content for AI foundation models"; Perplexity recommends allowing it "To ensure your site appears in search results". — [Perplexity crawler docs](https://docs.perplexity.ai/guides/bots)
- [L1] Perplexity-User fetches pages for a user's question and "generally ignores robots.txt rules". Perplexity warns that "Cloudflare's Bot Fight Mode can't be skipped with WAF custom rules". — [Perplexity crawler docs](https://docs.perplexity.ai/guides/bots)

**Claude (Anthropic)**
- [L1] ClaudeBot collects training data; blocking it "signals that the site's future materials should be excluded from our AI model training datasets". Blocking Claude-User "may reduce your site's visibility for user-directed web search". Blocking Claude-SearchBot "may reduce your site's visibility and accuracy in user search results". All honour robots.txt and Crawl-delay. From 30 Oct 2026 Anthropic also recognises a machine-readable AI-training preference signal. — [Anthropic support article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [L3][OLD] At launch in March 2025 Claude's web search used Brave Search, listed as an Anthropic subprocessor. — [Simon Willison's weblog, 21 Mar 2025](https://simonwillison.net/2025/Mar/21/anthropic-used-brave)

**Meta AI**
- [L1] Meta-WebIndexer "navigates the web to improve Meta AI search result quality"; "Allowing Meta-WebIndexer in your robots.txt file helps us cite and link to your content". Meta-ExternalFetcher fetches links at a user's request and "may bypass robots.txt". Meta-ExternalAgent crawls "for use cases such as training foundation AI models or improving products by indexing content directly". — [Meta web crawler docs](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers)
- [L3][OLD] Meta AI was reported in 2024 to use Bing and then also Google results. — [Search Engine Land, 2024](https://searchengineland.com/meta-ai-google-search-results-439825)

**Cloudflare controls**
- [L1] Cloudflare now classifies bots as Search, Training or Agent. Googlebot, Bingbot and Applebot are "mixed-use"; "Block and Block on pages with ads now apply to mixed-use crawlers, including Applebot, Bingbot, and Googlebot", whereas under "Disallow AI Training" they "can keep crawling your site for search". Selecting Disallow AI Training does not yet convey a no-training preference to Bing (targeted early 2027). Post dated 15 Sep 2026. — [Cloudflare blog](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/)
- [L1] The legacy "Block AI bots" toggle and managed robots.txt are being deprecated in favour of the Search, Training and Agent controls and Bot Preference Sync (via search summary). — [Cloudflare AI Crawl Control docs](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers)

### Inferences
- HariLeaf's blocks on GPTBot and ClaudeBot should not reduce inclusion in ChatGPT search or Claude search answers [L1 basis]. The block on **PerplexityBot should be lifted** if Perplexity visibility is wanted: by Perplexity's own documentation it is the index crawler and not a training crawler [L1 basis]. Perplexity-User can still fetch a page a user names, but the site is less likely to be discovered for open questions.
- Meta AI is the uncovered assistant: Meta-WebIndexer and Meta-ExternalFetcher are not in HariLeaf's allow list as described [L1 basis for the agents' roles].
- Check three Cloudflare details: the Training category must be "Disallow AI Training" and not "Block", or Googlebot, Bingbot and Applebot may be caught [L1]; Bot Fight Mode can override allow rules [L1, Perplexity doc]; and OpenAI's search-bot IP ranges must not be challenged [L1].
- Do not add NOARCHIVE or NOCACHE tags, and do not block Google-Extended, if Copilot and Gemini-app grounding are wanted [L1 basis].
- Bing's index reaches further than Bing's search share suggests, because Copilot, Microsoft's grounding API customers and (per OpenAI's own help page) ChatGPT's search partners draw on it [L1 basis, extent unquantified].

### Gaps
- No operator documentation found for a Gemini-app user-triggered fetcher; Google's list is "not exhaustive".
- The current mix of ChatGPT's third-party search providers, Claude's present search provider and Meta AI's present provider are not documented; the Brave and Meta items are 2024-2025 reports.
- How Cloudflare's own bot directory classifies PerplexityBot was not verified.
- Whether blocking training crawlers reduces a brand's unprompted recall by the model (no search step) is undocumented; the only related data point is in section 3 (brand mentions with no cited source).

## 2. Page and content features associated with being cited

### Takeaway
Google documents that nothing special is needed beyond normal indexability and original content; Microsoft documents a short list (clear headings, tables, FAQ sections, evidence, fresh content, one topic per URL, key facts near the top). Independent data supports answer-first openings, tables and recency; structured data has no demonstrated causal effect on citations.

### Cited Findings
- [L1] Google: "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary"; structured data must match visible text; keep important content as text; keep Merchant Center and Business Profile current. — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [L1] Google's AI optimization guide (published 15 May 2026 per trade coverage; page itself undated): "There's no requirement to break your content into tiny pieces"; "There's no ideal page length"; "You don't need to write in a specific way just for generative AI search"; "there's no special schema.org markup you need to add". It favours non-commodity content with "unique expert or experienced takes", first-hand reviews, images and video, and good page experience. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [L1] Microsoft: "Clear headings, tables, and FAQ sections help surface key information"; "Examples, data, and cited sources help build trust when content is reused in AI-generated answers"; "Regular updates help ensure AI systems reference the most current version"; align text, images and video so they represent the same entities. Post dated 10 Feb 2026. — [Bing Webmaster blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [L1 via L3 reporting] Bing guidelines: state facts directly, keep entity names consistent, focus each URL on a single topic and put essential information near the top. — [Search Engine Journal, 27 Feb 2026](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/)
- [L2] TJ Digital study, published 25 Oct 2026: 193,507 answers (ChatGPT, AI Mode, AI Overviews) to 4,167 unbranded buyer questions for 78 client businesses; 21,874 cited pages compared with 4,507 Google top-10 pages never cited, adjusted for domain rating and page type. Cited pages opened with a direct answer 20% of the time against 5%; published or updated in the last 12 months gave 88% higher odds; tables 69% higher (88% in ChatGPT); first-hand experience 45%; prices shown 28%; FAQ sections 26%; lists 22%; schema markup 13%; author byline 28% lower odds (unexplained). Author states "These are associations"; sample is one agency's clients. — [TJ Digital AI citation study](https://tjrobertson.com/ai-citation-study/)
- [L2] Same study: a client page ranking in Google's top 3 was cited by AI Overviews 13% of the time against 8% for positions 4-10; higher domain rating went with more citations in every engine. — [TJ Digital AI citation study](https://tjrobertson.com/ai-citation-study/)
- [L2, strongest design found] Ahrefs matched difference-in-differences test, May 2026: 1,885 pages that added JSON-LD against 4,000 controls. AI Overviews citations changed by -4.6% (statistically significant), AI Mode +2.4% and ChatGPT +2.2% (not distinguishable from zero). Caveat: all pages already had 100+ AI Overview citations, so it says nothing about uncited pages (via search summary). — [Ahrefs schema study](https://ahrefs.com/blog/schema-ai-citations/)
- [L2] A searchVIU experiment cited by Ahrefs found five AI systems fetching pages in real time extracted visible HTML only and ignored JSON-LD, Microdata and RDFa (via search summary). — [Search Engine Journal coverage](https://www.searchenginejournal.com/schema-markup-didnt-move-ai-citations-ahrefs-test/574568/)
- [L2, secondary] Ahrefs data on about 17 million citations: AI-cited content averaged 1,064 days old against 1,432 for Google's organic top 10; ChatGPT cited the freshest content (via search summary; relay page not individually verified). — [Foglift summary](https://foglift.io/blog/content-freshness-ai-search)
- [L3] Vendor figures such as "FAQ schema gives about 40% higher citation weighting" circulate without a verifiable primary source (via search summary). — [Digital Applied round-up](https://www.digitalapplied.com/blog/ai-search-citation-ranking-factors-2026-data-study)

### Inferences
- Feature-by-feature strength: direct answer near the top (L1 Microsoft + L2, moderate); tables for specifications, prices and lab values (L1 Microsoft + L2, moderate); visible "updated" dates and genuinely refreshed content (L1 Microsoft + L2, moderate); original data such as lab reports and first-hand farm detail (L1 Google and Microsoft in principle + L2 "first-hand experience", moderate); question headings (L2, weak to moderate); FAQ sections in visible text (L1 Microsoft + L2, weak to moderate); JSON-LD (no causal evidence for citations; keep it for rich results and Merchant listings, as Google advises); author bylines (conflicting, negative association in one study, do not act on it).
- For HariLeaf: publish lab-report values, grade specifications, pack sizes, prices and minimum order quantities as visible HTML tables rather than only inside PDFs or JSON-LD, since fetchers read visible text [L2 basis].
- FAQPage markup should mirror visible on-page questions and answers; the visible FAQ is what plausibly matters [L1 Google "match visible text" + L2].

### Gaps
- No controlled test was found on lab reports, certificates or author identity specifically.
- No food-category or India-specific study of page features was found.
- Bing's current "how Bing ranks" text could not be fetched directly (page is script-rendered).

## 3. Off-site mentions and which sources assistants cite

### Takeaway
Across studies, brand mentions elsewhere on the web correlate with AI visibility far more strongly than backlinks, and Reddit, YouTube and Wikipedia are the most-cited domains, with retailers a small share for shopping questions. The evidence is correlational, and Google explicitly warns against manufacturing mentions.

### Cited Findings
- [L2][OLD for the original] Ahrefs, 75,000 brands: branded web mentions correlated 0.664 with AI Overview visibility against 0.218 for backlinks (May 2025). The 12 Dec 2025 update found YouTube mentions the strongest correlate, about 0.737, across ChatGPT, AI Mode and AI Overviews. Ahrefs stresses correlation, not cause (via search summary). — [Ahrefs brand correlation study](https://ahrefs.com/blog/ai-overview-brand-correlation/); [The Next Web coverage](https://thenextweb.com/news/ahrefs-youtube-mentions-ai-visibility-brand-search)
- [L2] TJ Digital, Oct 2026: when an answer named a brand, a cited page mentioned it 85% of the time in AI Overviews, 66% in AI Mode and 62% in ChatGPT; some brand mentions had no cited source at all (31% AI Mode, 25% ChatGPT, 13% AI Overviews). — [TJ Digital AI citation study](https://tjrobertson.com/ai-citation-study/)
- [L2, secondary and inconsistent] Most-cited domains: Ahrefs Brand Radar July 2026 put Reddit at 16.7% of ChatGPT mention share and Wikipedia at 8.9%; Ahrefs September 2026 put YouTube at 22.9% of AI Overviews citations and 2.5% of ChatGPT's. Shares swing month to month and differ by metric (via search summary of vendor aggregations). — [SaaSy Links round-up](https://saasylinks.com/blog/most-cited-websites-chatgpt/); [Kairosy round-up](https://kairosy.ai/blog/most-cited-ai-sources)
- [L2, secondary] Shopping questions: a July 2026 study of 391,000 citations on unbranded US shopping questions found retailers took 2.9% of citations, with Reddit and YouTube ahead of all big-box stores combined; ChatGPT was about three times more retailer-friendly than AI Overviews (via search summary). — [LLM Pulse](https://llmpulse.ai/data-studies/top-us-retailers)
- [L2, secondary] BrightEdge: for deal queries Google leads with YouTube, Reddit and Quora while ChatGPT leads with large retailers (via search summary). — [BrightEdge](https://www.brightedge.com/resources/weekly-ai-search-insights/who-does-ai-trust-google-vs-chatgpt-citation-patterns)
- [L2, secondary] 44,562 answers, July-September 2026: youtube.com had 4,581 citation occurrences and reddit.com 3,032 (via search summary). — [Ad Specialist study](https://www.adspecialist.de/en/studien/youtube-ki-kaufberatung-2026/)
- [L2] "Best X" lists: Peec AI, 232,000 citations: about 11% come from self-promotional listicles; ChatGPT about 4%, AI Mode and Perplexity about 10-11% (via search summary). — [Peec AI](https://peec.ai/blog/self-promotional-listicles-analysis-from-232k-citations)
- [L2, small sample] In 100 B2B "best software" queries, AI Overviews cited self-promotional lists yet left the publishing brand out of its recommendations in 69% of cases (via search summary). — [Search Engine Land](https://searchengineland.com/google-ai-overviews-cite-self-serving-listicles-recommend-competitors-480573)
- [L2, India] Semrush with Growth Memo, published 9 Jun 2026: 115 prompts across 14 countries and four engines; brands were named in about half of AI answers for India (with Sweden the highest), against 18-22% in Italy, Brazil and the Netherlands; 62% of citations overall did not lead to a brand mention (via search summary). — [Semrush ghost citations study](https://semrush.com/blog/the-ghost-citations-study/)
- [L3, India, small] An August 2026 test of 20 Indian brands on ChatGPT and Perplexity found the median brand named in 55% of answers about its category; a March 2026 audit of "best skincare brands in India" found AI Overviews drawing mainly on Reddit (via search summary). — [Access Aegis India study](https://accessaegis.com/research/ai-visibility-india-2026/)
- [L1] Google: its AI features can show what is said about products "across the web, including in blogs, videos, and forum discussions", but "seeking inauthentic 'mentions' across the web isn't as helpful as it might seem". — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### Inferences
- Priority order for HariLeaf by evidence: YouTube presence under the brand name (farm, milling, lab-test and recipe videos) [L2, correlational]; genuine third-party coverage in trade and regional press and food blogs [L2, correlational]; honest participation in Reddit and Quora threads about heritage rice, turmeric and mangoes [L2 for the platforms being cited, L3 for the tactic]; marketplace and directory listings for B2B (see section 9) [observed].
- Wikipedia and Wikidata: Wikipedia is heavily cited, but a small brand rarely meets its notability rules; a Wikidata entry with consistent identifiers is low-cost entity hygiene with no measured effect [L3].
- Independent "best heritage rice" or "best turmeric" lists that explain their selection method matter more than a self-published list [L2, weak].

### Gaps
- No India-specific dataset of cited domains for food or grocery shopping queries was found.
- No study isolates the effect of review platforms for food brands; a claim that Trustpilot and G2 presence triples ChatGPT citations comes from one vendor and is not relevant to food.
- No evidence was found on the effect of Wikidata entries.

## 4. llms.txt status in late 2026

### Takeaway
No major assistant operator has committed to reading llms.txt for search answers; Google says its Search ignores it. Log studies show almost no retrieval-bot requests. Keeping the existing file is harmless but there is no evidence it changes citations.

### Cited Findings
- [L1] Google: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search"; such files are fine for other services but Google Search ignores them. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [L1 via L3 reporting] A Google Search representative said in July 2025 that Google does not support llms.txt and has no plans to; Chrome's Lighthouse nevertheless has an experimental llms.txt check for agentic browsing. — [Optimizely, 13 Oct 2026](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/); [Search Engine Journal](https://www.searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/)
- [L2] Ahrefs, published 15 Jun 2026: 137,210 domains; 28% publish llms.txt (an upper bound, technical customer base); 97% of files got zero requests in May 2026. Of requests that occurred: SEO audit tools 21.7%, AI training crawlers 5.3% (GPTBot 4.51%, ClaudeBot 0.8%), AI assistants 2.5%, AI retrieval bots 1.1% (OAI-SearchBot 0.74%). The study did not test effect on citations. — [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/)
- [L2] SE Ranking, about 300,000 domains: 10.13% had the file; no clear link to AI citations; one of the 50 most-cited domains had one. Limy: 408 llms.txt requests in over 500 million AI bot visits across 90 days. Otterly: 84 in over 62,100. — [Optimizely, 13 Oct 2026](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)
- [L2] Adoption: 8,598 of the top 100,000 domains (about 8.6%) in September 2026 (via search summary). — [SEOmator](https://seomator.com/blog/llms-txt-adoption)
- [L3] Optimizely's conclusion: useful for documentation and developer sites read by coding agents; "won't move the needle" for AI search visibility. — [Optimizely, 13 Oct 2026](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)

### Inferences
- Keep HariLeaf's llms.txt (no cost, no penalty documented) but spend no further effort on it [L1 + L2].

### Gaps
- No statement about llms.txt from OpenAI, Anthropic, Microsoft, Perplexity or Meta was found; the studies say none has committed to reading it.
- The llms.txt specification site itself was not re-read in this session.

## 5. Shopping surfaces and merchant programmes

### Takeaway
The assistant shopping and checkout programmes are US-first; none was confirmed as open to an India-based merchant selling to Indian consumers. The one surface HariLeaf already feeds that Google documents as helping AI visibility is Google Merchant Center.

### Cited Findings
- [L1] OpenAI: merchants apply through a form (company, HQ country, website, category, feed readiness, SKU count) and join a waitlist; Shopify and Etsy are already integrated; "There are no fees on purchases that start in ChatGPT"; "We're moving away from a standalone Instant Checkout experience in ChatGPT". Per the fetched page, shopping is live in the US with other regions to follow; India appears only in the HQ-country dropdown. — [ChatGPT merchants page](https://chatgpt.com/merchants/)
- [L1] OpenAI feed onboarding starts in Business Hub: claim the business, verify identity, choose the countries and currencies sold in, deliver full snapshots by manual upload, hosted HTTPS URL or SFTP. The feed is used "for product discovery" and does not update a cart or confirm a purchase. — [OpenAI commerce feed overview](https://developers.openai.com/commerce/specs/file-upload/overview)
- [L1] Feed schema: nine required basic fields plus `target_countries` and `store_country`; for accepted products OpenAI enables search and disables checkout unless a separate integration is enabled; onboarding "is currently available to approved partners" (via search summary). — [OpenAI product feed schema](https://developers.openai.com/commerce/specs/file-upload/products)
- [L1] OpenAI describes "ChatGPT Wallet" working with a merchant's existing checkout pages, with the merchant handling order, fulfilment, support and fraud decisions. — [OpenAI commerce key concepts](https://developers.openai.com/commerce/guides/key-concepts)
- [L3][OLD] India: an NPCI-linked agentic payments pilot involving ChatGPT and a few large enterprise merchants was reported in October 2025. — [TechCrunch, 9 Oct 2025](https://techcrunch.com/2025/10/09/india-pilots-ai-chatbot-led-e-commerce-with-chatgpt-gemini-claude-in-the-mix/)
- [L1] Google: Merchant Center and Business Profile "can help your products and services to be visible in both AI responses" and other Search results. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [L1] Google, 20 May 2026: "UCP-powered checkout will roll out across Canada and Australia in the coming months, and later to the U.K."; India is not named for checkout. India is named for the Merchant Center AI performance insights tool ("rolling out in Australia, Canada, India, New Zealand and the U.S. in the coming months"). Google Pay is the named payment method; the retailer remains merchant of record. — [Google shopping blog](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live)
- [L1] UCP checkout is phased, via an early-access interest form; only listings with the `native_commerce` attribute show a Buy button (via search summary). — [Google Merchant Center Help](https://support.google.com/merchants/answer/16837055?hl=en)
- [L3] Microsoft Copilot Checkout launched in the US on 8 Jan 2026 with Shopify, PayPal, Stripe and Etsy; onboarding needs a Microsoft Merchant Center account and product feed (via search summary). — [Axios](https://www.axios.com/2026/01/08/microsoft-ai-copilot-checkout); [Microsoft Advertising agentic commerce page](https://about.ads.microsoft.com/en/solutions/technology/agentic-commerce)
- [L3, possibly outdated] Third-party help pages list India among Microsoft Shopping campaign markets (via search summary; Microsoft's own page could not be loaded). — [Google Search Ads 360 Help](https://support.google.com/searchads/answer/6305184?hl=en)
- [L3] Perplexity's merchant programme is free, requires selling and shipping to the US, and checkout runs through PayPal; Shopify catalogue data syncs to Perplexity, ChatGPT and AI Mode (via search summary). — [WebFX](https://www.webfx.com/blog/marketing/perplexity-merchant-program/); [Shopify](https://www.shopify.com/blog/perplexity-shopping)

### Inferences
- Keep the Google Merchant feed complete and accurate (it is the only AI-facing feed documented as useful and available to an Indian merchant today) and watch for the Merchant Center AI performance insights tool in India [L1].
- Joining the ChatGPT merchant waitlist costs only a form; it could matter for export-market shoppers (the feed has target-country fields), but acceptance and India timing are unknown [L1 for the mechanism, outcome unknown].
- HariLeaf is not on Shopify, so the platform-level catalogue syndication route does not apply; feeds would need to be generated from the Astro site [inference].

### Gaps
- Not confirmed: whether ChatGPT shopping results are shown to users in India, whether Indian merchants are being accepted, and whether Microsoft Merchant Center accepts an India-domiciled store in INR.
- Perplexity's own current merchant terms were not read (its launch post is from Nov 2024).
- No India date for UCP checkout, Copilot Checkout or Perplexity shopping.

## 6. Google AI Overviews and AI Mode in India

### Takeaway
AI Mode is live in India in English, Hindi and (since October 2025) Marathi and six other languages; Gujarati was confirmed only for Search Live. Eligibility is ordinary Search eligibility, and since August 2026 every Search Console property has a generative AI report showing impressions, pages and countries.

### Cited Findings
- [L1][OLD by one month] 8 Oct 2025: AI Mode, already in English and Hindi in India, extended to Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu, rolling out "over the next week". Gujarati not listed. — [Google India blog](https://blog.google/intl/en-in/products/supercharging-search-for-india-new-languages-in-ai-mode-search-live-debuts/)
- [L1] Search Live in AI Mode later added Gujarati along with Bengali, Kannada, Malayalam, Marathi, Odia, Tamil, Telugu and Urdu (post undated in results; via search summary). — [Google India blog](https://blog.google/intl/en-in/products/explore-communicate/search-live-comes-to-more-indian-languages/)
- [L1] Eligibility: indexed and snippet-eligible; no extra requirements; AI feature traffic is included in the Performance report under the "Web" search type. — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- [L1] Search Generative AI performance reports, announced 3 Jun 2026, "rolled out ... to all websites worldwide" as of 31 Aug 2026: impressions in AI Overviews, AI Mode and generative features in Discover, by page, country, device (Search only) and date. Clicks and queries are not mentioned; Google "will introduce additional metrics over time". — [Google Search Central blog](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)
- [L1] Google also reports more inline links, site previews and Preferred Sources inside AI Overviews and AI Mode; AI Overviews has over 2.5 billion monthly users and AI Mode over one billion (global figures). — [Google blog](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/)
- [L2] India usage context, October 2026: StatCounter AI chatbot share for India is ChatGPT 50.39%, Gemini 35.11%, Perplexity 8.9%, Claude 3.33%, Copilot 2.27% (metric definition not stated on the page). — [StatCounter](https://gs.statcounter.com/ai-chatbot-market-share/all/india)
- [L3] A secondary site quotes a much higher ChatGPT figure for India for August 2026 (78.72%), which conflicts with the October figure above; Google publishes no India-only AI Overviews or AI Mode usage numbers (via search summary). — [Consultant Ankit statistics page](https://consultantankit.com/blog/ai-search-statistics/)

### Inferences
- Marathi and Hindi pages are eligible for AI Mode answers on the same terms as English ones, so translated or original Marathi content about Indrayani rice and local produce has a plausible, low-competition opening [L1 for eligibility, L3 for the opportunity].
- The Search Console generative AI report is the cheapest measurement of Google AI visibility: filter by country (India, UAE, UK, US, Singapore) and by page [L1].

### Gaps
- AI Overviews language coverage in India was not verified this session (recalled, unverified: launched August 2024 in English and Hindi).
- Whether text AI Mode supports Gujarati is unconfirmed.
- Whether the generative AI report shows clicks or queries is not documented.

## 7. Bing specifically

### Takeaway
Bing is about 1% of search in India but 7-10% in the UK and US, and its index also feeds Copilot and other assistants. Bing Webmaster Tools now offers the only first-party report of AI citations with query phrases, which makes it worth setting up regardless of Bing's share.

### Cited Findings
- [L2] StatCounter, all platforms, October 2026: India: Google 98.06%, Bing 1.11%. UAE: Google 95.42%, Bing 2.71%. UK: Google 90.59%, Bing 6.76%. USA: Google 85.45%, Bing 9.78%. Singapore: Google 92.35%, Bing 4.38%. — [India](https://gs.statcounter.com/search-engine-market-share/all/india); [UAE](https://gs.statcounter.com/search-engine-market-share/all/united-arab-emirates); [UK](https://gs.statcounter.com/search-engine-market-share/all/united-kingdom); [USA](https://gs.statcounter.com/search-engine-market-share/all/united-states-of-america); [Singapore](https://gs.statcounter.com/search-engine-market-share/all/singapore)
- [L1 via L3 reporting][OLD] Ranking factors Bing documented in 2020, described as roughly in order of importance: relevance, quality and credibility, user engagement, freshness, location, page load time. — [Search Engine Land, 2020](https://searchengineland.com/bings-search-ranking-factors-relevance-quality-credibility-user-engagement-freshness-location-and-page-load-time-336924)
- [L1 via L3 reporting] The Feb-Mar 2026 rewrite names "Generative Engine Optimization (GEO)", treats "grounding results and citations" as an eligibility outcome alongside indexing and ranking, and removed detailed sitemap format guidance. — [Search Engine Journal, 27 Feb 2026](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/)
- [L1] AI Performance report (public preview since 10 Feb 2026): total citations, average cited pages, grounding queries (a sample), page-level citation counts and trends across "Microsoft Copilot, AI-generated summaries in Bing, and select partner integrations". Microsoft recommends IndexNow for freshness and Bing Places for local queries. — [Bing Webmaster blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [L1] 16 Jun 2026 additions: Intents, Topics, Citation Share (your share of all citations for a grounding query) and period Compare; no competitor names; clicks are not reported. — [Bing blog](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare)
- [L1][OLD] URL submission: up to 10,000 URLs a day, with the quota growing with verified age and site signals (2019). — [Bing Webmaster blog, Jan 2019](https://blogs.bing.com/webmaster/january-2019/bingbot-Series-Get-your-content-indexed-fast-by-now-submitting-up-to-10,000-URLs-per-day-to-Bing)
- [L1/L3] Microsoft now recommends IndexNow as the primary real-time submission method; acceptance of a submission does not guarantee crawling or indexing (via search summary of Microsoft pages and forum replies). — [Bing URL submission page](https://www.bing.com/webmasters/url-submission-api)
- [L1][OLD by one month] Bing Places for Business relaunched 3 Oct 2025 at bing.com/forbusiness: free, imports from Google Business Profile, bulk editing; Copilot integration described as a future plan; no country list given. — [Bing blog](https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research)

### Inferences
- Minimum Bing set-up for HariLeaf: verify in Bing Webmaster Tools (import from Search Console), submit the sitemap, confirm the existing IndexNow key is actually firing on publish, and read the AI Performance report monthly for grounding queries [L1].
- Bing matters more for export buyers on desktop in the UK and US than for Indian consumers [L2 basis].
- Claim a Bing Places listing by importing the Google Business Profile; cost is nil [L1 that it exists and is free; India availability unverified].

### Gaps
- No Microsoft statement found on how Bing treats new sites or how long first indexing takes.
- India availability of Bing Places and of Microsoft Merchant Center and Shopping was not confirmed from Microsoft's own pages (help pages failed to load).
- The live guidelines page could not be fetched; whether the 2020 ranking-factor list survives in the 2026 text is unverified.

## 8. Measurement on a small budget

### Takeaway
Three free first-party sources now cover most of the need: Google Search Console's generative AI report, Bing Webmaster Tools' AI Performance report, and referral and bot logs (GA4's AI Assistant channel plus Cloudflare). Paid trackers start at roughly 29 US dollars a month, but a fixed manual prompt set is adequate at HariLeaf's scale.

### Cited Findings
- [L1] GA4 has an "AI Assistant" default channel for arrivals "from sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok" (medium `ai-assistant`); it excludes Google's AI Overviews and AI Mode. — [Google Analytics Help](https://support.google.com/analytics/answer/9756891)
- [L3] The channel launched 13 May 2026; Perplexity is reported as still landing in Referral, Claude's inclusion is disputed, and ChatGPT sessions can split across channels, so a custom channel group with a source regex is advised (via search summary). — [Search Engine Journal](https://searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133); [Search Engine Roundtable](https://www.seroundtable.com/google-analytics-ai-assistant-traffic-41327.html)
- [L1, quoted from search snippets] OpenAI: "ChatGPT automatically includes the UTM parameter utm_source=chatgpt.com in referral URLs". A direct fetch of this URL on 29 Nov 2026 returned unrelated content, so verify. — [OpenAI publishers and developers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)
- [L1] User agents: `OAI-SearchBot/1.4`, `GPTBot/1.4`, `ChatGPT-User/1.0`, with IP lists at openai.com/searchbot.json, gptbot.json and chatgpt-user.json. — [OpenAI crawler docs](https://developers.openai.com/api/docs/bots)
- [L1] User agents: `PerplexityBot/1.0` and `Perplexity-User/1.0`, with IP lists published as JSON. — [Perplexity crawler docs](https://docs.perplexity.ai/guides/bots)
- [L1] User agents: ClaudeBot, Claude-User, Claude-SearchBot; IP list at claude.com/crawling/bots.json. — [Anthropic support article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [L1] User agents: `meta-webindexer/1.1`, `meta-externalfetcher/1.1`, `meta-externalagent/1.1`. — [Meta web crawler docs](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers)
- [L1] Google: generative AI impressions by page and country in Search Console; Bing: citations, cited pages and grounding queries in Bing Webmaster Tools. — [Google Search Central blog](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports); [Bing Webmaster blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)
- [L3, conflicting third-party price lists] Otterly from about $29 a month; Peec AI about €85-89; Semrush AI Visibility Toolkit about $99 as an add-on; Ahrefs Brand Radar about $199 per engine or $699 bundled on top of a subscription; Profound custom, reported at $499 to over $2,000 (via search summary). — [Detailed.com pricing comparison](https://detailed.com/ai-visibility-tools-pricing/); [Gracker pricing comparison](https://gracker.ai/blog/ai-visibility-tools-pricing-compared-2026)
- [L2] Answers vary run to run: the TJ Digital study re-ran prompts the next day and used eight weekly snapshots for this reason. — [TJ Digital AI citation study](https://tjrobertson.com/ai-citation-study/)

### Inferences
- Zero-cost routine: (a) 20-30 fixed prompts across consumer, bulk and export intents, run monthly on ChatGPT, Gemini, AI Mode, Perplexity, Copilot, Claude and Meta AI from an Indian connection (and through a VPN for UAE, UK, US), recording brand mentioned yes/no and cited URLs, each prompt run at least twice [L3 method, L2 basis for repetition]; (b) Search Console generative AI report; (c) Bing AI Performance; (d) GA4 custom channel matching chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, meta.ai; (e) Cloudflare logs filtered on the user agents above to see which pages user-fetch agents request.
- User-fetch agent hits (ChatGPT-User, Claude-User, Perplexity-User) are the nearest free proxy for "an assistant read this page for someone", since assistants send few clicks [inference].

### Gaps
- Referrer hostnames for Perplexity, Claude and Meta AI are from practitioner guides, not operator documentation.
- Vendor pricing was not checked on vendor pages.
- No operator documents how often assistants pass a referrer at all (app traffic often arrives as direct).

## 9. What gets cited for B2B and export queries

### Takeaway
In a small live test, bulk and export queries returned almost only B2B directories (TradeIndia, IndiaMART, GlobalLinker, Tridge, ExportersIndia), "top 10 exporters" lists, trade press and government statistics; individual company sites were nearly absent. Consumer product queries, by contrast, returned brand D2C product pages alongside marketplaces.

### Cited Findings
Test method: four prompts run on 29 Nov 2026 through Claude's web search tool (US-located); results are the pages that tool surfaced. Not tested on ChatGPT, Gemini, Perplexity or Copilot. [L2-lite: first-hand observation, tiny sample]
- "turmeric exporter India": directory and marketplace pages dominated, with government and statistics sources for market facts and no APEDA page or single-farm site. Examples surfaced: — [TradeIndia](https://www.tradeindia.com/products/turmeric-c1193999.html); [Tridge](https://www.tridge.com/tridge-woods/turmeric-powder/IN); [IndiaMART](https://m.indiamart.com/kapadiyaexpocompany/profile.html); [ExportersIndia](https://www.exportersindia.com/ramshree-international/); [Tradologie top-10 list](https://www.tradologie.com/blogs/top-10-organic-turmeric-exporters-in-india); [The Dollar Business top-10 list](https://in.thedollarbusiness.com/blogs/top-10-turmeric-exporters-defining-the-global-haldi-export-market/299558559458); [OEC trade data](https://oec.world/profile/bilateral-product/turmeric-curcuma/reporter/ind); [PIB document](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/aug/doc2025812605901.pdf)
- "bulk watermelon supplier Maharashtra": every result was a directory listing (GlobalLinker about ten, TradeIndia four, IndiaMART two, Indian Yellow Pages one); no company-owned site appeared. — [GlobalLinker](https://www.globallinker.com/seller/surya-agro-export-llp); [TradeIndia](https://www.tradeindia.com/products/fresh-watermelon-3235912.html); [IndiaMART directory](https://dir.indiamart.com/kolhapur/fresh-fruits.html); [Indian Yellow Pages](https://www.indianyellowpages.com/sangli/watermelon.htm)
- "Alphonso mango exporter Ratnagiri to UAE UK": directories plus trade press, a press-release pickup, a trade-body page and one small exporter's own site. — [FreshPlaza](https://www.freshplaza.com/europe/article/9836430/uk-emerges-as-key-market-for-indian-alphonso-as-gcc-demand-softens/); [GlobalLinker](https://www.globallinker.com/products/alphonso-mango-for-importers-and-b2b-buyers-diyantha-global-fruits-export-ready-supply-8622993); [IndiaMART](https://m.indiamart.com/mrexports-ratnagiri); [go4WorldBusiness](https://www.go4worldbusiness.com/pref_product/view/1438157/ratnagiri-alphonso-mangoes.html); [Indusfood](https://indusfood.co.in/?p=3135); [exporter's own site](https://maa-kamakhya-rho.vercel.app/products/mango)
- "best place to buy Indrayani rice online India" (consumer contrast): brand D2C product pages and marketplaces both appeared. — [Two Brothers](https://twobrothersindiashop.com/products/indrayani-rice-1); [Aazol](https://www.aazol.in/products/unpolished-indrayani-rice); [Bio Basics](https://biobasics.org/collections/fragrant-rices/products/indrayini-fragrant-rice); [Healthy Buddha](https://healthybuddha.in/organic-indrayani-rice); [Flipkart](https://www.flipkart.com/indrayani-steam-rice/p/itmcd6d0f6a5778a); [BigBasket](https://www.bigbasket.com/pd/40334018/jairaj-sarvotam-indrayani-rice-5-kg); [Mystore (ONDC)](https://www.mystore.in/en/product/indrayani-rice1kg)
- [L2, India] Brands were named in about half of AI answers for India in Semrush's 14-country test, the highest of the countries studied (via search summary). — [Semrush ghost citations study](https://semrush.com/blog/the-ghost-citations-study/)

### Inferences
- For bulk and export intent, presence on TradeIndia, IndiaMART, GlobalLinker, ExportersIndia, Tridge and go4WorldBusiness appears to be the entry ticket today; a company site alone is unlikely to be cited [observed, small sample].
- Trade press (FreshPlaza for fresh produce) and "top exporters" list articles are the other routes; a newsworthy pitch on season, GI status or lab-tested lots is plausible [observed + L2 mentions correlation].
- HariLeaf's own export pages should state verifiable specifics that directories lack (APEDA and IEC registration, FSSAI number, grades, lab values, minimum order, ports, incoterms) so that when an assistant does fetch the site it finds direct answers [L1 Microsoft/Bing guidance on direct facts; L2 answer-first].
- The consumer rice query shows small D2C sites can be surfaced directly for product queries, which is where HariLeaf's product pages compete [observed].

### Gaps
- Not run on ChatGPT, Gemini, AI Mode, Perplexity, Copilot or Meta AI, nor from an Indian or Gulf location; results will differ by engine and place.
- No published study of AI citations for Indian agri-export queries was found.
- APEDA's exporter directory did not surface in any test; whether assistants can read it is unknown.

## 10. Tactics documented as risky or against policy

### Takeaway
Operators explicitly prohibit hidden instructions aimed at language models, content mass-produced to match query variations, and language engineered to trigger citations; Google also discounts manufactured mentions. Self-promotional "best" lists carry a measured risk of demotion and of promoting competitors.

### Cited Findings
- [L1] Google: creating separate content for each query fan-out variation "primarily to manipulate rankings or generative AI responses in Google Search violates" the scaled content abuse policy; a high quantity of pages does not make a site more relevant; AI-assisted content must meet the spam policies. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [L1] Google: "seeking inauthentic 'mentions' across the web isn't as helpful as it might seem"; be wary of third-party "AEO" or "GEO" services and tools claiming internal Google metrics. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [L1 via L3 reporting] Bing guidelines now have a section "Prompt Injection and AI Manipulation"; "Keyword Stuffing and Artificially Engineered Language" covers content designed to trigger citations or AI responses; "Large-scale content generated without oversight, quality control, or editorial review" may be excluded from the index. — [Search Engine Journal, 27 Feb 2026](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/)
- [L1 via L3 reporting][OLD] Bing first added the prompt-injection rule in July 2024, with demotion or delisting as possible consequences. — [Search Engine Land, 2024](https://searchengineland.com/prompt-injection-added-to-bing-webmaster-guidelines-443788)
- [L1] Microsoft security research, 10 Feb 2026: "Summarize with AI" buttons carrying hidden instructions that plant brand preferences in an assistant's memory; 50 instances from 31 companies in 14 industries over 60 days; named "AI Recommendation Poisoning" (via search summary). — [Microsoft Security blog](https://www.microsoft.com/en-us/security/blog/2026/02/10/ai-recommendation-poisoning/); [Search Engine Journal](https://www.searchenginejournal.com/microsoft-summarize-with-ai-buttons-used-to-poison-ai-recommendations/567941/)
- [L2/L3] Google reportedly began demoting sites built on self-serving "best" lists around 20 Jan 2026, with some brands losing 29-49% of organic visibility; ChatGPT citations of listicles fell 30% between December 2025 and January 2026 (via search summary). — [Search Engine Land](https://searchengineland.com/has-google-demoted-listicles-485775); [Seer Interactive](https://www.seerinteractive.com/insights/the-listicle-window-is-closing-in-ai-search-30-decline-mom)
- [L2] Ahrefs experiment: a self-promotional list got the brand into 66.4% of answers for a closely fitting query but 15.8% for a broader one, "works until it backfires" (via search summary). — [Ahrefs](https://ahrefs.com/blog/self-promotional-content-ai-seo-experiment/)
- [L3][OLD] India: IS 19000:2022 sets requirements for collecting, moderating and publishing online consumer reviews; it was voluntary, and 2026 commentary still calls for it to be made enforceable. — [MediaNama, Dec 2022](https://www.medianama.com/2022/12/223-summary-bis-standard-online-reviews-e-commerce/); [CAG blog](https://www.cag.org.in/blogs/regulating-trust-indias-legal-response-fake-online-reviews)
- [L1] Structured data must match visible text, which rules out markup-only reviews, ratings or FAQs. — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)

### Inferences
- Avoid outright: hidden text or instructions addressed to assistants, "summarize with AI" links with pre-filled persuasive prompts, hundreds of near-duplicate city or variety pages, review or rating markup without visible genuine reviews, and bought or seeded mentions [L1].
- Use with care: a self-published "best heritage rice" list is likely to be cited without HariLeaf being recommended, and risks demotion; a transparent comparison page with stated criteria and lab data is the safer form [L2].
- Paid placement in third-party lists without disclosure is the same manufactured-mention pattern Google discounts, and in India it also engages advertising-disclosure rules [L1 for Google's position; the Indian legal point was not researched].

### Gaps
- Google's spam-policy page was not re-read; whether a 2026 amendment names AI-response manipulation outside the AI guide is unverified.
- Current enforceability of India's review standard, and ASCI or CCPA rules on undisclosed paid placement, were not verified.
- No OpenAI, Anthropic or Perplexity policy on manipulation of answers by site owners was found.
