# Google Search Console, Business Profile and Analytics: what to enter

Prepared on 30 November 2026 for the owners.

This sheet gives the exact entry for each screen when setting up Google Search Console, the Google Business Profile and Google Analytics for HariBhari. The facts come from the company papers in the documents folder and from the live websites. Google's rules were read from its help pages on the same day.

No PAN, GST number, partner ID or personal email is written in this file. Keep it that way if it is ever shared.

Do the steps in this order: the Google account, then Search Console, then the Business Profile, then Analytics. Google says a profile can be verified at once when its website is already verified in Search Console under the same account.

## Part 1: What the company papers show

| Paper | What it shows | Use |
|---|---|---|
| Certificate of Incorporation | Legal name HARILEAF AGRI TECH LLP. Incorporated on 18 December 2025. Registered address at Borivali West, Mumbai 400092 | The legal name and the opening date |
| GST registration certificate | Trade name is the same as the legal name. "Additional trade names" is empty. Additional places of business: none. Four designated partners | Shows two gaps (see below) |
| Udyam certificate | Micro enterprise, major activity manufacturing. One unit, named "Pinjal". Business began on 18 December 2025. The activity list includes sun-drying of fruit, fruit powders, vegetable oil, dal milling and spice grinding | Links the company to Pinjal. Supports the opening date |
| Funding reports | Location written as "Pinjal Village, Vada Taluka, Palghar District, Maharashtra" | The farm address wording |

Not opened, because the two profiles do not need them: the PAN cards, the DIN paper, the partners' consent, the partnership deed, the digital signature files and the property tax bill.

### Four gaps that can slow verification

Google may ask for a paper that shows the business name and its address. Today no paper in the folder shows the name "HariBhari", and none shows the farm's full address.

| No. | Gap | What would close it | Who |
|---|---|---|---|
| 1 | HariBhari is a brand of the LLP, not a company, so the PAN, GST and other papers are rightly in the company's name. That leaves no official paper that shows the brand name | See "Linking the brand to the company" below | Owners |
| 2 | The farm is not listed as a place of business on the GST registration | Ask the accountant about adding the farm as an additional place of business. Goods are stored and sent from there, so the accountant should also say whether this is required | Owners, accountant |
| 3 | No farm paper is in the folder: no land record, lease or electricity bill | Keep one ready that shows the farm's address | Owners |
| 4 | The FSSAI licence is not in the folder. The site shows an application number | When the licence comes, check that it names the farm premises and the brand | Owners |

None of these stops you from creating the profile. The video is the main proof. These papers matter only if Google asks for a document.

### Linking the brand to the company

The owners chose the brand name HariBhari on purpose. Another business uses harileaf.com for products that customers should not confuse with ours, so the shop runs under its own name on haribhari.com. The company stays Harileaf Agri Tech LLP.

Google's rule is that the profile carries the name customers see, so the profile is named HariBhari. These things tie the brand to the company, in order of strength:

| What | Why it helps |
|---|---|
| A trade mark application for HariBhari in the LLP's name | It is the one official paper that says the brand belongs to the company. It also protects the name, which matters after the trouble with the other domain. Whether one has been filed was not checked |
| The signboard at the farm: "HariBhari" in large letters, with "Harileaf Agri Tech LLP" in small letters under it | The video then shows both names at the address |
| The shop's footer and product pages naming the LLP | Already there: "Packed and marketed by Harileaf Agri Tech LLP" |
| The FSSAI licence naming the brand | Ask for this when the licence is issued |
| HariBhari as an additional trade name on the GST registration | Optional. Ask the accountant whether it is worth doing |

One more point. The LLP was incorporated on 18 December 2025. The shop says rice "has been grown this way for more than 30 years". That is family history, which is fine to tell on the site. The opening date on Google should be the date on the papers.

## Part 2: The Google account

| Step | What to do |
|---|---|
| 1 | Use the company's Google account, `harileafagritech@gmail.com`, for everything in this sheet. It is the company's address, not one partner's personal Gmail |
| 2 | Turn on 2-step verification. Add two partners' phone numbers for recovery, so access is not lost if one phone is lost |
| 3 | Write the login down in the company's records. Use this one account for Search Console, the Business Profile, Merchant Center and Analytics |

