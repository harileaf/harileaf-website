# Search Console and Bing prompts for the Chrome agent

Written on 2 December 2026. For the owner: whoever is signed in to the company Google account in Chrome.

Why now: both sites changed a lot on 2 December 2026. The shop has new titles, two sitemaps and new redirects. harileaf.org was rewritten. These two prompts ask Google and Bing to read the sites again. Bing also feeds ChatGPT search and Microsoft Copilot.

How to use them: paste one prompt at a time into the Claude extension in Chrome. Prompt A was run on 2 December 2026. Prompt A2 was run the same evening. Prompt B (Bing) was run that evening too. Next is Prompt A3, on 3 December after 14:00. When each one has finished, give its report to Claude Code so the report files can be updated.

Neither prompt changes anything a visitor sees.

## Prompt A: Google Search Console

**Run on the evening of 2 December 2026. Do not run it again.** The result is under "Result of Prompt A" below. For the pages that were left, use Prompt A2.

Before pasting: open `https://search.google.com/search-console` and check you are signed in with the company Google account.

```
You are working in my Chrome. I am signed in to Google with our company account, and Google Search Console (search.google.com/search-console) holds our properties. Please do the steps below and give me the report at the end.

BACKGROUND
- haribhari.com is our online shop. harileaf.org is our company website. Both were changed a lot on 2 December 2026: new pages, new titles, and old addresses that now forward. I want Google to read them again.
- haribhari.org only forwards to harileaf.org. Do nothing in it.

LIMITS
- First open Search Console and check that the property list shows haribhari.com and harileaf.org. Tell me which Google account is signed in. If the two properties are not there, stop: it is the wrong account.
- Do not add or remove users, properties or verification records. Do not use the Removals tool. Do not use "Change of address". Do not accept new terms.
- If Google asks for a password or a code, stop and tell me.
- If a screen is not as I describe, do not guess. Skip that step and say so.

STEP 1. Sitemaps, in the haribhari.com property
Open Sitemaps. Note what is listed, with the status, the last read date and the number of pages found.
Then submit these two again, also if they are already listed. This asks Google to read them again.
  https://haribhari.com/sitemap-index.xml
  https://haribhari.com/sitemap-store.xml
Do not remove anything here.

STEP 2. Sitemaps, in the harileaf.org property
Open Sitemaps. Note what is listed.
Submit again: https://harileaf.org/sitemap-index.xml
If https://harileaf.org/sitemap-store.xml is listed, remove it. The shop moved to haribhari.com and that file no longer belongs to this site.

STEP 3. Ask Google to read the main pages again
Use the URL inspection bar at the top. For each address: paste it, wait for the result, note what Google says (for example "URL is on Google" or "URL is not on Google") and the last crawl date, then click "Request indexing" if the button is offered. Google allows only about ten requests a day in each property. If it says the limit is reached, stop that list and note where you stopped.

In the haribhari.com property, in this order:
  https://haribhari.com/
  https://haribhari.com/shop/
  https://haribhari.com/rice/
  https://haribhari.com/rice/karjat-3
  https://haribhari.com/turmeric/
  https://haribhari.com/dals-pulses/
  https://haribhari.com/groundnut-oil/
  https://haribhari.com/about/
  https://haribhari.com/learn/
  https://haribhari.com/recipes/

In the harileaf.org property, in this order:
  https://harileaf.org/
  https://harileaf.org/produce/
  https://harileaf.org/investors/
  https://harileaf.org/our-farm/
  https://harileaf.org/technology/
  https://harileaf.org/natural-farming/
  https://harileaf.org/how-we-farm/
  https://harileaf.org/about/
  https://harileaf.org/registrations/
  https://harileaf.org/contact/

STEP 4. Read only, in both properties
a. Pages, under Indexing: how many pages are indexed, how many are not, and each reason listed with its count.
b. Settings, then robots.txt: was the file fetched, when, and any error. Both files changed on 2 December 2026. If the fetch shown is older than that, use "Request a recrawl" for the file, if the button is offered.
c. Manual actions and Security issues: any message.
d. Performance, last 28 days: total clicks and total impressions, and the top 10 queries with clicks and impressions.

REPORT (use this layout)
ACCOUNT: which Google account is signed in, and which properties you saw.
STEP 1 and STEP 2: for each sitemap: status before, what you did, status after.
STEP 3: one line for each address: what Google said, the last crawl date, and whether indexing was requested.
STEP 4: a to d for each property.
PROBLEMS: anything you skipped, could not find, or were not sure about.
```

