# HariLeaf company website SEO points for Nishit

Checked against the live pages of harileaf.org on 30 November 2026.

This file is about harileaf.org, the company website of Harileaf Agri Tech LLP. The shop, haribhari.com, has its own file: `reports/HariBhari SEO optimization points.md`. Do the shop first and this site second.

No website code was changed while preparing this file.

## Part 1: The job of each website

Two websites help only if each one has its own job. If both carry the same pages, Google has to choose one and the other is wasted.

| Subject | Lives on | The other site |
|---|---|---|
| Buying packs for the home: rice, dals, spices, oil, fruit | haribhari.com | harileaf.org links to it |
| Guides and recipes | haribhari.com | harileaf.org links to it |
| The company: who we are, the legal name, registrations | harileaf.org | haribhari.com links to it from the footer |
| The farm: where it is, how big, who works there | harileaf.org, with a short version on haribhari.com's "Our farm" page | Each links to the other |
| Bulk supply to traders, mandis, processors and large buyers | harileaf.org | haribhari.com has one short page that sends trade buyers here |
| Supply for exporters and buyers outside India | harileaf.org | haribhari.com's "Outside India" page sends importers here |
| Work and wages in the village, for government and banks | harileaf.org | Not on the shop |
| Press and company facts | harileaf.org | Not on the shop |

Why trade and export sit on the company site: a buyer who places a bulk or export order deals with Harileaf Agri Tech LLP. That is the name on the invoice, the FSSAI licence and any export registration. The buyer will search that name, and should land on a site that talks to them.

This changes one earlier suggestion. The shop file used to place the wholesale and exporter pages on haribhari.com. They now belong here, and the shop file has been updated to match.

## Part 2: Fix these first

| No. | Problem found on 30 November 2026 | What to do |
|---|---|---|
| 1 | The whole shop is still open on harileaf.org: `/shop/`, `/rice/` and its three products, `/spices/` and its two products, `/turmeric/`, `/produce/`, `/our-process/`, `/learn/` and seven guides, `/recipes/` and three recipes, `/international/`, `/cart`. Each page names itself as the original | Forward each one to the same address on haribhari.com with a permanent redirect (301). Remove them from the sitemap. Details are in the shop file, point 1.1 |
| 2 | Cloudflare refuses several AI crawlers on this site, and adds its own block to `robots.txt` | Follow `reports/Cloudflare and robots settings for both sites.md` |
| 3 | Two "farm profile" pages describe things that do not exist: `/farms/sonoma-smart-vineyard/` (wine grapes in Wada, "72% water saving") and `/farms/the-highland-vertical/` (a vertical farm in Oslo) | Delete both and forward `/farms/…` to the new "Our farm" page |
| 4 | The home, About, Technology and Solutions pages describe a technology company: "IoT soil sensors", "Deploying across 10+ farms", "LeafSense AI Vision", "Live Precision 99.4%", "reducing water consumption by 90%" | Rewrite the site around the real farm and what it supplies (Part 3). Keep technology only as one true page, or remove it |
| 5 | `llms.txt` says the shop is at harileaf.org, that turmeric is PGS-India certified and that lab reports are on product pages | Rewrite it as a short company description that points to haribhari.com for the shop. Remove the certificate and lab claims until they are shown |
| 6 | Titles are 60 to 81 characters, so Google cuts most of them off | Use the titles in Part 3 |
| 7 | The Contact page has two main headings and speaks to investors | One heading, for buyers (Part 3) |
| 8 | The footer's LinkedIn and Twitter icons open those networks' home pages, not a HariLeaf page | Link real company pages, or remove the icons |
| 9 | The `/produce/` page lists "18 varieties" and names "Alphonso" and "Kesar Gir" mangoes | The page goes away with the shop redirect. Do not carry those words to the new pages |
| 10 | No visitor counting and no Google or Bing verification in the page code | Add both. Steps are in the shop file, Part 2 |
| 11 | The 4 MB icon font loads on every page | Replace the icons with small SVG pictures |

## Part 3: Pages for the company site

Titles are within 60 characters and descriptions within 155. Words inside square brackets marked OWNER are blanks for the owners.

One wording rule runs through every page. Write "supplier" and "we supply exporters". Do not write "exporter" or "we export" until the LLP holds its own import-export code and the APEDA or Spices Board registration for that product.

### Home: `/`

