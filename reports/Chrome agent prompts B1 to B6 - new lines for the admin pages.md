# Chrome agent prompts B1 to B6: the new lines for the admin pages

Written on 4 December 2026 for Ankur and Nishit.

On 4 December 2026 Ankur pasted the report of Prompt A, the read-only prompt of 3 December. This note holds what the report showed, what was checked after it, and the prompts that change the text: six at first, B1 to B6, and a seventh, B7, added on 4 December 2026 for the two products that B6 had to skip. Each prompt gives the old line and the new line of every field. B1 and B2 wait for Ankur's yes before each save. B3 to B7 save without it (part 4).

## 1. What the report of Prompt A showed

| Point | Result |
|---|---|
| `/admin`, first page | No warning line. No line "background task(s) failed". Counters: To pack 2, To ship 1, Pre-orders waiting 0, Open refunds 0 |
| Settings: legal name and GSTIN | "Harileaf Agri Tech LLP" and `27AATFH0091H1Z5`. Same as the footer of the shop |
| Settings: the four email fields | Each holds `harileafagritech@gmail.com` |
| Settings: trade name | "HariLeaf". Ankur's decision is still open (part 9) |
| Settings: customer care phone | One number, 9820966177. Product pages show only this number. The footer and the Contact page show both numbers |
| Settings: FSSAI field | Holds the application number. The shop prints it as "FSSAI application no." |
| Settings: Google review link | Empty. It waits for the Google Business Profile |
| Products | 5 on sale (3 rices, 2 turmeric). 6 sold out (groundnut oil, raw groundnuts, 4 dals). 12 hidden drafts |
| Turmeric, "Curcumin lab-tested" | In three places on each of the two products: an icon label, the search description, and the note of a claim. No batch and no lab report is entered |
| Old lines | Found in more fields than the list of 3 December had. See part 2 |
| Reviews | None waiting, none approved |

Two things in the report that are not faults:

- The agent wrote that Question 2 on `/admin/pages/groundnuts` ("What variety are they?") does not match its answer. It does match. The answer starts "Girnar 4, a groundnut variety released in India by ICAR's Directorate of Groundnut Research…". The agent had copied only the second sentence.
- "Not found on `/admin/pages/spices`" and "not found on `/admin/pages/rice`": those lines are stored on the products, and the pages show them from there. The prompts below change them on the products.

## 2. What was checked after the report

- 18 live pages of the shop were read in full on 4 December 2026, and their text was saved for the comparison after the saves. The shop's seed files were read for the stored text of the groundnut and dal products.
- 94 of the 98 old lines are on those live pages, word for word. The other 4 cannot be seen on a public page: one is a note that is not shown to shoppers, and three are search descriptions longer than 155 characters, which the shop cuts. Their text comes from the seed files.
- The names of the fields and buttons in the prompts were read from the code of the admin pages.
- Result: 98 changes in 23 admin pages. The list of 3 December had 11 lines. One correction was added later on 4 December 2026 (the origin heading of tur dal, last page of B6), so the table in part 5 counts 99 changes. The extra ones are lines such as "Grown on our farm" over a step, "HariLeaf Farms team, Wada, Palghar" in the box "Grown by", the row "Grown at", and the headline "Groundnuts from our own field."
- Every new line was run through the shop's own wording checker (`src/lib/store/claims.ts`, not changed), in its strictest setting. None was blocked.
- Every new line is inside the length limit of its field. Every search description is 155 characters or shorter, so the shop does not cut it.
- Lines about rice, mango, chikoo and muskmelon that say "Wada" were left alone. They are true.
- The hidden drafts (Indrayani and Suvarna rice, whole cumin, cumin powder, red chilli powder, the fruits) were left alone. The three spice drafts say "our farm in Gujarat". They must say "our partner's farm" before they go on sale. That is part of the job for those products (Update for Nishit, part 3, job 6).

## 3. Two fields that can stop "Save product"

The admin page checks the whole product when "Save product" is pressed. Two fields can stop that save. The story part of a product has its own save and is not stopped by them, so B1 to B5 can run now.

1. **Best before, for groundnut oil and raw groundnuts. Closed on 4 December 2026:** Ankur gave 365 days for groundnut oil and 180 days for raw groundnuts, and prompt B7 entered them. The numbers on the shop must stay the same as the numbers printed on the packs. How it stood before: the live pages of these two products show no best-before line, and the seed file left the field empty. The admin page refuses to save an active product without it ("Best-before period is required on the listing"). Ankur gives the number of days that is printed on each pack. Enter it in the product, under "Listing information", field "Best before (days from packing)". The four dals show "270 days from packing", so they are not held up. B6 skipped both groundnut products for this reason on 4 December 2026. Prompt B7 asks Ankur for the two numbers, types them in, and changes the 9 text fields in the same save.
2. **Organic scheme, for the two groundnut products and the four dals. Closed.** The seed files set the field "Scheme" to "PGS-India Organic" with no certificate number, and the admin page refuses a save in that state ("Enter the certificate number for this scheme"). Ankur said on 4 December 2026: "Scheme" is "None" until the certificate is issued. When the agent ran B6 on 4 December 2026, it read the field on all six products: each already held "None", with no certificate number. So nothing had to change. Checked in the shop's code (`organicCopy` in `src/lib/store/claims.ts`): without a certificate number the shop shows no organic line and no badge, whatever the scheme is.

Each of the six products has a photo on the live page, so the rule "at least one photo" does not stop a save.

B6 reads the fields first. It skips a product that has no best-before days, and says so. B4 reads the same fields for the two turmeric products, and skips a product that the admin page would refuse.

## 4. How the prompts work

- Each prompt is complete. Paste one prompt into the Claude extension in Chrome, with `https://haribhari.com/admin` open and logged in.
- On each admin page the agent first shows a table: the field, the text in it now, the new text. Then it asks "Yes to save this page?" and waits.
- If a field does not hold the old line any more, the agent leaves it alone and shows what is there.
- Prompts B3 to B7 are written without the yes on each page. Ankur asked for that on 4 December 2026, first for B3 and then for B4 to B6. B7 asks one question at the start, for the two best-before numbers, and then runs without a stop. In these prompts the agent saves a page and goes to the next one, and gives one list at the end. The other checks stay: the old line must match, a refused save stops the job, and the agent never presses "Publish". The saves of products and categories go live at once, so the live pages are compared after each prompt.
- Three kinds of save:
  - A product has two parts with two buttons: "Save product" for the form, "Save story" for the story part. Both go live at once.
  - A category has one button for each category, for example "Save Dals & Pulses". It goes live at once.
  - A landing page (`/admin/pages/…`) has "Save draft" and "Publish". The agent presses only "Save draft". Ankur presses "Publish" himself and confirms the box that the browser shows. The agent is told not to press it, because a browser box can stop the extension.
- If a save is refused, the agent copies the message and stops. Paste the message here.
- After a save, the page on the site shows the change in a minute or two.

## 5. The order

| Prompt | What | Admin pages | Changes | State |
|---|---|---|---|---|
| B1 | Rice: the second drying | 3 | 3 | Done on 4 December 2026, checked on the live shop |
| B2 | Groundnut oil and raw groundnuts: the two products and the category | 3 | 16 | Done on 4 December 2026, checked on the live shop |
| B3 | Groundnut oil and raw groundnuts: the two landing pages | 2 | 11 | Done on 4 December 2026, checked on the live shop |
| B4 | Turmeric and spices | 4 | 12 | Done on 4 December 2026, checked on the live shop |
| B5 | Dals: the category and the story part of the four products | 5 | 31 | Done on 4 December 2026, checked on the live shop |
| B6 | Groundnut and dal products: the product form | 7 | 26 | Done for the four dals on 4 December 2026, checked on the live shop. The two groundnut products were skipped (see B7) |
| B7 | Groundnut oil and raw groundnuts: the best-before days and the product form | 2 | 9 | Done on 4 December 2026, checked on the live shop |
| | Total | 24 | 99 | B7 repeats two pages of B6, so it is not counted again |