## Result of Prompt A (2 December 2026)

The agent ran it in the company Google account. Three properties are listed there, all "Domain" properties: haribhari.com, haribhari.org and harileaf.org. Nothing was done in haribhari.org.

### What was done

| Site | Job | Result |
|---|---|---|
| haribhari.com | `sitemap-index.xml` submitted again | Success. Read on 2 December. 9 pages |
| haribhari.com | `sitemap-store.xml` submitted again | Success. 33 pages. Google has not read it again yet: its copy is from 30 November |
| harileaf.org | `sitemap-index.xml` submitted again | Success. Read on 2 December. Google still shows 31 pages. The file lists 12 now |
| harileaf.org | `sitemap-store.xml` | Removed from the list. It belongs to the shop |
| haribhari.com | "Request indexing" | Done for all 10 addresses |
| harileaf.org | "Request indexing" | Done for `/` only. At `/produce/` Google said "Quota Exceeded". 9 addresses are left |

### What Google said about each shop address

| Address | Google said | Last read by Google |
|---|---|---|
| `/` | On Google | 30 November, 17:18 |
| `/shop/` | On Google | 30 November, 20:01 |
| `/rice/` | On Google | 30 November, 20:01 |
| `/rice/karjat-3` | On Google | 30 November, 20:02 |
| `/turmeric/` | Not on Google: found, not read yet | Never |
| `/about/` | Not on Google: found, not read yet | Never |
| `/recipes/` | Not on Google: found, not read yet | Never |
| `/dals-pulses/` | Not on Google: unknown to Google | Never |
| `/groundnut-oil/` | Not on Google: unknown to Google | Never |
| `/learn/` | Not on Google: unknown to Google | Never |

For `/rice/karjat-3` Google also showed "Temporary processing error" next to the sitemap name. The sitemap had been submitted again a few minutes earlier. Prompt A2 reads the sitemap status again.

On harileaf.org: `/` is on Google, last read on 2 December at 09:02. That was before the rewrite went live (about 13:30 the same day), so Google still holds the old home page. Indexing was requested. `/produce/` is on Google, last read on 1 December.

### The numbers Google showed

| | haribhari.com | harileaf.org |
|---|---|---|
| Pages report | No data yet ("Processing data") | 35 indexed, 26 not indexed. The report is dated 27 November |
| Reasons for "not indexed" | None yet | Alternate page with proper canonical tag 18, Page with redirect 6, Blocked by robots.txt 1, Discovered but not indexed 1 |
| `robots.txt` | Fetched on 2 December at 21:04, 1,258 bytes, no error | Fetched on 2 December at 21:14, 1,041 bytes, no error |
| Manual actions, Security issues | None | None |
| Last 28 days | 0 clicks, 3 views. Data for 29 and 30 November only. One search: "hari bhari rice" | 12 clicks, 1,220 views. 1 click in 100 views. Average place 12 |

The top ten searches on harileaf.org:

| Search | Clicks | Views |
|---|---|---|
| why boil turmeric before drying | 1 | 6 |
| stone ground vs machine ground masala which brand | 0 | 189 |
| harileaf | 0 | 28 |
| polished vs unpolished rice | 0 | 15 |
| red rice vs brown rice vs white rice | 0 | 14 |
| how is turmeric made | 0 | 11 |
| red rice vs brown rice | 0 | 11 |
| how is tumeric made | 0 | 9 |
| difference between polished and unpolished rice | 0 | 9 |
| ripening of mango | 0 | 9 |

### Checked from outside the same evening

