# How each food is made: pages, wording and search phrases

Written on 3 December 2026 for Nishit and Ankur.

Ankur asked on 3 December 2026 for three things:

1. Tell customers and investors how each food is grown and made, in the way Two Brothers do it for ghee, oil and haldi.
2. Put the HariBhari infographic cards on both websites.
3. Use words that help the sites appear when a person searches for ghee, turmeric, jeera, red chilli powder, cooking oil, and the old ways of milling rice and millets.

This report says what is done, what words we may use, and what facts are still missing.

---

## 1. What is done

| Site | Page | What changed | State |
|---|---|---|---|
| harileaf.org | `/produce/` | New section "What our shop HariBhari sells" with the six cards. Each card has "Read this card as text" under it. A new line says moringa grows along the farm fence and leafy vegetables are grown mainly for visitors | Live since 3 December 2026 (commit `6e4fa81`) |
| harileaf.org | `/how-we-farm/` | New section "How each food is made": rice, turmeric, groundnut oil, Kesar mangoes, ghee by the bilona method, and the date on every pack | Live since 3 December 2026 (commit `6e4fa81`) |
| haribhari.com | `/our-process/` | Rewritten. One story for each food: the variety, the steps in order, "What we do not do", links, and the card beside it | In pull request https://github.com/harileaf/haribhari/pull/6. Not live until Ankur says yes |
| haribhari.com | `/shop/`, `/rice/`, `/spices/`, `/oils-oilseeds/`, `/dals-pulses/`, `/produce/` | One new section on each page with the card of that category and every word of it as text | Same pull request. Not live until Ankur says yes |

### Why the words of each card are also on the page as text

A search engine and an AI search tool cannot read words inside a picture. A blind visitor's screen reader cannot read them either. So every product name, every number in the nutrition table and the "How it is made" line is on the page as text too. This is what lets the cards help in search.

### The cards and where each one is used

| Card file in `reports/HariBhari infographic/` | harileaf.org | haribhari.com (after the merge) |
|---|---|---|
| `haribhari-0-product-range.png` | `/produce/` | `/shop/` |
| `haribhari-1-oils-oilseeds.png` | `/produce/` | `/oils-oilseeds/`, `/our-process/` |
| `haribhari-2-rice-grains.png` | `/produce/` | `/rice/`, `/our-process/` |
| `haribhari-3-dals-pulses.png` | `/produce/` | `/dals-pulses/`, `/our-process/` |
| `haribhari-4-spices-masalas.png` | `/produce/` | `/spices/`, `/our-process/` |
| `haribhari-5-seasonal-fruits.png` | `/produce/` | `/produce/`, `/our-process/` |
| `haribhari-product-range-sheet.png` | Not used. It is for print | Not used |
| `organic-version/` (two cards) | Not used | Not used |

The two cards in `organic-version/` say "Organic dals and pulses" and "Organically grown". They wait until the certificate is issued.

The web copies are in `public/images/infographics/` in each repository: AVIF and WebP, 540 and 1080 pixels wide, 22 to 100 KB each. The text of the cards is in `src/lib/product-cards.ts`. When a card is changed, change the picture and this file together. A test fails if they do not match in number or if a banned word is used.

### What the folder does not have

All cards in the folder are product cards. There is no card yet on our approach, our practice, our vision or our objective. If Ankur wants these, he should first confirm the sentences for each (see section 7, question 9). Then the cards can be made with the same `infographic.html` source.

---

## 2. How Two Brothers describe their processing

I read their pages for ghee, groundnut oil and turmeric. Their site refused an automatic reader, so I used their pages as shown in search results.