**B1 is done.** Ankur ran it on 4 December 2026 and pasted the agent's answer. The 18 live pages were read again after it. The new line is on `/rice/` and on the three rice product pages. One line changed on each of these four pages, and the other 14 pages are the same as before. This check compared the text of the pages, not their layout.

**B2 is done.** Ankur ran it on 4 December 2026. The agent saved the story part of groundnut oil and of raw groundnuts and the category box; no field was different from the old line. The 18 live pages were read again after it. All 16 new lines are live: on the two product pages, on `/oils-oilseeds/`, and on `/groundnut-oil/` and `/groundnuts/`, which show the products' steps and origin story. Nothing else changed on these pages, apart from "From the farm" (part 8). Until B3 and B6 run, these pages name our partner's farm in some lines and Wada in others: the hero, facts and questions of the two landing pages (B3) and the summary, description and search description of the two products (B6).

**B3 is done.** Ankur ran it on 4 December 2026 and pressed "Publish" on both pages. The 18 live pages were read again after it. All 11 new lines are live on `/groundnut-oil/` and `/groundnuts/`, and nothing else changed on the 18 pages. The two pages were also opened in a clean browser with styles loaded, on a 320 px phone and on a 1366 px screen: the new headline "Girnar 4 groundnuts, sorted by hand." fits, and no page scrolls sideways.

**B4 is done.** All 12 new lines are live. The last two, on `/turmeric/`, went live when Ankur published that page on 4 December 2026 at 3:12 am; the page was read again after it, and opened in a clean browser on a 320 px phone and a 1366 px screen. The small line over its title now takes two lines on the phone and fits. How B4 went, step by step: Ankur pasted the agent's list on 4 December 2026: all four pages saved, no field different, no page skipped. "Scheme" is "None" on both turmeric products, with best-before 365 days (powder) and 540 days (fingers). Both landing pages said "Published" before the agent started, and each holds a saved draft after it. The live shop was read after the deploy of pull request 18 and again after that list. Live at that time: the 6 new lines of the two turmeric products, and the 4 new lines of `/spices/` (the search title, the search description, the small line over the title and the red chilli note). The three pages were opened in a clean browser with styles loaded, on a 320 px phone and on a 1366 px screen: the longer small line over the title of `/spices/` takes two lines on the phone, each new line fits, and no page scrolls sideways. Not live at that time: the 2 lines of `/turmeric/`. That page still showed "Turmeric from our farm" and the old search description. Its draft was saved, but it was not published. Ankur wrote "pressed publish" with the agent's list. After that the page was fetched past the page cache, so its text came fresh from the database: it is still the old text, while `/spices/` fetched the same way holds the new text. So the page cache is not the reason, and the publish of `/admin/pages/turmeric` has not gone through. It can be one of three: "Publish" was pressed on the spices page only; the box that the browser shows after "Publish" was not confirmed; or the page showed "Not published. Please fix:" with a list. How it stood earlier the same day: Ankur wrote on 4 December 2026 that B3 and B4 are published. The live shop was read twice after that: `/turmeric/`, `/spices/` and the two turmeric product pages still show the old lines, all 12 of them. The agent's list for B4 was not pasted, so the reason is not known. It can be one of three: the prompt was not run; the agent skipped the two products because of the field "Scheme" and the two drafts wait for "Publish"; or a save was refused and the agent stopped. The agent's list says which. Ankur wrote again later on 4 December 2026 that he pressed "Publish" on turmeric and spices. The live shop was read twice more after that: the four pages still show the old lines. "Publish" only puts a saved draft on the site. The two turmeric product pages change at once when the agent saves them, and they have not changed. So the most likely reading is that the agent has not run prompt B4 yet: paste the prompt first, then press "Publish" on the two pages.

**B5 is done.** Ankur ran it on 4 December 2026. The agent saved the category box and the story part of the four dals; no field was different and no page was skipped. The 18 live pages were read again after it. All 31 new lines are live on `/dals-pulses/` and on the four dal product pages, and nothing else changed. The five pages were also opened in a clean browser with styles loaded, on a 320 px phone and on a 1366 px screen: each longer line fits, and no page scrolls sideways. One line needs a correction, and it is my wording: on the tur dal page the new heading "Tur, a slow crop" stands over a story that starts "Tur is a slow crop." The last page of B6 changes the heading to "Tur from two farms". Until B6 runs, the summary, description and search description of the four dals still name only Wada.

**B6 is done for the four dals.** Ankur ran it on 4 December 2026. The agent saved the product form of tur, urad, moong and masoor dal, 4 fields each, and the corrected heading on the tur dal page. No field was different. "Scheme" already held "None" on all six products, so the agent changed no scheme. It skipped groundnut oil and raw groundnuts, because their best-before field is empty. The 18 live pages were read again after it. All 17 new lines are live on the four dal product pages, and the other 14 pages are the same as before. The four pages were also opened in a clean browser with styles loaded, on a 320 px phone and on a 1366 px screen: each longer line fits, and no page scrolls sideways. The dal pages now name both farms in every line that the admin pages hold. Still old on the two groundnut product pages: 9 fields (B7).

**B7 is done.** Ankur ran it on 4 December 2026 and gave the agent the two numbers: 365 days for groundnut oil and 180 days for raw groundnuts. The agent typed them in and saved both products; no field was different. The 18 live pages were read again after it. On each of the two product pages the summary, the description, the row "Grown at" and the search description now name our partner's farm in Gujarat, and a new row reads "Best before 365 days from packing" (oil) and "Best before 180 days from packing" (raw groundnuts). The other 16 pages are the same as before. The two pages were also opened in a clean browser with styles loaded, on a 320 px phone and on a 1366 px screen: the new lines fit. No line on the five groundnut pages names Wada or our own farm any more. One line is left on `/oils-oilseeds/`, "Grown by HariLeaf Farms", which is in the shop's code (part 8).

Found during that check, and older than these saves: the panel "Product information" on a product page is too wide for a small phone when a shopper opens it (part 8).

**All seven prompts are done.** A last check on 4 December 2026 took each of the 99 changes and looked for its new line and its old line in the text of the 18 live pages. 97 new lines are on a live page. The other two cannot be seen there, and that is expected: the heading "Tur, a slow crop" was replaced by "Tur from two farms" (itself one of the 97), and the evidence note of raw groundnuts is not shown to shoppers. For those two, the agent's own reading of the field after a reload is the proof. No old line is left on the 18 pages. Two short old lines, "Grown on our farm" and "Groundnuts from", still match, but only as the start of the new lines "Grown on our farm and our partner's farm" and "Groundnuts from our partner's farm".

After each prompt, paste the agent's last list here. The live pages are then read again and compared with the text of 4 December, line by line, so that only the planned lines have changed. After B4, the long small line over the title on `/turmeric/` and `/spices/` is also checked on a phone-width screen.

## 6. The wording rule used

- Food from the Gujarat farm alone (groundnuts, groundnut oil, red chilli): "our partner's farm in Gujarat".
- Food from both farms (turmeric, the four dals): "our farm in Wada (Palghar) and our partner's farm in Gujarat".
- The full place, "our partner's farm at Sankrola, Junagadh district, Gujarat", is written once on a page: in the origin story, or in the first long text. Short lines (summary, labels, search description) use the short form. This makes the rule of 3 December more exact: before, it said "the first time a page names the farm".
- "our farm", "our own field", "we grow" and "HariLeaf Farms in Wada" are taken out of every line about food from the Gujarat farm.
- On `/groundnuts/` the headline "Groundnuts from our own field." becomes "Girnar 4 groundnuts, sorted by hand." The place is in the line under it.
- On `/spices/` the search title "Spices from Our Farm | HariBhari" becomes "Stone-Ground Turmeric and Spices | HariBhari". This is the title Google shows. Say no to that one field if the old title should stay.