1. **The three shop addresses that Google called "unknown" are in the sitemap.** `/dals-pulses/`, `/groundnut-oil/` and `/learn/` are all in `https://haribhari.com/sitemap-store.xml`. The file opens, is valid, and lists 33 addresses. Google has not read it again since 30 November. Indexing was requested for all three, so nothing needs fixing.
2. **The `robots.txt` sizes match.** The live files are 1,258 bytes (shop) and 1,041 bytes (company site). Google holds today's files.
3. **The old `robots.txt` copies need no work.** Google also lists a `robots.txt` for the `http://` and `www` addresses of each site. All six forward to the main file in one step. The warning about a `Content-Signal` line came from Cloudflare's managed `robots.txt`, which was turned off on 2 December. The live files have no such line. Google will drop the old copies when it fetches them next.
4. **The old guide addresses forward to the same guide on the shop.** 13 old harileaf.org addresses were tested (`/learn/`, seven guides, `/recipes/`, one recipe, `/rice/`, `/turmeric/`, `/shop/`). Each forwards in one step to the same page on haribhari.com, and that page opens.

### What this means

1. **harileaf.org's numbers will fall, and that is planned.** Nine of its top ten searches are about rice, turmeric, masala and mango. Those guides moved to haribhari.com on 1 December. Google will move the searches to the shop over the coming weeks. On harileaf.org the count of indexed pages should fall from 35 towards 12, and "Page with redirect" should rise. Only one search in the top ten is about the company itself: "harileaf", 28 views and no click.
2. **One search to work on: "stone ground vs machine ground masala which brand".** It had 189 views and no click. The page is now `https://haribhari.com/learn/stone-ground-vs-machine-ground-spices/`. Its title is "Stone-Ground vs Machine-Ground Spices: What Changes". The searcher asks "which brand", and neither the title nor the description answers that. This guide is the first one to rewrite when the guides work starts. No change was made now.
3. **The daily limit is for the account, not for each site.** Google took 11 requests in all: 10 for the shop and 1 for the company site. Prompt A said "about ten a day in each property". That was wrong. Plan for about ten a day in total.
4. **Links from an SEO-backlink site.** Google lists `topranknow.it.com` among the pages that link to harileaf.org. Do nothing: Google ignores such links, and the "Disavow links" tool is not needed. It matters only if somebody paid for links. If somebody did, stop it.
5. **17 unread messages in Search Console** (14 for harileaf.org, 3 for haribhari.com). Nobody has read them. Prompt A2 lists their titles.

## Prompt A2: the pages that were left

**Run on 2 December 2026, the same evening. Do not run it again: use Prompt A3.** The result is under "Result of Prompt A2" below.

It was written to run one day after Prompt A. Google does not say at what hour the daily count starts again. If the first address answers "Quota Exceeded", stop and run it the next day.

Before pasting: open `https://search.google.com/search-console` and check you are signed in with the company Google account.

```
You are working in my Chrome. I am signed in to Google with our company account, and Google Search Console (search.google.com/search-console) holds our properties. This is a second run. On 2 December Google's daily limit stopped the "Request indexing" clicks for harileaf.org. Please do the steps below and give me the report at the end.

LIMITS
- First open Search Console and check that the property list shows haribhari.com and harileaf.org. Tell me which Google account is signed in. If the two properties are not there, stop: it is the wrong account.
- Do nothing in haribhari.org.
- Do not add or remove users, properties, sitemaps or verification records. Do not submit any sitemap again. Do not use the Removals tool, "Change of address" or "Disavow links". Do not accept new terms.
- If Google asks for a password or a code, stop and tell me.
- If a screen is not as I describe, do not guess. Skip that step and say so.

STEP 1. harileaf.org: ask Google to read the pages that are left
Use the URL inspection bar at the top. For each address: paste it, wait for the result, note what Google says and the last crawl date, then click "Request indexing" if the button is offered. If Google says "Quota Exceeded", stop this list, note where you stopped, and do not try again.
In the harileaf.org property, in this order:
  https://harileaf.org/investors/
  https://harileaf.org/produce/
  https://harileaf.org/our-farm/
  https://harileaf.org/how-we-farm/
  https://harileaf.org/natural-farming/
  https://harileaf.org/technology/
  https://harileaf.org/registrations/
  https://harileaf.org/about/
  https://harileaf.org/contact/

STEP 2. Read only: sitemaps
In the haribhari.com property, open Sitemaps. For sitemap-index.xml and sitemap-store.xml tell me the status, the last read date and the number of pages found.
In the harileaf.org property, open Sitemaps. For sitemap-index.xml tell me the same. The file lists 12 pages now. On 2 December Google still showed 31.

STEP 3. Read only: three shop addresses
In the haribhari.com property, inspect these three addresses. Do not click "Request indexing". Tell me what Google says now, the last crawl date, and which sitemap Google names for each.
  https://haribhari.com/dals-pulses/
  https://haribhari.com/groundnut-oil/
  https://haribhari.com/learn/

STEP 4. Read only: Pages, under Indexing
haribhari.com: if there is data now, tell me how many pages are indexed, how many are not, and each reason with its count. If it still says "Processing data", say so.
harileaf.org: tell me the date of the last update and the counts. Open the reason "Blocked by robots.txt" and tell me the address listed. Open "Discovered – currently not indexed" and tell me the address listed.

STEP 5. Read only: messages
In each of the two properties, open the bell at the top right. List every message with its date and its title. Do not click a button inside a message. Do not open a link that leaves Search Console.

REPORT (use this layout)
ACCOUNT: which Google account is signed in, and which properties you saw.
STEP 1: one line for each address: what Google said, the last crawl date, and whether indexing was requested.
STEP 2: one line for each sitemap.
STEP 3: one line for each address.
STEP 4: both properties.
STEP 5: the messages, for each property.
PROBLEMS: anything you skipped, could not find, or were not sure about.
```

