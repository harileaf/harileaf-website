# Trust on both websites: GST number, company name, backlinks, and what to do next

Written on 3 December 2026 for Ankur and Nishit.

Ankur asked four things on 3 December 2026:

1. Show the GST number on both websites.
2. Does haribhari.com say that HariBhari is our brand and that the company is Harileaf Agri Tech LLP?
3. Do we have proper backlinks for both websites?
4. What else can we do so that visitors trust the business more?

Short answers:

1. **Done on both sites** (live). On haribhari.com it came with pull request 16, merged on Ankur's yes on 3 December 2026. Before that the shop showed the number on one page.
2. **Partly, before today.** The legal name was on each product page and on the Grievance Officer page. No page said in plain words "HariBhari is a brand of Harileaf Agri Tech LLP". Pull request 16, now live, puts that sentence in the footer of every page, and names the company in the first answer on the home page.
3. **No.** The two sites link to each other. No other real website links to either of them yet. Part 3 says how this was checked and what to do.
4. Part 4 has 13 points, in order of value.

## 1. The GST number on both websites

The number is `27AATFH0091H1Z5`. Ankur gave it on 3 December 2026 and said it may be public.

Three checks on the number itself:

- It has the pattern of a GSTIN, and its last character fits the first 14. So no character is mistyped.
- It starts with 27, the code of Maharashtra.
- The shop's Grievance Officer page already showed the same number. Somebody entered it there in Admin, Settings, before today.

Not checked: the GST portal itself. It asks a visitor to solve a picture test, which a program must not do. Ankur or the chartered accountant can look it up at gst.gov.in under "Search Taxpayer".

### harileaf.org: live

Commit `5b12bf0` on `main`.

| Where | What a visitor sees |
|---|---|
| Footer of every page | © 2026 Harileaf Agri Tech LLP. GSTIN 27AATFH0091H1Z5 |
| Registrations page | A new first part, "Registrations we hold": the registered name, the GST number, and the line "You can check the GST number on the Government of India GST portal, gst.gov.in, under Search Taxpayer" |
| About page | The GST number in the table "Who we are" |
| For search engines | The company details on every page carry the number |

The number is written once, in `src/lib/facts.ts`. A new test, `tests/gstin.test.ts`, checks the pattern and the check character, and that the gate board carries the same number.

Live check after the publish: 12 pages at 1366, 390 and 320 px (36 loads, 375 images). Every page opened with its styles, every image loaded, no page scrolls sideways, and the footer of all 36 loads reads "GSTIN 27AATFH0091H1Z5" on one line.

### haribhari.com: live

Pull request 16 (`https://github.com/harileaf/haribhari/pull/16`), merged on Ankur's yes on 3 December 2026, merge commit `fcd22a6`.

What a visitor sees:

| Where | Before | Now |
|---|---|---|
| Footer of every page | A small line "Cultivated with HariLeaf Agritech" | "HariBhari is a brand of Harileaf Agri Tech LLP." The name is a link to harileaf.org. Then "GSTIN 27AATFH0091H1Z5. Seller details". "Seller details" is a link to the Grievance Officer page |
| Copyright line | © 2026 HariBhari. Grown and packed by HariLeaf Farms, Wada, Palghar. | © 2026 Harileaf Agri Tech LLP. |
| About page, last line of "How we look after the soil" | "The farm is run with HariLeaf Agritech, our farming and field-technology work." | "HariBhari is a brand of Harileaf Agri Tech LLP, the company that runs the farm. GSTIN 27AATFH0091H1Z5." with a link to harileaf.org |
| Home page, first question "What is HariBhari?" | "HariBhari is the shop of HariLeaf Farms in Wada, Palghar, Maharashtra." | "HariBhari, a brand of Harileaf Agri Tech LLP, is the shop of HariLeaf Farms in Wada, Palghar, Maharashtra." The rest of the answer is the same |
| For search engines | Name HariBhari only | Also the legal name and the GST number |

No product, price, cart or checkout code is touched. Unit tests (371), the type check, the build and the three checks on GitHub passed before the merge.

Live check after the publish, in a clean browser: 18 pages from the menus and the footer, the cart and two product pages, at 1366, 390 and 320 px (60 loads, 438 images). Every page opened with its styles, every image loaded, no page scrolls sideways, and all 60 loads show the new footer with the company name and the GST number each on one line. The new answer on the home page was opened and read.

Nishit: the footer takes the two values from a new file, `src/lib/seller.ts`. The Grievance Officer page and the invoices still take them from Admin, Settings. If the GST registration ever changes, change both places.

## 2. Where haribhari.com names the company

Read on the live shop on 3 December 2026.

| Page | What it says about the company |
|---|---|
| Each product page | "Packed & marketed by Harileaf Agri Tech LLP", the office address, the FSSAI application number and the customer care phone and email |
| Grievance Officer page | Legal name, trade name, address, GSTIN, FSSAI application number, customer care, the Grievance Officer |
| Terms of Service | "HariBhari is our brand", and that the registered name is listed on the Grievance Officer page |
| Invoice | Legal name, GSTIN |
| Home, About, Contact, footer | "HariLeaf Farms" and "HariLeaf Agritech". The legal name is not there |

