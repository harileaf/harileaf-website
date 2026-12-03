# Admin jobs on haribhari.com, and the prompt for the Chrome agent

Written on 3 December 2026 for Ankur and Nishit.

Ankur wrote on 3 December 2026 that he can now open the database and is logged in to Chrome. He asked three things: which prompt to run in Chrome next, which jobs are open in `haribhari.com/admin` or in the database, and whether to save the database password in a file.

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

| No. | Where on the site | What to change | State today |
|---|---|---|---|
| 1 | `/groundnut-oil/`, `/groundnuts/`, `/oils-oilseeds/cold-pressed-groundnut-oil`, `/oils-oilseeds/raw-groundnuts` | The pages say the groundnuts are grown in Wada. They are grown on our partner's farm in Gujarat | Old lines still there on all four pages |
| 2 | `/turmeric/` | "Turmeric from our farm" becomes "Turmeric from our farm in Wada and our partner's farm in Gujarat" | Old line still there |
| 3 | `/spices/` | "Boiled and sun-cured on our farm" (twice) becomes "Boiled and sun-cured on the farm". "Red chilli from our farm is coming soon." becomes "Red chilli from our partner's farm in Gujarat is coming soon." | Old lines still there |
| 4 | `/dals-pulses/`, first lines | "…from our farm in Wada, Palghar: …" becomes "…from our farm in Wada (Palghar) and our partner's farm in Gujarat: …" | Old line still there |
| 5 | `/rice/`, step "Sun-dried" | Add the second drying: "The paddy dries in the sun before threshing, and the grain is dried in the sun again after it, so it mills cleanly and stores well." | Old line still there |

One rule for jobs 1 to 4: the first time a page names the Gujarat farm, write "our partner's farm at Sankrola, Junagadh district, Gujarat". After that, "our partner's farm in Gujarat" is enough on the same page.

The full lines are in `Update for Nishit 3 December 2026.md`, part 3. The exact new lines will be written after Prompt A shows the full sentences that are in the admin pages today.

### Needs Ankur's decision

| No. | Where | Point | State today |
|---|---|---|---|
| 6 | Product pages `/spices/turmeric-fingers` and `/spices/turmeric-powder` | Both carry the words "Curcumin lab-tested". No report is on the page. Upload the lab report for the batch, or take the words off until it comes | The words are still there. Ankur said on 2 December that the reports will be uploaded soon |
| 7 | `/admin/settings`, Trade name | The Grievance Officer page shows "Trade name: HariLeaf". The shop is called HariBhari. Use the trade name that is on the GST certificate | Reads "HariLeaf" |
| 8 | `/admin/settings`, Grievance Officer name | The surname ends in "-er" on the shop. A public company data site writes "-ar". Use the spelling of the official record | Not changed |

### To check in `/admin` (Prompt A reads these)

| No. | Where | What to check |
|---|---|---|
| 9 | `/admin`, first page | Is there a line "background task(s) failed permanently"? It shows that order emails are not sent |
| 10 | `/admin/settings` | Customer care email, Grievance officer email, New-order email and Low-stock email: each should hold `harileafagritech@gmail.com`. The public pages show this address. The two order-mail fields cannot be seen from outside |
| 11 | `/admin/settings` | Legal name "Harileaf Agri Tech LLP" and GSTIN `27AATFH0091H1Z5`. The public page shows both correctly. They must stay the same as `src/lib/seller.ts` in the code |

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
| 17 | Order emails: haribhari.com must be verified in Resend, with its DNS records in Cloudflare | Resend and Cloudflare | Open. Steps: `Email addresses and enquiry forms.md`, part 2 |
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

## 6. What comes after Prompt A

1. Ankur pastes the agent's report back.
2. The exact new line is then written for each old line, in a second prompt. That prompt shows the old and the new line and waits for Ankur's yes before each save.
3. The points of part 3 that need a decision stay with Ankur.

## Check before sending

- Open placeholders: none.
- Waiting for Ankur: his decision on points 6, 7 and 8, and the report of Prompt A.
- Assumptions: "database" is read as the shop's database on Cloudflare. The admin pages are the place to change text.
- Facts to verify: whether order emails fail (point 9). The two order-mail fields (point 10). They cannot be seen from outside.
- Not checked: the admin pages themselves. They need a login, and Chrome is not connected to this session. The state of each job was read from the public pages.
- Attachments: none.