## Result of Prompt A2 (run the same evening, 2 December 2026)

It was run about one hour after Prompt A, so the daily limit was still used up. Google said "Quota Exceeded" at the first address, `/investors/`. **No indexing request went through. The nine harileaf.org pages are still left.** The read-only steps were done. Nothing was changed.

The agent's guess: Google counts the day in Pacific time, so the count starts again at about 13:30 India time. This is a guess, not a rule Google states.

### What was read

| Item | What Google showed | Checked from outside |
|---|---|---|
| `harileaf.org/investors/` | Unknown to Google, in no sitemap | The page opens and is in the live sitemap. Google has not used the new sitemap yet |
| harileaf.org `sitemap-index.xml` | Read on 2 December, still 31 pages | The file lists 12 |
| haribhari.com `sitemap-store.xml` | Last read 30 November, 33 pages | The file lists 33 and has all three addresses below |
| `haribhari.com/groundnut-oil/` | Found, not read yet. Sitemap: `sitemap-store.xml` | Opens |
| `haribhari.com/learn/` | Found, not read yet. Sitemap: `sitemap-store.xml` | Opens |
| `haribhari.com/dals-pulses/` | Unknown to Google, no sitemap named | Opens and is in `sitemap-store.xml` |
| haribhari.com Pages report | Still "Processing data" | |
| harileaf.org Pages report | Still dated 27 November: 35 indexed, 26 not | |
| harileaf.org "Blocked by robots.txt" | `https://harileaf.org/cart`, last read 21 October | It now forwards to `https://haribhari.com/cart`. The new `robots.txt` no longer closes it, so Google will see the forward |
| harileaf.org "Discovered, not indexed" | `https://harileaf.org/farms/the-highland-vertical/` | An old address. It forwards to `https://harileaf.org/our-farm/` |

So there is no gap in the sitemaps. Google is one or two days behind, which is normal after a resubmit. Two of the three shop addresses moved from "unknown" to "found" within the hour.

### The messages in Search Console

harileaf.org has 14 and haribhari.com has 8. None was opened. The ones that matter:

| Date | Site | Message | What to do |
|---|---|---|---|
| 30 November | Both | "New owner", three times on each site | These match the three partners who were added as owners that day. Open Settings, then "Users and permissions", once and check the three names. If a name is not a partner, remove it |
| 1 December | haribhari.com | "New Merchant listings structured data issues detected" | Not read yet. Prompt A3 reads the detail |
| 1 December | haribhari.com | "New Product snippets structured data issues detected" | Not read yet. Prompt A3 reads the detail |
| 29 October | harileaf.org | "New Recipes structured data issues detected" | Old. The recipes moved to the shop. Prompt A3 checks whether the shop has the same issue |
| 30 October | harileaf.org | "Your products aren't on the Search Shopping tab" | Old. The products moved to the shop. No action on harileaf.org |
| 25 May to 9 November | harileaf.org | Five messages "New reasons prevent pages from being indexed" | Old site. The Pages report will show the new state after Google reads the site again |
| 28 October, 18 November | harileaf.org | "Congrats on reaching 5 clicks", "10 clicks" | Nothing |
| 1 December | Both | "Now associated with Google Analytics property" | Expected. Nothing |
| 30 November, 2 December | Both | "Improve Google presence", "Monitor the Google Search traffic" | Tips from Google. Nothing |

