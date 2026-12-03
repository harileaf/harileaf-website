# Admin jobs on haribhari.com, and the prompt for the Chrome agent

Written on 3 December 2026 for Ankur and Nishit.

Ankur wrote on 3 December 2026 that he can now open the database and is logged in to Chrome. He asked three things: which prompt to run in Chrome next, which jobs are open in `haribhari.com/admin` or in the database, and whether to save the database password in a file.

**Update, 4 December 2026.** Ankur ran Prompt A and pasted its report. The results, and six prompts (B1 to B6) that change the text, are in `Chrome agent prompts B1 to B6 - new lines for the admin pages.md`. The tables in part 3 below now show the state after that report.

## 1. The password: do not save it in a file

- Do not put the password in a file, in a note or in this chat. The folder `reports/` goes to a public branch on GitHub, so a file there can become public.
- Keep it in a password manager: the one in Chrome, or another one.
- Nobody needs the password for the jobs below. The Chrome agent works in the browser where Ankur is already logged in.
- Nishit should have his own login. Do not share one password between two people.
- Turn on two-step sign-in for the Cloudflare account and for the Google account.

## 2. Make every change in `/admin`, not in the database

- The admin pages check the text and save all the fields of a page together. A direct change in the database skips that and can break a page.
- Use the database only to read.
- After a save in `/admin`, the page on the site shows the change in a minute or two.

## 3. Jobs open in `/admin`

Checked on the live shop on 3 December 2026. "Old line still there" means the page was read and still has the old words.

### Text is ready: can be done now

| No. | Where on the site | What to change | State on 4 December |
|---|---|---|---|
| 1 | `/groundnut-oil/`, `/groundnuts/`, `/oils-oilseeds/`, `/oils-oilseeds/cold-pressed-groundnut-oil`, `/oils-oilseeds/raw-groundnuts` | The pages say the groundnuts are grown in Wada. They are grown on our partner's farm in Gujarat | **Done on 4 December.** B2: the story part of the two products and the category text (16 fields). B3: the two landing pages (11 fields). B7: the summary, description, search description and the row "Grown at" of the two products (9 fields). All are live. No line on these five pages names Wada or our own farm any more. Left: the line "Grown by HariLeaf Farms" over the title of `/oils-oilseeds/`, which is in the shop's code and waits for Ankur's decision |
| 2 | `/turmeric/` and the two turmeric products | "Turmeric from our farm" becomes "Turmeric from our farm in Wada and our partner's farm in Gujarat". The products name both farms | **Done on 4 December.** B4: the two turmeric products name both farms (6 fields), and `/turmeric/` shows "Turmeric from our farm in Wada and our partner's farm in Gujarat" (2 fields). All are live. Ankur published the page at 3:12 am |
| 3 | `/spices/` | "Boiled and sun-cured on our farm" (twice) becomes "Boiled and sun-cured on the farm". "Red chilli from our farm is coming soon." becomes "Red chilli from our partner's farm in Gujarat is coming soon." | **Done on 4 December.** B4: all three lines are live, and the title Google shows is now "Stone-Ground Turmeric and Spices \| HariBhari". The small line over the title is longer and takes two lines on a 320 px phone |
| 4 | `/dals-pulses/` and the four dal products | "…from our farm in Wada, Palghar…" becomes "…from our farm in Wada (Palghar) and our partner's farm in Gujarat…" | **Done on 4 December.** B5: the category text and the story part of the four dals (31 fields). B6: the summary, description, search description and the row "Grown at" of the four dals, and one corrected heading (17 fields). All are live. Left: the line "Grown by HariLeaf Farms" over the title of `/dals-pulses/`, which is in the shop's code and waits for Ankur's decision |
| 5 | `/rice/`, step "Sun-dried" | Add the second drying: "The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well." | **Done on 4 December.** Ankur ran prompt B1. The new line is on `/rice/` and on the three rice product pages; the other 14 pages that were compared are unchanged |

The rule for the place of the Gujarat farm, made more exact on 4 December: the full place, "our partner's farm at Sankrola, Junagadh district, Gujarat", is written once on a page, in the origin story or the first long text. Short lines use "our partner's farm in Gujarat".

The exact old and new line of every field is in `Chrome agent prompts B1 to B6 - new lines for the admin pages.md`.

### Needs Ankur's decision

