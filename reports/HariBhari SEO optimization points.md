# HariBhari SEO points for Nishit

Checked against the live pages of haribhari.com on 30 November 2026.

This file lists the changes that will help haribhari.com get found on Google, Bing and AI assistants such as ChatGPT, Gemini, Copilot and Perplexity. For each page it gives the title, the description, the main heading, the opening lines and the search words to use. It also lists new pages to add and the accounts to open. No website code was changed while preparing it. The first fixes were coded on 2 December 2026: see "Status on 2 December 2026" below.

The longer report, `reports/HariLeaf SEO leads and funding plan.md`, covers bulk buyers, export and government schemes. This file covers only the pages and the accounts of the shop.

Three files go with this one:

- `reports/Cloudflare and robots settings for both sites.md`: what to set in Cloudflare, and the full `robots.txt` text for each site.
- `reports/HariLeaf company website SEO points.md`: the company site, harileaf.org. Bulk supply and export pages live there.
- `reports/HariBhari growth plan India and export.md`: pages, products, guides and social posts in four phases.

**What "setting keywords" means.** Google does not read the old "keywords" tag, so there is nothing to fill in there. A page is found for a phrase when that phrase is in the page title, the main heading, the first two lines, the photo descriptions and the links that point to the page. That is what the rest of this file sets out.

**How the parts are ordered.** The status section says what is fixed and what is still open. Part 1 has the fixes to do first. Part 2 has the accounts and social pages. Part 3 has the writing rules. Part 4 goes through each page that exists today. Part 5 lists new pages. Part 6 is the full list of search words. Part 7 covers the product facts that search engines read. Part 8 is the order of work.

## Status on 2 December 2026

The live site was checked again on 2 December 2026. It has grown since 30 November:

- Dals, groundnut oil and raw groundnuts are on sale. There are 11 product pages now.
- Google Analytics is on every page. Point 1.10 is closed for analytics.
- The shop pages on harileaf.org forward to haribhari.com. Point 1.1 is closed.

### Fixed in code and published on 2 December 2026

| Item | Detail |
|---|---|
| Where | Shop repo `harileaf/haribhari`, pull request #1, merged into `main` as `7d82925`. Six commits: `9357702` (redirects), `5fc3ea5` (titles, company block, icons), `7367776` (notes in the shop's own SEO file), `38d0c00` (one link, found in review), `50c09f8` (a warm-up step for the browser tests) and `5fbb259` (Gujarat wording) |
| Published | Yes, on 2 December 2026, after the owner said "Publish everything on the branch". GitHub built and deployed it without an error |
| Unit tests | 329 of 329 pass. 298 were there before, 31 are new |
| Browser tests | On GitHub and on Ankur's computer: 27 pass, 2 fail, 3 are skipped. The 2 that fail are one test on desktop and on phone: "the `/groundnut-oil/` page links four sizes". It fails in the same way on the old `main`, so it is not from this work. The order test (add to cart, cash on delivery, cancel) passes |
| Second review | A separate review of the branch found no fault in the redirects. It found one link that took an extra redirect. That link is fixed and a test now checks every link |
| `astro check` | 0 errors, 0 warnings. On GitHub the build job and the Lighthouse job passed |
| Build | Passes |
| Checked on the live site after the deploy | 42 pages read. Redirects work for `www`, `/shop`, `/rice`, `/rice/karjat-3/`, `/grievance` and `/turmeric`. Cart, checkout, order pages and the cart price check still open, on both addresses. No page loads the icon font. Each page has one company block. No address is in both sitemaps. New titles show. One main heading on each page, no sideways scroll on a phone |

| Point | Problem | What was done |
|---|---|---|
| 1.3 | `www.haribhari.com` opened as a second copy | The shop now answers the `www` address with a permanent redirect to `haribhari.com`. This covers the home page, the shop, category and product pages. The other pages are covered by a Cloudflare rule added on 2 December 2026 (see below) |
| 1.4 | `/shop` and `/shop/` both opened. So did `/rice/karjat-3` and `/rice/karjat-3/` | The other form now redirects to the main one. Product pages keep the address without the last slash, because the Google Shopping feed and the order emails already use it. All other pages end with a slash |
| 1.4 | `/grievance/`, `/refund-policy/` and `/shipping-policy/` told Google their main address had no slash | They now name the address with the slash, like the sitemap and the links |
| 1.4 | 22 addresses were in both sitemaps | Each address is in one sitemap. `sitemap-index.xml` lists 9 pages. `sitemap-store.xml` lists the rest, with the date each last changed |
| 1.5 | The home page had two company blocks with different addresses | One block on every page. Office: Mumbai, Maharashtra. Grower: HariLeaf Farms, Wada, with a link to harileaf.org |
| 1.7 | The footer had no contact details | The footer shows the email, the phone and WhatsApp number, the office and the farm. The farm pincode and the FSSAI number are still to add (see "Owners decide") |
| 1.9 | Every page loaded a 4 MB icon font | Removed. The icons are small drawings inside the page. Ten unused components that needed the font were deleted |
| Part 4 | The home title was 71 characters. The seven guide titles were 68 to 79. Five descriptions were cut off | Every title in code is 60 characters or less. Every description is 120 to 155. A test checks this on each build |
| Part 4 | Contact had two main headings | One heading: "Contact HariBhari customer care" |
| Part 4 | The main headings "Learn" and "Recipes" named nothing | "Guides on rice, turmeric and mangoes" and "Recipes with our rice, dals and turmeric" |
| Part 4 | Terms page: title "Terms of Sale", heading "Terms of Service" | Both say "Terms of Service" |
| Part 7 | `llms.txt` said the turmeric holds a PGS-India certificate and is lab-tested | Both lines removed. Dals, groundnut oil and groundnuts added |
| 3.3 | The shop description said "lab reports on every batch". The keywords said "PGS-certified turmeric" | Both removed. No report and no certificate is on a product page yet |

New titles in code (characters in brackets):

| Page | Title |
|---|---|
| `/` | `HariBhari \| Unpolished Rice, Dals, Turmeric & Groundnut Oil` (59) |
| `/shop/` | `Buy Rice, Dals, Turmeric and Groundnut Oil \| HariBhari` (54) |
| `/about/` | `Our Farm at Pinjal, Wada, Palghar \| HariBhari` (45) |
| `/contact/` | `Contact HariBhari: Phone, WhatsApp and Email` (44) |
| `/learn/` | `Guides on Rice, Turmeric and Mangoes \| HariBhari` (48) |
| `/recipes/` | `Recipes with Our Rice, Dals and Turmeric \| HariBhari` (52) |
| `/our-process/` | `How We Grow, Mill and Grind Rice and Turmeric \| HariBhari` (57) |
| `/international/` | `Order from Outside India: Rice and Turmeric \| HariBhari` (55) |
| Guides | The seven short titles from Part 4. One was changed: `How to Check Turmeric Powder for Adulteration at Home` |

These differ from Part 4 on purpose. Part 4 was written on 30 November, before dals and groundnut oil went on sale. Chikoo, prices, Pune and Surat are left out of titles until the owners confirm them.

To change a title or a description later: `src/lib/page-meta.ts` for most pages, `src/lib/home-seo.ts` for the home page, and the `seo` block in `src/content/*-page.json` for About, Contact, Privacy and Terms.

### Two notes on the browser tests, for Nishit

1. **A new file, `e2e/global-setup.ts`.** The order test failed on a cold dev server on Ankur's computer, 5 times in 8 full runs. The click on a product was sent, but the product page came back after the 5 seconds the test waits. The old icon font delayed every page load and hid this. Proof: `main` with the font blocked in the test browser fails the same test. The new file opens the first pages once before the tests start. With it, three cold full runs passed the order test each time. If you do not want this file, drop commit `50c09f8`. Nothing else depends on it.
2. **`storefront.spec.ts` line 219 fails on `main` too.** The test expects four "Choose 1 L" style links in the sizes part of `/groundnut-oil/`. With the local sample data the page shows two product cards there. Either the test or the sample data is out of date. Not changed.

   **Found and fixed on 2 December 2026, in pull request #2, merged into `main` as `eb01e04` the same evening.** All three GitHub checks passed on it (build, browser tests, Lighthouse), the first fully green run on this repo. The pull request also carried the `robots.txt` with 18 AI crawler names and the Bing verification file `public/BingSiteAuth.xml`. Checked on the live shop after the deploy: the Bing file answers 200, `robots.txt` has the new names, 18 addresses open, and the cart price check answers. The test was out of date, not the page. Nishit wrote the test on 29 November. On 30 November (commit `4fb30e7`) he gave `/groundnut-oil/` the same shape as `/turmeric/` and `/rice/`: a photo, then the product card, with sizes chosen on the product page. The test still looked for the old size tiles. It now checks what the page does today. With it, the full browser run on Ankur's computer is 29 passed, 3 skipped, 0 failed.

3. **The cart and checkout pages block the Cloudflare visitor counter.** The browser reports that `static.cloudflareinsights.com/beacon.min.js` is refused by the security rule of these two pages (`src/lib/store/csp.ts`). This was so before this work and it harms no shopper. It only means Cloudflare Web Analytics does not count the cart and checkout pages. Allow that address in the rule if you want them counted.

To run the browser tests on a new computer, make the `.dev.vars` file first, as the shop's README says. Without it the checkout answers 503 and four tests fail.

### After publishing

1. Done: the owner said yes on 2 December 2026.
2. Done: pull request #1 was merged and GitHub deployed it.
3. Done, except the test order, which needs a person: `https://www.haribhari.com/shop/` forwards to `https://haribhari.com/shop/`, `/shop` forwards to `/shop/`, the cart and a test order still work, and both sitemaps open.
4. One thing a shopper may see once: a shopper who filled a cart on `www.haribhari.com` before 2 December finds it empty on `haribhari.com`, because the browser keeps the cart for each address apart. The shop code itself never redirects the cart, checkout and order pages. Since the Cloudflare rule of 2 December (below), these pages on `www` forward too. An order link with its token keeps working, because the rule keeps the path and the query. The addresses the checkout posts to are under `/api/` and are not forwarded.