## 7. The prompts

### Prompt B1. Rice: the second drying

One line in three products. Done: Ankur ran it on 4 December 2026 and the three saves were checked on the live shop. The prompt stays here as the record.

| Admin page | Fields to change | Save button |
|---|---|---|
| The product "Kolam Rice from Wada" (address /admin/products/3) | 1 | Save story |
| The product "Karjat 3 Rice" (address /admin/products/4) | 1 | Save story |
| The product "Red Rice" (address /admin/products/5) | 1 | Save story |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. Show me a table with three columns: the field, the text in it now, the new text. If the text in a field is not the same as OLD below, write DIFFERENT in the table, show me the whole text of that field, and leave that field out of the job. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Then ask me "Yes to save this page?" and wait. Do not type or press anything until I answer yes. If I answer no, go to the next page.
4. After my yes, put the NEW text in each field. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks.
5. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
6. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
7. Then reload the page, read the changed fields again and tell me whether each one holds the NEW text.
8. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
9. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

PAGE 1 of 3. Open the product "Kolam Rice from Wada" (address /admin/products/3).
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Timeline, the step with the title "Sun-dried", field "Text"
OLD: The paddy dries in the sun before threshing, so it mills cleanly and stores well.
NEW: The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well.

PAGE 2 of 3. Open the product "Karjat 3 Rice" (address /admin/products/4).
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Timeline, the step with the title "Sun-dried", field "Text"
OLD: The paddy dries in the sun before threshing, so it mills cleanly and stores well.
NEW: The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well.

PAGE 3 of 3. Open the product "Red Rice" (address /admin/products/5).
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Timeline, the step with the title "Sun-dried", field "Text"
OLD: The paddy dries in the sun before threshing, so it mills cleanly and stores well.
NEW: The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well.

END. Give me one list: each page, saved or not saved, and each field that was DIFFERENT.
```

### Prompt B2. Groundnut oil and raw groundnuts: the two products and the category

The story part of the two products, and the category text. These saves do not need the best-before days. Done: Ankur ran it on 4 December 2026 and the three saves were checked on the live shop. The prompt stays here as the record.

| Admin page | Fields to change | Save button |
|---|---|---|
| The product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6) | 7 | Save story |
| The product "Raw Groundnuts (Girnar 4)" (address /admin/products/7) | 7 | Save story |
| The page /admin/categories, the box "Edible Oils & Oilseeds" | 2 | Save Edible Oils & Oilseeds |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. Show me a table with three columns: the field, the text in it now, the new text. If the text in a field is not the same as OLD below, write DIFFERENT in the table, show me the whole text of that field, and leave that field out of the job. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Then ask me "Yes to save this page?" and wait. Do not type or press anything until I answer yes. If I answer no, go to the next page.
4. After my yes, put the NEW text in each field. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks.
5. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
6. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
7. Then reload the page, read the changed fields again and tell me whether each one holds the NEW text.
8. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
9. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

PAGE 1 of 3. Open the product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6).
Scroll down to the part "Story sections". The save button for this part is "Save story".
On this page the message "Saved, with 1 thing to check" about a lab value is expected. Copy it and go on.

Field: Buy box, icon row, "Icon 1", field "Label"
OLD: From groundnuts we grow
NEW: Groundnuts from our partner's farm

Field: Origin & grower, field "Origin heading"
OLD: Pressed from the groundnuts we grow
NEW: Pressed from Girnar 4 groundnuts

Field (one sentence): Origin & grower, field "Origin story"
OLD: Our groundnut oil starts in our own field in Wada, Palghar, where we grow the **Girnar 4** variety.
NEW: Our groundnut oil starts on our partner's farm at Sankrola, Junagadh district, Gujarat, where the **Girnar 4** variety is grown.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on our partner's farm

Field: Timeline, step 1, field "Text"
OLD: Girnar 4 groundnuts, grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods are mature.
NEW: Girnar 4 groundnuts, grown on our partner's farm in Gujarat, and harvested when the pods are mature.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: Our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Sankrola, Junagadh district (Gujarat)

PAGE 2 of 3. Open the product "Raw Groundnuts (Girnar 4)" (address /admin/products/7).
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Buy box, icon row, "Icon 3", field "Label"
OLD: Grown on our farm
NEW: Grown on our partner's farm

Field: Origin & grower, field "Origin heading"
OLD: Girnar 4, grown in Wada
NEW: Girnar 4, grown on our partner's farm in Gujarat

Field (one sentence): Origin & grower, field "Origin story"
OLD: We grow the **Girnar 4** groundnut on our farm in Wada, Palghar.
NEW: The **Girnar 4** groundnut is grown on our partner's farm at Sankrola, Junagadh district, Gujarat.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on our partner's farm

Field: Timeline, step 1, field "Text"
OLD: Girnar 4, grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods are mature.
NEW: Girnar 4, grown on our partner's farm in Gujarat, and harvested when the pods are mature.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: Our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Sankrola, Junagadh district (Gujarat)

PAGE 3 of 3. Open the page /admin/categories, the box "Edible Oils & Oilseeds".
Change only this box. The save button is "Save Edible Oils & Oilseeds".

Field: field "Intro"
OLD: Groundnut oil pressed slowly on a cold-press expeller, and raw groundnuts of the Girnar 4 variety, both from our farm in Wada, Palghar.
NEW: Groundnut oil pressed slowly on a cold-press expeller, and raw groundnuts of the Girnar 4 variety, both from our partner's farm in Gujarat.

Field: field "Search description"
OLD: Groundnut oil pressed in small batches without external heat, and hand-sorted raw groundnuts (Girnar 4), grown by HariLeaf Farms in Wada, Palghar.
NEW: Groundnut oil pressed in small batches without external heat, and hand-sorted raw groundnuts (Girnar 4), grown on our partner's farm in Gujarat.

END. Give me one list: each page, saved or not saved, and each field that was DIFFERENT.
```

### Prompt B3. Groundnut oil and raw groundnuts: the two landing pages

Done: Ankur ran it and published both pages on 4 December 2026, and the 11 new lines were checked on the live shop. The prompt stays here as the record. The pages /groundnut-oil/ and /groundnuts/. Ankur asked on 4 December 2026 for a version that does not wait for his yes on each page ("dont wait for me just save and move next"). So the agent saves a draft on both pages, one after the other. A draft is not live. Ankur then opens each of the two pages and presses "Publish" himself, because that button opens a browser box that stops the extension. A field that does not hold the old line is still left alone.

| Admin page | Fields to change | Save button |
|---|---|---|
| The page /admin/pages/groundnut-oil | 5 | Save draft, then Ankur presses Publish |
| The page /admin/pages/groundnuts | 6 | Save draft, then Ankur presses Publish |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else. Do not wait for me between pages: save each page and go to the next one. Stop only where a rule below says stop.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. If the text in a field is not the same as OLD below, do not change that field: leave it as it is, and put it in the list at the end as DIFFERENT, with its whole text. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Do not ask me for a yes. Put the NEW text in each field that passed. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks. If no field on a page passed, do not press the save button on that page.
4. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
5. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
6. Then reload the page and read the changed fields again. If a field does not hold the NEW text, stop the whole job and tell me.
7. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
8. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

