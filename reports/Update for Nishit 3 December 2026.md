# Update for Nishit, 3 December 2026

Status: READY TO SEND. Read part 7 first: it is about order emails.

## 1. What is live now

Checked on 3 December 2026 in a clean browser, after the last publish. All 18 pages of the shop menu and all 12 pages of harileaf.org open with their styles and with no failed file.

The last check was on the evening of 3 December 2026, after pull request 15 of the shop and commit `864f417` of harileaf.org: 18 shop pages and 12 harileaf.org pages, each at 1366, 390 and 320 px. No page has a problem.

One thing to know. It is a rule, not a fault. The cart, checkout, order and review pages allow no outside script. The rule is written on purpose in `src/lib/store/csp.ts`, and `src/lib/analytics.ts` leaves Google Analytics off these pages for the same reason. So Cloudflare's visitor-count script is blocked there, and visits to these pages are not counted. The rule was not changed. Ankur decides whether cart and checkout visits should be counted.

**haribhari.com** (pull requests 6 to 15 are merged)

- `/our-process/` tells how each food is made, step by step: rice, turmeric, groundnut oil, dals, mangoes, ghee, chilli and cumin.
- `/shop/`, `/rice/`, `/spices/`, `/oils-oilseeds/`, `/dals-pulses/` and `/produce/` each show the product card of that group, with every word of the card as text.
- `/about/` has four new cards: our objective, our vision, our approach, our practice.
- `/our-process/` and `/oils-oilseeds/` name where the groundnuts and the dals are grown (pull request 9).
- Pages that come from the shop's page cache now tell the browser to ask again each time (pull request 8, part 6).
- The Privacy page shows `harileafagritech@gmail.com` in place of `privacy@haribhari.com` (pull request 10). Every page of the shop now shows only that address.
- The shop names the place of our partner's farm in Gujarat (pull request 11, fact 13): the foot of every page, the "Two farms" tile on the home page, `/about/`, `/our-process/`, the "Cumin and red chilli" card on `/spices/` and "The groundnuts" card on `/oils-oilseeds/`. Live on 3 December 2026.
- On a phone screen 320 px wide, `/oils-oilseeds/`, `/dals-pulses/` and `/produce/` no longer scroll sideways. The nutrition table of the product card now scrolls inside the card (pull request 12).

**Merged on 3 December 2026, on Ankur's yes.** No pull request is open.