### Search Console on 2 December 2026

Both shop sitemaps were submitted again in Google Search Console, and "Request indexing" was done for ten addresses: `/`, `/shop/`, `/rice/`, `/rice/karjat-3`, `/turmeric/`, `/dals-pulses/`, `/groundnut-oil/`, `/about/`, `/learn/`, `/recipes/`. Before that, Google had only four of the ten: `/`, `/shop/`, `/rice/` and `/rice/karjat-3`, all read on 30 November. The other six were not on Google yet. Google has today's `robots.txt` (fetched at 21:04, no error). No manual action, no security issue. The Pages report has no data yet, because the property is new. Last 28 days: 0 clicks and 3 views.

One finding to use: the search "stone ground vs machine ground masala which brand" had 189 views and no click on harileaf.org in 28 days. The guide is now `https://haribhari.com/learn/stone-ground-vs-machine-ground-spices/`. Its title and description do not answer "which brand". Rewrite this guide first when the guides work starts.

The full result, the checks from outside and the next prompt are in `reports/Search Console and Bing prompts for the Chrome agent.md`. Look at the Pages report again about 9 December 2026.

### Still open: one test order

Nobody has placed an order on the live shop since the publish. The cart and checkout pages open and the cart price check answers, but please place one small cash-on-delivery order and cancel it, to see the whole path once.

### Done on 2 December 2026: the Cloudflare rule for `www`

The pages that are built in advance (About, Contact, guides, recipes, Privacy, Terms, Outside India, How we grow) are sent as plain files, so the shop code cannot redirect them. Until this rule was added they still opened on `www.haribhari.com`.

The rule is in the Cloudflare dashboard for haribhari.com: Rules, then Redirect Rules, named "Redirect from WWW to root".

| Part | Value |
|---|---|
| When | `(http.host eq "www.haribhari.com" and not starts_with(http.request.uri.path, "/api/"))` |
| Then | Dynamic redirect to `concat("https://haribhari.com", http.request.uri.path)` |
| Status | 301, query string kept |

Tested from outside after it went live:

- 21 addresses on `www` forward in one step to the same address on `haribhari.com`, with the query kept: the eight page groups above, the home page, the shop, a product, cart, checkout, order search, `robots.txt`, `llms.txt` and both sitemaps.
- Addresses under `/api/` on `www` are not forwarded. The Razorpay and courier addresses answer the same on both names (401 and 403 to a request with no signature), and the cart price check answers 200 on both.
- The main address is unchanged: 13 addresses answer 200.
- `http://www.haribhari.com/about/` reaches `https://haribhari.com/about/` in one step.
- Two steps instead of one for a `www` address that also has the wrong last slash, for example `www.haribhari.com/shop`. It still ends on the right page.

Why not the ready-made rule: this file first said to use Cloudflare's ready-made "Redirect from WWW to root". That one also forwards `/api/`. Razorpay and the courier post to `/api/webhooks/…`, and if their dashboards hold the `www` address a redirect would stop those messages. So the rule leaves `/api/` alone, as the shop's own redirect does.

For Nishit: check which address the Razorpay and courier webhooks use in their dashboards. If either uses `www.haribhari.com`, change it to `haribhari.com`.

### Still open: text kept in the database

Product, category and story pages keep their title and description in the shop database. They are changed in `/admin/products` and `/admin/pages`, not in code. Prices are left out on purpose.