PAGE 1 of 2. Open the page /admin/pages/groundnut-oil.
First read the status line at the top of the page. If it says "Unpublished changes", do not change this page: put it in the list at the end as SKIPPED and go to the next page. The save button is "Save draft". Do not press "Publish": I press it myself at the end. If the message after the save does not end with "ready to publish.", copy it with the list at the top of the page, and stop the whole job.

Field: 1. Search appearance, field "Search description"
OLD: Groundnut oil pressed slowly in small batches on a cold-press expeller, with no external heat or solvents, from Girnar 4 groundnuts grown on our farm.
NEW: Groundnut oil pressed slowly on a cold-press expeller, with no external heat or solvents, from Girnar 4 groundnuts grown on our partner's farm in Gujarat.

Field: 2. Hero, field "Subtitle"
OLD: Girnar 4 groundnuts from our farm in Wada, pressed in small batches on a cold-press expeller without external heat. Settled, filtered and bottled with its pressed-on date.
NEW: Girnar 4 groundnuts from our partner's farm in Gujarat, pressed in small batches on a cold-press expeller without external heat. Settled, filtered and bottled with its pressed-on date.

Field: 4. Page sections, Facts, field "Fact 1 text"
OLD: A high-oleic variety released by ICAR-DGR with ICRISAT, grown on our own farm.
NEW: A high-oleic variety released by ICAR-DGR with ICRISAT, grown on our partner's farm in Gujarat.

Field: 4. Page sections, Questions (FAQ), the answer to "Where do the groundnuts come from?" (Answer 7)
OLD: From our own farm, HariLeaf Farms in Wada, Palghar. We grow Girnar 4, a high-oleic groundnut released by ICAR's Directorate of Groundnut Research with ICRISAT, then dry, shell and sort the pods ourselves before pressing. The same groundnuts are also sold raw, in 250 g, 500 g and 1 kg packs.
NEW: From our partner's farm at Sankrola, Junagadh district, Gujarat. Girnar 4, a high-oleic groundnut released by ICAR's Directorate of Groundnut Research with ICRISAT, is grown there. The pods are dried, shelled and sorted on the farm before pressing. The same groundnuts are also sold raw, in 250 g, 500 g and 1 kg packs.

Field: 5. Closing line, field "Closing line"
OLD: Pressed slowly, from groundnuts we grow.
NEW: Pressed slowly, from Girnar 4 groundnuts.

PAGE 2 of 2. Open the page /admin/pages/groundnuts.
First read the status line at the top of the page. If it says "Unpublished changes", do not change this page: put it in the list at the end as SKIPPED and go to the next page. The save button is "Save draft". Do not press "Publish": I press it myself at the end. If the message after the save does not end with "ready to publish.", copy it with the list at the top of the page, and stop the whole job.

Field: 1. Search appearance, field "Search description"
OLD: Girnar 4 groundnuts grown on our farm in Wada, Palghar: sun-dried, shelled and hand-sorted. Roast them, make chikki or chutney, or add them to poha.
NEW: Girnar 4 groundnuts grown on our partner's farm in Gujarat: sun-dried, shelled and hand-sorted. Roast them, make chikki or chutney, or add them to poha.

Field: 2. Hero, field "Headline line 1"
OLD: Groundnuts from
NEW: Girnar 4 groundnuts,

Field: 2. Hero, field "Headline line 2 (optional)"
OLD: our own field.
NEW: sorted by hand.

Field: 2. Hero, field "Subtitle"
OLD: Girnar 4, grown in Wada, Palghar. Sun-dried, shelled and sorted by hand, then packed in 250 g, 500 g and 1 kg packs.
NEW: Girnar 4, grown on our partner's farm in Gujarat. Sun-dried, shelled and sorted by hand, then packed in 250 g, 500 g and 1 kg packs.

Field: 4. Page sections, Questions (FAQ), the answer to "What variety are they?" (Answer 2)
OLD: Girnar 4, a groundnut variety released in India by ICAR's Directorate of Groundnut Research with ICRISAT and bred to be high in oleic acid. We grow it on our farm in Wada, Palghar, dry the pods in the sun, and shell and sort them ourselves before packing them with a batch code.
NEW: Girnar 4, a groundnut variety released in India by ICAR's Directorate of Groundnut Research with ICRISAT and bred to be high in oleic acid. It is grown on our partner's farm in Gujarat. The pods are dried in the sun, then shelled and sorted before they are packed with a batch code.

Field: 5. Closing line, field "Closing line"
OLD: Grown, dried and sorted on our farm.
NEW: Grown, dried and sorted on our partner's farm in Gujarat.

END. Give me one list: each page (saved, not saved or SKIPPED), the message after each save, each field you changed, and each field that was DIFFERENT. Then tell me which pages hold a draft that waits for my "Publish".
```

### Prompt B4. Turmeric and spices

Done: Ankur ran it on 4 December 2026 and published both pages, and the 12 new lines were checked on the live shop. The prompt stays here as the record. The two turmeric products, then the pages /turmeric/ and /spices/. Without the yes on each page (Ankur, 4 December 2026). The two product saves go live at once. The two landing pages are saved as drafts: Ankur presses "Publish" on each one himself.

| Admin page | Fields to change | Save button |
|---|---|---|
| The product "Stone-ground Turmeric Powder" (address /admin/products/1) | 3 | Save product |
| The product "Whole Dried Turmeric Fingers" (address /admin/products/2) | 3 | Save product |
| The page /admin/pages/turmeric | 2 | Save draft, then Ankur presses Publish |
| The page /admin/pages/spices | 4 | Save draft, then Ankur presses Publish |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else. Do not wait for me between pages: save each page and go to the next one. Stop only where a rule below says stop.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. If the text in a field is not the same as OLD below, do not change that field: leave it as it is, and put it in the list at the end as DIFFERENT, with its whole text. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Do not ask me for a yes. Put the NEW text in each field that passed. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks. If no field on a page passed, do not press the save button on that page.
4. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
5. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
6. Then reload the page and read the changed fields again. If a field does not hold the NEW text, stop the whole job and tell me.
7. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
8. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

BEFORE EACH "SAVE PRODUCT"
On each product where the save button is "Save product", first read three fields and note their values for the list at the end: "Organic certification, Scheme", "Organic certification, Certificate number" and "Listing information, Best before (days from packing)". If Scheme is not "None" while the certificate number is empty, or if Best before is empty, the shop will refuse the save. In that case type nothing on that product, put it in the list at the end as SKIPPED with the field that stops the save, and go to the next page.

PAGE 1 of 4. Open the product "Stone-ground Turmeric Powder" (address /admin/products/1).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Boiled and sun-cured on our farm, then ground slowly on stone so it stays cool and keeps its aroma.
NEW: Boiled and sun-cured on the farm, then ground slowly on stone so it stays cool and keeps its aroma.

Field (one sentence): Basics, field "Description"
OLD: Our turmeric is grown without synthetic fertilisers or pesticides.
NEW: Our turmeric is the Salem variety, from our farm in Wada (Palghar) and our partner's farm at Sankrola, Junagadh district, Gujarat. It is grown without synthetic fertilisers or pesticides.

Field: Search appearance, field "Meta description (optional)"
OLD: Turmeric boiled and sun-cured on our farm, then stone-ground slowly and cool in small lots. No added colour. Curcumin lab-tested.
NEW: Turmeric boiled and sun-cured on the farm, then stone-ground slowly and cool in small lots. No added colour. Curcumin lab-tested.

PAGE 2 of 4. Open the product "Whole Dried Turmeric Fingers" (address /admin/products/2).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Whole turmeric, boiled and sun-cured on our farm. Unpolished and uncoloured, to grind at home as you need it.
NEW: Whole turmeric, boiled and sun-cured on the farm. Unpolished and uncoloured, to grind at home as you need it.

Field (one sentence): Basics, field "Description"
OLD: The same turmeric as our stone-ground powder, kept whole.
NEW: The same Salem turmeric as our stone-ground powder, kept whole. It comes from our farm in Wada (Palghar) and our partner's farm at Sankrola, Junagadh district, Gujarat.

Field: Search appearance, field "Meta description (optional)"
OLD: Whole turmeric fingers, boiled and sun-cured on our farm. Unpolished and uncoloured, ready to grind at home as you need it. Curcumin lab-tested.
NEW: Whole turmeric fingers, boiled and sun-cured on the farm. Unpolished and uncoloured, ready to grind at home as you need it. Curcumin lab-tested.

PAGE 3 of 4. Open the page /admin/pages/turmeric.
First read the status line at the top of the page. If it says "Unpublished changes", do not change this page: put it in the list at the end as SKIPPED and go to the next page. The save button is "Save draft". Do not press "Publish": I press it myself at the end. If the message after the save does not end with "ready to publish.", copy it with the list at the top of the page, and stop the whole job.

Field: 1. Search appearance, field "Search description"
OLD: Turmeric boiled and sun-cured on our farm, then ground slowly on stone so it keeps its aroma. Powder and whole fingers, curcumin lab-tested.
NEW: Turmeric boiled and sun-cured on the farm, then ground slowly on stone so it keeps its aroma. Powder and whole fingers, curcumin lab-tested.

Field: 2. Hero, field "Eyebrow (small line above)"
OLD: Turmeric from our farm
NEW: Turmeric from our farm in Wada and our partner's farm in Gujarat

PAGE 4 of 4. Open the page /admin/pages/spices.
First read the status line at the top of the page. If it says "Unpublished changes", do not change this page: put it in the list at the end as SKIPPED and go to the next page. The save button is "Save draft". Do not press "Publish": I press it myself at the end. If the message after the save does not end with "ready to publish.", copy it with the list at the top of the page, and stop the whole job.

Field: 1. Search appearance, field "Search title"
OLD: Spices from Our Farm | HariBhari
NEW: Stone-Ground Turmeric and Spices | HariBhari

Field: 1. Search appearance, field "Search description"
OLD: Turmeric boiled, sun-cured and ground slowly on stone, from our farm. Red chilli coming soon.
NEW: Turmeric boiled, sun-cured and ground slowly on stone, from our farm in Wada and our partner's farm in Gujarat. Red chilli coming soon.

Field: 2. Hero, field "Eyebrow (small line above)"
OLD: Spices from our farm
NEW: Spices from our farm in Wada and our partner's farm in Gujarat

Field: 4. Page sections, Stone-grinding note, field "Note"
OLD: Red chilli from our farm is coming soon.
NEW: Red chilli from our partner's farm in Gujarat is coming soon.

END. Give me one list: each page (saved, not saved or SKIPPED), the message after each save, each field you changed, and each field that was DIFFERENT. Then tell me which pages hold a draft that waits for my "Publish".
```