- **Title now:** "HariLeaf Agritech | Precision Agriculture Technology — India"
- **Title:** `HariLeaf | Farm and Food Supplier in Wada, Palghar, India`
- **Description:** `Harileaf Agri Tech LLP grows rice, turmeric, Kesar mango and chikoo at Pinjal, Wada, Palghar. Bulk supply in India and for exporters. Shop: haribhari.com`
- **Main heading now:** "Open-field farming reimagined."
- **Main heading:** Farm produce from Wada, Palghar, for bulk buyers and exporters
- **Opening lines:**
  > Harileaf Agri Tech LLP runs a farm at Pinjal village, Wada taluka, Palghar district, Maharashtra. We grow rice, turmeric, groundnut, Kesar mango and chikoo, and we supply them in bulk to traders, processors, shops and exporters. Families can buy the same food in small packs from our shop, HariBhari, at haribhari.com.
- **Show on the page:** three doors, one each for bulk buyers, exporters and home buyers. A table of what is available now, with quantity. The farm in four photos. Phone and WhatsApp.
- **Search words:** HariLeaf, Harileaf Agri Tech LLP, HariLeaf Wada, farm in Wada Palghar.

### About the company: `/about/`

- **Title now:** "About HariLeaf Agritech — Precision Agriculture Startup, Mumbai India"
- **Title:** `About Harileaf Agri Tech LLP | Farm at Wada, Palghar`
- **Description:** `Who runs Harileaf Agri Tech LLP, where we farm, what we grow and how to buy from us. Registered office in Mumbai. Farm at Pinjal, Wada, Palghar district.`
- **Main heading now:** "Cultivating a Sustainable Legacy."
- **Main heading:** About Harileaf Agri Tech LLP
- **Show on the page:** the partners' names and photos, the year the LLP was formed, the registered office, the farm location, the GSTIN and the FSSAI number, and the link between HariLeaf (the company) and HariBhari (the shop brand).
- **Remove:** the retailer logos, "10+ Farms", the 90% water figure and the timeline that mentions 12 countries.

### Our farm: `/our-farm/`

- **Title:** `Our Farm at Pinjal, Wada, Palghar District | HariLeaf`
- **Description:** `Our farm at Pinjal village in Wada taluka: 350 Kesar mango trees, more than 250 chikoo trees, rice, turmeric and groundnut. Location, crops and seasons.`
- **Main heading:** Our farm at Pinjal, Wada
- **Opening lines:**
  > The farm is at Pinjal village in Wada taluka, Palghar district, [OWNER: number] km from Mumbai. It covers [OWNER: number] acres. We have 350 Kesar mango trees and more than 250 chikoo trees, and we grow Karjat 3 rice, Kolam rice, turmeric and Girnar 4 groundnut. [OWNER: number] people from Pinjal and nearby villages work here.
- **Show on the page:** a map, the crop calendar by month, the water source, photos of each crop and of people at work (with their consent), and the farm videos.
- **Search words:** farm in Wada Palghar, Pinjal village farm, mango orchard Palghar, chikoo farm Palghar.

### Bulk supply in India: `/bulk-supply/`

Put this page up by late January 2027. Wholesale searches for mango are highest in April.

- **Title:** `Bulk Rice, Kesar Mango, Chikoo and Groundnut | HariLeaf`
- **Description:** `Buy rice, Kesar mango, chikoo and groundnut in bulk from our farm at Wada, Palghar. See this season's quantity, packing and dates. Call or WhatsApp us.`
- **Main heading:** Bulk supply from our farm at Wada, Palghar
- **Opening lines:**
  > We sell in bulk to fruit traders, mandi buyers, processors, online grocers, shops, hotels and caterers. Everything comes from our own farm at Pinjal, Wada, Palghar. The table shows what we have this season, how it is packed and when it is ready. Call or WhatsApp [number] with the crop, the quantity and your city.
- **Table to show:**

  | Crop | Quantity this season | Ready in | Packing | Smallest order |
  |---|---|---|---|---|
  | Kesar mango | 350 trees, about [OWNER] kg | [OWNER] | [OWNER] | [OWNER] |
  | Chikoo | 250 trees, about [OWNER] kg | [OWNER] | [OWNER] | [OWNER] |
  | Karjat 3 rice | 3,500 kg | In stock | [OWNER] | [OWNER] |
  | Raw groundnut, Girnar 4 | 200 kg | In stock | [OWNER] | [OWNER] |