| Page | Now | Change to |
|---|---|---|
| `/spices/` description (93 characters) | Ends "Red chilli coming soon." | `Turmeric powder and whole turmeric fingers from our farm. Boiled, dried in the sun and ground slowly on stone. Delivered across India.` (134) |
| `/spices/` title | `Spices from Our Farm \| HariBhari` | `Stone-Ground Turmeric and Spices from Our Farm \| HariBhari` (58) |
| `/turmeric/` description | Ends "curcumin lab-tested" | `Turmeric boiled and sun-cured on our farm, then ground slowly on a stone chakki so it keeps its aroma. Powder and whole fingers, in dated packs.` (144) |
| `/spices/turmeric-powder` description | Ends "Curcumin lab-tested." | `Turmeric boiled and sun-cured on our farm, then stone-ground slowly and cool in small lots. No added colour. Packed-on date on every pack.` (138) |
| `/spices/turmeric-fingers` description | Ends "Curcumin lab-tested." | `Whole turmeric fingers, boiled and sun-cured on our farm. Unpolished and uncoloured, ready to grind at home as you need it.` (123) |
| Both turmeric product pages | A "Curcumin lab-tested" label under the name | Remove it until the lab report is uploaded to the page. Put it back the same day the report goes up |
| `/groundnuts/` and `/oils-oilseeds/raw-groundnuts` title (62 characters) | `Raw Groundnuts (Girnar 4), Sun-Dried & Hand-Sorted \| HariBhari` | `Raw Girnar 4 Groundnuts, Sun-Dried, Hand-Sorted \| HariBhari` (59) |
| `/oils-oilseeds/raw-groundnuts` description (117 characters) | Short | `Raw shelled Girnar 4 groundnuts, sun-dried and hand-sorted on our farm in Wada, Palghar. 250 g, 500 g and 1 kg packs with the packed-on date.` (141) |
| Product pages, customer care line | A Gmail address | No change. Closed on 3 December 2026: Ankur chose the Gmail address `harileafagritech@gmail.com` for every page, so the Contact page and the footer change instead (pull request https://github.com/harileaf/haribhari/pull/5) |

**Parked on 2 December 2026.** The owner wants to do this table and the Pune and Surat pincodes himself, through the Claude extension in Chrome, as was done for Cloudflare. It waits for Nishit to give him the login to `https://haribhari.com/admin`. Before the prompt is written, the live pages must be read again, and the owner has six questions to answer:

1. Does `https://haribhari.com/admin` open for him in Chrome?
2. Should the "Curcumin lab-tested" label come off until the report is uploaded, or stay?
3. Closed on 3 December 2026: the pages show `harileafagritech@gmail.com`, not `care@haribhari.com`.
4. Which areas get fruit: Pune city and Surat city only, or the districts too?
5. In Pune and Surat, does fruit go by courier or by the partners' own delivery? The shop sells fruit only when the courier offers an express service within the zone's day limit. It cannot book a delivery by our own partners.
6. Are the delivery charges for Pune and Surat decided? The numbers come from the owners.

How the pincodes work in the shop: `/admin/settings` holds the delivery zones. A zone is a name, a list of pincodes or pincode prefixes (at most 100), a day limit and an on or off switch. Each fruit product is tied to one zone, so Pune and Surat are added to the mango's zone as prefixes. Nishit should be told before this is changed, because it decides which orders the shop accepts.

### Still open: owners decide

These were found on 2 December. They add to the list in Part 8.

1. **Gujarat. Decided on 2 December.** The Gujarat land belongs to one of the partners. Its lease to the company is in progress. His produce is already sold under HariBhari. The shop now says "our farm in Wada (Palghar) and our partner's farm in Gujarat" on the home page, in the footer, on the About page and in the "coming soon" card for cumin and chilli. harileaf.org keeps "in the process of leasing". Left for Nishit: when cumin and chilli go on sale, their descriptions in `/admin/products` still say "our farm in Gujarat". Change them to "our partner's farm in Gujarat".
2. **Lab reports. Owner on 2 December: "we will upload soon".** Nothing was changed. Until a report is on the product page, the home page still says "Lab reports, published" and both turmeric products still show "Curcumin lab-tested". Upload the report in `/admin/products` on the turmeric products first.
3. **Fruit delivery. Owner on 2 December:** chikoo and mango both go to Mumbai, Pune and Surat. Mangoes also go to other cities in India. The fruit page still says Mumbai MMR only. Order of work: (a) Nishit allows the Pune and Surat pincodes in the delivery settings of the admin page, (b) then the fruit page title and description in `src/lib/page-meta.ts` change from "Mumbai" to the three cities. If the text goes first, the page promises a delivery that the checkout refuses. Chikoo is not on the site yet. It needs a product page and prices from the owners.
4. **Home and shop headings.** "Grown slowly. Milled gently." and "Shop the farm" name no product. They were left as they are, because they are part of the new design. A line that names the products would help Google: for example "Rice, dals and turmeric from our own farm".
5. **Farm pincode and FSSAI number in the footer.** The footer says "Farm: Wada, Palghar district, Maharashtra". Add the full address with pincode once the owners confirm the wording, and the FSSAI number when it is issued.
6. **Social pages.** The list of social links is empty. When the Instagram and other pages exist, add them in `src/content/site-settings.json`. They then show in the footer and in the company block.

### Search and AI crawlers, https: checked on 2 December

Both sites were tested from outside on 2 December 2026.

| Check | haribhari.com | harileaf.org |
|---|---|---|
| `https` with a valid certificate | Yes | Yes |
| `http` forwards to `https` | Yes, 301 | Yes, 301 |
| Browsers told to use `https` only (HSTS) | Yes, for one year | Yes, for one year |
| `robots.txt` | Yes. Allows every crawler. Names six AI crawlers. Closes only admin, cart, checkout and order pages | Yes. Allows every crawler. Closes only admin and API paths |
| `llms.txt` | Yes | Yes |
| Sitemap named in `robots.txt` | Two sitemaps | One sitemap |
| `www` address | Forwards to `haribhari.com` for every page: the shop code does most, and the Cloudflare rule of 2 December does the rest. Addresses under `/api/` are left alone | Forwards to `harileaf.org` |

Each site was also asked for its home page and its `llms.txt` under the names of twelve crawlers: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot, Applebot, CCBot, meta-externalagent and Bytespider. Every request got a normal answer (200). None was blocked.

Two things to know:

- `llms.txt` does not allow or block anything. It is a short guide that tells an AI assistant what the site is and which pages matter. `robots.txt` and the Cloudflare settings are what allow or block a crawler.
- The test came from Ankur's computer, not from the crawlers' own servers. It shows that Cloudflare does not block these crawlers by name. The Cloudflare bot settings themselves can only be seen in the dashboard. They were read there later on 2 December: all AI crawler policies are on Allow, nothing is blocked, and managed `robots.txt` is off on both sites. The details are in `reports/Cloudflare and robots settings for both sites.md`, under "Status on 2 December 2026".

### Corrections to Part 1

- **1.8, photos without a description.** Checked in the code. The main photo of each product has a description. The small pictures beside it, the category pictures on the home page and one picture on the fruit page have an empty description on purpose: they sit next to text that says the same thing. Nothing to fix. When a new product photo is uploaded, type its description in `/admin/products`.
- **1.10, visitor counting.** Google Analytics is on every page. Verification through a DNS record cannot be seen from outside, so it was not checked.

### What was not checked on 2 December

- A real order on the live shop after the publish. The `www` redirect was checked on the real domain after the deploy and works.
- The Keystatic editor. The new "Short title for search results" field was added to its settings. The editor itself was not opened.
- A real payment. The cart, checkout and payment code were not changed.

## What we have to sell this season

These numbers came from the owners. Use them in the page text, because real numbers are what make a farm page believable.

| Crop | What we have | On the site today |
|---|---|---|
| Kesar mango | 350 trees | Mentioned on `/produce/`. No page of its own |
| Chikoo (sapota) | More than 250 trees | Not on the site |
| Karjat 3 rice | 3.5 tonnes (3,500 kg) | On sale, 1 kg and 5 kg |
| Kolam rice from Wada | 150 kg | On sale, 1 kg and 5 kg |
| Raw groundnut, Girnar 4 variety | 200 kg | Not on the site |
| Red rice, turmeric powder, whole turmeric | Quantity not given | On sale |

What these numbers mean for the pages:

- **Karjat 3 is the main rice.** There is 3,500 kg of it, and no known brand competes for "Karjat 3 rice" on Google. Put it first on the home page and on the rice page.
- **Kolam rice is a small lot.** 150 kg is 150 one-kilo packs, or only 30 five-kilo packs. Say so on the page: "Only 150 kg this season." The owners may want to sell it in 1 kg packs only.
- **Groundnut is a small lot too.** 200 kg. Say the quantity on the page.
- **Mango and chikoo come back every year.** These two need their own pages that stay live all year, even when the fruit is not in season.
- **Rice in bulk means shops and kitchens, not mandi traders.** 3.5 tonnes is less than one truck load. The bulk pages for rice should speak to shops, restaurants and caterers who buy 25 kg to 500 kg. Mango and chikoo are the crops with enough quantity for traders and exporters.

When a small lot is sold out, keep the page live and show "Sold out for this season. Leave your number and we will tell you when the next lot is ready." Do not delete the page. A deleted page loses its place on Google.

## Part 1: Fix these first

These are problems on the live site today. Each one was checked on 30 November 2026.

### 1.1 The shop is open on two websites

The same shop pages open on haribhari.com and on harileaf.org. For example `harileaf.org/rice/karjat-3` and `haribhari.com/rice/karjat-3` both work, and each one tells Google that it is the original page. Google will choose one of the two, and it may choose the wrong one. Customer reviews and links from other sites get divided between the two.

Pages on harileaf.org that open today: `/shop/`, `/rice/` and the three rice pages, `/spices/` and the two turmeric pages, `/turmeric/`, `/produce/`, `/our-process/`, `/learn/` and its guides, `/recipes/`, `/international/`, `/cart`.

What to do:

1. Every shop, product, guide and recipe address on harileaf.org should send the visitor to the same address on haribhari.com with a permanent redirect (a "301").
2. Take these pages out of the harileaf.org sitemap, and remove the `sitemap-store.xml` line from the harileaf.org `robots.txt`.
3. harileaf.org keeps only the company pages.
4. Before redirecting `/order`, `/cart`, `/checkout` and `/api/` on harileaf.org, check two things. First, whether old order emails link to harileaf.org; those links must keep working. Second, where the Razorpay and Shiprocket callbacks point; change them in those dashboards first.

### 1.2 haribhari.org: no change

**Owner's decision on 2 December 2026: a person who types haribhari.org should land on harileaf.org. That is what happens today, so there is nothing to do.** The earlier advice below is kept only for the record.

`haribhari.org` sends visitors to harileaf.org. It should send them to the same page on haribhari.com with a permanent redirect. haribhari.com is the one main address. The .org name should only be a second door into it. Checked again at midday on 30 November 2026: haribhari.org still goes to harileaf.org, not to the shop. This does not affect ranking, because Google does not list a name that only forwards. It only decides where a person who types the .org name lands, so it can wait until the other fixes are done.

### 1.3 The "www" address opens as a second copy

`www.haribhari.com` opens the site instead of redirecting. Add a permanent redirect from `www.haribhari.com` to `haribhari.com`.

### 1.4 The same page opens with and without the last slash

`/rice/karjat-3` and `/rice/karjat-3/` both open. So do `/rice` and `/rice/`, `/shop` and `/shop/`. Most pages use the last slash, but the product pages, `/grievance/`, `/shipping-policy/` and `/refund-policy/` tell Google their main address has no slash.

Choose one style for the whole site. The last slash is the easier choice because most pages already use it. Then make four things agree: the redirect, the "canonical" line in the page code (the line that tells Google which address is the main one), the sitemap, and the links inside the site.

Some addresses also appear in both `sitemap-0.xml` and `sitemap-store.xml`. List each address in one sitemap only.

### 1.5 The home page describes the company twice, with different facts

The home page code has two "Organization" blocks with the same ID. One gives the address as Borivali with the region written as "Mumbai". The other names HariLeaf Farms in Wada. The list of social pages (`sameAs`) is empty.

Keep one block. Write the region as "Maharashtra". Add the farm address, the phone number and the links to every social page from Part 2.

### 1.6 Pages that disagree with each other

Search engines and AI assistants repeat what they read. If two pages say different things, they may repeat the wrong one. The owners need to confirm the true answer for each of these. Then the same words should go on every page and in `llms.txt`.

| Subject | One page says | Another page says |
|---|---|---|
| Where the turmeric grows | Home page: turmeric grows on the fields in Wada, Palghar | About page: "spices from our farm in Gujarat" |
| How the rice looks | Home page: Karjat 3, Kolam and red rice "look brown or red", bran and germ stay on | Karjat 3 page: "White rice", "creamy, not glossy", "more of the bran layer stays on" |
| Organic certificate for turmeric | `llms.txt`: turmeric is certified under PGS-India and "the product page shows the certificate number" | Turmeric powder page: no certificate number is shown |
| Lab test for turmeric | Turmeric pages carry a "Curcumin lab-tested" label | Same page: results "appear on this page as they come in". No report is shown yet |
| Customer care email | Contact page: care@haribhari.com | Product pages: a Gmail address. Settled on 3 December 2026: every page shows `harileafagritech@gmail.com` once pull request 5 is merged |

The rice question matters for search words. If the rice is brown with the bran on, the right word is "unpolished". If it is creamy white after one pass, the right words are "single polished" or "milled once". Use the word that matches the rice in the pack.

One more point. The About page says "We sell what we grow, with nobody in between." The owners plan to buy some products from other farmers. When such products are added, each of those pages should name where the product comes from, and that line on the About page should change to match.

### 1.7 The bottom of every page has no phone, address or social links

Add these to the footer of every page: the farm address with pincode, the phone and WhatsApp number, the email, the social page icons, and the FSSAI number. Write the name, address and phone exactly as they appear on the Google Business Profile.

Product pages show an "FSSAI application no." today. When the licence is granted, replace it with the licence number.

### 1.8 Some photos have no description

Two or three photos on each product page, and one on `/produce/`, have no description text ("alt" text). Add one line for each that says what is in the photo. Examples are in Part 3.

### 1.9 One icon file makes phone pages slow

Every page loads the "Material Symbols" icon font from Google Fonts. That file is 4.0 MB. It was measured on haribhari.com today. On harileaf.org the same file was the main reason pages loaded slowly on phones. Replace the few icons the site uses with small SVG pictures and remove the font.

### 1.10 No visitor counting and no search engine verification

The home page code has no Google Analytics and no Google or Bing verification tag. If the site was verified through a DNS record, that is fine. If not, do it now. Steps are in Part 2.

### What is already right

- `robots.txt` lets Google, Bing and the AI crawlers read the shop, and keeps them out of the cart, checkout and admin pages.
- Product pages already give search engines the price, stock, delivery and return facts.
- Guides and recipes have their own page data.
- The site does not call the rice "organic". Keep it that way until there is a certificate.

## Part 2: Accounts and pages to set up

The owners open these accounts. Nishit helps where a code has to be added to the site or to Cloudflare.

### 2.1 Write the business details once

Fill this in once and copy it into every account, letter for letter. Google matches a business across sites by its name, address and phone.

| Item | Write it as |
|---|---|
| Brand name | HariBhari (one word, capital H and capital B) |
| Legal name | Harileaf Agri Tech LLP |
| Farm address | [OWNER: plot or survey number], Pinjal, Wada taluka, Palghar district, Maharashtra [OWNER: pincode] |
| Office address | As printed on the product pages (Borivali West, Mumbai 400092) |
| Phone and WhatsApp | The number on the Contact page |
| Email | harileafagritech@gmail.com (Ankur, 3 December 2026) |
| Website | https://haribhari.com |

"Hari bhari" is also an everyday Hindi phrase, so a search for the two words alone will show many unrelated things. This was not tested in search results. To be safe, always write the brand as one word, HariBhari, and put "farm", "Wada" or a product name next to it in page titles and in the profile line of social pages. The Google Business Profile name stays as HariBhari alone (see 2.3).

#### Which name goes on which account

| Account | Name to use | Why |
|---|---|---|
| Google Business Profile | HariBhari | Google's rule is that the profile name must be the name customers see on the signboard, the website and the packs |
| Social pages, Merchant Center, trade listings | HariBhari | The same reason. One name everywhere |
| GST, FSSAI, bank, invoices, "Packed and marketed by" on the site | Harileaf Agri Tech LLP | This is the legal name. It does not go in the profile name |
| Google Search Console, Bing Webmaster Tools | No name to choose | These list websites, not business names |

Three rules for the accounts:

1. **One Google Business Profile only.** Do not make a second profile for HariLeaf at the same address. Google treats two profiles for one business at one place as duplicates and can suspend both. If HariLeaf Agritech later sells farm technology services to other farms, it can have its own profile then, with its own address, phone number and category.
2. **One company Google account.** Create the Business Profile, Search Console, Merchant Center and Analytics under one Google account that belongs to the company, not one person's personal Gmail. Add both partners as owners on each, so access is not lost if one person is unavailable.
3. **One paper that links the two names.** Google may ask for proof during verification, and the company papers show the LLP name. Keep a paper that shows both names, such as the FSSAI licence or an invoice.

### 2.2 Search and map accounts

| Account | Why | What to do |
|---|---|---|
| Google Search Console | Shows which searches bring people, and which pages Google has read | Add haribhari.com as a "Domain" property and verify it with a DNS record in Cloudflare. Submit `sitemap-index.xml` and `sitemap-store.xml`. Check the "Pages" report once a week for the first month. Also add haribhari.org as a "Domain" property, only to see where it forwards. It forwards to harileaf.org, by the owner's decision of 2 December 2026. Keep a separate property for harileaf.org, the company site |
| Bing Webmaster Tools | Same for Bing. Copilot and ChatGPT's search also draw on Bing's results | Sign in and import the site from Google Search Console. Submit the same sitemaps. Turn on IndexNow so Bing hears about new pages the same day. The code repository has a branch named `feat/indexnow`; check whether it is live on haribhari.com |
| Google Business Profile | Puts the farm on Google Maps and in "near me" searches. Customers can call, message and leave reviews | Details in 2.3 |
| Bing Places | The farm on Bing Maps | Import the Google Business Profile |
| Google Merchant Center | Shows products with photo and price in Google's Shopping tab, free | Add and verify haribhari.com. Let it read the products from the site. For "brand" enter HariBhari. If the packs have no barcode number, set "identifier exists" to "no" |
| Google Analytics 4 | Counts visitors, orders and where they came from, including AI assistants | Create a property for haribhari.com. Nishit adds the tag. Record these actions: add to cart, order placed, phone tap, WhatsApp tap, bulk form sent. Mention it in the privacy policy |

### 2.3 Google Business Profile, step by step

1. Go to business.google.com and add the business with the name **HariBhari**. Do not add extra words such as "organic rice" to the name. Google can suspend profiles that do this.
2. Main category: **Farm**. Extra categories: choose from Google's list the ones closest to farm shop, orchard, fruit wholesaler and rice wholesaler. Do not choose "Organic farm" until there is an organic certificate.
3. Address: if customers or buyers can visit the farm, show the farm address at Pinjal. If nobody can visit, hide the address and list the places served: Mumbai, Thane, Navi Mumbai, Palghar, Pune and Surat. Google's guidance asks that served areas stay within about two hours' drive of the base, so it may not accept the far ones. The exact Google rule for a farm without a shop was not checked. Read Google's own guidance when signing up.
4. Add the phone, the website, the opening hours and the opening date.
5. Verification: Google usually asks for a short video that shows the place, a signboard and proof that you run it. Put up a HariBhari signboard at the farm gate before filming. Keep ready one paper that shows both the HariBhari name and the LLP name.
6. Description. Paste this and fill the blanks:

   > HariBhari is the shop of HariLeaf Farms at Pinjal village, Wada taluka, Palghar district. We grow Karjat 3 rice, Kolam rice, red rice and turmeric, and we have 350 Kesar mango trees and more than 250 chikoo trees. Rice is cut by hand, dried in the sun and milled once. Mangoes are ripened in hay, without carbide. We sell to homes through haribhari.com and in bulk to shops, hotels, traders and exporters. Call or WhatsApp us for prices and quantity.

7. Add every product with a photo and a price.
8. Add at least 20 real photos: the fields, the orchard, the mill, the packs, people at work. No stock photos.
9. Post once a week: what is being picked, what is in stock, when mango booking opens.
10. After each delivery, send the customer the review link. Reply to every review in one or two plain lines.

### 2.4 Social pages

Try to get the same handle on every platform: `haribhari`. If it is taken, use `haribharifarm` on all of them.

| Page | Who it reaches | What to post |
|---|---|---|
| Instagram | Home buyers in Mumbai and other cities | One photo or short video a week from the farm. Stock news: "Kesar mango booking opens on [date]". Customers' photos of cooked rice |
| Facebook Page | Older buyers, local groups, housing society groups | The same posts as Instagram |
| YouTube | People who want to see how the food is made. AI assistants also read YouTube | Short videos: cutting paddy, milling, turmeric boiling and drying, mangoes in hay, chikoo picking. Name each video in plain words, for example "How we ripen Kesar mangoes in hay at our farm in Wada" |
| WhatsApp Business | Repeat buyers and bulk buyers | Set up the catalogue with every product and price. Put the chat link on the site. Send stock news only to people who asked for it |
| LinkedIn company page | Bulk buyers, exporters, government officers, banks | Crop and quantity available, season dates, photos of packing, number of local people employed |

Text for the profile line on Instagram and Facebook:

> Rice, turmeric, Kesar mango and chikoo from our own farm at Pinjal, Wada, Palghar. Rice milled once. Order at haribhari.com

Every social page should link to haribhari.com. The site footer should link back to every social page. Give Nishit the links so they can go into the page code as well (see 1.5).

### 2.5 Trade listings for bulk buyers

Bulk buyers search on IndiaMART, TradeIndia, Justdial and ExportersIndia before they search on Google. Open a free listing on each. Fill every field: crop, variety, quantity, packing, season, price, and a clear photo. The longer report has the full list and the costs.

## Part 3: Writing rules

### 3.1 How to write a page

1. Say what the product is, where it grew, what it costs and how to get it. Keep that order.
2. Use numbers we can prove: 350 trees, 150 kg, ₹149 for 1 kg, harvested in October.
3. Keep sentences short. One idea in each.
4. Use the words a customer would say on the phone. People type "Karjat 3 rice price", "Kesar mango online Mumbai", "chikoo", "raw groundnut".
5. Spell each product one way in headings. Give the other spellings once in the text: "Chikoo, also written chiku, and called sapota in South India."
6. Add the Marathi and Hindi names once in English letters, because people search with them: tandul (rice), halad or haldi (turmeric), shengdana (groundnut), amba (mango).
7. Read each page aloud. If a line sounds like an advertisement, rewrite it as a fact.

### 3.2 Words to leave out

These words make a page sound like an advertisement written by a machine. Customers skip them, and they carry no search value.

| Leave out | Write this |
|---|---|
| Discover, experience, indulge, elevate, unlock, embark, journey | Say what the product is |
| Nature's bounty, pure goodness, wholesome, goodness of nature | Say what is in the pack |
| Premium, finest, best quality, superior, world-class | Give the fact: "sorted by hand", "from one orchard of 350 trees" |
| Curated, artisanal, handcrafted | "Picked by hand", "ground on a stone chakki" |
| Nestled, pristine, lush | "At Pinjal village in Wada taluka, Palghar district" |
| Authentic, traditional (used alone) | Say what is done: "cut by hand, dried in the sun" |
| Farm-fresh (used alone) | Give the date: "picked on 14 May" |
| Seamless, hassle-free, delight, passionate, committed to excellence | Leave out |
| Exclamation marks and emoji in titles and descriptions | Leave out |
| Three describing words in a row ("fresh, pure and natural") | Pick one and prove it |

Phrases on the site today that should be made simpler:

| On the site now | Change to |
|---|---|
| "Authentic, Native, Unpolished & Stone-Ground Staples from HariLeaf Farms" (home) | "Grown and packed by HariLeaf Farms, Wada, Palghar" |
| "Harvest drops" (produce page) | "Seasonal sale" or "mango booking". Nobody searches "harvest drop" |
| "Heritage rice" (shop, guides, recipes) | "Karjat 3, Kolam and red rice". Few people search "heritage rice" |
| "HariBhari compared with aggregated retail" (home) | "HariBhari compared with a supermarket pack" |
| "Mumbai MMR express zone" (produce page) | Name the cities: "Mumbai, Pune and Surat", and the cities reached by courier |

### 3.3 Words that need proof before we use them

Food law, the law on protected place names and the site's own rules do not allow these words without proof. Using them without proof can bring a penalty and loses customer trust.

| Word or name | Rule |
|---|---|
| Organic | Only for a crop that has a valid NPOP or PGS-India certificate, with the certificate number on the page. Until then write "grown without synthetic fertilisers or pesticides", and only if the field records support it. Do not put "organic" in any title, description or search word list for rice, mango, chikoo or groundnut |
| Pesticide-free, chemical-free, residue-free | Only when a lab report for that batch is on the page |
| Lab-tested | Only on a page that shows the report |
| Good for diabetes, heart-healthy, boosts immunity, cures | Never. No health promises for any product |
| Wada Kolam | The GI Registry still shows this name as under examination. The owners already chose the product name "Kolam Rice from Wada". Keep it. Many people do search "wada kolam rice price". Whether the page text may mention that name once is a question for the owners to settle. Do not add it before they decide |
| Gir Kesar | A protected name for Kesar mango from the Gir area of Gujarat. Ours is "Kesar mango from Wada, Palghar" |
| Dahanu Gholvad Chikoo | A protected name for chikoo from the Dahanu and Gholvad area, for registered growers only. Our farm is in Wada taluka. Write "chikoo from Wada, Palghar" |
| High-oleic (for groundnut) | Allowed as a fact about the Girnar 4 variety, with the source named. Do not print a percentage for our own crop until our own lot is tested |

### 3.4 Sizes

- **Title:** up to 60 characters, counting spaces. Main words first, "HariBhari" last. Google cuts off anything longer.
- **Description:** 120 to 155 characters. It is the two lines shown under the title on Google. Say what it is, where it is from, the pack or price, and how it is delivered.
- **Main heading:** one per page. It should name the product or the subject of the page.
- **Page address:** small letters, words joined with hyphens, no dates or numbers that will change.
- **Prices in descriptions:** build them from the product's price in the database, so they change when the price changes.

### 3.5 Photos

Name the file for what it shows, and give it a one-line description.

| File name | Description text |
|---|---|
| `karjat-3-rice-1kg-pack.jpg` | HariBhari Karjat 3 rice, 1 kg pack, front of pack |
| `kesar-mango-hay-ripening-wada.jpg` | Kesar mangoes laid in hay to ripen at our farm in Wada |
| `chikoo-tree-pinjal-farm.jpg` | Chikoo fruit on the tree at our farm in Pinjal, Wada |
| `raw-groundnut-girnar-4-in-shell.jpg` | Raw Girnar 4 groundnut in the shell |

## Part 4: Pages that exist today

The prices shown are the ones on the site on 30 November 2026.

### Home page: `/`

- **Title now:** "HariBhari | Unpolished Rice & Stone-Ground Turmeric from HariLeaf Farms". It is 71 characters, so Google cuts it off.
- **Title:** `HariBhari | Rice, Turmeric, Mango & Chikoo from Our Farm`
- **Description:** `Karjat 3 rice, Kolam rice, red rice, turmeric, Kesar mango and chikoo from our own farm at Wada, Palghar. Rice and turmeric delivered free across India.`
- **Main heading now:** "Grown the traditional way. Milled and ground with care, so the bran, germ and oils stay in." It names no product and no place.
- **Main heading:** Rice, turmeric and fruit from our own farm in Wada, Palghar
- **Line under the heading:** keep the present heading here as a smaller line.
- **Opening lines:**
  > HariBhari is the online shop of HariLeaf Farms at Pinjal village, Wada taluka, Palghar district, Maharashtra. We grow Karjat 3 rice, Kolam rice, red rice and turmeric. We have 350 Kesar mango trees and more than 250 chikoo trees. Rice is milled once. Turmeric is ground slowly on a stone chakki. Every pack shows its batch and packing date.
- **Search words for this page:** HariBhari, Hari Bhari, haribhari rice, HariLeaf Farms. The home page is for people who search the brand name. Product searches should land on the product pages.
- **Also:** show Karjat 3 first in the product row. Add a row for seasonal crops (Kesar mango, chikoo, groundnut) with "booking opens in [month]". Add a link to the bulk orders page. Show the phone and WhatsApp number.

### Shop: `/shop/`

- **Title now:** "Shop Heritage Rice & Stone-Ground Spices | HariBhari"
- **Title:** `Buy Farm Rice, Turmeric and Fruit Online | HariBhari`
- **Description:** `All HariBhari products with prices: Karjat 3 rice, Kolam rice, red rice, turmeric powder and whole turmeric. Grown on our farm. Free delivery in India.`
- **Main heading now:** "Shop the farm"
- **Main heading:** All products from our farm
- **Search words:** unpolished rice online, HariBhari shop. Like the home page, this page is reached mostly by people who already know the brand.

### Rice: `/rice/`

- **Title now:** "Kolam, Karjat 3 & Red Rice, Milled Once | HariBhari"
- **Title:** `Unpolished Rice Online: Karjat 3, Kolam, Red | HariBhari`
- **Description:** `Karjat 3, Kolam and red rice from our farm in Wada, Palghar. Cut by hand, dried in the sun, milled once. From ₹149 a kg. Free delivery across India.`
- **Main heading now:** "Hand-harvested, sun-dried, milled just once."
- **Main heading:** Unpolished rice from our farm: Karjat 3, Kolam and red rice
- **Opening lines:**
  > We grow three kinds of rice at our farm in Wada, Palghar: Karjat 3, Kolam and red rice. The paddy is cut by hand and dried in the sun. We mill it once and do not polish it again. This season we have 3,500 kg of Karjat 3 and 150 kg of Kolam.
- **Search words:** unpolished rice online, unpolished rice price, single polished rice, karjat rice, kolam rice price 1 kg, red rice price.
- **Note:** if the owners decide the right word is "single polished" (see 1.6), use it in place of "unpolished" in the title and heading.

### Karjat 3 rice: `/rice/karjat-3/`

- **Title now:** "Karjat 3 Rice, Milled Once | HariBhari"
- **Title:** `Karjat 3 Rice: Price, 1 kg and 5 kg Packs | HariBhari`
- **Description:** `Karjat 3 rice from our farm in Wada, Palghar. ₹149 for 1 kg, ₹699 for 5 kg. Cut by hand, sun-dried, milled once. Free delivery across India.`
- **Main heading:** "Karjat 3 Rice". Keep it.
- **Opening lines:**
  > Karjat 3 is a rice variety bred at the rice research station in Karjat for the heavy rain of the Konkan. We grow it at our farm in Pinjal, Wada. This season's crop is 3,500 kg, harvested in [OWNER: month and year]. It is cut by hand, dried in the sun and milled once. It cooks soft and suits dal-rice, khichdi and pulao.
- **Search words:** karjat 3 rice, karjat 3 rice price, karjat rice, karjat 3 rice variety, karjat rice online.
- **Questions to add to the page:** What is the price of Karjat 3 rice per kg? Where is your Karjat 3 rice grown? Is Karjat 3 the same as Kolam or Indrayani rice? How much water does Karjat 3 rice need?

### Kolam rice: `/rice/kolam-rice-from-wada/`

- **Title now:** "Kolam Rice from Wada, Palghar | HariBhari"
- **Title:** `Kolam Rice from Wada: 1 kg and 5 kg Price | HariBhari`
- **Description:** `Kolam rice grown in Wada, Palghar. ₹169 for 1 kg, ₹799 for 5 kg. Small lot of 150 kg this season. Cut by hand, sun-dried, milled once.`
- **Main heading:** "Kolam Rice from Wada". Keep it.
- **Opening lines:**
  > This is Kolam rice grown at our farm in Wada taluka, Palghar district. The grain is small and thin and cooks soft and separate. We have only 150 kg this season. When it is sold, the next lot comes after the [OWNER: year] harvest.
- **Search words:** kolam rice 1 kg price, kolam rice 5 kg, kolam rice online, kolam rice from Wada, unpolished kolam rice, kolam tandul price.
- **Questions to add:** What is the price of Kolam rice per kg? How is Kolam different from Karjat 3? How do I cook Kolam rice in a pressure cooker?

### Red rice: `/rice/red-rice/`

- **Title now:** "Red Rice, Bran On | HariBhari"
- **Title:** `Unpolished Red Rice from Palghar, Buy Online | HariBhari`
- **Description:** `Red rice from our farm in Wada, Palghar, with the red bran left on. ₹159 for 1 kg. Nutty taste, chewy grain. Free delivery across India.`
- **Main heading:** "Red Rice". Keep it.
- **Search words:** red rice price, red rice price in Mumbai, unpolished red rice, Konkan red rice, red rice Maharashtra, lal tandul.

### Spices: `/spices/`

- **Title now:** "Spices from Our Farm | HariBhari"
- **Title:** `Stone-Ground Turmeric and Spices from Our Farm | HariBhari`
- **Description now:** it ends with "Red chilli coming soon." A description should sell what is in stock today.
- **Description:** `Turmeric powder and whole turmeric fingers from our farm. Boiled, dried in the sun and ground slowly on stone. Delivered across India.`
- **Main heading now:** "Grown, cured and ground by the people who farm it."
- **Main heading:** Turmeric and spices from our farm
- **Also:** the page has under 100 words. Add 150 to 200 words on what is sold, where it grows and how it is made.

### Turmeric: `/turmeric/`

- **Title now:** "Stone-ground Turmeric, Boiled & Sun-cured | HariBhari"
- **Title:** `Stone-Ground Turmeric: Powder and Whole Fingers | HariBhari`
- **Description:** `Turmeric from our farm, boiled and dried in the sun, then ground slowly on a stone chakki. Powder from ₹149 for 100 g. Whole fingers from ₹299 for 250 g.`
- **Main heading now:** "Boiled, sun-cured, ground cool on stone."
- **Main heading:** Stone-ground turmeric from our farm
- **Search words:** stone ground turmeric powder, whole turmeric, turmeric fingers price, halad powder 1 kg price.

### Turmeric powder: `/spices/turmeric-powder/`

- **Title now:** "Stone-ground Turmeric Powder | HariBhari"
- **Title:** `Stone-Ground Turmeric Powder, 100 g and 250 g | HariBhari`
- **Description:** `Turmeric powder ground slowly on a stone chakki. ₹149 for 100 g, ₹349 for 250 g. No added colour. Boiled and sun-dried on our farm. Free delivery.`
- **Main heading:** "Stone-ground Turmeric Powder". Keep it.
- **Search words:** stone ground turmeric powder, stone ground turmeric, halad powder 1 kg price.
- **Also:** take off the "Curcumin lab-tested" label until the report is on the page. Say where the turmeric is grown (see 1.6).

### Whole turmeric: `/spices/turmeric-fingers/`

- **Title now:** "Whole Dried Turmeric Fingers | HariBhari"
- **Title:** `Whole Turmeric Fingers (Sabut Haldi), 250 g | HariBhari`
- **Description:** `Whole dried turmeric fingers (sabut haldi), boiled and sun-dried on our farm. ₹299 for 250 g. Not polished, no colour added. Grind fresh at home.`
- **Main heading:** "Whole Dried Turmeric Fingers". Keep it.
- **Search words:** whole turmeric, turmeric fingers price. Use the names sabut haldi and halkund once in the page text as well.

### Fresh fruit: `/produce/`

- **Title now:** "Hay-Ripened Kesar Mangoes, Mumbai Delivery | HariBhari"
- **Title:** `Fresh Fruit from Our Farm: Kesar Mango, Chikoo | HariBhari`
- **Description:** `Kesar mango and chikoo from our orchard in Wada, Palghar. Mangoes ripened in hay without carbide. Home delivery in Mumbai, Pune and Surat in season.`
- **Main heading now:** "Picked in Wada, at your door in Mumbai."
- **Main heading:** Kesar mango and chikoo from our orchard in Wada
- **Also:** this page becomes the list of fruit. It links to the new Kesar mango page and the new chikoo page (Part 5). Take the emoji out of the headings.

### Our farm: `/about/`

- **Title now:** "Our Farm Story | HariBhari"
- **Title:** `Our Farm at Pinjal, Wada, Palghar | HariBhari`
- **Description:** `HariBhari is the shop of HariLeaf Farms at Pinjal, Wada, Palghar. 350 Kesar mango trees, 250 chikoo trees, rice and turmeric. Meet the farm and its people.`
- **Main heading now:** "Our Farm Story & how we care for the soil"
- **Main heading:** Our farm at Pinjal, Wada
- **Add these facts:** village, taluka, district and pincode. Land: 60 acres on a registered 10-year lease, of which 45 acres are cultivable (confirmed by the owner on 2 December 2026). Year farming began [OWNER]. Crops with numbers. The owners' names and photos. The number of local people who work on the farm [OWNER], in words the owners approve, with photos taken with consent. A map.
- **Why:** this is the page a bulk buyer, a bank or a government officer opens to check that the farm is real.

### How we grow: `/our-process/`

- **Title now:** "How we grow, mill and grind | HariBhari"
- **Title:** `How We Grow, Mill and Grind Rice and Turmeric | HariBhari`
- **Description:** `How we grow rice and turmeric on our farm, cut and dry the crop by hand, mill rice once, grind turmeric on stone and put a batch date on every pack.`
- **Main heading:** keep it.

### Contact: `/contact/`

- **Title now:** "Contact HariBhari | Customer Care for Orders & Delivery"
- **Title:** `Contact HariBhari: Phone, WhatsApp, Email and Farm Address`
- **Description:** `Call or WhatsApp HariBhari, or write to harileafagritech@gmail.com, about an order, a product or a bulk enquiry. Farm at Pinjal, Wada, Palghar. Office: Mumbai.` (159)
- **Main heading:** the page has two main headings. Keep one: "Contact HariBhari".
- **Also:** add the farm address with pincode, a map, a WhatsApp button that opens a chat, the hours when calls are answered, and a line for bulk buyers that links to the bulk orders page.

### Outside India: `/international/`

- **Title now:** "Buy Indian Heritage Rice & Stone-Ground Turmeric Abroad | HariBhari". It is 67 characters.
- **Title:** `Order from Outside India: Rice and Turmeric | HariBhari`
- **Description:** `HariBhari delivers in India today. If you live abroad or buy for a shop or importer, tell us what you need and we will write when we can ship to you.`
- **Also:** send importers and export houses to the export page on harileaf.org.

### Guides: `/learn/` and each guide

- **Title for the list page:** `Guides: Rice, Turmeric, Mango and Chikoo | HariBhari`
- **Description:** `Simple guides on how rice is milled, how turmeric is dried and ground, how mangoes and chikoo ripen, and how to cook and store what you buy from us.`
- **Main heading now:** "Learn". Change to: Guides on rice, turmeric and fruit

Every guide title is 68 to 79 characters today, so Google cuts each one off. Use these shorter titles. They leave out "| HariBhari" because Google shows the site name next to the result anyway.

| Guide | Title |
|---|---|
| `/learn/carbide-free-mangoes-hay-ripening/` | `Carbide-Free Mangoes: How Hay Ripening Works, How to Check` |
| `/learn/how-to-cook-unpolished-rice/` | `How to Cook Unpolished Rice: Soaking, Water and Timing` |
| `/learn/how-to-tell-if-turmeric-is-adulterated/` | `How to Check Purity of Turmeric Powder at Home: 6 Tests` |
| `/learn/polished-vs-unpolished-rice/` | `Polished vs Unpolished Rice: What Milling Removes` |
| `/learn/red-rice-vs-brown-rice-vs-white-rice/` | `Red Rice vs Brown Rice vs White Rice: The Difference` |
| `/learn/stone-ground-vs-machine-ground-spices/` | `Stone-Ground vs Machine-Ground Spices: What Changes` |
| `/learn/turmeric-curing-boiled-sun-dried/` | `How Turmeric Powder Is Made: Boiling, Drying, Grinding` |

### Recipes: `/recipes/` and each recipe

- **Title for the list page:** `Recipes with Our Rice, Turmeric and Fruit | HariBhari`
- **Description:** `Everyday recipes with our rice, turmeric and fruit: masoor khichdi, red rice pulao, haldi doodh and more, with soaking times and water ratios.`
- **Main heading now:** "Recipes". Change to: Recipes with our rice and turmeric
- The khichdi recipe title is 66 characters. Change it to `Masoor Khichdi with Karjat 3 Rice | HariBhari Recipes`.

### Policy pages

The titles are fine. On the terms page the title says "Terms of Sale" and the main heading says "Terms of Service". Use one name.

## Part 5: New pages to add

Addresses such as `/wholesale/`, `/export/`, `/our-farm/` and `/faq/` do not exist today. Words inside square brackets are blanks for the owners to fill.

### 5.1 Kesar mango: `/produce/kesar-mango/`

Put this page up by early February 2027. Searches for Kesar mango start rising in March and are highest in May.

- **Title:** `Kesar Mango Online: Mumbai, Pune and Surat | HariBhari`
- **Description:** `Kesar mangoes from our 350 trees in Wada, Palghar. Ripened in hay, no carbide. Home delivery in Mumbai, Pune and Surat. Booking opens [month].`
- **Main heading:** Kesar mango from Wada, Palghar
- **Opening lines:**
  > We have 350 Kesar mango trees at our farm in Pinjal, Wada. The trees are sprayed with Arka Mango Special, a micronutrient mix developed by ICAR-IIHR, Bengaluru. We pick the fruit by hand when it is mature and ripen it in hay for [OWNER: number] days. We do not use calcium carbide or any ripening chemical. A box of [OWNER: size] costs [OWNER: price]. We deliver in Mumbai, Pune and Surat within [OWNER: number] days of picking, and send boxes by courier to [OWNER: other cities].
- **Search words:** kesar mango online Mumbai, kesar mango price Mumbai, kesar mango online order, kesar mango price per kg, kesar mango box price, naturally ripened mangoes online, carbide free mangoes near me, mango home delivery Mumbai, kesar mango online Pune, kesar mango price Pune, kesar mango Surat.
- **Questions to answer on the page:** What is the price of a box? When does the season start and end? How many mangoes are in a box? How do I know the mangoes are not ripened with carbide? Which cities do you deliver to, and how long does it take? How do I store them? Are the mangoes organic, and what do you spray on the trees? Is this Gir Kesar? (Answer: No. Gir Kesar is Kesar mango from the Gir area of Gujarat. Ours is the Kesar variety grown in Wada, Palghar.)
- **Out of season:** keep the page open. Show "Season: [months]. Leave your number and we will message you when booking opens."
- **For bulk buyers:** one line, "Buying 100 kg or more? See bulk supply at harileaf.org."

### 5.2 Chikoo: `/produce/chikoo/`

- **Title:** `Fresh Chikoo (Sapota) from Wada, Palghar | HariBhari`
- **Description:** `Chikoo (sapota) from our 250 trees in Wada, Palghar. Picked by hand and sent within [x] days. Home delivery in Mumbai, Pune and Surat. Season: [months].`
- **Main heading:** Chikoo (sapota) from Wada, Palghar
- **Opening lines:**
  > We have more than 250 chikoo trees at our farm in Pinjal, Wada, in Palghar district. Chikoo is also written chiku, and it is called sapota in South India. Our trees are the [OWNER: variety] variety. We pick the fruit by hand when it is mature and send it firm, so it ripens at your home in [OWNER: number] days. A box of [OWNER: size] costs [OWNER: price].
- **Search words:** chikoo fruit online, chiku online order, chiku online price 1 kg, chikoo price, chikoo season, sapota fruit, chikoo near me.
- **Questions to answer:** What is the price per kg? Which months is chikoo in season? How do I ripen chikoo at home? How do I know it is ready to eat? Where do you deliver? Is this Dahanu Gholvad chikoo? (Answer: No. That name belongs to registered growers of the Dahanu and Gholvad area. Our orchard is in Wada taluka of the same district.)
- **Later:** fresh chikoo does not travel far. Dried chikoo slices or chikoo powder can be sent across India and sold to exporters. If the owners make these, each gets its own page.

### 5.2a Mango delivery: one page that lists every city, and a page for the main ones

Last season the owners sold Alphonso, Kesar, Paayri, Bitki, Badami and Rajapuri mangoes to buyers in Mumbai, Delhi, Bangalore, Chennai, Kolkata, Lucknow, Bhopal, Ahmedabad, Rajkot, Surat and Junagadh, among other cities. They deliver through their own partners in Mumbai, Pune and Surat, and send boxes by courier elsewhere. The site says "Mumbai only" today, so it turns away buyers the business already serves.

**The main page: `/mango-delivery/`**

- **Title:** `Order Mangoes Online: Delivery Across India | HariBhari`
- **Description:** `Alphonso, Kesar, Paayri and other mangoes sent to your home. Our own delivery in Mumbai, Pune and Surat, and by courier to Delhi, Bangalore and more.`
- **Main heading:** Mango delivery, city by city
- **Opening lines:**
  > Last season we sent mangoes to homes in [OWNER: number] cities. In Mumbai, Pune and Surat our own partners deliver the boxes. To other cities we send them by courier. The table shows each city, the mangoes we send there, the days it takes and the delivery charge.
- **Table to show:**

  | City | How it reaches you | Mangoes sent | Days after packing | Delivery charge |
  |---|---|---|---|---|
  | Mumbai, Thane, Navi Mumbai | Our partner delivers | [OWNER] | [OWNER] | [OWNER] |
  | Pune | Our partner delivers | [OWNER] | [OWNER] | [OWNER] |
  | Surat | Our partner delivers | [OWNER] | [OWNER] | [OWNER] |
  | Delhi | Courier | [OWNER] | [OWNER] | [OWNER] |
  | Bangalore, Mysore | Courier | [OWNER] | [OWNER] | [OWNER] |
  | Chennai | Courier | [OWNER] | [OWNER] | [OWNER] |
  | Kolkata | Courier | [OWNER] | [OWNER] | [OWNER] |
  | Ahmedabad, Rajkot, Junagadh | Courier | [OWNER] | [OWNER] | [OWNER] |
  | Lucknow, Bhopal | Courier | [OWNER] | [OWNER] | [OWNER] |

- **Search words:** buy mango online India, alphonso mango delivery all over India, ratnagiri mango online delivery, hapus mango online order, kesar mango box online, alphonso mango box online, mango online order.
- **The words "across India":** use them only if a box can be sent to any city a buyer names. If not, the title should say "Delivery to [number] Cities".

**A page for each main city**

A city gets its own page only where we really deliver and can state facts that belong to that city: the areas served, the days, the charge, a contact, and what buyers there said last season.

| Page | Title | Search words seen for that city |
|---|---|---|
| `/mango-delivery/mumbai/` | `Mango Home Delivery in Mumbai and Thane | HariBhari` | alphonso mango online Mumbai, kesar mango online Mumbai, mango home delivery Mumbai, pairi mango online Mumbai, rajapuri mango for pickle in Mumbai |
| `/mango-delivery/pune/` | `Mango Home Delivery in Pune: Hapus and Kesar | HariBhari` | alphonso mango online Pune, hapus mango online Pune, kesar mango online Pune, hapus mango home delivery Pune |
| `/mango-delivery/surat/` | `Mango Home Delivery in Surat | HariBhari` | alphonso mango online Surat, kesar mango Surat, mango home delivery Surat |
| `/mango-delivery/delhi/` | `Alphonso and Kesar Mango Delivery in Delhi | HariBhari` | alphonso mango online Delhi, kesar mango online Delhi, online mango delivery in Delhi |
| `/mango-delivery/bangalore/` | `Alphonso and Kesar Mango Delivery in Bangalore | HariBhari` | alphonso mango online Bangalore, ratnagiri alphonso mango Bangalore, kesar mango online Bangalore, badami mango online Bangalore |
| `/mango-delivery/chennai/` | `Alphonso Mango Delivery in Chennai | HariBhari` | alphonso mango online Chennai, mango online order Chennai |
| `/mango-delivery/kolkata/` | `Alphonso Mango Delivery in Kolkata | HariBhari` | alphonso mango online Kolkata, alphonso mango delivery Kolkata |
| `/mango-delivery/ahmedabad/` | `Alphonso and Kesar Mango Delivery in Ahmedabad | HariBhari` | alphonso mango online Ahmedabad, kesar mango online Ahmedabad |

Lucknow, Bhopal, Rajkot and Junagadh showed few or no search suggestions of this kind. Keep them as rows in the table on the main page. They do not need pages of their own.

Rules for the city pages:

- Build the three partner cities first, then the others one at a time as each has something of its own to say.
- Do not copy one city's text to another and change the name.
- **Last season's buyers are the best material.** Ask each for a review and for the name of their city. A page that says "23 boxes sent to Bangalore in May 2026" with three buyers' words is proof no competitor can copy. Use the real numbers. [OWNER: boxes sent to each city]
- **The Alphonso name** appears in nearly every search in these cities. It needs a registered-user number (see 3.3). Settle this before the Alphonso titles go live. Until then the Delhi, Bangalore and Ahmedabad pages can lead with Kesar.
- **Surat, Ahmedabad, Rajkot and Junagadh** are in Gujarat, where Kesar is the main local mango, so expect more competing sellers there for Kesar. This was not checked in search results.
- Chikoo bruises easily. Say plainly on each page whether chikoo is sent to that city.

### 5.2b A page for each mango variety

All six were sold last season, so each can have its own product page, open all year.

| Page | Title | Search words |
|---|---|---|
| `/produce/kesar-mango/` | See 5.1 | See 5.1 |
| `/produce/alphonso-mango/` | `Alphonso (Hapus) Mango Online, Ratnagiri | HariBhari` | alphonso mango online, hapus mango online order, ratnagiri hapus mango price, alphonso mango box online |
| `/produce/pairi-mango/` | `Pairi (Paayri) Mango Online, for Aamras | HariBhari` | pairi mango online, buy pairi mango online, pairi mango price, payri mango rate |
| `/produce/rajapuri-mango/` | `Rajapuri Raw Mango for Pickle, Buy Online | HariBhari` | rajapuri mango for pickle, rajapuri raw mango online, rajapuri mango online Mumbai |
| `/produce/badami-mango/` | `Badami Mango Online | HariBhari` | badami mango online, badami mango online Bangalore |
| `/produce/bitki-mango/` | `Bitki Mango from Ratnagiri | HariBhari` | No suggestions found. Describe the fruit in the owners' own words |

- People spell Paayri in several ways: pairi, payri, payari. Use "Pairi (Paayri)" in the title and give the other spellings once in the text.
- The Rajapuri title assumes it is sold raw for pickles. Change it if it is sold ripe.
- Where the same variety comes from two places (Ratnagiri and Wada), say on the page which boxes are which.
- Each page names the grower or village for fruit that is not from our farm.

### 5.2c What to say about how our mangoes are grown

The owners spray the mango trees at the farm with Arka Mango Special. It is a mix of micronutrients for mango (zinc, boron, manganese, iron and copper) developed by the ICAR Indian Institute of Horticultural Research in Bengaluru. It is a plant nutrient. It is not an organic manure and not a pesticide.

This is worth saying. Few sellers tell buyers what goes on their trees, and it comes from a government research institute. It also has to be said correctly.

| Do | Do not |
|---|---|
| State it as a fact and name the maker: "We spray our mango trees with Arka Mango Special, a micronutrient mix developed by ICAR-IIHR, Bengaluru" | Call the mangoes organic, natural or chemical-free |
| Say what it is: nutrients the tree needs in small amounts | Copy "grown without synthetic fertilisers" from the rice pages onto a mango page |
| If a benefit is mentioned, say whose statement it is: "The institute developed it to correct shortages of these nutrients in mango trees" | Promise a result for our own fruit, such as "sweeter" or "keeps longer" |
| Keep the purchase bills and the spray dates as the evidence note | Use the word "patented" unless there is a document. No source for it was found |
| Say it only for fruit from our own orchard | Let it be read as true of mangoes bought from other growers |

- **One guide to write:** "What We Spray on Our Mango Trees, and Why". List everything used on the orchard through the year, with dates. [OWNER: full list]
- **One question for the mango pages:** "Are your mangoes organic?" Answer: "No, they are not certified organic. Here is everything we use on the trees: [list]. The fruit is ripened in hay, without carbide."
- **Where it helps most:** trust with buyers, a clear answer for bulk and export buyers who ask about inputs, and a story for LinkedIn and for agriculture officers, since the farm uses an ICAR technology. Few home buyers search for the product by name, so it will not bring search visits by itself.

### 5.3 Raw groundnut: `/oils-oilseeds/raw-groundnut/`

This sits in the new category "Edible Oils and Oilseeds", next to groundnut oil. The full category list is in `reports/HariBhari product pages guide for Nishit.md`.

- **Title:** `Raw Groundnut (Peanuts), Girnar 4 Variety | HariBhari`
- **Description:** `Raw groundnut of the Girnar 4 variety from our farm in Wada, Palghar. Not roasted, not salted. Small lot of 200 kg. [₹ price] for 1 kg.`
- **Main heading:** Raw groundnut (peanuts), Girnar 4 variety
- **Opening lines:**
  > This is raw groundnut of the Girnar 4 variety, grown at our farm in Wada, Palghar and harvested in [OWNER: month and year]. Girnar 4 was bred by ICAR's groundnut research centre at Junagadh as a high-oleic variety. We have 200 kg this season. It is sold [OWNER: in the shell or shelled], not roasted and not salted. In Marathi it is called shengdana.
- **Search words:** raw groundnut online, raw groundnut price per kg, raw peanuts 1 kg price, raw groundnut with shell, shengdana price 1 kg, girnar 4 groundnut, high oleic groundnut.
- **Questions to answer:** What is the price per kg? Is it in the shell? Is it roasted? What is Girnar 4? How do I store raw groundnut? How do I roast or boil it at home?
- **Two cautions:** sell it as food, not as seed, because selling seed needs a seed licence. Do not write "heart-healthy" or any other health promise.

### 5.4 Bulk orders: `/wholesale/`

Trade buyers are served on the company site, harileaf.org, where the full bulk supply page lives. The shop needs only a short page that sends them there. It also takes orders from shops, hotels and caterers who want HariBhari packs in larger numbers.

- **Title:** `Bulk Orders of HariBhari Rice and Turmeric | HariBhari`
- **Description:** `Shops, hotels and caterers can order HariBhari rice and turmeric in larger numbers. For farm lots of mango, chikoo and rice, see harileaf.org.`
- **Main heading:** Bulk orders
- **Opening lines:**
  > Shops, hotels and caterers can order our packed rice and turmeric in larger numbers. Tell us the product, the pack size and the quantity, and we will send a price. Traders, processors and exporters who need farm lots of Kesar mango, chikoo, rice or groundnut should use the bulk supply page of our company, Harileaf Agri Tech LLP, at harileaf.org.
- **Enquiry form fields:** name, business, phone, product, pack size, quantity, city.
- **Do not copy** the bulk supply table from harileaf.org onto this page. Link to it.

### 5.5 Supply for exporters

The exporters page and the page for each export product are on harileaf.org. They are set out in `reports/HariLeaf company website SEO points.md`, Part 3. The shop's "Outside India" page should send importers and export houses there.

### 5.6 Questions and answers: `/faq/`

- **Title:** `Questions and Answers: Delivery, Price, Farm | HariBhari`
- **Description:** `Answers on delivery, cash on delivery, prices, pack sizes, how our rice is milled, whether we are certified organic, and how to buy in bulk.`
- **Questions, in the customer's words:** Where do you deliver? Is cash on delivery available? What is the smallest order? Is your rice organic? Where is the farm? Can I visit the farm? How do I buy in bulk? When is mango season? How do I return a damaged pack?

### 5.7 Certificates and lab reports: `/certificates/`

One page that lists every certificate and lab report with its number, date and a copy to download. Title: `Certificates and Lab Reports | HariBhari`. Add it when the first certificate or report is ready. Link to it from every product page.

### 5.8 New guides and recipes

Each one answers a question that people type into Google. Each one links to the product page.

| Kind | Title | Links to |
|---|---|---|
| Guide | What Is Karjat 3 Rice? Grain, Taste and How to Cook It | Karjat 3 |
| Guide | Kolam Rice vs Indrayani Rice vs Sona Masoori | Kolam |
| Guide | Kesar Mango Season in Maharashtra: When It Starts and Ends | Kesar mango |
| Guide | How to Ripen Chikoo at Home and Tell When It Is Ready | Chikoo |
| Guide | Chikoo, Chiku and Sapota: One Fruit, Three Names | Chikoo |
| Guide | Raw Groundnut: How to Store, Roast and Boil It at Home | Groundnut |
| Guide | What Is Girnar 4 Groundnut? | Groundnut |
| Recipe | Chikoo Milkshake | Chikoo |
| Recipe | Aamras with Kesar Mango | Kesar mango |
| Recipe | Shengdana Chutney | Groundnut |
| Recipe | Shengdana Chikki | Groundnut |

Add a page in the same way for each new crop the farm sells later, such as vaal, watermelon and muskmelon.

## Part 6: Search words by crop

These come from Google's own suggestions in India on 30 November 2026 and from the searches checked for the earlier report. They show what people type. They do not show how many people type each one, because that needs a paid tool.

### 6.1 Home buyers

| Crop | Words to use | Page |
|---|---|---|
| Karjat 3 rice | karjat 3 rice, karjat 3 rice price, karjat rice, karjat 3 rice variety, karjat rice online | Karjat 3 page, one guide |
| Kolam rice | kolam rice 1 kg price, kolam rice 5 kg, kolam rice online, kolam rice price in Mumbai, unpolished kolam rice, kolam tandul price | Kolam page |
| Red rice | red rice price, red rice price in Mumbai, unpolished red rice, Konkan red rice, red rice vs brown rice, red rice recipe, lal tandul | Red rice page, one guide, one recipe |
| All rice | unpolished rice online, unpolished rice price, unpolished rice vs polished rice, single polished rice | Rice page, guides |
| Turmeric | stone ground turmeric powder, whole turmeric, turmeric fingers price, halad powder 1 kg price | Turmeric pages |
| Kesar mango | kesar mango online Mumbai, kesar mango price Mumbai, kesar mango online Pune, kesar mango price Pune, kesar mango Surat, kesar mango online order, kesar mango price per kg, naturally ripened mangoes online, carbide free mangoes near me | Kesar mango page, the city delivery pages, one guide |
| Other mangoes | alphonso mango online, hapus mango online order, ratnagiri mango online delivery, pairi mango online, rajapuri mango for pickle, badami mango online, buy mango online India, alphonso mango delivery all over India | The variety pages and the mango delivery pages |
| Chikoo | chikoo fruit online, chiku online order, chiku online price 1 kg, chikoo season, chikoo price, sapota fruit, chikoo milkshake | Chikoo page, guides, one recipe |
| Groundnut | raw groundnut online, raw groundnut price per kg, raw peanuts 1 kg price, raw groundnut with shell, shengdana price 1 kg, girnar 4 groundnut | Groundnut page, guides, recipes |
| Brand | HariBhari, haribhari rice, HariBhari Wada, HariLeaf Farms | Home page, About page |

### 6.2 Bulk buyers

| Crop | Words to use | Page |
|---|---|---|
| Kesar mango | kesar mango wholesale price, kesar mango wholesalers in Mumbai, kesar mango wholesale suppliers, kesar mango wholesale price per kg | Bulk supply page on harileaf.org |
| Chikoo | chikoo wholesale price, chikoo wholesale market | Bulk supply page on harileaf.org |
| Rice | rice wholesale price, kolam rice wholesale price, kolam rice 30 kg price, unpolished rice 25 kg price | Bulk supply page on harileaf.org |
| Groundnut | raw groundnut wholesale price, groundnut wholesale price per kg | Bulk supply page on harileaf.org |
| Hotels and shops | fruit supplier in Mumbai, horeca suppliers Mumbai | Bulk supply page on harileaf.org |

### 6.3 Exporters

| Crop | Words to use | Page |
|---|---|---|
| Kesar mango | kesar mango export quality, kesar mango export price, kesar mango export from India, mango exporters in Mumbai | Export pages on harileaf.org |
| Chikoo | sapota export from India, sapota export | Export pages on harileaf.org |
| Rice | red rice exporters in India, kolam rice exporters in India | Export pages on harileaf.org |

### 6.4 Words to leave alone

| Words | Why |
|---|---|
| kolam rice price, turmeric powder price, groundnut price per kg (with no other word) | Big shopping sites and directories hold the first places. Aim for the longer phrases above |
| Anything with "organic" | We may not use the word without a certificate |
| "good for diabetes", "benefits", "for weight loss" | Health promises are not allowed |
| groundnut oil, kesar mango plant, kesar mango pulp | We do not sell these |
| wada kolam rice (as a page title or product name) | See 3.3 |

## Part 7: Product facts that search engines read

Each page carries a hidden block of facts for search engines, called structured data. The site already has it on products, guides and recipes. These are the changes.

1. **One company block, not two.** See 1.5. Add the farm address, the phone and the social page links.
2. **New product pages** (Kesar mango, chikoo, groundnut) get the same product block as rice: name, photo, price, stock, pack size, brand HariBhari.
3. **Delivery area for fruit.** The product block for each fruit should list the places it is really delivered to: Mumbai, Pune and Surat, and any city reached by courier. The rice block says all of India, and fruit must not copy that unless it is true.
4. **Reviews.** When a product has customer reviews, add the average rating and the count to its block, so Google can show stars.
5. **Addresses.** Every address inside these blocks should use the final style chosen in 1.4.
6. **Sold out.** When a lot is sold out, the block should say "out of stock". It should not disappear.
7. **`llms.txt`.** Keep it. Add the new products. Remove the line about the PGS-India certificate until the certificate number is on the turmeric page.

## Part 8: Order of work

### Owners decide first

1. Where the turmeric is grown: Wada or Gujarat. Partly answered by the owner on 2 December 2026: Salem variety turmeric has been grown on the Gujarat farm near Junagadh, and the crop is expected in February 2027. Still open: which variety and which farm the turmeric on sale today comes from, the expected quantity, and the forms it will be sold in (fingers, powder).
2. The right word for the rice: "unpolished" or "single polished".
3. Whether any product is bought from other farmers, and which.
4. For each fruit: which cities get our own delivery (Mumbai, Pune, Surat), which get courier (last season Delhi, Bangalore, Chennai, Kolkata, Lucknow, Bhopal, Ahmedabad, Rajkot and Junagadh), how many days each takes, the delivery charge, and how many boxes went to each city last season.
5. For Kesar mango, chikoo and groundnut: season months, box or pack sizes, prices, expected quantity in kg.
6. The farm address with pincode, year farming began, number of local workers. (Land is confirmed: 60 acres on a registered 10-year lease, 45 acres cultivable.)
7. Whether the page text may mention the name "Wada Kolam" once (see 3.3).

### Nishit, in this order

1. Redirects: harileaf.org shop pages and `www` (1.1 and 1.3). haribhari.org stays as it is (owner's decision, 2 December 2026).
2. One address style and one sitemap entry per page (1.4).
3. One company block, footer details, missing photo descriptions (1.5, 1.7, 1.8).
4. Remove the icon font (1.9).
5. Add the verification records and the Google Analytics tag (Part 2).
6. New titles, descriptions and headings on the present pages (Part 4).
7. Kesar mango page and the short bulk orders page by late January 2027. The full bulk supply page is on harileaf.org.
8. Chikoo, groundnut and questions pages. The mango delivery page and the first three city pages (5.2a). A page for each mango variety (5.2b). The exporter pages are on harileaf.org.
9. New guides and recipes, two a month.

### Owners, alongside

1. One company Google account, with both partners as owners. Then Google Search Console and Bing Webmaster Tools in the first week.
2. Google Business Profile, with the signboard and photos.
3. Instagram, Facebook, YouTube, WhatsApp Business and LinkedIn pages with the same name and profile line.
4. Google Merchant Center once the redirects are done.
5. Free listings on the trade sites.
6. Check that the HariBhari name is registered as a trademark for food products. This was not checked while preparing this file.

### Check once a month

| Where | What to look at |
|---|---|
| Google Search Console | Clicks and views for "HariBhari" and for each product name. Number of pages Google has read. Any page marked as a duplicate |
| Bing Webmaster Tools | The same, and the report on mentions in AI answers |
| Google Business Profile | Calls, messages, direction requests, new reviews |
| Google Analytics | Orders, and which page each buyer came in on |
| Phone and WhatsApp | Number of bulk enquiries, written down by crop |

### What to expect

A first-three place on Google is realistic for the brand name and for narrow searches such as "Karjat 3 rice", once the fixes in Part 1 are done and reviews start coming in. It is not realistic for wide searches such as "kolam rice price" or "turmeric powder", where large shopping sites hold the top places. AI assistants have no fixed ranking. The aim there is to be named as a source, and that comes from clear facts on the page that match what other sites say about the farm.

## What was not checked

- Where haribhari.com ranks today on Google and Bing for any search word.
- Page speed scores. Only the size of the icon font was measured.
- Google's exact rule for listing a farm that has no shop.
- How many people search each phrase.
- Whether the handle `haribhari` is free on each social platform.

## Sources for the outside facts

- Girnar 4 groundnut, bred as a high-oleic variety by the ICAR Directorate of Groundnut Research, Junagadh, with ICRISAT: [ICAR](https://icar.org.in/node/11912), [CGIAR](https://www.cgiar.org/news-events/news/first-high-oleic-groundnut-cultivars-commercialized-in-india)
- Dahanu Gholvad chikoo, GI registered in 2016, held by a growers' association with registered users: [Palghar district](https://palghar.gov.in/?p=31348), [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=1720028)
- Search suggestions: Google's suggestion service for India, read on 30 November 2026.
- Everything about haribhari.com and harileaf.org: read from the live pages on 30 November 2026.