One fact from outside for the two product messages: a shop product page (`/rice/karjat-3`) carries price, stock, return policy and delivery details in its product data. It has no ratings and no reviews, because the shop has none yet. Google often lists missing ratings as an "issue" that does not block anything. Prompt A3 will tell us whether that is all.

## Prompt A3: indexing for ten pages, and the product data issues (3 December 2026, after 14:00)

Changed on 2 December 2026, late evening: the home page is now the tenth address. Its indexing was requested on 2 December, but the farm photo was added to it after that. Six of the ten pages now carry farm photos, so this one run covers the photos on harileaf.org.

Run it once on 3 December 2026, after 14:00 India time. If the first address again answers "Quota Exceeded", stop and run it on 4 December.

Before pasting: open `https://search.google.com/search-console` and check you are signed in with the company Google account.

```
You are working in my Chrome. I am signed in to Google with our company account, and Google Search Console (search.google.com/search-console) holds our properties. This is a third run. On 2 December Google's daily limit stopped the "Request indexing" clicks for harileaf.org. Please do the steps below and give me the report at the end.

LIMITS
- First open Search Console and check that the property list shows haribhari.com and harileaf.org. Tell me which Google account is signed in. If the two properties are not there, stop: it is the wrong account.
- Do nothing in haribhari.org.
- Do not add or remove users, properties, sitemaps or verification records. Do not submit any sitemap again. Do not use the Removals tool, "Change of address" or "Disavow links". Do not accept new terms. Do not click "Validate fix".
- If Google asks for a password or a code, stop and tell me.
- If a screen is not as I describe, do not guess. Skip that step and say so.

STEP 1. harileaf.org: ask Google to read ten pages
Use the URL inspection bar at the top. For each address: paste it, wait for the result, note what Google says and the last crawl date, then click "Request indexing" if the button is offered. If Google says "Quota Exceeded", stop this list, note where you stopped, and do not try again.
In the harileaf.org property, in this order:
  https://harileaf.org/investors/
  https://harileaf.org/produce/
  https://harileaf.org/our-farm/
  https://harileaf.org/how-we-farm/
  https://harileaf.org/natural-farming/
  https://harileaf.org/technology/
  https://harileaf.org/registrations/
  https://harileaf.org/about/
  https://harileaf.org/contact/
  https://harileaf.org/

STEP 2. Read only: product data issues, in the haribhari.com property
In the left menu look under "Shopping" and under "Enhancements". Open each report you find there, for example "Merchant listings", "Product snippets", "Recipes", "Breadcrumbs" and "FAQ".
For each report tell me: the number of valid items, the number of invalid items, and every issue listed with its exact name, whether Google marks it "Critical" or not, and the number of items. For each issue open the list and give me up to three example addresses.

STEP 3. Read only: sitemaps and Pages
haribhari.com → Sitemaps: for sitemap-store.xml, the last read date and the number of pages.
harileaf.org → Sitemaps: for sitemap-index.xml, the last read date and the number of pages. The file lists 12.
haribhari.com → Pages: the date of the report, the number of indexed pages and the number of not-indexed pages. If it still says "Processing data", say so and go on.
harileaf.org → Pages: the same three items.
Then, for each of the two properties where the Pages report has data:
  a) Click "View data about indexed pages" and list every address shown, up to 60. Change nothing.
  b) Under "Why pages aren't indexed", open each reason and list every address shown under it, up to 30 for each reason. Do not click "Validate fix".
Our own count, for comparison: the sitemaps of haribhari.com list 42 addresses (9 in sitemap-index.xml and 33 in sitemap-store.xml), and the sitemap of harileaf.org lists 12.

STEP 4. Read only: users
In each of the two properties open Settings, then "Users and permissions". List each user with the name, the email address and the permission. Change nothing.

REPORT (use this layout)
ACCOUNT: which Google account is signed in, and which properties you saw.
STEP 1: one line for each address: what Google said, the last crawl date, and whether indexing was requested.
STEP 2: one block for each report.
STEP 3: one line for each item. Then, for each property, two lists: INDEXED (every address) and NOT INDEXED (the reason, then the addresses under it).
STEP 4: the user list for each property.
PROBLEMS: anything you skipped, could not find, or were not sure about.
```