### Prompt B5. Dals: the category and the story part of the four products

Done: Ankur ran it on 4 December 2026 and the five saves were checked on the live shop. The prompt stays here as the record. One line needs a correction: the heading "Tur, a slow crop" repeats the first sentence of the story under it. Prompt B6 corrects it on its last page. The category text and the story part of tur, urad, moong and masoor dal. Without the yes on each page (Ankur, 4 December 2026). Each save goes live at once.

| Admin page | Fields to change | Save button |
|---|---|---|
| The page /admin/categories, the box "Dals & Pulses" | 2 | Save Dals & Pulses |
| The product "Tur Dal (Toor), Unpolished" | 8 | Save story |
| The product "Urad Dal (White Split), Unpolished" | 7 | Save story |
| The product "Moong Dal (Yellow Split), Unpolished" | 7 | Save story |
| The product "Masoor Dal (Red Split), Unpolished" | 7 | Save story |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else. Do not wait for me between pages: save each page and go to the next one. Stop only where a rule below says stop.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. If the text in a field is not the same as OLD below, do not change that field: leave it as it is, and put it in the list at the end as DIFFERENT, with its whole text. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Do not ask me for a yes. Put the NEW text in each field that passed. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks. If no field on a page passed, do not press the save button on that page.
4. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
5. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
6. Then reload the page and read the changed fields again. If a field does not hold the NEW text, stop the whole job and tell me.
7. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
8. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

PAGE 1 of 5. Open the page /admin/categories, the box "Dals & Pulses".
Change only this box. The save button is "Save Dals & Pulses".

Field: field "Intro"
OLD: Tur, urad, moong and masoor dal from our farm in Wada, Palghar: split after harvest and left unpolished, packed with the batch code and packed-on date.
NEW: Tur, urad, moong and masoor dal from our farm in Wada (Palghar) and our partner's farm in Gujarat: split after harvest and left unpolished, packed with the batch code and packed-on date.

Field: field "Search description"
OLD: Unpolished split dals grown by HariLeaf Farms in Wada, Palghar: tur, urad, moong and masoor, in 500 g and 1 kg packs with the packed-on date.
NEW: Unpolished split dals from our farm in Wada (Palghar) and our partner's farm in Gujarat: tur, urad, moong and masoor, in 500 g and 1 kg packs.

PAGE 2 of 5. Open the product "Tur Dal (Toor), Unpolished".
Find it in the list at /admin/products and click its name.
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Buy box, "Proof item 1", field "Text"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field: Buy box, icon row, "Icon 1", field "Label"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field: Origin & grower, field "Origin heading"
OLD: Tur from our own field
NEW: Tur, a slow crop

Field (one sentence): Origin & grower, field "Origin story"
OLD: It goes into the ground with the monsoon at **HariLeaf Farms in Wada, Palghar** and stands in the field for most of the year, until the pods dry on the plant.
NEW: It goes into the ground with the monsoon and stands in the field for most of the year, until the pods dry on the plant. Ours is grown on our farm in Wada (Palghar) and on our partner's farm at Sankrola, Junagadh district, Gujarat.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on two farms

Field: Timeline, step 1, field "Text"
OLD: Tur grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods have dried on the plant.
NEW: Tur grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat, and harvested when the pods have dried on the plant.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: HariLeaf Farms and our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Wada (Palghar) and Sankrola (Junagadh, Gujarat)

PAGE 3 of 5. Open the product "Urad Dal (White Split), Unpolished".
Find it in the list at /admin/products and click its name.
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Buy box, "Proof item 1", field "Text"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field: Buy box, icon row, "Icon 1", field "Label"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field (one sentence): Origin & grower, field "Origin story"
OLD: We grow urad at **HariLeaf Farms in Wada, Palghar**.
NEW: Urad is grown on our farm in Wada (Palghar) and on our partner's farm at Sankrola, Junagadh district, Gujarat.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on two farms

Field: Timeline, step 1, field "Text"
OLD: Urad grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods have dried on the plant.
NEW: Urad grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat, and harvested when the pods have dried on the plant.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: HariLeaf Farms and our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Wada (Palghar) and Sankrola (Junagadh, Gujarat)

PAGE 4 of 5. Open the product "Moong Dal (Yellow Split), Unpolished".
Find it in the list at /admin/products and click its name.
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Buy box, "Proof item 1", field "Text"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field: Buy box, icon row, "Icon 1", field "Label"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field (one sentence): Origin & grower, field "Origin story"
OLD: Moong is a short crop at **HariLeaf Farms in Wada, Palghar**: a few months from sowing to dry pods.
NEW: Moong is a short crop: a few months from sowing to dry pods. It is grown on our farm in Wada (Palghar) and on our partner's farm at Sankrola, Junagadh district, Gujarat.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on two farms

Field: Timeline, step 1, field "Text"
OLD: Moong grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods have dried on the plant.
NEW: Moong grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat, and harvested when the pods have dried on the plant.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: HariLeaf Farms and our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Wada (Palghar) and Sankrola (Junagadh, Gujarat)