So the law's list was already met on the Grievance Officer page, but a visitor had to open that page to find the company. India's e-commerce rules ask a shop to show its legal name, its address, its website details, and the contact details of customer care and of the grievance officer, in a way that is easy to find. The new footer line makes this plain on every page.

Three points to look at in the shop's Admin, Settings. Each is Ankur's to decide:

1. **Trade name.** The Grievance Officer page shows "Trade name: HariLeaf". On a shop called HariBhari that can puzzle a visitor. If the GST certificate gives the trade name as HariLeaf, leave it. The new footer line explains how the names fit.
2. **Spelling of the Grievance Officer's surname.** The shop writes it with "-er". A public company data site writes it with "-ar". Use the spelling of the official record.
3. **Three names for one business.** The shop uses "HariBhari" (the brand), "HariLeaf Farms" (37 places in 24 files, as the grower) and "HariLeaf Agritech". Only "Harileaf Agri Tech LLP" is the registered name. "HariLeaf Farms" is fine as the name of the farm, but it should not stand where a visitor expects the seller. No change was made to it.

## 3. Backlinks

A backlink is a link on another website that leads to ours. Search engines read a link from a known, real website as a sign that our site is real too.

### What we have today

| Link | State |
|---|---|
| harileaf.org to haribhari.com | Yes: the "Shop" button in the header and "Shop at haribhari.com" in the footer |
| haribhari.com to harileaf.org | Yes: one link in the footer of every page and one on the About page |
| harileaf.org to Instagram | Yes, to the HariLeaf account. Whether the Instagram profile links back was not checked: Instagram asks for a login |
| haribhari.com to any social page | No. The shop's list of social links is empty |
| Any other real website to either site | None found |

How this was checked:

1. **Search Console, 2 December 2026** (`Search Console and Bing prompts for the Chrome agent.md`). Google listed one outside site that links to harileaf.org: `topranknow.it.com`. It is a site that sells links. Google ignores such links. Do nothing, and do not use the "Disavow" tool.
2. **Web search, 3 December 2026**, for the exact words "haribhari.com", "harileaf.org" and "Harileaf Agri Tech LLP". No page of another website names either site. One company data site lists the LLP from the public company register. It has no link to our sites.

Not checked: the full "Links" report in Search Console. Only a person signed in to the company Google account can open it. The prompt at the end of this part reads it.

This is normal for sites this new. harileaf.org went live in its present form on 2 December 2026.

### What to do, in this order

Each step gives one link from a place we own or a place that lists real businesses. `HariLeaf SEO leads and funding plan.md` has the full table, "Profiles and listings to set up".

| Step | Links to | Who | State |
|---|---|---|---|
| 1. Google Business Profile, name HariBhari | haribhari.com | Ankur | Waits for the gate board and the video |
| 2. Instagram profile: put the website in the profile. Open a Facebook page and a YouTube channel under the same name | haribhari.com | Ankur | Open |
| 3. LinkedIn company page for Harileaf Agri Tech LLP | harileaf.org | Ankur | Open |
| 4. Bing Places (it can copy the Google profile) | haribhari.com | Nishit | After step 1 |
| 5. Free listings: IndiaMART, TradeIndia, Justdial, ExportersIndia | harileaf.org | Ankur | Open. The plan's date was 10 January |
| 6. APEDA AgriExchange sell lead | harileaf.org | Ankur | Open |
| 7. Ankur's own sites and profiles: one honest line, such as "I also run a farm, Harileaf Agri Tech LLP", with the link | harileaf.org | Ankur | Open |
| 8. Real mentions: the local paper, a farm news site, the Krishi Vigyan Kendra, a customer or a cook who writes about the rice | either | Ankur | Open. Send them the fact sheet and two photos |

Then put the social pages into both sites: the shop's footer has a place for them (`socialLinks` in `src/content/site-settings.json`), and it is empty today.

Do not buy links, swap links, or pay for a "500 directories" pack. Google's spam rules name the buying and selling of links for ranking as link spam, and a site that does it can lose its place in the results.

Use the same name, address and phone in every profile and listing, as on the websites, the invoice and the pack. Search engines compare them.

### Prompt for the Chrome agent: read the Links report

Before pasting: open `https://search.google.com/search-console` and check that the company Google account is signed in.

```
You are working in my Chrome. I am signed in to Google with our company account. Open Google Search Console (search.google.com/search-console). Do this for two properties, one after the other: harileaf.org and haribhari.com.

For each property: open "Links" in the left menu. Read and report, as plain text:
1. The number of external links.
2. "Top linking sites": every site and its count (open "More" to see the full list).
3. "Top linked pages" under External links: the first 10 pages and their counts.
4. "Top linking text": the first 10 entries.
5. The number of internal links.

Only read. Do not click Export, Disavow, Remove or any button that changes something. If a page asks me to sign in or to verify, stop and tell me.
```

