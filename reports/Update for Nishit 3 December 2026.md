# Update for Nishit, 3 December 2026

Status: READY TO SEND. Read part 7 first: it is about order emails.

## 1. What is live now

Checked on 3 December 2026 in a clean browser, after the last publish. All 18 pages of the shop menu and all 12 pages of harileaf.org open with their styles and with no failed file.

**haribhari.com** (pull requests 6 to 11 are merged)

- `/our-process/` tells how each food is made, step by step: rice, turmeric, groundnut oil, dals, mangoes, ghee, chilli and cumin.
- `/shop/`, `/rice/`, `/spices/`, `/oils-oilseeds/`, `/dals-pulses/` and `/produce/` each show the product card of that group, with every word of the card as text.
- `/about/` has four new cards: our objective, our vision, our approach, our practice.
- `/our-process/` and `/oils-oilseeds/` name where the groundnuts and the dals are grown (pull request 9).
- Pages that come from the shop's page cache now tell the browser to ask again each time (pull request 8, part 6).
- The Privacy page shows `harileafagritech@gmail.com` in place of `privacy@haribhari.com` (pull request 10). Every page of the shop now shows only that address.
- The shop names the place of our partner's farm in Gujarat (pull request 11, fact 13): the foot of every page, the "Two farms" tile on the home page, `/about/`, `/our-process/`, the "Cumin and red chilli" card on `/spices/` and "The groundnuts" card on `/oils-oilseeds/`. Live on 3 December 2026.

**Open pull request**