PAGE 5 of 5. Open the product "Masoor Dal (Red Split), Unpolished".
Find it in the list at /admin/products and click its name.
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Buy box, "Proof item 1", field "Text"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field: Buy box, icon row, "Icon 1", field "Label"
OLD: Grown on our farm in Wada
NEW: Grown on our farm and our partner's farm

Field (one sentence): Origin & grower, field "Origin story"
OLD: We grow masoor at **HariLeaf Farms in Wada, Palghar**, harvest it when the pods are dry, and split the seed into the small red dal.
NEW: Masoor is grown on our farm in Wada (Palghar) and on our partner's farm at Sankrola, Junagadh district, Gujarat. It is harvested when the pods are dry, and the seed is split into the small red dal.

Field: Timeline, step 1, field "Title"
OLD: Grown on our farm
NEW: Grown on two farms

Field: Timeline, step 1, field "Text"
OLD: Masoor grown at HariLeaf Farms in Wada, Palghar, and harvested when the pods have dried on the plant.
NEW: Masoor grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat, and harvested when the pods have dried on the plant.

Field: Origin & grower, grower field "Names"
OLD: HariLeaf Farms team
NEW: HariLeaf Farms and our partner's farm

Field: Origin & grower, grower field "Place"
OLD: Wada, Palghar (Maharashtra)
NEW: Wada (Palghar) and Sankrola (Junagadh, Gujarat)

END. Give me one list: each page (saved, not saved or SKIPPED), the message after each save, each field you changed, and each field that was DIFFERENT.
```

### Prompt B6. Groundnut and dal products: the product form

Done for the four dals: Ankur ran it on 4 December 2026, and pages 3 to 7 were checked on the live shop. The agent skipped pages 1 and 2, because the best-before field of the two groundnut products is empty. Prompt B7 does those two pages. The prompt stays here as the record. The summary, description, search description and the row "Grown at" of six products. It also sets the field "Scheme" to "None" where no certificate number is entered (Ankur's decision of 4 December 2026). The four dals can run now. The agent skips the two groundnut products until their best-before days are entered (part 3). The last page is a correction to B5: the origin heading of tur dal.

| Admin page | Fields to change | Save button |
|---|---|---|
| The product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6) | 4 | Save product |
| The product "Raw Groundnuts (Girnar 4)" (address /admin/products/7) | 5 | Save product |
| The product "Tur Dal (Toor), Unpolished" (address /admin/products/8) | 4 | Save product |
| The product "Urad Dal (White Split), Unpolished" (address /admin/products/9) | 4 | Save product |
| The product "Moong Dal (Yellow Split), Unpolished" (address /admin/products/10) | 4 | Save product |
| The product "Masoor Dal (Red Split), Unpolished" (address /admin/products/11) | 4 | Save product |
| The product "Tur Dal (Toor), Unpolished" (address /admin/products/8) | 1 | Save story |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else. Do not wait for me between pages: save each page and go to the next one. Stop only where a rule below says stop.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. If the text in a field is not the same as OLD below, do not change that field: leave it as it is, and put it in the list at the end as DIFFERENT, with its whole text. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Do not ask me for a yes. Put the NEW text in each field that passed. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks. If no field on a page passed, do not press the save button on that page.
4. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
5. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
6. Then reload the page and read the changed fields again. If a field does not hold the NEW text, stop the whole job and tell me.
7. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
8. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

BEFORE EACH "SAVE PRODUCT"
On each page where the save button is "Save product", first read three fields and note their values for the list at the end: "Organic certification, Scheme", "Organic certification, Certificate number" and "Listing information, Best before (days from packing)".
- If Best before is empty, the shop will refuse the save. Type nothing on that product, put it in the list at the end as SKIPPED, and go to the next product.
- If Scheme is not "None" and the certificate number is empty: choose "None" in the list "Scheme" before you press the save button, and say so in the list at the end. I decided this on 4 December 2026: no scheme is named until the certificate is issued.
- If the certificate number is not empty, do not change Scheme. Give its value in the list at the end.

PAGE 1 of 7. Open the product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Groundnut oil pressed slowly on a cold-press expeller without external heat, from Girnar 4 groundnuts grown on our farm. Unrefined, golden and nutty.
NEW: Groundnut oil pressed slowly on a cold-press expeller without external heat, from Girnar 4 groundnuts grown on our partner's farm in Gujarat. Unrefined, golden and nutty.

Field (one sentence): Basics, field "Description"
OLD: We press our own **Girnar 4** groundnuts on a steel cold-press expeller, slowly and in small batches, with no external heat and no solvents.
NEW: The oil is pressed from **Girnar 4** groundnuts grown on our partner's farm in Gujarat, on a steel cold-press expeller, slowly and in small batches, with no external heat and no solvents.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our partner's farm at Sankrola, Junagadh district, Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Groundnut oil pressed slowly in small batches on a cold-press expeller, no external heat or solvents, from Girnar 4 groundnuts grown on our farm. 1 L to 15 L.
NEW: Groundnut oil pressed slowly on a cold-press expeller, no external heat or solvents, from Girnar 4 groundnuts grown on our partner's farm in Gujarat.

PAGE 2 of 7. Open the product "Raw Groundnuts (Girnar 4)" (address /admin/products/7).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Raw, shelled Girnar 4 groundnuts from our farm in Wada, Palghar: sun-dried and sorted by hand. Roast them, or use them in chikki, chutney and poha.
NEW: Raw, shelled Girnar 4 groundnuts from our partner's farm in Gujarat: sun-dried and sorted by hand. Roast them, or use them in chikki, chutney and poha.

Field (one sentence): Basics, field "Description"
OLD: These are **Girnar 4** groundnuts grown on our farm in Wada, Palghar, the same ones we press into our cold-pressed oil.
NEW: These are **Girnar 4** groundnuts grown on our partner's farm in Gujarat, the same ones we press into our cold-pressed oil.

Field: Claims & story, Process claims, the claim shown to shoppers as "Sun-dried on the farm", field "Evidence note (not shown)"
OLD: Pods dried in the sun at HariLeaf Farms, Wada, after harvest (harvest and drying record).
NEW: Pods dried in the sun on our partner's farm at Sankrola, Gujarat, after harvest (harvest and drying record).

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our partner's farm at Sankrola, Junagadh district, Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Raw shelled Girnar 4 groundnuts, sun-dried and hand-sorted on our farm in Wada, Palghar. 250 g, 500 g and 1 kg packs.
NEW: Raw shelled Girnar 4 groundnuts, sun-dried and hand-sorted on our partner's farm in Gujarat. 250 g, 500 g and 1 kg packs.

PAGE 3 of 7. Open the product "Tur Dal (Toor), Unpolished" (address /admin/products/8).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Unpolished tur dal from our farm in Wada, Palghar: split after harvest and packed without the oil or water polish shop dal is given.
NEW: Unpolished tur dal from our farm in Wada (Palghar) and our partner's farm in Gujarat: split after harvest and packed without the oil or water polish shop dal is given.

Field (one sentence): Basics, field "Description"
OLD: Ours grows at **HariLeaf Farms in Wada, Palghar**, where the plants stand in the field for most of the year before the pods dry and are harvested.
NEW: Ours grows on our farm in Wada (Palghar) and on our partner's farm in Gujarat. The plants stand in the field for most of the year before the pods dry and are harvested.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our farm in Wada (Palghar) and our partner's farm in Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Unpolished tur dal grown by HariLeaf Farms in Wada, Palghar: split and cleaned, never polished with oil or water. 500 g and 1 kg packs with the packed-on date.
NEW: Unpolished tur dal from our farm in Wada (Palghar) and our partner's farm in Gujarat: split and cleaned, never polished with oil or water.

PAGE 4 of 7. Open the product "Urad Dal (White Split), Unpolished" (address /admin/products/9).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Split, skinless urad dal from our farm in Wada, Palghar, left unpolished. For idli and dosa batter, medu vada and a quick tadka.
NEW: Split, skinless urad dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. For idli and dosa batter, medu vada and a quick tadka.

Field (one sentence): Basics, field "Description"
OLD: This is the white split dal, with the black skin taken off, grown at **HariLeaf Farms in Wada, Palghar**.
NEW: This is the white split dal, with the black skin taken off, grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our farm in Wada (Palghar) and our partner's farm in Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Skinless split urad dal grown by HariLeaf Farms in Wada, Palghar, left unpolished. For idli, dosa and medu vada. 500 g and 1 kg packs with the packed-on date.
NEW: Skinless split urad dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. For idli, dosa and medu vada.

PAGE 5 of 7. Open the product "Moong Dal (Yellow Split), Unpolished" (address /admin/products/10).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Yellow split moong dal from our farm in Wada, Palghar, left unpolished. Cooks quickly into a soft dal, khichdi or cheela batter.
NEW: Yellow split moong dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. Cooks quickly into a soft dal, khichdi or cheela batter.

Field (one sentence): Basics, field "Description"
OLD: This is yellow split moong, skin removed, grown at **HariLeaf Farms in Wada, Palghar**.
NEW: This is yellow split moong, skin removed, grown on our farm in Wada (Palghar) and on our partner's farm in Gujarat.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our farm in Wada (Palghar) and our partner's farm in Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Yellow split moong dal grown by HariLeaf Farms in Wada, Palghar, left unpolished. Quick-cooking for tadka dal, khichdi and cheela. 500 g and 1 kg packs.
NEW: Yellow split moong dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. For tadka dal, khichdi and cheela.

PAGE 6 of 7. Open the product "Masoor Dal (Red Split), Unpolished" (address /admin/products/11).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Red split masoor dal from our farm in Wada, Palghar, left unpolished. Softens in minutes into a smooth, golden dal.
NEW: Red split masoor dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. Softens in minutes into a smooth, golden dal.

Field (one sentence): Basics, field "Description"
OLD: Ours grows at **HariLeaf Farms in Wada, Palghar**.
NEW: Ours grows on our farm in Wada (Palghar) and on our partner's farm in Gujarat.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our farm in Wada (Palghar) and our partner's farm in Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Red split masoor dal grown by HariLeaf Farms in Wada, Palghar, left unpolished. Cooks in minutes with little or no soaking. 500 g and 1 kg packs.
NEW: Red split masoor dal from our farm in Wada (Palghar) and our partner's farm in Gujarat, left unpolished. Cooks in minutes, with little or no soaking.

PAGE 7 of 7. Open the product "Tur Dal (Toor), Unpolished" (address /admin/products/8).
Scroll down to the part "Story sections". The save button for this part is "Save story".

Field: Origin & grower, field "Origin heading"
OLD: Tur, a slow crop
NEW: Tur from two farms

END. Give me one list: each page (saved, not saved or SKIPPED), the message after each save, each field you changed, and each field that was DIFFERENT.
```