- **Also show:** the loading point at Pinjal and the road distance to Vashi, Bhiwandi, Nashik and Surat [OWNER], payment terms, GST invoice, and a dated line: "Updated on [date]".
- **Enquiry form fields:** name, company, phone, crop, quantity, city, date needed.
- **Search words:** kesar mango wholesale price, kesar mango wholesalers in Mumbai, kesar mango wholesale suppliers, chikoo wholesale price, chikoo wholesale market, rice wholesale price, kolam rice wholesale price, raw groundnut wholesale price, fruit supplier in Mumbai.

3.5 tonnes of rice is less than one truck load, so the rice line should speak to shops, restaurants and caterers who buy 25 kg to 500 kg. Mango and chikoo are the crops with enough quantity for traders.

### Supply for export: `/export/`

- **Title:** `Indian Rice, Pulses, Spices and Fruit for Export | HariLeaf`
- **Description:** `We supply exporters and overseas buyers with rice, pulses, turmeric, groundnut, Kesar mango and chikoo from Maharashtra, India. Specifications on request.`
- **Main heading:** Farm produce from Maharashtra, India, for export
- **Opening lines:**
  > Harileaf Agri Tech LLP supplies farm produce from Maharashtra, India, to export houses and to buyers outside India. Our own farm is at Wada, Palghar, [OWNER: number] km from Nhava Sheva port and [OWNER: number] km from Mumbai airport. This page lists each product with its season, quantity and packing. Today we supply through registered exporters. [OWNER: registrations held, with numbers.]
- **Show on the page:** one row for each product with a link to its own page, the papers we can give (FSSAI licence, lab reports, field records), what we do not hold yet (for example organic certification for export), and a trade form: company, country, product, quantity, delivery terms, date.
- **Search words:** agricultural products exporter from India, agro products exporters in India, Indian rice suppliers, pulses exporters in India, turmeric supplier India, kesar mango exporter, sapota export from India.

### One page for each export product

Each page follows the same pattern and answers what a trade buyer asks first.

| Page | Title |
|---|---|
| `/export/kesar-mango/` | `Kesar Mango Supplier for Export, Maharashtra | HariLeaf` |
| `/export/chikoo-sapota/` | `Chikoo (Sapota) Supplier from Palghar, India | HariLeaf` |
| `/export/rice/` | `Indian Rice Supplier: Kolam, Karjat 3, Indrayani | HariLeaf` |
| `/export/pulses/` | `Indian Pulses Supplier: Tur, Urad, Moong, Masoor | HariLeaf` |
| `/export/turmeric/` | `Turmeric Powder and Turmeric Finger Supplier | HariLeaf` |
| `/export/groundnut/` | `Groundnut and Cold-Pressed Groundnut Oil Supplier | HariLeaf` |
| `/export/moringa-powder/` | `Moringa Powder Bulk Supplier from India | HariLeaf` |
| `/export/chikoo-powder/` | `Chikoo (Sapota) Powder Supplier from India | HariLeaf` |

Build a page only when the product exists and can be supplied. The moringa powder and chikoo powder pages wait until the owners are making those products. The growth plan file gives the order.

What every product page shows:

| Section | Content |
|---|---|
| What it is | Product, variety, where it is grown, who grows it |
| Specification | A table: grade or size, moisture, purity, and for powders the mesh size. Use lab values only. Leave a row out if there is no test |
| Season and quantity | Months available, and tonnes or kilograms per season |
| Packing | Bag, box or drum sizes, and what a pallet or container holds [OWNER] |
| Papers | Licences and certificates held, each with its number. A plain line on what is not held |
| Trade terms | Smallest order, delivery terms offered, nearest port and airport, sample policy, payment terms [OWNER] |
| Photos | The crop, the sorted lot and the packed lot |
| Enquiry | The trade form, the phone number and WhatsApp |

The HS code for each product is useful on these pages. Ask the company's accountant or customs agent for the right code. Do not copy one from another website.

### Work and wages: `/impact/`

- **Title:** `Work and Wages in Pinjal Village: Our Impact | HariLeaf`
- **Description:** `How many people from Pinjal and nearby villages work on our farm, in which seasons, how they are paid and trained, and what we buy from nearby farmers.`
- **Main heading:** Work for Pinjal and nearby villages
- **Show on the page:** number of workers by season, how many are women, how many are from adivasi families (in words the owners approve), how wages are paid, training given, what is bought from neighbouring farmers, and soil and water practices. Give a date and a source for each number.
- **Why:** this is the page a government officer or a bank opens. The longer report explains the schemes it supports.