## Part 3: Google Search Console

Go to search.google.com/search-console and sign in with the company account.

### Add the three websites

Do this three times, once for each name.

| Screen | Enter |
|---|---|
| "Add property" | Choose **Domain**, on the left. Not "URL prefix" |
| Domain box, first time | `haribhari.com` |
| Domain box, second time | `haribhari.org` |
| Domain box, third time | `harileaf.org` |
| Google shows a line that starts with `google-site-verification=` | Copy the whole line and send it to Nishit |

What Nishit does in Cloudflare for each name:

1. Open the domain, then DNS, then Records, then "Add record".
2. Type: `TXT`. Name: `@`. Content: the line from Google. Save.
3. Tell the owner. The owner presses **Verify** in Search Console. If it fails, wait an hour and press it again.

Leave the TXT record in place for good. Removing it removes the verification.

Status on 30 November 2026 (corrected from screenshots): the first attempt was made in a partner's personal Google account, not the company account. There, haribhari.com is verified, haribhari.org is added but not verified, and harileaf.org does not appear. The company account has no properties yet. Redo the three properties in the company account. Because the domains are on Cloudflare, Google offers a button to let it add the record to Cloudflare itself, instead of showing the TXT line. Either press that button while signed in to Cloudflare, or open the provider list in the same box, choose "Any DNS provider", and the TXT line appears.

### After each site is verified

| Where | Enter |
|---|---|
| Sitemaps, for haribhari.com | `https://haribhari.com/sitemap-index.xml` and then `https://haribhari.com/sitemap-store.xml` |
| Sitemaps, for harileaf.org | `https://harileaf.org/sitemap-index.xml` |
| Settings, then Users and permissions, then Add user | The three partners' own Google accounts, each with permission "Owner". Do this in every property |
| The search bar at the top (URL inspection) | Paste `https://haribhari.com/`, press Enter, then "Request indexing". Do the same for the shop page and each product page |

haribhari.org needs no sitemap. It is added only so you can see where it forwards.

### What to look at each week

| Report | What it tells you |
|---|---|
| Performance | The words people typed, and how often the site was shown and clicked |
| Pages | How many pages Google has read, and any it refused, with the reason |
| Sitemaps | Whether the sitemaps were read without errors |

Bing: go to bing.com/webmasters, sign in, and choose "Import from Google Search Console". It copies all three sites across.

## Part 4: Google Business Profile

Go to business.google.com on a phone, signed in with the same company account.

### What to enter on each screen

| Google asks | Enter |
|---|---|
| Business name | `HariBhari` and nothing else |
| Business category | Type `Farm` and choose it |
| Do you want to add a location customers can visit? | **Yes**. Buyers and visitors can come to the farm |
| Address | Line 1: `Pinjal village`. Add the farm's own name or plot number if it has one. Town: `Wada`. State: `Maharashtra`. PIN: `421303` |
| Map pin | Drag the pin onto the farm gate. Google often places village addresses wrongly |
| Do you provide deliveries or home visits? | **Yes** |
| Areas you serve | Add the places within about two hours' drive: Wada, Vikramgad, Palghar, Vasai-Virar, Bhiwandi, Kalyan, Thane and Mumbai. Leave out Pune and Surat. Google's limit is about two hours from the base |
| Phone number | `+91 98209 66177`, the first number on both websites. It must be a number you answer |
| Additional phone, added afterwards under Edit profile, then Contact | `+91 92206 61678`, the second number on both websites. Google shows the first number most widely and may not show the second everywhere |
| Website | `https://haribhari.com/` |
| Hours | Every day of the week, `8:00 am` to `6:00 pm` |
| Opening date | `December 2025` |
| Description | The text below |

The owners confirmed the PIN 421303 for Pinjal.

Because the address is shown, two of Google's rules apply. The farm must have a permanent signboard with the business name. And someone must be there during the hours shown. A buyer who arrives at 5 pm and finds nobody can report the place as closed.