## Prompt B: Bing Webmaster Tools

**Run on the evening of 2 December 2026. Do not run it again.** The result is under "Result of Prompt B" below.

Rewritten on the evening of 2 December 2026, for the state at 8:53 pm: haribhari.com is verified in Bing with the file `https://haribhari.com/BingSiteAuth.xml` (it is `public/BingSiteAuth.xml` in the shop repo and must stay there), and both of its sitemaps are submitted. harileaf.org may not be added yet.

Before pasting: open `https://www.bing.com/webmasters` and check you are signed in. The agent must not do the sign-in. At one point Google may ask you to allow Bing to read the list of sites in Search Console. You press Allow yourself.

```
You are working in my Chrome. I am signed in to Bing Webmaster Tools (www.bing.com/webmasters). Please do the steps below and give me the report at the end.

BACKGROUND
- haribhari.com is our online shop. It is already verified in this Bing account, and its two sitemaps were submitted today.
- harileaf.org is our company website. I am not sure it has been added here yet. It is verified in Google Search Console under our company Google account, which is signed in in this Chrome.
- Bing also feeds ChatGPT search and Microsoft Copilot, so I want Bing to know both sites.
- haribhari.org only forwards to harileaf.org. Do not add it.

LIMITS
- I do every sign-in and every permission screen myself. If Bing or Google shows a sign-in screen, or a screen that asks to allow access, stop and tell me. Go on after I say it is done.
- Do not download any file.
- Do not change anything in Cloudflare or in Google Search Console. Do not add or remove users. Do not buy anything and do not start Microsoft Advertising.
- Do not use Block URLs, Disavow links, Crawl control or any tool that removes pages or changes how Bing crawls. Do not remove a site. The only thing you may remove is the one sitemap named in Step 4.
- If a screen is not as I describe, do not guess. Skip that step and say so.

STEP 1. haribhari.com: read the sitemaps
Choose haribhari.com in the site list. Open Sitemaps. Two should be listed:
  https://haribhari.com/sitemap-index.xml
  https://haribhari.com/sitemap-store.xml
For each one tell me the status, the last crawl date and the number of URLs discovered. Do not submit them again and do not remove them. If one of the two is missing, submit it.

STEP 2. haribhari.com: submit the main addresses
Open URL Submission. It may be in the left menu or inside URL Inspection. Note the daily limit shown. Submit these addresses, up to the limit:
  https://haribhari.com/
  https://haribhari.com/shop/
  https://haribhari.com/rice/
  https://haribhari.com/rice/karjat-3
  https://haribhari.com/rice/kolam-rice-from-wada
  https://haribhari.com/rice/red-rice
  https://haribhari.com/turmeric/
  https://haribhari.com/spices/
  https://haribhari.com/dals-pulses/
  https://haribhari.com/oils-oilseeds/
  https://haribhari.com/groundnut-oil/
  https://haribhari.com/groundnuts/
  https://haribhari.com/about/
  https://haribhari.com/learn/
  https://haribhari.com/recipes/

STEP 3. harileaf.org: add the site if it is not there
Open the site list. If harileaf.org is already listed and verified, go to Step 4.
Otherwise choose Add a site, then "Import from Google Search Console". At the Google permission screen, stop and let me press Allow. Then select only harileaf.org and import it.
If the import is not offered, or it does not list harileaf.org: add https://harileaf.org/ by hand. At the verification screen do not download anything. Look at the "HTML Meta Tag" option and copy the content value of the msvalidate.01 tag into the report. Then leave the screen without verifying and skip Step 4.

STEP 4. harileaf.org: sitemap and main addresses
Open Sitemaps. If https://harileaf.org/sitemap-index.xml is not listed, submit it. It is the only sitemap for this site.
If https://harileaf.org/sitemap-store.xml is listed, remove it. That file belongs to the shop now.
Then open URL Submission and submit these addresses, up to the limit:
  https://harileaf.org/
  https://harileaf.org/produce/
  https://harileaf.org/investors/
  https://harileaf.org/our-farm/
  https://harileaf.org/technology/
  https://harileaf.org/natural-farming/
  https://harileaf.org/how-we-farm/
  https://harileaf.org/about/
  https://harileaf.org/registrations/
  https://harileaf.org/contact/

STEP 5. Read only, for each verified site
a. Home or Site Explorer: how many pages Bing has indexed, and any errors or warnings.
b. Recommendations: list what Bing recommends, with the number of pages for each.
c. AI Performance: what the page shows, for example the number of citations. If it is empty, say so.
d. IndexNow: what the page shows. Do not turn anything on and do not create a key.

REPORT (use this layout)
STEP 1: one line for each sitemap of haribhari.com.
STEP 2: how many addresses were accepted, and the daily limit shown.
STEP 3: harileaf.org: already there, imported, or added by hand. Verified or not. The msvalidate.01 value if you had to read it.
STEP 4: what you did with the sitemap, and how many addresses were accepted.
STEP 5: a to d for each site.
PROBLEMS: anything you skipped, could not find, or were not sure about.
```