### Registrations and reports: `/certifications/`

- **Title:** `Registrations, Certificates and Lab Reports | HariLeaf`
- **Description:** `Every licence, registration and lab report of Harileaf Agri Tech LLP in one place, each with its number, date and a copy to view.`
- **Main heading:** Registrations, certificates and lab reports
- **Show on the page:** LLP registration, GSTIN, FSSAI, Udyam, and any export or organic registration, each with its number and a copy. A table of lab reports by product and batch. A plain list of what is not yet held.

### Press and company facts: `/press/`

- **Title:** `Press and Company Facts | HariLeaf`
- **Description:** `Company facts, photos and logos of Harileaf Agri Tech LLP and its brand HariBhari for journalists, officers and partners. Press contact included.`
- **Main heading:** Press and company facts
- **Show on the page:** one paragraph on the company, a fact sheet, logos and photos to download, links to any news coverage, and a contact.

### Technology: `/technology/`, with `/solutions/` forwarded to it

- **Title now:** "Technology | HariLeaf Agritech — IoT Sensors, Drone Monitoring & Smart Irrigation"
- **Title:** `How We Measure Soil and Water on Our Farm | HariLeaf`
- **Description:** `What we measure on our farm at Wada, Palghar: [OWNER: for example soil moisture, rainfall, field records], and how we use it to decide when to water.`
- **Main heading:** How we measure soil and water on our farm
- **Rule:** write only what is installed and working on the farm today, with photos. Remove the product names, the trade mark signs, the percentage claims and the "live" panels. If nothing is installed yet, remove both pages and forward them to "Our farm".

### Contact: `/contact/`

- **Title now:** "Contact HariLeaf Agritech | Partnerships, Farm Deployments & Investor Inquiries"
- **Title:** `Contact HariLeaf: Bulk Supply and Export Enquiries`
- **Description:** `Call, WhatsApp or write to Harileaf Agri Tech LLP about bulk supply, export, press or government enquiries. Office in Mumbai. Farm at Pinjal, Wada.`
- **Main heading:** Contact HariLeaf
- **Form subjects:** bulk supply in India, export, press, government or bank, something else. For order help, send the visitor to haribhari.com.
- **Show on the page:** the registered office, the farm location with a map, phone, WhatsApp with the country code, and an email address at the company's own domain.

## Part 4: Links between the two sites

- Every harileaf.org page has "Shop at haribhari.com" in the menu and the footer.
- Every haribhari.com page has "Grown by HariLeaf Farms" in the footer, linked to harileaf.org. This exists today.
- haribhari.com's "Our farm" page links to harileaf.org's "Our farm" page for the full story.
- haribhari.com's "Outside India" page sends importers and shops to harileaf.org's export page.
- The company block in the page code of each site names the other: HariBhari as a brand of Harileaf Agri Tech LLP, and the LLP as the parent of HariBhari.
- Never put the same text on both sites. Write the farm story once in full on harileaf.org and a short version on the shop.

## Part 5: Accounts for the company site

| Account | What to do |
|---|---|
| Google Search Console | Add harileaf.org as its own "Domain" property, in the same company Google account as haribhari.com |
| Bing Webmaster Tools | Import it from Search Console |
| Google Business Profile | No second profile. One profile, named HariBhari, covers the farm. A second one for the company would need its own staffed office, phone and customers |
| LinkedIn | A company page named Harileaf Agri Tech LLP. This is the main social page for the company site. Post crop availability, packing photos and season dates |
| Trade listings | IndiaMART, TradeIndia, ExportersIndia and Justdial under the company name, each linking to harileaf.org |

## Part 6: Order of work

1. Do the shop file first: redirects, Cloudflare and `robots.txt`.
2. Remove the two invented farm pages and the technology claims (Part 2, points 3 and 4).
3. New home page, About, Our farm and Contact.
4. Bulk supply page by late January 2027.
5. Export page and the product pages for what exists today: Kesar mango, chikoo, rice, turmeric, groundnut.
6. Work and wages, registrations, and press pages.
7. Pulses, moringa powder and chikoo powder pages when those products can be supplied.

## What was not checked

- Where harileaf.org ranks today for any search word.
- Whether any technology described on the site is installed on the farm.
- Which registrations the LLP holds today.
- Distances from the farm to the port, the airport and the market towns.