- Pull request 13 (https://github.com/harileaf/haribhari/pull/13), merge commit `9f15ff8`, live. It puts Ankur's answers of the afternoon of 3 December on the shop (facts 3, 4, 6, 7, 8, 14, 15 and 16 below).
  - `/our-process/`: turmeric and dals are grown on both farms. Red chilli powder and cumin powder each have their own story, with the variety and the steps. Ghee has six steps and says where it is made today. A new card, "Bilona ghee", stands beside the ghee story.
  - `/about/`: the ghee line of the card "Our practice" changes to "Curd set in a clay pot. Churned by hand by the bilona method." The farm paragraph names the farm of each food.
  - Home page, the tile "Two farms": "Every pack names its farm." becomes "Turmeric and dals are grown on both, so their packs name both farms." On `/our-process/` the dals story says "Each product page names both farms." (fact 17, added to this pull request in the evening).
- Pull request 14 (https://github.com/harileaf/haribhari/pull/14), merge commit `8352aec`, live. `/rice/` shows six of our own farm photos: one beside "Grown in Wada, Palghar", and one on each of the five steps of "Monsoon to milling" (transplanting, the ripe field, cutting by hand, drying, paddy in the hand). The five steps are five photo cards in place of a plain list. No text changed.
  - The photos come from the code. If you upload a photo for the rice story or for one of its steps in the admin pages, your photo replaces the photo from the code.
  - A step gets its photo by words in its title. If you rename a step, check `/rice/` afterwards: a title the code does not know shows no photo.
- Pull request 15 (https://github.com/harileaf/haribhari/pull/15), merge commit `5d0de5e`, live.
  - `/refund-policy/` on a phone screen under 360 px wide: the title is 36 px in place of 48 px. Before, the word "Cancellation" was wider than the text column and ran into the page margin. `/shipping-policy/` and `/grievance/` use the same code. A new end-to-end test checks the title of all five policy pages.
  - `/our-process/`, rice: the step "Threshed and winnowed" now ends "then dried in the sun again" (fact 21).

**harileaf.org**

- `/produce/` shows the six product cards.
- `/how-we-farm/` has the section "How each food is made".
- `/about/` has the same four new cards.
- Every page shows `harileafagritech@gmail.com`. `contact@harileaf.org` is no longer on any page.
- `/how-we-farm/` and `/produce/` name the place of our partner's farm in Gujarat (fact 13). Live on 3 December 2026.
- `/how-we-farm/` and `/produce/` say turmeric is grown on both farms and is available now (facts 3 and 8). Live on 3 December 2026 (commit `7348f41`).
- `/how-we-farm/` gives the ghee steps and says where the ghee is made today (fact 7). Under the section there is a new card, "Bilona ghee", with every word also as text. Same commit.
- `/about/`: the ghee line of the card "Our practice" now reads "Curd set in a clay pot. Churned by hand by the bilona method." Same commit.
- On a phone screen 320 px wide the home page no longer scrolls sideways. The number "2 orchards" was wider than its card (commit `87a4dfb`).
- `/how-we-farm/`: the rice season has 12 photos in place of 8, and it starts with the flooded plot. Five of them are new, from the folder of 56 photos Ankur added on 3 December. `/our-farm/` has a new river photo under the table of facts (commit `5199a49`). The full list is in `Farm photos used on both websites.md`.
- Every photo keeps its space before it loads, so a page no longer moves when a photo arrives. Five older photos had this fault (commit `4e0e989`).
- `/how-we-farm/`, rice season, photo 7: two workers cutting ripe paddy by hand. It takes the place of the reaper photo. `/our-farm/`: the river photo is captioned "The Pinjal river, with cattle grazing on its bank." (commit `e4ab4b1`, facts 18 and 19).
- On a desktop the three photos beside a wide photo load a sharper file (commit `f860ea3`).
- `/how-we-farm/`, the rice card: "It dries in the sun, then is threshed and winnowed by hand. The grain is then dried in the sun again." (commit `864f417`, fact 21).

**Print designs for the farm (not on the websites)**

- On 3 December 2026 Ankur asked for a farm gate board, three warning boards for the electric fence, and a staff T-shirt. The designs are on `main` of `harileaf/harileaf-website`, in the folder `print-designs/` (commit `3a579c2`). They are print files. No page of harileaf.org or of the shop changed. The site was checked after the publish: 12 pages of harileaf.org at 1366, 390 and 320 px (36 loads, 375 images). Every page opened with its styles, and no page scrolls sideways. One thing was seen once: a photo of the photo strip on `/our-farm/` came back with error 500, while the check asked for about 100 strip photos in the same second. The same photo then loaded 18 times out of 18. No file of the site changed in this commit, so it does not come from the print designs. If a visitor ever reports a missing photo in the strip, look at `/api/photos/image` first.
- Later on 3 December (commit `6f05431`) Ankur gave the GST number for the gate board, and took the farm name and the phone number off the fence board. Both are done. The same day Ankur said the number may be public and confirmed the Marathi and Hindi wording. So the gate board file with the number is on GitHub (commit `041c0f3`). Live check after this publish: 12 pages of harileaf.org at 1366, 390 and 320 px (36 loads, 375 images). Every page opened with its styles, every image loaded, and no page scrolls sideways.
- The gate board and the fence board can go to the board maker. The T-shirt waits for the colour, the sleeve print and the 7 sizes. `reports/Farm gate board, fence warning board and staff T-shirt.md` has every detail.
- No photo on either site was changed to show the new shirt. When the staff have the shirts (Ankur's date: about 17 December 2026), new photos can take the place of the cutting photo (fact 19).

**GST number and company name on both websites**

- Ankur asked on 3 December 2026 for the GST number on both websites. **harileaf.org: live** (commit `5b12bf0`). The footer of every page reads "© 2026 Harileaf Agri Tech LLP. GSTIN 27AATFH0091H1Z5". The Registrations page has a new first part, "Registrations we hold", and the About page shows the number in "Who we are". Live check: 12 pages at 1366, 390 and 320 px (36 loads, 375 images), every page with its styles, every image loaded, no sideways scroll, the number in the footer of all 36.
- **haribhari.com: live.** Pull request 16 (https://github.com/harileaf/haribhari/pull/16) was merged on Ankur's yes on 3 December 2026, merge commit `fcd22a6`. Live check after the publish, in a clean browser: 18 pages from the menus and the footer, the cart and two product pages, at 1366, 390 and 320 px (60 loads, 438 images). Every page opened with its styles, every image loaded, no page scrolls sideways, and all 60 loads show the new footer with the company name and the GST number each on one line. The new answer on the home page was opened and read. The footer of every page reads "HariBhari is a brand of Harileaf Agri Tech LLP. GSTIN 27AATFH0091H1Z5. Seller details", the copyright line names the company, and the first answer on the home page ("What is HariBhari?") names it too. Before today the shop showed the legal name on product pages and on the Grievance Officer page only.
- Nishit: the shop's footer takes the legal name and the GSTIN from `src/lib/seller.ts`. The Grievance Officer page and the invoices take them from Admin, Settings. Keep the two the same.
- Backlinks: no real website links to either site yet. `reports/Trust on both websites - GST number, company name and backlinks.md` has the check, the steps, and 13 points to build more trust.

## 2. Facts Ankur confirmed on 3 December

Use these when you write product text.

1. Paddy is cut by hand. The reaper on the farm clears grass.
2. The seed for red rice, okra and Karjat 3 rice is selected seed from the Konkan Krishi Vidyapeeth.
3. Turmeric is the Salem variety. It is grown on our farm at Pinjal and on our partner's farm in Gujarat. Turmeric from both farms is available now. More is expected from February 2027. The steps are the same on both farms: boiled, dried in the sun for about two weeks, ground on a stone chakki. (Changed on 3 December: before, this fact said the turmeric came only from the partner's farm.)
4. Cumin and red chilli come from our partner's farm in Gujarat. The seed is bought from the government Krishi centre near that farm. The chilli is the Reva variety, a hybrid developed by Sagar Biotech of Gujarat. The cumin is of two varieties, Gujarat Cumin 4 (GC-4) and Gujarat Cumin 5 (GC-5), both developed by Sardarkrushinagar Dantiwada Agricultural University (SDAU).
5. The groundnuts, for the oil and sold raw, are grown on our partner's farm in Gujarat. The cold-pressed oil is made there. Wood-pressed oil is made on order.
6. The dals: each of the four (tur, urad, moong and masoor) is grown on both farms, our farm at Pinjal and our partner's farm in Gujarat.
7. Ghee: bilona method. Today it is made on our partner's farm in Gujarat, from the milk of the Gir cows kept there. Ankur expects to start making ghee at Pinjal as well by March 2027; Pinjal has Gir cows and desi cows. Churned by hand, heated in a clay pot over a fire of dried cow dung cakes, packed in 5 kg, 10 kg and 15 kg tins. The full steps are in job 6. Ghee is not on sale on the site yet. (Changed on 3 December: before, this fact said "milk of our Gir cows and desi cows".)
8. Pepper and cumin are sown at Pinjal. Their first harvest is expected from February 2027. Turmeric from Pinjal is already available (fact 3).
9. Millets are grown at Pinjal.
10. Raw groundnuts are in stock. The pack sizes stay as they are: 250 g, 500 g and 1 kg.
11. The FSSAI and PGS-India details of the Gujarat farm go on the pack, not on the sites.
12. One email address on both sites: `harileafagritech@gmail.com`.
13. Our partner's farm in Gujarat is at Sankrola village, Bhesan taluka, Junagadh district, Gujarat, PIN 362020. It is in the Saurashtra region. In product text write "our partner's farm at Sankrola, Junagadh district, Gujarat".
14. Red chilli powder: the chillies are dried whole in the sun for 15 to 20 days, in an open yard. The stems are removed. The seeds are kept in, or partly removed, to set how hot the powder is. Ground slowly on stone. No colour is added. No oil is added (Ankur's words: "we will never add oil").
15. Cumin powder: the seed is sieved by hand on wire-mesh sieves (chalno) and winnowed in the wind (upanvu). It is ground raw, not roasted, on a stone chakki (ghanti).
16. In earlier seasons the Gujarat farm also grew the chillies Reshampatti and Gholar (Bhavnagari). They are not what is sold now. `/our-process/` says so in one line. Those names do not go on the chilli powder product page.
17. A pack of turmeric or dal names both farms: our farm at Pinjal, Wada, and our partner's farm at Sankrola. A lot cannot be traced to one of the two farms. The product page names both farms too.
18. The river in the photo on `/our-farm/` is the Pinjal river.
19. The photo of two workers cutting paddy by hand may be used, with the name printed on one T-shirt. The worker in the drying photo has agreed to be shown. Within two weeks the 7 staff of the farm get T-shirts printed with our brand name.
20. The nursery photo on `/how-we-farm/` shows the seedlings before they are rolled into mats. Its caption stays.
21. The paddy is dried in the sun before threshing and again after it.

## 3. Your jobs in the admin pages

1. **Raw groundnuts: leave as they are.** The shop shows "Sold out", with packs of 250 g, 500 g and 1 kg. Ankur's words of 3 December: "keep groundnut as it is - will check and reply later". Do not change the stock or the pack sizes until he gives the numbers.
2. **`/groundnut-oil/` and `/groundnuts/`, and the two product pages under `/oils-oilseeds/`.** They say the groundnuts are grown in Wada. Change them to the Gujarat farm:
   - "Girnar 4 groundnuts from our farm in Wada, pressed in small batches…" becomes "Girnar 4 groundnuts from our partner's farm in Gujarat, pressed in small batches…"
   - "grown at HariLeaf Farms in Wada, Palghar" becomes "grown on our partner's farm in Gujarat"
   - "grown on our own farm" and "From our own farm, HariLeaf Farms in Wada, Palghar" become "grown on our partner's farm in Gujarat" and "From our partner's farm in Gujarat"
   - "Girnar 4, grown in Wada, Palghar" and "Girnar 4, grown in Wada" become "Girnar 4, grown on our partner's farm in Gujarat"
   - "We grow it on our farm in Wada, Palghar" becomes "It is grown on our partner's farm in Gujarat"
   - "Grown, dried and sorted on our farm." becomes "Grown, dried and sorted on our partner's farm in Gujarat."
3. **`/turmeric/` and `/spices/`.** This job changed on 3 December (fact 3): turmeric is grown on both farms. If you have already changed these lines, change them once more.
   - "Turmeric from our farm" becomes "Turmeric from our farm in Wada and our partner's farm in Gujarat"
   - "Boiled and sun-cured on our farm" (it is there twice) becomes "Boiled and sun-cured on the farm"
   - "Red chilli from our farm is coming soon." becomes "Red chilli from our partner's farm in Gujarat is coming soon."
4. **`/dals-pulses/`, the first lines of the page.** "Tur, urad, moong and masoor dal from our farm in Wada, Palghar: …" becomes "Tur, urad, moong and masoor dal from our farm in Wada (Palghar) and our partner's farm in Gujarat: …"
5. **Dals, when a dal goes on sale.** Each dal is grown on both farms (fact 6). The product page names both farms (fact 17). You do not need to ask which farm a lot is from. Enter these steps on its product page:
   1. Harvested and cleaned. The crop is harvested and the grain is cleaned. Name both farms here: our farm in Wada (Palghar) and our partner's farm at Sankrola, Junagadh district, Gujarat.
   2. Split, not polished. The dal is split. After splitting it is not buffed with oil or water.
   3. Packed with its batch. Every pack carries a batch code and the date it was packed.
6. **Ghee, red chilli powder, cumin powder.** The facts are now complete. Do not make a product page until Ankur says the product is on sale and gives its price and pack sizes. When he does, enter the steps from section 6 of `HariBhari making stories and search wording.md`. They are the same steps as on `/our-process/`. Three rules:
   - Ghee: the cows at Sankrola are our partner's. Do not write "our Gir cows" for ghee made there.
   - Red chilli powder: Reva is a hybrid. Do not call it desi, native or heritage. Ask Ankur whether the pack on sale has the seeds kept in or partly removed, and write only that.
   - Cumin powder: it is ground raw. Do not write "roasted".
7. **The place of the Gujarat farm.** In jobs 2, 3 and 4, the first time a page names that farm, write "our partner's farm at Sankrola, Junagadh district, Gujarat" in place of "our partner's farm in Gujarat". After that, "our partner's farm in Gujarat" is enough on the same page. Keep the words "our partner's farm" each time. Do not write Rajkot or Vadiya: the census lists Sankrola under Bhesan taluka of Junagadh district.
8. **`/rice/`, the step "Sun-dried".** Its text is in the database. Today it reads "The paddy dries in the sun before threshing, so it mills cleanly and stores well." Add the second drying (fact 21): "The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well."

After you save a change in the admin pages, the page on the site shows it within a minute or two.

A shorter list of all admin jobs, with the state of each and a read-only prompt for the Chrome agent, is in `reports/Admin jobs on haribhari.com and the prompt for the Chrome agent.md`.

**Update, 4 December 2026: do not type jobs 2, 3, 4 and 8 by hand.** Ankur ran the read-only prompt. The old lines are in more fields than this list shows: 98 fields in 23 admin pages. The exact old and new line of each field, checked with the shop's wording checker, is in `reports/Chrome agent prompts B1 to B6 - new lines for the admin pages.md`. Ankur runs the six prompts in Chrome. B1 and B2 asked for his yes before each save; from B3 on the agent saves and moves to the next page, as he asked. State on 4 December 2026:

- Prompt B1 (the second drying on the rice pages, job 5) is done and checked on the live shop.
- Prompts B2 and B3 (groundnut oil and raw groundnuts: the story part of the two products, the category text and the two landing pages) are done and checked on the live shop. These pages now name our partner's farm in Gujarat.
- Prompt B5 (dals: the category text and the story part of the four products) is done and checked on the live shop. These pages now name both farms.
- Prompt B4 (turmeric and spices) is done and checked on the live shop. The two turmeric products, `/turmeric/` and `/spices/` now name both farms.
- Prompt B6 (the product form of the four dals, and one corrected heading on the tur dal page) is done and checked on the live shop. The dal pages now name both farms in every line.
- B6 skipped groundnut oil and raw groundnuts, because their best-before field was empty. A short prompt, B7, was added for them. Ankur ran it and gave the two numbers: 365 days for groundnut oil and 180 days for raw groundnuts. It is done and checked on the live shop. The packs must carry the same numbers.
- So all seven prompts are done: 99 of 99 fields are live, and no old line is left on the 18 pages that were compared.
- The field "Scheme" of the two groundnut products and the four dals is "None" until the certificate is issued. Ankur decided this. The agent found "None" already on all six products, so nothing had to change.
- Found and fixed on 4 December 2026: on a small phone, the panel "Product information" on a product page was wider than the screen when a shopper opened it. Pull request 18 of the shop is merged and live. On a phone each label in the panel now stands over its value.
- One line came from the shop's code: "From our farm" over "About …" on every product page. It now reads "From the farm". Pull request 17 of the shop was merged on 4 December 2026 and is live.
- Two facts from Ankur, 4 December 2026: the turmeric from our partner's farm in Gujarat is also grown without synthetic fertilisers or pesticides. Orders are packed in Gujarat, at Pinjal or in Mumbai, by work load.

## 4. Words to keep out

The shop's checker blocks some of these. Keep all of them out of product text.

- "organic", until the certificate for that farm is issued. This also holds for food from the Gujarat farm. Ankur's decision of 3 December: the certificate and licence details of that farm are printed on the pack. They are not written on the sites.
- natural, fresh, pure, traditional, authentic, genuine, real, original.
- Any line on what a food does for health.
- "lab-tested", unless the lab report is in hand.
- The registered names "Gir Kesar", "Wada Kolam" and "Dahanu Gholvad Chikoo".
- "We have an FSSAI licence" or "FSSAI licensed". Both sites say "applied, approval awaited".
- Prices. Only Ankur gives prices.

## 5. The cards

- There are eleven cards: six product cards, four company cards and one making card, "Bilona ghee" (new on 3 December).
- The ghee card says where the ghee is made today: our partner's farm at Sankrola. When ghee is also made at Pinjal, the card must change.
- The pictures are made from `reports/HariBhari infographic/infographic.html`. The same words are in `src/lib/product-cards.ts` in both repositories.
- A card's picture and its text must change together. Do not change one alone. Tell Ankur what should change.

## 6. The fault of 3 December: pages without styles

A few minutes after pull request 7 was published, Ankur saw `/produce/` and `/dals-pulses/` without styles: blue links and a plain list for the menu.

- **Cause.** Every publish gives the style files new names and removes the old ones. The shop told browsers to keep some pages for 4 hours. So a browser that had opened a page before the publish asked for a style file that was gone.
- **Who saw it.** Only a person who had opened that page in the 4 hours before a publish. A new visitor saw the correct page.
- **What to do if you see it.** Press Ctrl+F5 on that page.
- **The fix.** Pull request 8, merged and live on 3 December. A browser now asks for the page again each time, so a publish cannot leave it with old file names. Checked on the live shop: 11 cached pages now say "keep for 0 seconds" where they said 4 hours.
- harileaf.org does not have this fault.

## 7. Email: one address, and a fault to check

Ankur's instruction of 3 December: `harileafagritech@gmail.com` on both websites. The full note is `reports/Email addresses and enquiry forms.md`.

1. **Order emails may not be reaching customers.** haribhari.com has none of the DNS records that Resend needs: no sender key, no `send` name, no DMARC. harileaf.org has them, from the time the shop ran there. Resend refuses mail from a domain that is not verified. Please open `/admin`: the line "background task(s) failed permanently" shows it. Then verify haribhari.com in Resend and send a test order. The steps are in part 2 of the note.
   - Checked on 4 December 2026: the first page of `/admin` shows no such line, and the DNS records are still missing. The shop's code skips an email without an error when the key `RESEND_API_KEY` is not set. So the likely reading is that the key is not set on the live shop and no order email goes out. Please look in Cloudflare, in the shop's Variables and Secrets, whether that name is in the list. Look at the name only.
2. **The sender stays `orders@haribhari.com`.** Resend cannot send from a Gmail address. Replies already go to the "Customer care, Email" field.
3. **`/admin/settings`.** Check four fields: Customer care email, Grievance officer email, New-order email and Low-stock email. Each should hold `harileafagritech@gmail.com`.
4. **Old addresses.** Mail to `care@`, `privacy@` and `orders@haribhari.com` cannot be delivered: the domain has no MX record. Cloudflare Email Routing can forward all of it to the Gmail inbox (part 4 of the note).
5. **Forms on harileaf.org.** The four enquiry forms use one Web3Forms key, so they send to one inbox. A test from each form settles it (part 3 of the note).

## 8. Search Console

Ask Google to read these pages again (URL inspection, then "Request indexing"). Whoever has the login does it, you or Ankur.

- harileaf.org: `/about/`, `/produce/`, `/how-we-farm/`
- haribhari.com: `/` (the first answer changed on 3 December), `/our-process/`, `/about/`

A page can take days or weeks to show in Google. We cannot promise a rank.

## 9. Where to read more

`reports/HariBhari making stories and search wording.md`:

- Section 6: text for the admin pages, and the product page lines that do not match Ankur's answers.
- Section 7: Ankur's answers and what is still open. The sixth set (turmeric, dals, chilli, cumin, ghee) is the newest.
- Section 10: FSSAI and PGS-India, and Ankur's decision.

`reports/Email addresses and enquiry forms.md`: the order emails, the settings fields, the forms and the old addresses.

`reports/Farm photos used on both websites.md`: every farm photo, its page and its source file. `reports/photo-tools/`: the two scripts that crop, correct and export the photos.

`reports/Farm gate board, fence warning board and staff T-shirt.md`: the three print designs, where the files are, what is on each, and what Ankur must still confirm. The files are in `print-designs/` on `main`.

`reports/Trust on both websites - GST number, company name and backlinks.md`: where each site shows the GST number and the company name, what backlinks we have, the listings to make, and what else builds trust.

## Check before sending

- Open placeholders: none.
- Part 3, job 1: nothing to do until Ankur gives the stock of raw groundnuts.
- Part 1: no pull request of the shop is open. Pull requests 13, 14 and 15 were merged on 3 December 2026, on Ankur's yes.
- Part 1: one decision is open for Ankur. Should visits to the cart and checkout pages be counted? Today the shop's own rule keeps every outside script off those pages.
- Part 1, print designs: Ankur confirmed the wording and that the GST number may be public. Still open: the T-shirt choices (part 7 of `Farm gate board, fence warning board and staff T-shirt.md`). Whether the farm is a place of business in the GST registration is a tax point, and the fence machine is a legal and safety point.
- Part 7, point 1 is a conclusion from the DNS records. Nishit confirms it in `/admin`.
- This file and the reports named in part 9 are on GitHub: repository `harileaf/harileaf-website`, branch `docs/seo-reports`, folder `reports/`. That copy is updated after each yes from Ankur. This version covers the work up to pull request 16 (merged) and commit `5b12bf0` of harileaf.org.
- No attachment.