Description to paste (it is within Google's limit of 750 characters, and has no web address, because Google does not allow one there):

> HariBhari is the farm shop of Harileaf Agri Tech LLP at Pinjal village, Wada taluka, Palghar district. We grow Karjat 3 rice, Kolam rice, red rice and groundnut, and we have 350 Kesar mango trees and more than 250 chikoo trees. Rice is cut by hand, dried in the sun and milled once. Mangoes are ripened in hay, without carbide. In season we also sell other mangoes from Ratnagiri and Wada. We deliver to homes in Mumbai, Pune and Surat, send mango boxes by courier to other cities, and supply shops, hotels, traders and exporters in bulk. We also sell stone-ground turmeric powder. Visitors are welcome at the farm every day from 8 am to 6 pm. Call or WhatsApp us for prices and quantity.

(688 characters.)

**Status on 1 December 2026:** the profile is created in the company account. Name HariBhari, category Farm, address "Opposite Prayjyot bungalow, Pinjal village, Wada, Maharashtra 421303", phone +91 98209 66177, website https://haribhari.com/, hours every day 8 am to 6 pm. It is not verified, so it is not public yet. A first attempt had picked up an existing Maps place called "Pinjal Wada" (a housing complex, not our farm). That place was removed from the account without changing it, and a new profile was made. Verification is planned by video at the farm in about a month. Photos were added by the owner. Five custom services were added with no prices: home delivery in Mumbai, Pune and Surat; mango boxes by courier to other cities; bulk supply for shops, hotels and traders; supply for exporters; farm visits (8 am to 6 pm, "please call before you come"). Products: Karjat 3 rice, Kolam rice from Wada, red rice, turmeric powder, turmeric fingers and Kesar mangoes (in season), each linked to its shop page with no price. Dals, groundnut oil and raw groundnuts are to be added when back in stock.

### The second phone number (Ankur's decision, 2 December 2026)

Ankur decided on 2 December 2026 that two numbers are public, in this order: `+91 9820966177 | +91 9220661678`.

| Place | State on 3 December 2026, 00:50 India time |
|---|---|
| harileaf.org, Contact page | Live. Both numbers are call links. Below them: "WhatsApp: first number \| second number", one WhatsApp link for each number (since 3 December) |
| harileaf.org, company details that search engines read | Live. Two customer support contacts, one for each number |
| haribhari.com, footer on every page, and Contact page | Live since 3 December 2026, 00:38 India time (pull request https://github.com/harileaf/haribhari/pull/4, merge commit `c77def9`, merged on Ankur's word "yes merge pull request 4"). Checked from outside on ten pages. Since 3 December 2026, 01:13 India time (pull request https://github.com/harileaf/haribhari/pull/5, merge commit `c6dc20c`), the footer note reads "(phone and WhatsApp)" and the second number on the Contact page opens WhatsApp |
| haribhari.com, "Customer care" line on product pages and in order emails | Not changed. This is one number held in the store settings (admin pages) |
| Google Business Profile "HariBhari" | Done on 3 December 2026 with Prompt G1. The profile now holds `098209 66177` (marked primary) and `092206 61678` (additional). Google shows both in Indian local format with a leading 0. Google showed no review message. The profile is still not verified, so neither number is public on Google until the video verification is done |

Confirmed by Ankur on 3 December 2026: the second number is also on WhatsApp.

#### Prompt G1: add the second phone number to the Google Business Profile

Run on 3 December 2026 in the company account. Result: the second number was added, nothing else was changed, and verification was not started. The prompt is kept here for the record.

```
You are working in my Chrome. I am signed in to Google with our company account. Open Google Business Profile (business.google.com) and open the profile named HariBhari. Tell me which Google account is signed in. If there is no profile named HariBhari, stop: it is the wrong account.

Do only this.
STEP 1. Click "Edit profile", then "Contact". Note the phone number or numbers shown now.
STEP 2. If +91 92206 61678 is not there, add it as an additional phone number (country India, +91, number 92206 61678) and save. Keep +91 98209 66177 as the first number. Do not remove or reorder any number.
STEP 3. Open "Contact" again and read back the numbers shown.

Do not change the name, address, category, hours, website, services, photos or any other field. Do not start verification. Do not add or remove any user. If Google asks for a password or a code, or says the change needs verification, stop and tell me.

REPORT: the account, the numbers before, the numbers after, any message Google showed (for example "pending review"), and anything you skipped or were not sure about.
```

### The contact email (Ankur's decision, 3 December 2026)

Ankur asked on 3 December 2026 that any page of the two websites showing `care@haribhari.com` shows `harileafagritech@gmail.com`.

| Place | State on 3 December 2026 |
|---|---|
| harileaf.org | Nothing to change. No page showed `care@haribhari.com`. The pages show `contact@harileaf.org`, and the Contact page also shows `harileafagritech@gmail.com` |
| haribhari.com, footer on every page, Contact page and company details for search engines | `care@haribhari.com` was on 45 pages. Changed in pull request https://github.com/harileaf/haribhari/pull/5. Live since 3 December 2026, 01:13 India time (merge commit `c6dc20c`, merged on Ankur's word "yes merge pull request"). Checked from outside on 46 addresses: no page shows `care@haribhari.com` |
| haribhari.com, product pages, refund, shipping and grievance pages, and order emails | Nothing to change. These take the customer care email from the store settings, which already hold `harileafagritech@gmail.com` |
| haribhari.com, Privacy page | Not changed. It shows `privacy@haribhari.com`. Ankur asked only about the care address |

Order emails are still sent from `orders@haribhari.com`. A reply from a customer goes to the customer care email in the store settings.

### More categories, added after the first screen

Google asks for as few as describe the business. Type each word and add it only if Google's list has a close match: farm shop, orchard, fruit wholesaler, rice wholesaler. Do not choose "Organic farm".

### Verification

Google chooses the method. Follow the 22-point list already shared with the partners. The main points:

- The person signed in must be at the farm, with mobile data working.
- A permanent signboard reading exactly `HariBhari` must be at the gate.
- One take, at least 30 seconds: the village name board or a road sign first, then the signboard, then the farm and the packed products, then unlocking the gate or store room.
- No other person's face. No paper with a tax or ID number.
- Do not change the name, address or category while Google is reviewing. It can take 5 business days.

### After the profile is verified

| Task | Detail |
|---|---|
| Add people | Business Profile settings, then People and access. Invite the three partners' own Google accounts as "Owner". Google allows this only after the profile is verified, and each partner must accept the invitation email |
| Photos | A square logo, one wide cover photo, and at least 20 real photos: the gate with the signboard, fields, orchard, mill, packing, packs. No stock photos |
| Products | Add the five products on sale, each with a photo, a price and its page on the shop. Add the fruit when the season opens |
| Social links | Add the Instagram, Facebook, YouTube and LinkedIn pages once they exist |
| Reviews | Copy the "Ask for reviews" link and send it to each buyer after delivery. Start with last season's mango buyers. Reply to every review |
| Updates | One post a week: what is being picked or packed, with the date |
| Bing | Go to bingplaces.com and import the Google profile |

## Part 5: Google Analytics

Go to analytics.google.com, signed in with the same company account. Analytics asks for no tax number, no ID and no home address.

| Google asks | Enter |
|---|---|
| Account name | `Harileaf Agri Tech LLP` |
| Property name | `HariBhari shop` |
| Reporting time zone | `India (GMT+05:30)` |
| Currency | `Indian Rupee (INR)` |
| Industry category | `Food and drink` |
| Business size | `Small` |
| Business objectives | Tick the two about leads and about sales. The exact wording on the screen changes from time to time |
| Platform | `Web` |
| Website address | `haribhari.com` |
| Stream name | `HariBhari website` |

After the last screen Google shows a Measurement ID that starts with `G-`. Send it to Nishit. He adds the tag to the site, and the earlier report explains how orders should be counted, because the checkout pages block outside scripts.

Then make a second property in the same account for the company site: property name `HariLeaf company site`, website `harileaf.org`, same time zone and currency.

Two settings to change once:

| Where | Set |
|---|---|
| Admin, then Data collection and modification, then Data retention | `14 months` |
| Admin, then Product links, then Search Console links | Link each property to its Search Console site |

Add a line about Analytics to the privacy policy of each site.

### Status on 1 December 2026, and the job for Nishit

Analytics is set up in the company account (account "Harileaf Agri Tech LLP"). Both properties keep data for 14 months and are linked to their Search Console sites. The three partners are Administrators.

| Website | Property | Measurement ID |
|---|---|---|
| haribhari.com | HariBhari shop | `G-QHQM372805` |
| harileaf.org | HariLeaf company site | `G-NGGWY37YPN` |

**Update, 1 December 2026:** the harileaf.org tag is live (commit `b5d9ace` on `main`, code in `src/lib/analytics.ts` and `src/layouts/BaseLayout.astro`). It is left off the cart, checkout, order and review pages, and off local and preview hosts. haribhari.com runs from a different codebase, so its tag (`G-QHQM372805`) is still to be added by Nishit. Steps 3 to 6 below are still open for both sites.

On 1 December 2026, before that change, neither site had any Analytics tag. Nishit's job:

1. Add the Google tag (gtag.js) with `G-QHQM372805` to every public page of haribhari.com, and with `G-NGGWY37YPN` to every public page of harileaf.org. Use the right ID on each site. Do not put both IDs on one site.
2. Check the site's Content Security Policy allows `www.googletagmanager.com` and `*.google-analytics.com` on the public pages. Keep checkout and admin pages free of outside scripts, as they are now.
3. Count orders from the order confirmation step: send a `purchase` event with the order value in INR, sent from the server (Measurement Protocol) or from the thank-you page, whichever fits the current setup. Also send `add_to_cart` and `begin_checkout` from the public pages.
4. On harileaf.org, count enquiries: send a `generate_lead` event when the bulk supply, export or contact form is sent, and when someone taps the phone or WhatsApp link.
5. Add the Analytics line to each site's privacy policy.
6. After it goes live, open Analytics, then Reports, then Realtime, visit the site from a phone, and check the visit shows within a minute.

## Part 6: What is decided, and what is still open

Decided by the owners on 30 November 2026:

1. Buyers and visitors can come to the farm, so the farm address is shown on the map.
2. Hours: 8:00 am to 6:00 pm.
3. The Google account: `harileafagritech@gmail.com`.
4. The PIN for Pinjal is 421303.
5. The profile is named HariBhari, the brand. The company name stays on the tax and legal papers.
6. The farm is open to visitors on all seven days.
7. Two phone numbers go on the profile. The two partners who hold them are the ones who usually go to the farm, so either can record the video.
8. The trade mark will be filed in about two months.

Still open:

1. The signboard at the farm gate. It must be up before the video is recorded. It was designed on 3 December 2026: 6 ft by 3 ft, "HariBhari" in Marathi and in English, the company name under it. The print file is in `print-designs/gate-board/` on `main`. The details and what Ankur must still confirm are in `Farm gate board, fence warning board and staff T-shirt.md`.
2. The trade mark should cover the name HariBhari, since that is the name on the packs and the profile.

The steps in Parts 3, 4 and 5 are also written as ready-made instructions for a browser assistant. That file holds the partners' email addresses, so it is kept outside the website folder, in the company documents folder under `google-setup`. In Analytics the three partners are added once, at the account, with the role "Administrator".

## Sources

- Google Business Profile Help: [Verify your business](https://support.google.com/business/answer/7107242?hl=en), [Verify with a video recording](https://support.google.com/business/answer/14271705?hl=en), [Guidelines for representing your business](https://support.google.com/business/answer/3038177?hl=en), [Service areas](https://support.google.com/business/answer/9157481?hl=en)
- PIN code for Pinjal: [village directory](https://villageinfo.in/maharashtra/palghar/wada/pinjal/), [PIN 421303 listing](https://www.mapsofindia.com/pincode/421303/). Not checked against India Post.
- Company facts: the Certificate of Incorporation, GST registration certificate and Udyam certificate in the company documents folder.