## 4. More trust: what to do next

A visitor trusts a food shop when the claims on the page can be checked somewhere else. The GST number is the first such fact. These are the next ones, in order of value.

### What only the owners can supply

| No. | What | Why it builds trust | What is needed |
|---|---|---|---|
| 1 | **The curcumin test report for turmeric** | Both turmeric pages carry the words "Curcumin lab-tested", and the home page says that lab reports are published on the product page. Today no product page shows a report, a lab name or a result (11 product pages read). A buyer who looks for the report finds none. Ankur said on 2 December 2026 that the reports will be uploaded soon | The report from the lab, entered for the batch in the shop's admin pages. If there is no report yet, take the words off the two pages until it comes. The words are product text from the admin pages, not from the code. Ankur decides |
| 2 | **FSSAI licence number**, when it is issued | It is the first thing a careful buyer of food looks for. Today the shop shows an application number | Enter it in Admin, Settings. Tell Nishit, who adds it to harileaf.org's Registrations page. Print it on the pack |
| 3 | **Google Business Profile with reviews** | A map entry with photos and reviews shows a real place. The shop can then ask each buyer for a Google review: Admin, Settings has a field for the review link | The gate board, then the video (`Google Business Profile and Search Console setup.md`) |
| 4 | **First reviews on product pages** | No product page shows a review yet (11 pages read). A few honest ones change that | Ask the first buyers. Never write a review ourselves and never pay for one |
| 5 | **The people** | Investors look for named partners. A buyer likes to see who grows and packs the food | Names, roles and a photo of the partners for harileaf.org's About and Investors pages. Ankur decides: it makes names public |
| 6 | **Email on our own domain** | An address such as `orders@haribhari.com` reads as a company. A Gmail address reads as one person | `Email addresses and enquiry forms.md` has the steps |
| 7 | **Company registration number (LLPIN) and date** | It is public on the company register, and an investor checks it there. On our Registrations page it saves the search | Ankur gives the number. Also the Udyam number, once registered |
| 8 | **Trade mark for HariBhari** | The mark "TM" after filing, and "R" after registration, tell a buyer the name is ours | Legal matter for Ankur's decision. It is still open |

### What can be changed on the sites when Ankur says yes

| No. | What | Site |
|---|---|---|
| 9 | Links to the social pages in the footer, once they exist | Shop |
| 10 | The FSSAI application number on harileaf.org's Registrations page, as the shop shows it | harileaf.org |
| 11 | Photos of the pack with its label, the packing table and a packed order. A short farm video on the About page | Both |
| 12 | A part "Visit the farm": where it is and how to ask for a visit. A farm that can be visited is trusted | harileaf.org |
| 13 | The delivery time next to "Add to cart". The Shipping Policy gives it: dispatch within 2 business days, then usually 3 to 7 business days. The product page already shows free delivery, cash on delivery and the refund rule there, but not the days | Shop |

### What not to do

- No badge or seal without the paper behind it: no "certified", no "100% secure", no "organic" before the certificate.
- No photo that is not ours.
- No bought reviews and no bought links.

### One thing to check with the chartered accountant

A public company data site shows the LLP's main activity under code 28, "Manufacture of machinery and equipment". An investor who looks up the company will read that. Ask the chartered accountant whether the activity on the company register covers farming and the sale of food, and whether it should be changed. This is a legal matter for Ankur's decision. The data site gives its own date as 20 July 2026 and is not the official register, so check the register first.

## Check before sending

- Open placeholders: none.
- Waiting for Ankur: nothing for the code. Pull request 16 of the shop is merged and live.
- Assumptions: "proper backlinks" is read as links from real websites of other people or of known services.
- Facts to verify: whether a curcumin test report exists for the turmeric on sale. The number on the GST portal. The spelling of the Grievance Officer's surname. The trade name on the GST certificate. The activity code on the company register.
- Not checked: the full Links report in Search Console, and whether the Instagram profile links to our site.
- Money, legal and tax points for Ankur's decision: the trade mark (legal), the activity code on the company register (legal), names and photos of the partners on the sites (his decision).
- Attachments: none.

## Sources

- TaxGuru: [Consumer Protection (E-Commerce) Rules, 2020 (text)](https://taxguru.in/wp-content/uploads/2020/07/Consumer-Protection-E-Commerce-Rules-2020.pdf)
- Khaitan & Co: [Stricter regulations on e-commerce, the Consumer Protection (E-Commerce) Rules, 2020](https://khaitanco.com/sites/default/files/2020-08/Stricter%20Regulations%20on%20E-Commerce%20%E2%80%93%20The%20Consumer%20Protection%20(E-Commerce)%20Rules,%202020.pdf)
- Google Search Central: [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- Google Search Central: [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies)
- QorpIQ, a company data site, qorpiq.com: search there for the company name. The link is not given here, because its address holds the company registration number.