- Pull request 12 (https://github.com/harileaf/haribhari/pull/12): on a phone screen 320 px wide, `/oils-oilseeds/`, `/dals-pulses/` and `/produce/` scroll sideways by up to 29 px. The nutrition table of the product card is wider than the screen. Screens of 360 px and wider do not have the fault. The fix makes the table scroll inside the card. It waits for Ankur's yes to merge.

**harileaf.org**

- `/produce/` shows the six product cards.
- `/how-we-farm/` has the section "How each food is made".
- `/about/` has the same four new cards.
- Every page shows `harileafagritech@gmail.com`. `contact@harileaf.org` is no longer on any page.
- `/how-we-farm/` and `/produce/` name the place of our partner's farm in Gujarat (fact 13). Live on 3 December 2026.

## 2. Facts Ankur confirmed on 3 December

Use these when you write product text.

1. Paddy is cut by hand. The reaper on the farm clears grass.
2. The seed for red rice, okra and Karjat 3 rice is selected seed from the Konkan Krishi Vidyapeeth.
3. Turmeric is the Salem variety. It comes from our partner's farm in Gujarat.
4. Cumin and red chilli come from our partner's farm in Gujarat. The seed is bought from the government Krishi centre near that farm.
5. The groundnuts, for the oil and sold raw, are grown on our partner's farm in Gujarat. The cold-pressed oil is made there. Wood-pressed oil is made on order.
6. The dals are grown on our partner's farm in Gujarat and on our farm at Pinjal.
7. Ghee: bilona method, milk of our Gir cows and desi cows, churned by hand, heated over a fire of dried cow dung cakes, packed in 5 kg, 10 kg and 15 kg tins. Ghee is not on sale on the site yet.
8. Turmeric, pepper and cumin are sown at Pinjal. The first harvest is expected from February 2027.
9. Millets are grown at Pinjal.
10. Raw groundnuts are in stock. The pack sizes stay as they are: 250 g, 500 g and 1 kg.
11. The FSSAI and PGS-India details of the Gujarat farm go on the pack, not on the sites.
12. One email address on both sites: `harileafagritech@gmail.com`.
13. Our partner's farm in Gujarat is at Sankrola village, Bhesan taluka, Junagadh district, Gujarat, PIN 362020. It is in the Saurashtra region. In product text write "our partner's farm at Sankrola, Junagadh district, Gujarat".

## 3. Your jobs in the admin pages

1. **Raw groundnuts: leave as they are.** The shop shows "Sold out", with packs of 250 g, 500 g and 1 kg. Ankur's words of 3 December: "keep groundnut as it is - will check and reply later". Do not change the stock or the pack sizes until he gives the numbers.
2. **`/groundnut-oil/` and `/groundnuts/`, and the two product pages under `/oils-oilseeds/`.** They say the groundnuts are grown in Wada. Change them to the Gujarat farm:
   - "Girnar 4 groundnuts from our farm in Wada, pressed in small batches…" becomes "Girnar 4 groundnuts from our partner's farm in Gujarat, pressed in small batches…"
   - "grown at HariLeaf Farms in Wada, Palghar" becomes "grown on our partner's farm in Gujarat"
   - "grown on our own farm" and "From our own farm, HariLeaf Farms in Wada, Palghar" become "grown on our partner's farm in Gujarat" and "From our partner's farm in Gujarat"
   - "Girnar 4, grown in Wada, Palghar" and "Girnar 4, grown in Wada" become "Girnar 4, grown on our partner's farm in Gujarat"
   - "We grow it on our farm in Wada, Palghar" becomes "It is grown on our partner's farm in Gujarat"
   - "Grown, dried and sorted on our farm." becomes "Grown, dried and sorted on our partner's farm in Gujarat."
3. **`/turmeric/` and `/spices/`.** Change "our farm" to "our partner's farm in Gujarat" in these lines:
   - "Turmeric from our farm"
   - "Boiled and sun-cured on our farm" (it is there twice)
   - "Red chilli from our farm is coming soon."
4. **`/dals-pulses/`, the first lines of the page.** "Tur, urad, moong and masoor dal from our farm in Wada, Palghar: …" becomes "Tur, urad, moong and masoor dal from our farm in Wada (Palghar) and our partner's farm in Gujarat: …"
5. **Dals, when a dal goes on sale.** Ask Ankur which farm that dal is from. Then enter these steps on its product page:
   1. Harvested and cleaned. The crop is harvested and the grain is cleaned. Name the farm here.
   2. Split, not polished. The dal is split. After splitting it is not buffed with oil or water.
   3. Packed with its batch. Every pack carries a batch code and the date it was packed.
6. **Ghee, red chilli powder, cumin powder.** Do not make product pages yet. Ghee waits for Ankur's word that it is on sale. Chilli and cumin wait for the names of the varieties.
7. **The place of the Gujarat farm.** In jobs 2, 3 and 4, the first time a page names that farm, write "our partner's farm at Sankrola, Junagadh district, Gujarat" in place of "our partner's farm in Gujarat". After that, "our partner's farm in Gujarat" is enough on the same page. Keep the words "our partner's farm" each time. Do not write Rajkot or Vadiya: the census lists Sankrola under Bhesan taluka of Junagadh district.

After you save a change in the admin pages, the page on the site shows it within a minute or two.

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

- There are ten cards: six product cards and four company cards.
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
2. **The sender stays `orders@haribhari.com`.** Resend cannot send from a Gmail address. Replies already go to the "Customer care, Email" field.
3. **`/admin/settings`.** Check four fields: Customer care email, Grievance officer email, New-order email and Low-stock email. Each should hold `harileafagritech@gmail.com`.
4. **Old addresses.** Mail to `care@`, `privacy@` and `orders@haribhari.com` cannot be delivered: the domain has no MX record. Cloudflare Email Routing can forward all of it to the Gmail inbox (part 4 of the note).
5. **Forms on harileaf.org.** The four enquiry forms use one Web3Forms key, so they send to one inbox. A test from each form settles it (part 3 of the note).

## 8. Search Console

Ask Google to read these pages again (URL inspection, then "Request indexing"). Whoever has the login does it, you or Ankur.

- harileaf.org: `/about/`, `/produce/`, `/how-we-farm/`
- haribhari.com: `/our-process/`, `/about/`

A page can take days or weeks to show in Google. We cannot promise a rank.

## 9. Where to read more

`reports/HariBhari making stories and search wording.md`:

- Section 6: text for the admin pages, and the product page lines that do not match Ankur's answers.
- Section 7: Ankur's answers and what is still open.
- Section 10: FSSAI and PGS-India, and Ankur's decision.

`reports/Email addresses and enquiry forms.md`: the order emails, the settings fields, the forms and the old addresses.

## Check before sending

- Open placeholders: none.
- Part 3, job 1: nothing to do until Ankur gives the stock of raw groundnuts.
- Pull request 12 of the shop waits for Ankur's yes to merge.
- Part 7, point 1 is a conclusion from the DNS records. Nishit confirms it in `/admin`.
- This file and the reports named in part 9 are on GitHub: repository `harileaf/harileaf-website`, branch `docs/seo-reports`, folder `reports/`. That copy was updated on 3 December 2026, after pull request 10 was merged.
- No attachment.
