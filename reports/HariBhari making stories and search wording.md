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
| haribhari.com | `/our-process/` | Rewritten. One story for each food: the variety, the steps in order, "What we do not do", links, and the card beside it | Live since 3 December 2026 (pull request https://github.com/harileaf/haribhari/pull/6, merge commit `6d98d22`, merged on Ankur's word "Yes") |
| haribhari.com | `/shop/`, `/rice/`, `/spices/`, `/oils-oilseeds/`, `/dals-pulses/`, `/produce/` | One new section on each page with the card of that category and every word of it as text | Live since 3 December 2026 (same pull request) |
| harileaf.org | `/about/`, `/how-we-farm/`, `/produce/`, home page | Ankur's answers of 3 December applied, and four new cards on `/about/` (sections 7 and 9) | Live since 3 December 2026 (commit `3cb3426`) |
| harileaf.org | `/how-we-farm/`, `/produce/` | Ankur's second set of answers: where turmeric, spices and oil come from, the ghee fuel, and the crops sown at Pinjal (section 7) | Live since 3 December 2026 (commit `b45184f`) |
| haribhari.com | `/about/`, `/our-process/` | Both sets of answers and the four new cards | Live since 3 December 2026 (pull request https://github.com/harileaf/haribhari/pull/7, merge commit `430fcd0`, merged on Ankur's words "yes merge") |
| harileaf.org | `/how-we-farm/`, `/produce/`, `/about/`, home page | Ankur's sixth set of answers (section 7): turmeric from both farms; where and how the ghee is made, with the new card "Bilona ghee"; the ghee line of the card "Our practice". The farm numbers on the home page now fit a 320 px phone screen | Live since 3 December 2026 (commits `7348f41` and `87a4dfb`) |
| haribhari.com | `/our-process/`, `/about/`, `/llms.txt` | The same answers: turmeric and dals on both farms, a story each for red chilli powder and cumin powder, six ghee steps with the new card | Live. Pull request https://github.com/harileaf/haribhari/pull/13 was merged on 3 December 2026, on Ankur's yes (merge commit `9f15ff8`) |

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
| `haribhari-6-our-objective.png` to `haribhari-9-our-practice.png` (new, section 9) | `/about/` | `/about/` |
| `haribhari-10-bilona-ghee.png` (new on 3 December 2026, section 7, sixth set) | `/how-we-farm/` | `/our-process/` (pull request 13) |
| `haribhari-product-range-sheet.png` | Not used. It is for print | Not used |
| `organic-version/` (two cards) | Not used | Not used |

The two cards in `organic-version/` say "Organic dals and pulses" and "Organically grown". They wait until the certificate is issued.

The web copies are in `public/images/infographics/` in each repository: AVIF and WebP, 540 and 1080 pixels wide, 22 to 100 KB each. The text of the cards is in `src/lib/product-cards.ts`. When a card is changed, change the picture and this file together. A test fails if they do not match in number or if a banned word is used.

### The cards on objective, vision, approach and practice

The folder had product cards only. On 3 December 2026 Ankur gave his statements, and four company cards were made from the same `infographic.html` source. They are described in section 9.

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
| desi seed, native seed | True only for a crop that is really grown from such seed | Name the seed source: "selected seed from the Konkan Krishi Vidyapeeth, Konkan varieties" for red rice, okra and Karjat 3 (Ankur, 3 December 2026) |

### Nutrition numbers

The cards show numbers from the Indian Food Composition Tables 2017. They are standard values for the food, not tests of our batches. Each card says so, and the text on the page says so. Keep it that way. When our own lab report arrives, the product page can show our own numbers with the report.

---

## 5. Search phrases, and what we can say for each today

I could not measure how many people search each phrase. No keyword tool is connected. After the pages are live, Search Console will show the real phrases. Until then, these are the phrases buyers commonly type.

| Product | Phrases people type | What we can say today | What is missing |
|---|---|---|---|
| Ghee | bilona ghee, desi cow ghee bilona method, hand churned ghee, wood fired ghee, Gir cow ghee, A2 ghee | "Ghee made in limited quantity by the bilona method, on our partner's farm in Gujarat, from the milk of the Gir cows kept there. Whole milk is boiled and cooled, set overnight in an unglazed clay pot with a little of the previous day's curd, and churned by hand before sunrise. The butter is heated slowly in a clay pot over a fire of dried cow dung cakes. Packed in 5 kg, 10 kg and 15 kg tins" | The quantity a month. The date it goes on sale, and the price. A product page: until ghee is on sale there is none, and no page can rank well for ghee |
| Turmeric | stone ground turmeric powder, Salem turmeric powder, haldi powder without colour, whole turmeric fingers, boiled and sun dried turmeric, high curcumin turmeric | "Salem variety, grown on our farm in Wada and on our partner's farm in Gujarat. Boiled, dried in the sun for about two weeks, ground slowly on a stone chakki in small lots. The only ingredient is turmeric" | The curcumin figure. It needs our own lab report. Do not write a percentage before that |
| Jeera | jeera powder, cumin powder stone ground, whole jeera, Gujarat jeera | "Cumin powder from our partner's farm in Gujarat. Two varieties: Gujarat Cumin 4 (GC-4) and Gujarat Cumin 5 (GC-5). Sieved by hand, winnowed in the wind, ground raw on a stone chakki. Coming" | Pack sizes and the price |
| Red chilli powder | stone ground red chilli powder, lal mirch powder without colour, sun dried red chilli powder | "Red chilli powder from Reva chillies, a hybrid developed by Sagar Biotech of Gujarat, grown on our partner's farm in Gujarat. Dried whole in the sun for 15 to 20 days, stems removed, ground slowly on stone in small lots. No colour and no oil is added. Coming" | Pack sizes and the price. Whether the pack on sale has the seeds kept in or partly removed. Do not use Kashmiri, Reshampatti, Byadgi or Guntur Sannam as a name for this powder: it is the Reva variety, and the last two names are registered |
| Cooking oil | cold pressed groundnut oil, wood pressed groundnut oil, kachi ghani groundnut oil, lakdi ghana oil, unrefined groundnut oil, filtered groundnut oil | "Pressed cold from Girnar 4 groundnuts on a steel screw expeller, in small batches, without heat. No solvent. Settled and filtered. Not refined, bleached or deodorised. The cold-pressed oil comes from our partner's farm in Gujarat. Wood-pressed oil is made on order" | The product pages still say the groundnuts are grown in Wada; Ankur says the Gujarat farm (section 6). Whether the oil is filtered through cloth or only settled |
| Rice | unpolished rice, single polished rice, semi polished rice, hand pounded rice, Karjat 3 rice, Kolam rice, red rice, Indrayani rice | "Cut by hand, dried in the sun, threshed and winnowed by hand, milled in a single pass. Not polished again. Seed for Karjat 3 and red rice from the Konkan Krishi Vidyapeeth" | Nothing for now. Do not use "hand pounded": the rice is milled |
| Millets | unpolished millets, ragi flour stone ground, jowar flour, bajra flour, chakki fresh millet flour | "Millets are grown on our farm at Pinjal." Millets are not in the shop yet | Which millets, and how they are dehusked and ground |

### Titles and headings that follow from this

These fit the rules and can be used when the product exists:

- "Bilona Ghee, Made in Small Lots" (when ghee is on sale)
- "Stone-Ground Salem Turmeric Powder"
- "Cold-Pressed Groundnut Oil from Girnar 4 Groundnuts"
- "Karjat 3 Rice, Milled Once"
- "Stone-Ground Red Chilli Powder" (when on sale)

---

## 6. Text for Nishit to enter through the admin pages

The making steps on the shop's product pages are in the database. Rice, turmeric and groundnut oil already have them. These are missing. Ankur confirmed the facts on 3 December 2026 (section 7, sixth set), so no placeholder is left. Enter the steps through the product's admin page when the product goes on sale. The same steps are on `/our-process/` (pull request 13).

### Dals (urad, tur, moong, masoor)

Each of the four dals is grown on both farms: our farm in Wada and our partner's farm at Sankrola, Junagadh district, Gujarat. A lot cannot be traced to one of the two farms, so the product page and the pack name both farms (Ankur, 3 December 2026).

1. **Harvested and cleaned.** The crop is harvested and the grain is cleaned. Name both farms here.
2. **Split, not polished.** The dal is split. After splitting it is not buffed with oil or water.
3. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

### Red chilli powder

1. **Grown.** The chillies are the Reva variety, a hybrid chilli developed by Sagar Biotech of Gujarat. They are grown on our partner's farm at Sankrola, Junagadh district, Gujarat. The seed is bought from the government Krishi centre near that farm.
2. **Dried whole in the sun.** The red chillies are dried whole in the sun for 15 to 20 days, in an open yard.
3. **Stems removed.** The stems are removed. The seeds are kept in, or partly removed, to set how hot the powder is. Ask Ankur which of the two holds for the pack on sale, and write only that one.
4. **Ground slowly on stone.** The chillies are ground slowly on stone, in small lots.
5. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

What we do not do: No colour is added. No oil is added.

Rules for this page: Reva is a hybrid, so do not call the chilli desi, native or heritage. Do not write Reshampatti, Gholar, Bhavnagari or Kashmiri on this page. Those are other chillies.

### Cumin powder

1. **Grown.** The cumin is of two varieties: Gujarat Cumin 4 (GC-4) and Gujarat Cumin 5 (GC-5). Both were developed by Sardarkrushinagar Dantiwada Agricultural University (SDAU) in Gujarat. The cumin is grown on our partner's farm at Sankrola, Junagadh district, Gujarat. The seed is bought from the government Krishi centre near that farm.
2. **Sieved by hand.** The seed is sieved by hand on wire-mesh sieves (chalno) to take out straw, twigs, stones and clods of soil.
3. **Winnowed in the wind.** Then it is winnowed in the wind (upanvu): the light chaff and dust blow away, and the cumin falls straight down.
4. **Ground raw on stone.** The cumin is not roasted. It is ground slowly on a stone chakki (ghanti), in small lots, so the powder stays cool and keeps its aroma.
5. **Packed with its batch.** Every pack carries a batch code and the date it was packed.

### Ghee

Lead: "We make ghee in limited quantity by the bilona method. Today it is made on our partner's farm at Sankrola, Junagadh district, Gujarat, from the milk of the Gir cows kept there."

1. **Milk boiled and cooled.** Whole milk is boiled, then cooled until it is lukewarm, about 38 to 42 °C.
2. **A little curd mixed in.** A little of the previous day's curd (melvan, or jaman) is mixed in: about 1 to 2 teaspoons for each litre of milk.
3. **Set overnight in a clay pot.** The milk sets overnight in an unglazed clay pot (matka, or handi), for 8 to 12 hours. In summer it takes 6 to 8 hours. In winter it takes 10 to 14 hours, and the pot is wrapped in a thick cotton cloth.
4. **Churned by hand before sunrise.** Early the next morning the curd is churned by hand with a wooden ravai until the butter (makhan) comes out.
5. **Heated slowly.** The butter is heated slowly in an unglazed clay pot, over a chulha fire of dried cow dung cakes, until it becomes ghee.
6. **Packed in tins.** The ghee is packed in 5 kg, 10 kg and 15 kg tins (dabbas).

Rules for this page: the cows at Sankrola are our partner's, so do not write "our Gir cows" for this ghee. Ghee at Pinjal is expected by March 2027; write it as expected until Ankur says it has started. Write nothing on what ghee does for health.

Prices are given by Ankur. Do not fill them in.

### Lines on the live product pages that do not match Ankur's answers

These lines are in the database. They were read on the live site on 3 December 2026. Nishit changes them through the admin pages. The exact lines and their new wording are in `Update for Nishit 3 December 2026.md`, part 3.

| Page | Line on the page today | Ankur's answer | What to do |
|---|---|---|---|
| `/groundnut-oil/` and the oil product page | "Girnar 4 groundnuts from our farm in Wada, pressed in small batches…", "grown at HariLeaf Farms in Wada, Palghar", "From our own farm, HariLeaf Farms in Wada, Palghar" | "grown at our Guj farms" | Change to "our partner's farm in Gujarat" |
| `/groundnuts/` and the raw groundnut product page | "Girnar 4, grown in Wada, Palghar", "We grow it on our farm in Wada, Palghar", "Grown, dried and sorted on our farm." | "grown at our Guj farms" | Change to "our partner's farm in Gujarat" |
| `/turmeric/`, `/spices/` | "Turmeric from our farm", "Boiled and sun-cured on our farm" | Turmeric is grown on both farms (sixth set of answers) | "Turmeric from our farm" becomes "Turmeric from our farm in Wada and our partner's farm in Gujarat". "Boiled and sun-cured on our farm" becomes "Boiled and sun-cured on the farm". Before the sixth set this row said to write the partner's farm only |
| `/spices/` | "Red chilli from our farm is coming soon." | Chilli is from the Gujarat farm | Change to "Red chilli from our partner's farm in Gujarat is coming soon." |
| `/dals-pulses/` | "Tur, urad, moong and masoor dal from our farm in Wada, Palghar: …" | "in Gujarat farm and at our Pinjal farm" | Change to "from our farm in Wada (Palghar) and our partner's farm in Gujarat" |

---

## 7. Ankur's answers of 3 December 2026, and what is still open

Pull request 7 was merged on 3 December 2026 (`430fcd0`). Everything marked "pull request 7" below is live. Both sites were checked from outside after that publish.

### Answers, and what was done with each

| Question | Ankur's answer | What was done |
|---|---|---|
| Merge pull request 6? | Yes | Merged (`6d98d22`) and live on haribhari.com |
| Paddy: by hand or by reaper? | "We have reaper but was used to clean grass, paddy is cut by hand" | harileaf.org: the two photo descriptions and one caption are corrected, and `/how-we-farm/` says "cut by hand" (live). Shop: "Cut by hand" is back on `/our-process/` (pull request 7). The cards were right |
| Raw groundnuts: in stock or sold out? | "We have them in stock" | The card is right. The shop shows "sold out" because the stock figure in the database is zero. **Nishit: set the stock of raw groundnuts in the admin pages** |
| Which crops are from desi seed? | "Laal tandul, bhindi, karjat 3 seeds are from Konkan Krishi Vidyapeeth handpicked seeds, original konkan variety" | Written as: "The seed for our red rice (laal tandul), okra (bhindi) and Karjat 3 rice is selected seed from the Konkan Krishi Vidyapeeth, the agricultural university of the Konkan. All three are Konkan varieties." On harileaf.org `/produce/` (live) and on the shop's rice story (pull request 7) |
| Ghee: whose cows, which breed? | "We have Gir cows and desi cows both" | "from the milk of our Gir cows and desi cows" |
| Ghee: churned by hand or motor? | "hand" | "The curd is churned by hand" |
| Ghee: fuel and vessel? | "Organic manure used as fuel" | First written as "The fuel is manure", with the word "organic" left out. Later the same day Ankur confirmed dried cow dung cakes (second set, below). The vessel was not answered |
| Ghee: quantity and packs? | "Ghee packed in 5Kg, 10Kg, 15Kg dabbas" | "packed in 5 kg, 10 kg and 15 kg tins (dabbas)". The quantity a month was not answered |
| Does the food licence cover dairy? | "Yes" | Recorded. The sites still say the FSSAI registration is applied for. The shop says ghee is not on sale on the site yet. See section 10 |
| Cumin, red chilli, millets: variety, place, method? | "We procured from nearest government Krishi center in Wada and they said its local" | Recorded only, at first. Ankur made it clear later the same day (second set, below) |
| Cards on approach, practice, vision and objective? | "Yes", with his statements | Four cards made. See section 9 |

### Second set of answers (3 December 2026, later the same day)

| Question | Ankur's answer | What was done |
|---|---|---|
| Ghee: the vessel, the kg a month, is the fuel dried cow dung cakes? | "yes" | Read as the answer to the last part. Both sites now say "over a fire of dried cow dung cakes". The vessel and the kg a month are still open |
| Cumin, red chilli, millets: where are they grown? | "Millets grown in Pinjal. Other spices from Gujarat farm. Turmeric is Salem variety, others are bought from local gujarat govt krishi center and they said original." | Turmeric: "the Salem variety. It comes from our partner's farm in Gujarat." Chilli and cumin: "The seed is bought from the government Krishi centre near that farm." Millets were already on the Pinjal crop list. "Original" is not used: it is a reserved word and it is not the name of a variety |
| (added by Ankur) | "We have also sown turmeric, pepper, cummin, in our Pinjal farm but output will start coming from Feb 2027 onwards." | "We have also sown turmeric, pepper and cumin at Pinjal. We expect the first harvest from February 2027." On harileaf.org `/produce/` and `/how-we-farm/` (live), and on the shop's turmeric and cumin stories (pull request 7) |
| Wood-pressed oil: whose ghani, and where? | "Cold pressed oil from Gujarat farm (we can do wood pressed also on order)" | "The cold-pressed oil comes from our partner's farm in Gujarat." The line "Wood-pressed oil is made when you ask for it" was already there |
| Dairy licence and FSSAI | "Dairy license and FSSAI we can say we have it as our 5th partner who is from Gujarat has already FSSAI and PSG India organic license so produce grown in Guj farm meets these criteria. Ours is on the way" | Nothing was changed on the sites. This is a legal point for Ankur's decision. See section 10 |

harileaf.org now names "our partner's farm in Gujarat" for turmeric, cumin, chilli and oil. Before this it named only Pinjal, and said that more land in Gujarat is being leased. The line was added so that an investor does not read the turmeric and the oil as produce of Pinjal.

### Third set of answers (3 December 2026, after the update for Nishit was drafted)

| Question | Ankur's answer | What was done |
|---|---|---|
| The stock to enter for raw groundnuts, for each pack size | "1Kg to 5 Kg" | Read as pack sizes from 1 kg to 5 kg. The page sells 250 g, 500 g and 1 kg packs today. The exact sizes and the number of packs are still open |
| Where the groundnuts for the oil are grown, and where the raw groundnuts are grown | "grown at our Guj farms with PGS certificate and FSSAI we have there" | Shop pull request 9: "pressed from Girnar 4 groundnuts grown on that farm", and the link card on `/oils-oilseeds/` names the Gujarat farm. The database pages are Nishit's job (section 6). The certificate and the licence are not written on any page (section 10) |
| Where each dal is grown | "in Gujarat farm and at our Pinjal farm" | Shop pull request 9: "They are grown on our farm in Wada and on our partner's farm in Gujarat." Which dal comes from which farm is still open |

### Fourth set of answers (3 December 2026, after pull requests 8 and 9 were ready)

| Point | Ankur's answer | What was done |
|---|---|---|
| Pull requests 8 and 9, and the copy of the reports on GitHub | "all your recommendations are accepted" | Pull request 8 merged and live, then pull request 9. The reports went to the branch `docs/seo-reports` |
| Raw groundnut pack sizes | "packaging for groundnuts accepted" | The pack sizes stay 250 g, 500 g and 1 kg. On the stock he wrote later: "keep groundnut as it is - will check and reply later". The page stays "Sold out" until then |
| The Gujarat farm's PGS-India certificate and FSSAI licence | "PGS cerfiticate and FSSAI for Gujarat farm you can bypass no need to hold, we will print on our packaging" | No work waits for this point any more. The details go on the pack. The sites say nothing about that farm's licence or certificate (section 10) |
| Email addresses | "replace with harileafagritech@gmail.com on both website" | harileaf.org: done and live. Shop Privacy page: pull request 10, merged and live after his "yes merge". The sender of order emails cannot be a Gmail address (`Email addresses and enquiry forms.md`) |
| Enquiry forms on harileaf.org | "Other pages inquiry also should come at harileafagritech@gmail.com" | The four forms use one key, so they send to one inbox. A test from each form settles it (the same note, part 3) |

### Fifth answer (3 December 2026): the place of the Gujarat farm

Ankur's words: "Our Gujarat Farm location, lets update wherever applicable on both websites: Sankrola, Vadiya, Greater Rajkot District, Bhesan in the Junagadh / Saurashtra region of Gujarat". Then: "PIN code 362020".

What the record says:

- The 2011 census lists Sankrola as a village of Bhesan taluka, in Junagadh district. PIN 362020 is listed for it. Junagadh district is in the Saurashtra region.
- Vadiya is a town in Amreli district. Rajkot is a different district; its town Jetpur is the town nearest to Sankrola. So "Vadiya" and "Greater Rajkot District" are not written on the sites. Ankur can say if the farm is in more than one village.

How it is written:

| Form | Words | Where |
|---|---|---|
| Full, once on each site | "our partner's farm at Sankrola village, Bhesan taluka, Junagadh district, Gujarat, in the Saurashtra region (PIN 362020)" | harileaf.org `/how-we-farm/` (turmeric). Shop `/about/` |
| Short | "our partner's farm at Sankrola, Junagadh district, Gujarat" | harileaf.org `/how-we-farm/` (oil); `/produce/` has the full place without the PIN. Shop `/our-process/`, `/about/`, the cumin and chilli card, the groundnuts card |
| Next to Wada | "our farm in Wada (Palghar) and our partner's farm in Sankrola (Junagadh, Gujarat)" | Shop: foot of every page, the "Two farms" tile on the home page |

- harileaf.org: live on 3 December 2026 (commit `a8a374f`). The place is one fact in `src/lib/facts.ts`. Checked after the publish in a clean browser: 12 pages, no problem.
- Shop: pull request 11 (https://github.com/harileaf/haribhari/pull/11), merged and live on 3 December 2026 after his "yes for both". Checked after the publish in a clean browser: 19 pages open with their styles and no failed file, and the foot of each names Sankrola. The home tile, `/about/`, `/our-process/` and the groundnuts card show the new words.
- Found in that check, and not caused by it: on a phone screen 320 px wide, `/oils-oilseeds/`, `/dals-pulses/` and `/produce/` scroll sideways by up to 29 px. The nutrition table of the product card is wider than the screen. The fix is pull request 12 (https://github.com/harileaf/haribhari/pull/12), merged and live on 3 December 2026 after his yes. Cause: on a phone the card's one grid column grew to the width of the table. Now the column is as wide as the screen and the table scrolls inside the card. Checked after the publish in a clean browser: at 320 px none of the 19 pages is wider than the screen; the same at 360 px and 390 px on the six pages with a card.
- The farm is still called "our partner's farm". A test on each site keeps that.
- Left as they are, with "our partner's farm in Gujarat": the line under the main heading of the shop's home page, the line under "Shop the pantry", the comparison table and the default page description. The foot of the same page names the place.
- Not written anywhere: the farm as an address of the company. The company's own addresses stay Pinjal and Mumbai.
- The shop's `/about/` still says "We grow … along with turmeric" under "A farm in Wada, Palghar". Settled by the sixth set of answers: turmeric is grown on both farms, so the line is correct as it stands.
- Product pages in the database: Nishit writes the short form the first time a page names the farm (update for Nishit, part 3, job 7).

### Sixth set of answers (3 December 2026): turmeric, dals, chilli, cumin and ghee

Ankur answered the ten open questions one by one and asked for one update of both sites when he was done. He also asked for more detail on the ghee and for a picture card of it.

| Subject | Ankur's words | What is written |
|---|---|---|
| Turmeric | "we have turmeric from Gujarat farm and from Pinjal, Wada farm both. Both Salem, for now both available and more quantities will come by Feb 2027". Steps: "boiled, dried in the sun for about two weeks, ground on a stone chakki - yes" | "It is grown on our farm in Wada and on our partner's farm at Sankrola, Junagadh district, Gujarat. Turmeric from both farms is available now." "We expect more turmeric from February 2027." This replaces the earlier reading, that the turmeric came only from the partner's farm |
| Dals | "Each dal is grown at Pinjal and also in Sankrola farm of Gujarat" | "Each of the four is grown on both farms" |
| Chilli variety | Reva, "a modern commercial F1 hybrid chilli variety (developed by Gujarat-based Sagar Biotech)". On the word hybrid: "OK but do mention its developed by Gujarat-based Sagar Biotech" | "the Reva variety, a hybrid chilli developed by Sagar Biotech of Gujarat". Seed sellers list it as Sagar Reva F1 hybrid chilli. It is never called desi, native or heritage |
| Chillies of earlier seasons | Reshampatti and Gholar (Bhavnagari). "yes do mention" | One line on `/our-process/`: "In earlier seasons we also grew Reshampatti and Gholar (Bhavnagari)." Not on the product page: they are not what is sold now |
| Chilli drying | "15 to 20 days in traditional open-yard setups before grinding into chilli powder" | "dried whole in the sun for 15 to 20 days, in an open yard" |
| Chilli stems and seeds | "stems (dithiya) are always removed first, while seeds are either kept in or only partially removed depending on how spicy we want to make" | "The stems are removed. The seeds are kept in, or partly removed, to set how hot the powder is." |
| Colour and oil | First: "no artificial colour, oil is option". Then: "we will never add oil" | "No colour is added. No oil is added." The food standard lets a maker add edible oil to chilli powder only when the label says so. With no oil added, nothing is needed on the label for it |
| Cumin variety | "Gujarat Cumin-4 (GC-4), Gujarat Cumin-5 (GC-5) - Developed by Sardarkrushinagar Dantiwada Agricultural University (SDAU)" | Written as he gave it. Both are on SDAU's list of varieties |
| Cumin cleaning | Sieved by hand on wire-mesh sieves (chalno); winnowed in the wind (upanvu) | Two steps, in those words |
| Cumin grinding | On a stone mill (chakki, ghanti), slowly. "cumin : ground raw" | "The cumin is not roasted. It is ground slowly on a stone chakki (ghanti), in small lots, so the powder stays cool and keeps its aroma." |
| Ghee, where | "ghee is currently made a Sankrola and in next 3 months we will also start preparing at Pinjal". "Gir cows only at Sankrola, at Pinjal we have Gir cows and desi cows both" | "Today it is made on our partner's farm at Sankrola, Junagadh district, Gujarat, from the milk of the Gir cows kept there." Pinjal is written as expected by March 2027. The cows at Sankrola are not called "our cows" |
| Ghee, curd step | Whole milk boiled and cooled to lukewarm, about 38 to 42 °C. A little of the previous day's curd (melvan, jaman), 1 to 2 teaspoons a litre. Unglazed clay pot (matka, handi). 8 to 12 hours overnight; 6 to 8 in summer; 10 to 14 in winter with the pot wrapped in thick cotton cloth. Churned before sunrise with a wooden ravai. "curd numbers at our farm our own practice" | Steps 1 to 4 of the ghee story |
| Ghee, vessel for the butter | "unglazed earthen clay pot (mitti ka matka or handi)" | "heated slowly in an unglazed clay pot, over a chulha fire of dried cow dung cakes" |

Left out of the pages, and why:

- Lines on what a food does for the body (digestion and the like), and praise words in the pasted answers ("pure desi", "gold standard", "authentic", "traditional"). The sites say what is done, not what it does for health.
- General advice that is not our process (grinding cumin at home in a mixer; what boutique shops do).
- "Grown widely in Saurashtra" for the Reva chilli. It was not checked.
- Two lines Ankur was offered and has not answered: "The clay pot holds the warmth through the night", and the word "danedar" for the grain of the ghee.

The new card and the changed card:

- **"Bilona ghee"** (`haribhari-10-bilona-ghee.png`): six steps, drawn from the same source as the other cards. Its text is the key `ghee` in `src/lib/product-cards.ts` in both repositories. It says "Made on our partner's farm at Sankrola, Junagadh district, Gujarat." When ghee is also made at Pinjal, the card must change.
- **"Our practice"** (`haribhari-9-our-practice.png`): the ghee line was "Milk of our Gir cows and desi cows. Churned by hand by the bilona method." It is now "Curd set in a clay pot. Churned by hand by the bilona method." Today's ghee is made on the partner's farm, so "our cows" was not correct. Ankur was told before the card was changed.

Where it is:

- harileaf.org: live on 3 December 2026 (commit `7348f41`). `/how-we-farm/` has the turmeric lines, the ghee steps and the ghee card. `/produce/` has the turmeric lines. `/about/` has the changed card. Checked after the publish in a clean browser: 12 pages at 1366, 390 and 320 px, each with status 200, its styles, no failed file and no sideways scroll.
- Found in that check, and not caused by it: on a phone 320 px wide the home page scrolled 6 px sideways. Cause: the number "2 orchards" was set at 30 px in a card about 72 px wide, so the word "orchards" stuck out. Fixed in commit `87a4dfb`: below 640 px the numbers are 24 px and the cards have less padding.
- Shop: pull request 13 (https://github.com/harileaf/haribhari/pull/13). Merged on 3 December 2026, on Ankur's yes (merge commit `9f15ff8`). Live. Checks on this computer: 361 unit tests, the type check, the build and a new end-to-end test for `/our-process/` all pass.
- Tests keep the facts on both sites: both farms for turmeric (and dals on the shop), where the ghee is made, no "our cows" for the partner's farm, the chilli named a hybrid, the cumin varieties.
- Nishit: the turmeric lines of the product pages change again (update for Nishit, part 3, job 3). The steps for the chilli, cumin and ghee product pages are in section 6.
- 3 December 2026, evening: Ankur confirmed that the paddy is dried in the sun before threshing and again after it. harileaf.org `/how-we-farm/` (commit `864f417`) and the shop's `/our-process/` (pull request 15, merged) say so. On the shop's `/rice/` the step "Sun-dried" is text in the database (update for Nishit, part 3, job 8).

### Still open

1. **Raw groundnuts.** The number of packs of 250 g, 500 g and 1 kg in stock. Ankur will check and reply. Nothing changes on the page until then.
2. **Ghee.** The quantity a month. When ghee goes on sale on the site, and the price (Ankur gives prices).
3. **Two farms, one product.** Answered on 3 December 2026: a pack of turmeric or dal names both farms, because a lot cannot be traced to one of them. The home page tile and the dals story say so. Pull request 13 of the shop was merged on 3 December 2026 and is live.
4. **Red chilli powder.** For the pack on sale: seeds kept in, or partly removed. Pack sizes and the price.
5. **Cumin powder.** Pack sizes and the price.
6. **The vision card.** Ankur gave no separate vision sentence. The card uses his second sentence ("you as consumer pay for nutrient, we value per gram nutrient per 1 rupee"). If he has another sentence for the vision, the card is changed.
7. **Order emails of the shop.** haribhari.com is not set up to send mail (`Email addresses and enquiry forms.md`, part 2).

---

## 8. Order of work

1. Done: pull requests 7, 8, 9 and 10 are merged and live (3 December 2026).
2. Done: both sites show one email address on every page.
3. Done: both sites name the place of the Gujarat farm (shop pull request 11, merged and live). Done: pull request 12, the fix for three shop pages that scrolled sideways on a 320 px phone screen, merged and live.
4. Done on harileaf.org: Ankur's sixth set of answers and the card "Bilona ghee" (commits `7348f41` and `87a4dfb`). Done on the shop too: pull request 13 with the same answers, merged on 3 December 2026 and live.
5. Nishit checks whether order emails have failed, and verifies haribhari.com in Resend (`Email addresses and enquiry forms.md`, part 2).
6. Nishit corrects the product page lines listed at the end of section 6. Raw groundnuts stay "Sold out" until Ankur gives the stock.
7. Ankur answers the open points in section 7.
8. Nishit enters the steps of section 6 in the admin pages when a dal, the red chilli powder, the cumin powder or the ghee goes on sale. Ankur says when, and gives the price.
9. One article for `/learn/` on each of these: how bilona ghee is made; cold-pressed and wood-pressed oil; what "milled once" means.
10. In Search Console, ask Google to read these pages again: harileaf.org `/about/`, `/produce/`, `/how-we-farm/`; haribhari.com `/our-process/`, `/about/`.

---

## 9. The four company cards (3 December 2026)

Ankur's statements were: "Our objective is to produce high nutrient, high vitamin content. You as consumer pay for nutrient, we value per gram nutrient per 1 rupee. Our objective is not to kill the nutrient and vitamin value in food through regular commercial process but follow ancient traditional practices." He asked for them to be reframed without changing the meaning.

| Card | File | Statement on the card | Points on the card |
|---|---|---|---|
| Our objective | `haribhari-6-our-objective.png` | To produce food with a high content of nutrients and vitamins. | On the farm: we test the soil and plan the nutrients for each crop. After the harvest: we process the food so that its nutrients and vitamins are not destroyed. Foot: we state our own nutrient figures only from a lab report |
| Our vision | `haribhari-7-our-vision.png` | As a consumer, you pay for nutrients. | How we measure value: by the nutrients in each gram of food, for each rupee you pay |
| Our approach | `haribhari-8-our-approach.png` | We follow the old methods, not regular commercial processing. | Why: regular commercial processing can destroy nutrients and vitamins in food. What we do instead: we mill once, grind on stone, press cold and churn by hand, in small lots |
| Our practice | `haribhari-9-our-practice.png` | What we do on the farm and after the harvest. | Soil, rice, turmeric, groundnut oil, ghee, mangoes: one line each |

Two wording choices:

- "Ancient traditional practices" is written as "the old methods", and each method is named. "Traditional" and "ancient" need proof of age under the food rules (section 4), and the shop's checker blocks "traditional".
- "High nutrient, high vitamin" is kept as the objective, which is an aim. It is not written as a tested fact about a product. The card adds that our own figures come only from a lab report.

Where the cards are: harileaf.org `/about/#objective` (live, commit `3cb3426`). haribhari.com `/about/#objective` (live, merge commit `430fcd0`).

To draw only these four cards again after a change of text: `node "reports/HariBhari infographic/render.mjs" company`.

---

## 10. FSSAI and PGS-India: what a partner's licence lets us say

This is a legal point. Ankur decides. Please check it with the consultant who filed our FSSAI application before any wording goes on a site or a pack.

Ankur's words (3 December 2026): "Dairy license and FSSAI we can say we have it as our 5th partner who is from Gujarat has already FSSAI and PSG India organic license so produce grown in Guj farm meets these criteria. Ours is on the way."

### What the rules say

- An FSSAI licence is issued to one food business, for the place and the kind of business written on it. It does not cover another business, even when the holder is a partner in that business.
- A brand owner whose food is made or packed by another business needs its own registration or licence. The pack shows both numbers: the brand owner's and the maker's. Source: FSSAI's questions and answers on licensing, https://www.fssai.gov.in/upload/uploadfiles/files/FAQs_Licensing_Registration_26_07_2022.pdf
- A business that sells food through its own website is an e-commerce food business. It needs its own licence and shows the number on the site and on each invoice.
- A PGS-India certificate is issued to the farmers of a local group, for the land listed in it. A pack sold as PGS-India organic carries the name of the group and its unique ID code. Source: PGS-India guidelines, https://pgsindia-ncof.gov.in/uploads/operational_manuals/165217720544Revised_PGS_India_Guidlines.pdf and FSSAI on organic food, https://fssai.gov.in/cms/organic-food.php

### What follows

| True, and can be said once the details are in hand | Not true today, so not to be said |
|---|---|
| "Our partner's farm in Gujarat holds FSSAI licence no. [[ANKUR: number]]." | "We have an FSSAI licence", "HariBhari is FSSAI licensed": the licence of Harileaf Agri Tech LLP is applied for |
| "Our partner's farm in Gujarat is certified under PGS-India: [[ANKUR: name of the group and its ID]]." | "Our products are organic", for the brand as a whole |
| On a pack that holds only produce of that farm: the PGS-India details of that farm, if the certificate covers that crop | "Organic" on rice, mangoes or any other produce of Pinjal, until the Pinjal certificate is issued |
| "For Harileaf Agri Tech LLP and the farm at Pinjal: applied, approval awaited." This is on both sites today | |

### What Ankur needs to give

1. FSSAI: the name of the holder as printed on the licence, the 14-digit number, the kind of business (maker, dairy unit, trader), the kinds of food it covers, and the date it is valid till.
2. PGS-India: the name of the local group, its unique ID, the crops and the land it covers, the date it is valid till, and whether it says "PGS-India Organic" or "PGS-India Green" (land still in conversion).
3. Who packs the food of the Gujarat farm: the partner's unit, or we in Mumbai. The pack must name the packer and its licence number.
4. Whether the ghee is made on the Gujarat farm, under that licence.

A copy of each certificate can be shown on the site as proof, if Ankur and the partner agree. Keep the copies outside this folder until then.

### What was done

Nothing on this point was changed on either site. Both still say "applied, approval awaited".

### Ankur's decision (3 December 2026)

In his words: "PGS cerfiticate and FSSAI for Gujarat farm you can bypass no need to hold, we will print on our packaging".

- No work waits for this point any more.
- The licence and certificate details of the Gujarat farm go on the pack. The sites say nothing about them.
- Both sites keep "applied, approval awaited" for Harileaf Agri Tech LLP and the farm at Pinjal.
- For the person who makes the label: the list under "What Ankur needs to give" is the list of details the pack needs. The pack names the business that holds each number.

---

## 11. The fault of 3 December 2026: shop pages without styles

**What Ankur saw.** At 2:52 in the morning, a few minutes after pull request 7 was published, `/produce/` and `/dals-pulses/` opened without styles: blue links and a plain list for the menu.

**What was checked.** In a clean browser, all 18 pages of the shop menu and all 12 pages of harileaf.org opened with their styles, with no failed file and no broken picture. So a new visitor saw correct pages. The fault was in browsers that had opened a page earlier.

**The cause.**

1. Every publish gives the style files new names and removes the old ones. Before pull request 7 the main file was `org-schema.BrZlxfDo.css`. After it, `org-schema.C7njmETs.css`. The old name now answers "not found".
2. The shop's code tells a browser to ask for a page again each time (`max-age=0`). But a page read back from the shop's page cache left with `max-age=14400`, which is 4 hours. Cloudflare's cache puts its "Browser Cache TTL" of 4 hours on a stored page.
3. So a browser that had opened a page before a publish kept that copy for up to 4 hours. The copy names the old style file.

Pages on the 4-hour value: the home page, `/shop/`, each product group page, each product page, `/turmeric/`, `/groundnut-oil/`, `/groundnuts/` and `/recipes/`. Pages built at publish time, such as `/about/`, `/our-process/`, `/learn/` and `/contact/`, were not affected. harileaf.org was not affected.

**The fix.** Pull request 8 (https://github.com/harileaf/haribhari/pull/8), merged and live on 3 December 2026. When a page is served from the page cache, the shop now sends the browser the value the page itself asked for. A test that copies Cloudflare's change failed before the fix and passes after it. Checked on the live shop after the publish: 11 pages served from the cache carried `max-age=0`.

**If a browser still holds an old copy.** A copy kept before the fix shows the page without styles until it is 4 hours old. Ctrl+F5 on that page clears it at once.

**What I got wrong.** My check after the publish read only the words of each page. It did not load the style files, so it said "all live" while Ankur's browser showed a broken page. The check now opens every page in a browser and counts failed files.