| No. | Where | Point | State today |
|---|---|---|---|
| 6 | Product pages `/spices/turmeric-fingers` and `/spices/turmeric-powder` | Both carry the words "Curcumin lab-tested". No report is on the page. Upload the lab report for the batch, or take the words off until it comes | The words are still there. Ankur said on 2 December that the reports will be uploaded soon |
| 7 | `/admin/settings`, Trade name | The Grievance Officer page shows "Trade name: HariLeaf". The shop is called HariBhari. Use the trade name that is on the GST certificate | Reads "HariLeaf" |
| 8 | `/admin/settings`, Grievance Officer name | The surname ends in "-er" on the shop. A public company data site writes "-ar". Use the spelling of the official record | Not changed |

### Checked in `/admin` by Prompt A on 4 December

| No. | Where | What was checked | Result |
|---|---|---|---|
| 9 | `/admin`, first page | Is there a line "background task(s) failed permanently"? | No such line. This does not prove that order emails go out: the shop skips an email without an error when the key `RESEND_API_KEY` is not set, and haribhari.com still has no mail records. See job 17 |
| 10 | `/admin/settings` | Customer care email, Grievance officer email, New-order email and Low-stock email | Each holds `harileafagritech@gmail.com`. Done |
| 11 | `/admin/settings` | Legal name and GSTIN | "Harileaf Agri Tech LLP" and `27AATFH0091H1Z5`. Same as `src/lib/seller.ts`. Done |

### New on 4 December: two fields that can stop a save

| No. | Where | Point |
|---|---|---|
| 21 | Groundnut oil and raw groundnuts, "Best before (days from packing)" | **Done on 4 December.** Ankur gave 365 days for groundnut oil and 180 days for raw groundnuts. Prompt B7 entered them, and both product pages show the line. Before that, the pages showed no best-before line and the admin page refused "Save product" |
| 22 | The two groundnut products and the four dals, "Organic certification, Scheme" | The seed files set "PGS-India Organic" with no certificate number. If it is still so, "Save product" is refused. **Closed.** Ankur decided on 4 December: "None" until the certificate is issued. The agent read the field on all six products the same day: each already held "None". Nothing had to change |

### New on 4 December: two points in the shop's code

| No. | Where | Point | State |
|---|---|---|---|
| 23 | Every product page, the small line over "About …" | "From our farm" becomes "From the farm". The line is in the code, so it is the same for every product, and it was wrong for groundnut oil and raw groundnuts | **Done and live.** Pull request 17 of the shop was merged on 4 December 2026 after Ankur's "Yes to merge". All 11 product pages show "From the farm" |
| 24 | Every product page, the panel "Product information", on a phone | When a shopper opens the panel on a screen of 360 px or less, it is wider than the screen and the page scrolls sideways. The cause is the column rule of the panel, which is as old as the shop; today's saves did not cause it. The measurements are in `Chrome agent prompts B1 to B6 - new lines for the admin pages.md`, part 8 | **Done and live.** Pull request 18 of the shop was merged on 4 December 2026 after Ankur's "yes to merge". On a phone each label in the panel now stands over its value; from 640 px up nothing changed. Checked on the live shop at 320, 360 and 390 px |

### Waits for a fact or a date

| No. | What | Waits for |
|---|---|---|
| 12 | Raw groundnuts: stock and pack sizes | Ankur's numbers. Leave as it is until then |
| 13 | Ghee, red chilli powder, cumin powder: new product pages | Ankur says each is on sale and gives the price and the pack sizes |
| 14 | Dals: the three steps on each product page | The day a dal goes on sale |
| 15 | FSSAI licence number in `/admin/settings` | The licence. Today the field holds the application number |
| 16 | Google review link in `/admin/settings` | The Google Business Profile, after the video check |

## 4. Jobs that are not in `/admin`

| No. | What | Where | State |
|---|---|---|---|
| 17 | Order emails: haribhari.com must be verified in Resend, with its DNS records in Cloudflare | Resend and Cloudflare | Open. On 4 December haribhari.com still has no sender key, no `send` name, no DMARC and no MX. First check in Cloudflare whether the name `RESEND_API_KEY` is in the shop's Variables and Secrets (the name only, never the value). Steps: `Email addresses and enquiry forms.md`, part 2 |
| 18 | Mail to addresses at haribhari.com: forward to the Gmail inbox | Cloudflare Email Routing | Open. Same note, part 4 |
| 19 | Read the Links report | Search Console | Open. The prompt is in `Trust on both websites - GST number, company name and backlinks.md`, part 3 |
| 20 | Ask Google to read changed pages again | Search Console | Open. Pull request 16 of the shop is merged and live, so `/` and `/about/` of the shop can be asked for now. Prompts: `Search Console and Bing prompts for the Chrome agent.md` |