## Result of Prompt B (2 December 2026)

| Site | Job | Result |
|---|---|---|
| haribhari.com | Sitemaps | Both were already listed. `sitemap-index.xml`: Success. `sitemap-store.xml`: still "Processing" |
| haribhari.com | Addresses submitted | 15 of 15 accepted |
| harileaf.org | Added to Bing | Imported from Google Search Console. The owner pressed Allow himself. Bing said "Site addition successful" and asked for no other proof. haribhari.org was offered too and was left out |
| harileaf.org | Sitemap | The list was empty. `https://harileaf.org/sitemap-index.xml` was submitted: "Processing" |
| harileaf.org | Addresses submitted | 10 of 10 accepted |

Bing allows 100 addresses a day for each site, so there is room for more.

Nothing else was changed. Because the import worked, harileaf.org needs no Bing file in the code. The shop keeps its file `public/BingSiteAuth.xml`.

What Bing shows for both sites today: no indexed pages, no recommendations, 0 AI citations. This is not a fault. Both sites are new to Bing, and Bing says its numbers can take up to 48 hours.

IndexNow: Bing's page for it shows only a "Get Started" screen. Nothing was turned on. Both sites already carry an IndexNow key file, but no notice has been sent, because the owner has not said yes to that.

Next look at Bing: about 5 December 2026, read only. Check that harileaf.org still shows as verified, that the two "Processing" sitemaps say "Success", and what Site Explorer and Recommendations show.

## After the farm photos (2 December 2026)