### Prompt B7. Groundnut oil and raw groundnuts: the best-before days and the product form

Done: Ankur ran it on 4 December 2026 and gave the two numbers, 365 days for groundnut oil and 180 days for raw groundnuts. Both saves were checked on the live shop. The prompt stays here as the record. Added on 4 December 2026. These are pages 1 and 2 of B6, which the agent skipped because the field "Best before (days from packing)" is empty on both products. The agent first asks Ankur for the two numbers of days, as printed on the packs. It types each number into the field and changes the 9 text fields in the same save. It uses only the numbers Ankur types. Each save goes live at once. What a visitor sees after it: the two product pages name our partner's farm in Gujarat in the summary, the description and the row "Grown at", and they show a best-before line.

| Admin page | Fields to change | Save button |
|---|---|---|
| The product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6) | 4 | Save product |
| The product "Raw Groundnuts (Girnar 4)" (address /admin/products/7) | 5 | Save product |

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. Your job: change the text of the fields listed below, and nothing else. Do not wait for me between pages: save each page and go to the next one. Stop only where a rule below says stop.

RULES
1. Work on one admin page at a time, in the order given.
2. Before you type anything on a page, read each listed field. If the text in a field is not the same as OLD below, do not change that field: leave it as it is, and put it in the list at the end as DIFFERENT, with its whole text. For a field marked (one sentence), OLD is one sentence inside a longer text: the field passes if it holds that sentence, word for word.
3. Do not ask me for a yes. Put the NEW text in each field that passed. In a field marked (one sentence), change only that sentence. Keep every other character of that field, with its empty lines and its ** marks. If no field on a page passed, do not press the save button on that page.
4. Press only the save button named for that page. Never press Publish, Remove, a button marked with a cross, a button that starts with "+ Add", Upload or Preview. Do not change a price, a stock number, a pack size, a photo or a status. Change no field that is not listed below.
5. After the save, copy the message shown next to the button, word for word. If it says "Not saved", copy every message at the top of the page, stop the whole job and do not open another page.
6. Then reload the page and read the changed fields again. If a field does not hold the NEW text, stop the whole job and tell me.
7. If the browser shows a box, for example "Leave site?", or a page asks me to log in, stop and tell me.
8. Do not open Orders, Remittance, Coupons or Settings. Do not report any password, key or token.

FIRST, TWO NUMBERS FROM ME
Before you open any page, ask me this and wait for my answer: "Best before, in days from packing, as printed on the pack: how many days for groundnut oil, and how many days for raw groundnuts?" Use only the two numbers I type. Do not suggest a number and do not guess one. If I give no number for a product, skip that product and put it in the list at the end as SKIPPED. This is the only question in this job.

BEFORE EACH "SAVE PRODUCT"
On each page, first read three fields and note their values for the list at the end: "Organic certification, Scheme", "Organic certification, Certificate number" and "Listing information, Best before (days from packing)".
- If Best before is empty, type my number for that product in it. This field is part of the job. If it already holds a number, do not change it, and give that number in the list at the end.
- If Scheme is not "None" and the certificate number is empty: choose "None" in the list "Scheme" before you press the save button, and say so in the list at the end. I decided this on 4 December 2026: no scheme is named until the certificate is issued.
- If the certificate number is not empty, do not change Scheme. Give its value in the list at the end.

PAGE 1 of 2. Open the product "Cold-Pressed Groundnut Oil (Girnar 4)" (address /admin/products/6).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Groundnut oil pressed slowly on a cold-press expeller without external heat, from Girnar 4 groundnuts grown on our farm. Unrefined, golden and nutty.
NEW: Groundnut oil pressed slowly on a cold-press expeller without external heat, from Girnar 4 groundnuts grown on our partner's farm in Gujarat. Unrefined, golden and nutty.

Field (one sentence): Basics, field "Description"
OLD: We press our own **Girnar 4** groundnuts on a steel cold-press expeller, slowly and in small batches, with no external heat and no solvents.
NEW: The oil is pressed from **Girnar 4** groundnuts grown on our partner's farm in Gujarat, on a steel cold-press expeller, slowly and in small batches, with no external heat and no solvents.

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our partner's farm at Sankrola, Junagadh district, Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Groundnut oil pressed slowly in small batches on a cold-press expeller, no external heat or solvents, from Girnar 4 groundnuts grown on our farm. 1 L to 15 L.
NEW: Groundnut oil pressed slowly on a cold-press expeller, no external heat or solvents, from Girnar 4 groundnuts grown on our partner's farm in Gujarat.