## 5. Prompt A for the Chrome agent: read the admin pages

This prompt only reads. It changes nothing. Before pasting: open `https://haribhari.com/admin` in Chrome and check that you are logged in.

```
You are working in my Chrome. I am logged in to https://haribhari.com/admin. This is a read-only job. Do not press Save, Delete, Publish, Upload or any button that changes something. Do not type in any field. Do not open Orders, Remittance or Coupons. Do not report any password, key or token, and do not report the Address field. If a page asks me to log in, stop and tell me.

Report as plain text, with these headings.

1. FIRST PAGE. Open /admin. Copy every warning or error line shown there, word for word. Say if a line about "background task(s) failed" is there, with its number.

2. SETTINGS. Open /admin/settings. Report the value of each of these fields, word for word: Legal name, Trade name, GSTIN, FSSAI (licence or application number), Customer care email, Customer care phone, Grievance officer name, Grievance officer email, New-order email, Low-stock email, Google review link. Write "empty" for an empty field.

3. PRODUCTS. Open /admin/products. List every product: name, category, and whether it is on sale, sold out or hidden.

4. TURMERIC. Open the two turmeric products (turmeric fingers and turmeric powder). For each one: in which field are the words "Curcumin lab-tested"? Copy that field in full. Is a lab report attached to any batch of this product? Say yes or no, and what the page shows about it.

5. OLD LINES. I need the full sentence, and the name of the field it is in, for each phrase below. Look in /admin/pages, /admin/categories, /admin/content and in the product pages. For each phrase found, report: the admin page address, the field name, and the full sentence, word for word. If a phrase is not found, say "not found".
   a. "from our farm in Wada" (groundnut oil and groundnut pages and products)
   b. "HariLeaf Farms in Wada" (groundnut oil and groundnut pages and products)
   c. "our own farm" (groundnut oil page)
   d. "grown in Wada" (groundnut pages and products)
   e. "on our farm in Wada" (groundnut pages and products)
   f. "sorted on our farm" (groundnut page)
   g. "Turmeric from our farm" (turmeric page)
   h. "sun-cured on our farm" (spices page)
   i. "Red chilli from our farm is coming soon" (spices page)
   j. "masoor dal from our farm in Wada, Palghar" (dals and pulses page)
   k. "before threshing, so it mills" (rice page, step "Sun-dried")

6. REVIEWS. Open /admin/reviews. How many reviews are waiting, and how many are approved?

End with a list of anything you could not open or could not find.
```

## 6. What came after Prompt A

1. Ankur pasted the agent's report on 4 December 2026.
2. The exact new line was written for each old line: 98 fields in 23 admin pages, in six prompts, B1 to B6. Each prompt shows the old and the new line of a page and waits for Ankur's yes before the save. They are in `Chrome agent prompts B1 to B6 - new lines for the admin pages.md`.
3. Ankur ran B1, B2, B3, B5 and B6 on 4 December 2026. Each is checked on the live shop (jobs 1, 4 and 5). From B3 on, the prompts save without a yes on each page, as Ankur asked. One correction was added to B6: the origin heading of tur dal. That makes 99 fields.
4. B6 skipped the two groundnut products, because their best-before field was empty. A seventh prompt, B7, was added for them. Ankur ran it on 4 December 2026 and gave the two numbers of days. It is checked on the live shop (jobs 1 and 21).
5. B4 (turmeric and spices, jobs 2 and 3) ran later on 4 December 2026. All 12 fields are live. The page `/turmeric/` came last: its draft was saved, and it went live when Ankur published it at 3:12 am.
6. All seven prompts are done: 99 of 99 fields. No old line is left on the 18 live pages that were compared.
7. The points of part 3 that need a decision stay with Ankur.

## Check before sending

- Open placeholders: none.
- Waiting for Ankur: his decision on points 6, 7 and 8, and on the line "Grown by HariLeaf Farms" (jobs 1 and 4).
- Assumptions: "database" is read as the shop's database on Cloudflare. The admin pages are the place to change text.
- Facts to verify: whether order emails go out (points 9 and 17).
- Not checked: the admin pages themselves. They need a login, and Chrome is not connected to this session. Points 9 to 11 come from the report of Prompt A. The state of jobs 1 to 5 was read from the public pages on 4 December.
- Attachments: none.