| Product | What their page says | Source |
|---|---|---|
| Ghee | Milk of free-grazed Gir cows, taken after the calf is fed. The milk is set to curd overnight with a starter. The curd is churned by the bilona method, both ways, before dawn. The white butter is simmered over a wood fire in iron vessels. It is not made from cream | [A2 ghee product page](https://twobrothersindiashop.com/products/amorearth-desi-cow-a2-ghee), [ghee page](https://twobrothersindiashop.com/pages/best-desi-ghee) |
| Groundnut oil | Cleaned peanuts of a named native variety. A wooden press (ghani) turned slowly. A blog says the oil stays below 50 °C. Filtered once through cloth | [wood-pressed groundnut oil](https://twobrothersindiashop.com/products/wood-pressed-organic-groundnut-peanut-oil-1litre-bottle), [their article on wood-pressed and machine-pressed oil](https://twobrothersindiashop.com/blogs/all-blogs/wood-pressed-vs-machine-pressed-groundnut-oil-what-the-label-wont-tell-you) |
| Turmeric | Salem haldi: boiled, dried and ground on stone. Lakadong: dried in the sun, sliced by hand, not boiled | [stone-ground turmeric](https://twobrothersindiashop.com/products/organic-turmeric-haldi-stone-grinded), [Lakadong turmeric](https://twobrothersindiashop.com/products/single-origin-lakadong-turmeric-powder-150g) |

### The pattern they follow

1. They name the variety or the breed.
2. They give the steps in the order the work is done.
3. They name the tool, the vessel and the fuel.
4. They say what is not done ("not from cream", "not refined").
5. They show proof: certificates and test reports.

### What we take and what we leave

| We take | We leave |
|---|---|
| The five points above. Our new pages follow points 1, 2 and 4 now | Their health wording. Their pages promise benefits for the body. A food seller in India may not do this (see section 4) |
| Point 3 where we know the fact: stone chakki, steel screw expeller, hay | Details we have not confirmed. We do not write a breed, a temperature, a vessel or a fuel until Ankur gives it |
| Point 5 when we have it: lab reports and the PGS-India certificate | The word "organic". They hold a certificate. Ours is applied for |

One honest difference: their oil is pressed in a wooden ghani. Our standard oil is pressed cold on a steel screw expeller, and wood-pressed oil is made only on request. Our pages say this plainly. We must not call the standard oil "wood-pressed" or "kachi ghani".

---

## 3. What can and cannot be promised about search rank

Nobody can promise a place in the top three on Google or in an AI answer. Wording is one part. These things decide rank, in rough order:

1. **A page for each thing people search.** Two Brothers have about 100 product pages and about 600 articles. We have 11 product pages and 7 articles. A search for "bilona ghee" will not show a site that has three lines on ghee.
2. **Reviews from buyers** on the product page and on Google.
3. **Proof on the page:** a lab report, a certificate number, a batch date.
4. **Other sites that link to us:** news, food writers, directories.
5. **A verified Google Business Profile.** Ours is not verified yet.
6. **Clear text with facts and numbers.** This is the part done now.

For AI search (ChatGPT, Gemini, Perplexity, Google's AI answers), the same things count. These tools prefer short plain sentences with a fact in each, steps in a numbered list, and tables. The new pages are written this way.

So the wording work is needed, but it will not be enough by itself. The plan in `HariLeaf SEO leads and funding plan.md` and `HariBhari growth plan India and export.md` still applies.

---

## 4. Words we may and may not use

Ankur's brief used the words authentic, original, premium, quality, ancient and traditional. Several of these are controlled by the food rules in India. The shop's own checker (`src/lib/store/claims.ts`) already blocks them, and this work did not change it.

The rule book is the Food Safety and Standards (Advertising and Claims) Regulations, 2018. Its schedule on "use of certain words" sets conditions for natural, fresh, pure, authentic, genuine, real, traditional and original. I wrote the table below from memory of that schedule. **Nishit or a food-law adviser should read the schedule itself before any of these words is used.**

| Word | Position | Write this instead |
|---|---|---|
| organic | Only with an NPOP or PGS-India certificate. Ours is applied for | "PGS-India certification applied for", and the farm practice in plain words |
| traditional | Needs a method that has stayed the same over generations. The shop's checker asks for proof of 30 years or more | Name the method: "bilona method", "stone chakki", "ripened in hay" |
| original, authentic, genuine, real | Need support and a clear meaning | Name the variety and the place: "Salem variety", "Karjat 3, bred at Karjat" |
| pure | Only for a single-ingredient food with nothing added | "The only ingredient is turmeric. No colour, no fillers" |
| natural | Has its own conditions. "Naturally grown" is blocked by our checker | Say what is done on the farm |
| premium, finest, best | Praise words. No rule bans them, but they say nothing and Ankur's own rule is to avoid them | A number: "350 trees", "150 kg this season", "milled once" |
| ancient | Cannot be proved for our farm | "by the bilona method", "on a stone chakki" |
| Any benefit for the body: immunity, digestion, heart, diabetes, "good for" | Not allowed for an ordinary food | Nothing. Describe the food and the method only |
| Ayurveda benefits | Not allowed for an ordinary food. A separate set of rules (Ayurveda Aahara, 2022) covers foods made to recipes in the Ayurveda texts, with its own licence. It does not cover our products as they are | Nothing |
| A2 (for ghee or milk) | The food regulator moved against A1 and A2 labels in August 2024 and then paused that order. The position is not settled | Do not use "A2" until an adviser confirms the present position. Name the breed instead, if Ankur confirms it |
| Gir Kesar, Wada Kolam, Dahanu Gholvad Chikoo, Byadgi chilli, Guntur Sannam chilli | Registered place names (GI). Only registered users may use them | "Kesar mango", "Kolam rice from Wada", "chikoo from Wada" |
| desi seed, native seed | True only for a crop that is really grown from such seed. Karjat 3, our Kolam and Girnar 4 are not | Name the seed source for each crop (see section 7, question 1) |

### Nutrition numbers

The cards show numbers from the Indian Food Composition Tables 2017. They are standard values for the food, not tests of our batches. Each card says so, and the text on the page says so. Keep it that way. When our own lab report arrives, the product page can show our own numbers with the report.

---

## 5. Search phrases, and what we can say for each today

I could not measure how many people search each phrase. No keyword tool is connected. After the pages are live, Search Console will show the real phrases. Until then, these are the phrases buyers commonly type.

| Product | Phrases people type | What we can say today | What is missing |
|---|---|---|---|
| Ghee | bilona ghee, desi cow ghee bilona method, hand churned ghee, wood fired ghee, Gir cow ghee, A2 ghee | "Ghee made in limited quantity by the bilona method: milk is set to curd, the curd is churned to butter, the butter is heated slowly" | Whose cows and which breed. How the curd is set. Churned by hand or by motor. Fuel and vessel. Quantity a month. Pack sizes. Whether the food licence covers dairy. Until then there is no product page, and no page can rank for ghee |
| Turmeric | stone ground turmeric powder, Salem turmeric powder, haldi powder without colour, whole turmeric fingers, boiled and sun dried turmeric, high curcumin turmeric | "Salem variety. Boiled, dried in the sun for about two weeks, ground slowly on a stone chakki in small lots. The only ingredient is turmeric" | The curcumin figure. It needs our own lab report. Do not write a percentage before that |
| Jeera | jeera powder, cumin powder stone ground, whole jeera, Gujarat jeera | "Cumin powder from our partner's farm in Gujarat. Coming" | Variety, place, how it is cleaned, dried and ground, pack sizes |
| Red chilli powder | stone ground red chilli powder, lal mirch powder without colour, Kashmiri chilli powder, Resham Patti chilli | "Red chillies dried whole in the sun and ground slowly on stone, in small lots. Coming" | Variety (it decides colour and heat), place, whether stems and seeds are removed, pack sizes. Avoid Byadgi and Guntur Sannam as names: both are registered |
| Cooking oil | cold pressed groundnut oil, wood pressed groundnut oil, kachi ghani groundnut oil, lakdi ghana oil, unrefined groundnut oil, filtered groundnut oil | "Pressed cold from Girnar 4 groundnuts on a steel screw expeller, in small batches, without heat. No solvent. Settled and filtered. Not refined, bleached or deodorised" | For wood-pressed oil: whose ghani, where, what wood. Whether the oil is filtered through cloth or only settled |
| Rice | unpolished rice, single polished rice, semi polished rice, hand pounded rice, Karjat 3 rice, Kolam rice, red rice, Indrayani rice | "Dried in the sun, threshed and winnowed by hand, milled in a single pass. Not polished again" | Whether the paddy is cut by hand or by the tractor reaper (see section 7, question 3). Do not use "hand pounded": the rice is milled |
| Millets | unpolished millets, ragi flour stone ground, jowar flour, bajra flour, chakki fresh millet flour | Nothing yet. Millets are not in the shop | Which millets, grown where, how they are dehusked and ground |

### Titles and headings that follow from this

These fit the rules and can be used when the product exists:

- "Bilona Ghee, Made in Small Lots" (when ghee is on sale)
- "Stone-Ground Salem Turmeric Powder"
- "Cold-Pressed Groundnut Oil from Girnar 4 Groundnuts"
- "Karjat 3 Rice, Milled Once"
- "Stone-Ground Red Chilli Powder" (when on sale)

---

## 6. Text for Nishit to enter through the admin pages

The making steps on the shop's product pages are in the database. Rice, turmeric and groundnut oil already have them. These are missing. Enter them through the product's admin page when the facts are confirmed. Replace every `[[…]]` before saving.

### Dals (urad, tur, moong, masoor)

1. **Harvested and cleaned.** The crop is harvested and the grain is cleaned. [[ANKUR: where each dal is grown]]
2. **Split, not polished.** The dal is split. After splitting it is not buffed with oil or water.
3. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

### Red chilli powder

1. **Grown.** [[ANKUR: variety and place]]
2. **Dried whole in the sun.** The red chillies are dried whole in the sun. [[ANKUR: for how many days]]
3. **Ground slowly on stone.** They are ground slowly on stone, in small lots. [[ANKUR: with or without stems and seeds]]
4. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

What we do not do: [[ANKUR: confirm "no added colour, no oil"]]

### Cumin powder

1. **Grown.** [[ANKUR: variety and place]]
2. **Cleaned.** [[ANKUR: how the seed is cleaned and sorted]]
3. **Ground.** [[ANKUR: on stone or by machine, roasted or not]]
4. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

### Ghee

1. **The milk.** [[ANKUR: whose cows, which breed, how many]]
2. **Set to curd.** The milk is set to curd. [[ANKUR: with a starter, in what vessel, for how long]]
3. **Churned.** The curd is churned to bring out the butter. [[ANKUR: by hand or by motor, wooden churner or not]]
4. **Heated slowly.** The butter is heated slowly until it becomes ghee. [[ANKUR: on what fuel, in what vessel]]
5. **Packed with its batch.** [[ANKUR: glass jar or other, sizes]]

Prices are given by Ankur. Do not fill them in.

---

## 7. Questions for Ankur

1. **Desi seed.** Which crops are grown from desi (native) seed? Please name each crop and where its seed comes from. Karjat 3 was bred at the Karjat rice station and released in 1994. Our Kolam seed first came from the Konkan agricultural university. Girnar 4 was bred by ICAR at Junagadh. So "desi original seeds" cannot be said for these three.
2. **Ghee.** The questions are in section 6. Also: does the food licence we applied for cover dairy products? When will ghee be on sale?
3. **Paddy harvest.** The cards and the shop's product pages say "cut by hand". The photo of October 2026 on harileaf.org shows a tractor reaper cutting the paddy. Which is right: by hand, by reaper, or both on different plots? Until this is answered, the new `/our-process/` text says only "the paddy is cut when the grain is golden and hard".
4. **Raw groundnuts.** The oils card says "in stock, 200 kg this season". The shop shows raw groundnuts as sold out today. Which is right?
5. **Cumin and red chilli.** Variety, place and method (section 6).
6. **Millets.** Which millets do we grow, and are they for sale?
7. **Wood-pressed oil.** Whose ghani is used, and where?
8. **Leafy vegetables and moringa.** harileaf.org now says moringa grows along the fence and leafy vegetables are grown mainly for visitors. Is this the right wording?
9. **Cards on approach, practice, vision and objective.** The folder has product cards only. Should these four cards be made? If yes, please give one or two true sentences for each.

---

## 8. Order of work

1. Ankur reads pull request 6 and says yes or no to the merge.
2. Ankur answers the questions in section 7.
3. The pages and cards are corrected from his answers (harvest wording, groundnut stock).
4. Nishit enters the dal steps in the admin pages. Chilli, cumin and ghee wait for the facts.
5. One article for `/learn/` on each of these, after the facts are in: how bilona ghee is made; cold-pressed and wood-pressed oil; what "milled once" means.
6. After the merge, ask Google to read `/our-process/` again in Search Console. harileaf.org `/produce/` and `/how-we-farm/` can be asked now.