PAGE 2 of 2. Open the product "Raw Groundnuts (Girnar 4)" (address /admin/products/7).
The fields are in the product form, above "Story sections". The save button is "Save product".

Field: Basics, field "One-line summary"
OLD: Raw, shelled Girnar 4 groundnuts from our farm in Wada, Palghar: sun-dried and sorted by hand. Roast them, or use them in chikki, chutney and poha.
NEW: Raw, shelled Girnar 4 groundnuts from our partner's farm in Gujarat: sun-dried and sorted by hand. Roast them, or use them in chikki, chutney and poha.

Field (one sentence): Basics, field "Description"
OLD: These are **Girnar 4** groundnuts grown on our farm in Wada, Palghar, the same ones we press into our cold-pressed oil.
NEW: These are **Girnar 4** groundnuts grown on our partner's farm in Gujarat, the same ones we press into our cold-pressed oil.

Field: Claims & story, Process claims, the claim shown to shoppers as "Sun-dried on the farm", field "Evidence note (not shown)"
OLD: Pods dried in the sun at HariLeaf Farms, Wada, after harvest (harvest and drying record).
NEW: Pods dried in the sun on our partner's farm at Sankrola, Gujarat, after harvest (harvest and drying record).

Field: Claims & story, the list "Attributes", the row with the attribute "Grown at", its value
OLD: HariLeaf Farms, Wada (Palghar), Maharashtra
NEW: Our partner's farm at Sankrola, Junagadh district, Gujarat

Field: Search appearance, field "Meta description (optional)"
OLD: Raw shelled Girnar 4 groundnuts, sun-dried and hand-sorted on our farm in Wada, Palghar. 250 g, 500 g and 1 kg packs.
NEW: Raw shelled Girnar 4 groundnuts, sun-dried and hand-sorted on our partner's farm in Gujarat. 250 g, 500 g and 1 kg packs.

END. Give me one list: each page (saved, not saved or SKIPPED), the message after each save, the number in Best before on each product, each field you changed, and each field that was DIFFERENT.
```

## 8. Lines that the admin pages cannot change

These come from the shop's code. They need a pull request, and Ankur's yes to merge it.

| Where | Line | Point | State |
|---|---|---|---|
| Every product page, the small line over "About …" | "From our farm" | Wrong for groundnut oil and raw groundnuts. Half right for turmeric and dals. New line: "From the farm" | **Done and live.** Pull request 17 of the shop (`harileaf/haribhari`) was merged on 4 December 2026 after Ankur's "Yes to merge" |
| `/oils-oilseeds/` and `/dals-pulses/`, the small line over the title | "Grown by HariLeaf Farms" | Ankur decides whether this name also covers food from our partner's farm | Open. Not in pull request 17 |
| Every product page, the panel "Product information", on a phone | The row "Customer care" | The panel has two columns: the label and the value. The value column cannot become narrower than its longest word, and that word is the email address, 181 px wide. On a screen of 360 px or less, the open panel is wider than the screen and the page scrolls sideways (by 25 px at 360 px, by 65 px at 320 px). At 390 px the values stick out of the card by 19 px. At 412 px and more it fits. The panel is closed until a shopper opens it | Open. Measured on the live shop on 4 December 2026, on a groundnut, a rice and a dal product page. The column rule is in `src/components/store/ProductPageView.astro`, line 169, and is as old as the shop (29 November 2026), so today's saves did not cause it. **Done and live.** Pull request 18 of the shop was merged on 4 December 2026 after Ankur's "yes to merge". What a visitor sees since the merge: on a screen narrower than 640 px, each label in the open panel stands over its value, not beside it; nothing sticks out of the card and the page does not scroll sideways. On a screen of 640 px or more nothing changes. Checked: a new browser test, written first, failed on the old code and passes after the change; 371 of 371 unit tests; the type check with 0 errors; a complete build; 39 browser tests pass and 3 are skipped; the panel was opened on a local build at nine widths from 320 to 1366 px. Checked on the live shop after the deploy, in a clean browser with styles loaded: the open panel on a groundnut, a rice, a dal and a turmeric product page at 320, 360, 390, 640, 768 and 1366 px. No value passes the edge of the list and no page scrolls sideways. The 18 pages that the header and footer link to and the 11 product pages each answered 200, loaded their styles and had no failed request. The merge changed no text on the 18 compared pages. Not checked: the checkout page and the pages behind a login |

What a visitor sees since the merge: on every product page the small line over "About …" reads "From the farm". Nothing else changed.

Checked before the merge: a new browser test (written first, it failed on "From our farm" and passes after the change), 371 of 371 tests, the type check with 0 errors, a complete build, and the three checks on GitHub.

Checked on the live shop after the deploy, in a clean browser with styles loaded: the 18 pages that the header and footer link to and the 11 product pages on `/shop/`, 29 pages in all. Each answered 200, loaded its styles, had no failed request and did not scroll sideways. The visitor-count script of Cloudflare, which the cart page blocks on purpose, was not counted as a failed request. All 11 product pages show "From the farm". On a 320 px phone the line stays on one line. Not checked: the checkout page and the pages behind a login.

## 9. Still open with Ankur

1. The words "Curcumin lab-tested" on the two turmeric products. They stay as they are in prompt B4. The shop has no batch and no lab report for turmeric. A report is uploaded on a batch, so a batch must be entered first: product page, "Batches", then "Lab reports".
2. Trade name "HariLeaf" in Settings. Use the trade name that is on the GST certificate.
3. The spelling of the Grievance Officer's surname in Settings.
4. Closed on 4 December 2026: the best-before days of groundnut oil (365) and raw groundnuts (180) are entered and live. The field "Scheme" holds "None" on all six products.
5. Order emails. The first page of `/admin` shows no failed task. On 4 December 2026 haribhari.com still has no mail records for Resend (no sender key, no `send` name, no DMARC, no MX). The shop's code skips an order email without an error when the key `RESEND_API_KEY` is not set. So the two facts fit one reading: the key is not set on the live shop, and no order email goes out. To confirm: in Cloudflare, open the shop's project, then Settings, then Variables and Secrets, and see whether the name `RESEND_API_KEY` is in the list. Look at the name only. Do not copy the value anywhere. The steps to set up Resend are in `Email addresses and enquiry forms.md`, part 2.
6. Packing place. A line on `/turmeric/` and on the two turmeric products says "Orders are packed at our Mumbai unit". The About page says food is packed at the farm. Ankur's answer of 4 December 2026: both are right. Orders are packed in Gujarat, at Pinjal or in Mumbai, by work load. No text was changed for this. Each of the two lines names one place, so neither is true for every order. A line that is true for every order: "Orders are packed at the farm or at our Mumbai unit and shipped by courier to most pincodes in India." It waits for Ankur's yes. A point for Ankur and the food-licence consultant: FSSAI registers or licenses each place where food is packed, and the pack names the packer and its address. Ask whether all three places are covered, and which address each pack must carry.
7. Customer care phone in Settings holds one number. Ankur decides whether product pages should show both numbers.

## Check before sending

- Open placeholders: none.
- Waiting for Ankur: the open points of part 9, and the line "Grown by HariLeaf Farms" in part 8. No prompt is left to run.
- Assumptions: the stored text of the groundnut and dal products is the text of the seed files. The live pages show the same words, so this holds unless a field was edited in a way the page does not show. Rule 2 of each prompt catches a field that differs.
- Facts confirmed for prompt B4: the turmeric from both farms is the Salem variety (Ankur, 3 December 2026). The turmeric from our partner's farm in Gujarat is also grown without synthetic fertilisers or pesticides (Ankur, 4 December 2026). So B4 can run as written.
- Not checked: the admin pages themselves. Chrome is not connected to this session. The names of fields and buttons were read from the shop's code.
- Attachments: none.