Farm photos were added to six pages of harileaf.org on 2 December 2026 (live), and to four pages of haribhari.com (pull request https://github.com/harileaf/haribhari/pull/3, merged on 2 December at 23:24 India time). The shop pages show the photos only after GitHub has run the publish job, which was held up that night by a GitHub incident. Below, "after the merge" means: after the four shop pages show the photos. The full list is in `Farm photos used on both websites.md`.

Google and Bing find a new photo when they next read the page. A request is not required. It only makes the next read come sooner.

| Site | Address | Google | Bing |
|---|---|---|---|
| harileaf.org | `https://harileaf.org/` | In Prompt A3 (tenth address) | Prompt B2 |
| harileaf.org | `https://harileaf.org/our-farm/` | In Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/how-we-farm/` | In Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/technology/` | In Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/produce/` | In Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/natural-farming/` | In Prompt A3 | Prompt B2 |
| haribhari.com | `https://haribhari.com/about/` | Prompt A4, after the merge | Prompt B2, after the merge |
| haribhari.com | `https://haribhari.com/contact/` | Prompt A4, after the merge | Prompt B2, after the merge |
| haribhari.com | `https://haribhari.com/learn/carbide-free-mangoes-hay-ripening/` | Prompt A4, after the merge | Prompt B2, after the merge |
| haribhari.com | `https://haribhari.com/learn/polished-vs-unpolished-rice/` | Prompt A4, after the merge | Prompt B2, after the merge |

Google allows about ten requests a day for the whole account. Prompt A3 uses all ten on 3 December. So Prompt A4 must run on a later day: 4 December 2026 or after, and only after the shop pull request is merged.

### Prompt A4: Google, four shop pages (4 December 2026 or later, after the merge)

```
You are working in my Chrome. I am signed in to Google with our company account. Open Google Search Console (search.google.com/search-console) and choose the haribhari.com property. Tell me which Google account is signed in. If haribhari.com is not in the property list, stop: it is the wrong account.

Do only this. Use the URL inspection bar at the top. For each address below: paste it, wait for the result, note what Google says and the last crawl date, then click "Request indexing" if the button is offered. If Google says "Quota Exceeded", stop, note where you stopped, and do not try again.
  https://haribhari.com/about/
  https://haribhari.com/contact/
  https://haribhari.com/learn/carbide-free-mangoes-hay-ripening/
  https://haribhari.com/learn/polished-vs-unpolished-rice/

Do not change any setting, user, sitemap or property. Do not click "Validate fix". Do nothing in harileaf.org or haribhari.org. If Google asks for a password or a code, stop and tell me.

REPORT: the account, then one line for each address: what Google said, the last crawl date, and whether indexing was requested. Then anything you skipped or were not sure about.
```

### Prompt B2: Bing, the pages with new photos

Bing allows 100 addresses a day for each site, so this can run on any day. On 2 December Bing showed no indexed page for either site yet and said its numbers can take up to 48 hours, so the read-only part gives more on 4 or 5 December. Run the harileaf.org part now. Run the haribhari.com part only after the shop pull request is merged: if it is not merged yet, delete the four haribhari.com lines before pasting.

```
You are working in my Chrome. I am signed in to Bing Webmaster Tools (www.bing.com/webmasters) with our company account. Tell me which account is signed in and which sites you see. If harileaf.org and haribhari.com are not both there, stop: it is the wrong account.

Do only this. For each site open "URL Submission" in the left menu, click "Submit URLs", paste that site's addresses (one on each line) and submit. Then tell me how many Bing accepted and how much of the daily limit is left.

Site harileaf.org:
  https://harileaf.org/
  https://harileaf.org/our-farm/
  https://harileaf.org/how-we-farm/
  https://harileaf.org/technology/
  https://harileaf.org/produce/
  https://harileaf.org/natural-farming/

Site haribhari.com:
  https://haribhari.com/about/
  https://haribhari.com/contact/
  https://haribhari.com/learn/carbide-free-mangoes-hay-ripening/
  https://haribhari.com/learn/polished-vs-unpolished-rice/

Then read only, for each of the two sites. Change nothing.
  a) Sitemaps: each sitemap listed, its status, the last read date and the number of URLs Bing found in it.
  b) Site Explorer: the number of indexed URLs Bing shows, and the list of the addresses it shows as indexed, up to 60. If Bing shows a filter for URLs with errors or not indexed, the count and the addresses there too.
  c) Search Performance: clicks and impressions for the longest period offered. If there is no data yet, say so.
Our own count, for comparison: the sitemaps of haribhari.com list 42 addresses, and the sitemap of harileaf.org lists 12.

Do not change any setting, user, sitemap or site. Do not turn on IndexNow. Do nothing in haribhari.org. If Bing asks for a password or a code, stop and tell me.

REPORT: the account, then for each site: the addresses submitted, how many were accepted, and the daily limit left; then the sitemap lines, the indexed count with the list of indexed addresses, and the search numbers. Then anything you skipped or were not sure about.
```

## After the agent has finished

1. Give each report to Claude Code. Prompt A: done on 2 December 2026. Prompt B (Bing): done on 2 December 2026. Prompt A2: run on 2 December 2026, but Google's daily limit was still used up. Prompt A3: to run on 3 December 2026 after 14:00.
2. If Bing asked for a DNS record, it goes into Cloudflare as one more small job.
3. Google takes from a few days to a few weeks to show the new titles. Look at the Pages report again after one week, about 9 December 2026.
