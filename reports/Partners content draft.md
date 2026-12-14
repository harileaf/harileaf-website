# Partners content: live on harileaf.org and haribhari.com

Written 14 December 2026 from the owner's notes, the two profile files and Ankur's natural farming certificate. Built and published on 15 December 2026 at the owner's request, before Sujal's university was known. No founder photos (owner).

## Status

| Site | Where | State |
|---|---|---|
| harileaf.org | New page `/partners/` | Live, commit `09efdbe` on `main` |
| haribhari.com | About page, section "Who grows your food" | Live, pull request 32 merged as `0a9f78e` |

Live checks after each publish: every menu page at 2 widths in a clean browser, nothing to look at (13 pages on harileaf.org, 19 on haribhari.com).

## Still open

- [[OWNER: Sujal Chauhan: the university of the Masters in Agriculture, and the certificate. The owner will ask Sujal.]] When it comes, add it to Sujal's `points` in `src/lib/partners.ts` on harileaf.org, run the tests, `astro check` and a build, and publish.
- [[OWNER: confirm what Sujal does on the farm.]] Until then the page says only "Agronomist from Sankrola, Junagadh district, Gujarat."
- Each partner should still read their own lines on the live page and send any change.

## Owner's answers used

- Saubhagyachand Shah: IT consultant for more than 14 years; M.Sc. in Information Technology, University of Mumbai.
- Nishit Shah: The University of Texas at Arlington; no LinkedIn link; employer not named (Nishit's wish).
- No added flavours or fillers in any pack (14 December 2026).

## Changes made to the owner's notes, and why

| Owner's note | What the site does | Why |
|---|---|---|
| "Zero chemicals per bite", "pure organic", "100% pure" | Not used. The site says "grown without synthetic pesticides or fertilisers", the wording both sites already use. | Under FSSAI's 2018 claims rules, "chemical-free" style claims need proof for every batch. Our own claims rules ban "chemical-free". "Organic" may appear only with the PGS-India certificate, and Pinjal is not certified yet. |
| "More vitamins per rupee", "higher nutrient density" | Not used. One fact the shop already states is used instead: unpolished rice keeps its bran. | A comparison of vitamins needs a lab report. We have none that compares our food with others. |
| "Pay for real nutrients, not artificial fillers" | "Your money should pay for food, not for polish, added flavours or fillers." | Owner, 14 Dec 2026: "we do not add any food flavors nor any additional fillers". "Colour" is left out because it was not confirmed. |
| Trade Vectors | Named once, as the partners' other company. | No trading results or profit lines appear anywhere. |
| Ankur's natural farming certificate | Called "a natural farming course", with the centre, place and month. | The certificate is for a four-day workshop (3 to 6 April 2026). Calling it a "certification" would claim more than it is. |
| The profile files say "40 acres" and "organic farming" | Not used. | They are out of date (the site says 60 acres). "Organic" may not be used. |

## 1. harileaf.org: "Our partners" (/partners/)

The text lives in `src/lib/partners.ts` and `src/pages/partners.astro`. The test `tests/partners.test.ts` checks the five names, the LinkedIn links, no photos, no private contact details and no ruled-out words.

**Intro:** HariLeaf is run by five partners. Four of us come from computers and software. The fifth is an agronomist with a Masters in Agriculture. We farm in Wada (Palghar) and Sankrola (Junagadh, Gujarat).

**It started with mangoes:** For seven years, the partners have gone to Ganpatipule, Ratnagiri, every mango season for Konkan mangoes such as Alphonso and Paayri. Those trips took us to orchards, farms and trekking trails, and they changed what we wanted from our food. We wanted to know who grew it, and how. In the end we started growing it ourselves.

**Four rules we farm by:**
1. Food should be grown slowly, without synthetic pesticides or fertilisers.
2. Grain should keep what nature put in it. Our rice is unpolished, so it keeps its bran, the layer that carries fibre and minerals.
3. Your money should pay for food, not for polish, added flavours or fillers.
4. We sell only what we eat at home.

**What our software background brings:** We spent our careers building systems that keep exact records. We run the farm the same way: a batch code and a packed-on date on every pack, records for every lot, and lab reports that we share on request.

**The five of us:**

| Partner | Line | Points | LinkedIn |
|---|---|---|---|
| Ankur Parikh | Co-founder of Trade Vectors, a software and consulting firm for traders and investors. | MS in Computer Science, University of Massachusetts Lowell, USA. Natural farming course (the Save method), Bhaskar Save Natural Farming Training Centre, Deheri, Valsad, Gujarat, April 2026 | Yes |
| Kashyap Thakkar | Co-founder of Trade Vectors. Builds the firm's trading software and runs its cloud systems. | Bachelor's in Information Technology, University of Mumbai | Yes |
| Nishit Shah | Software and mobile app developer and project manager, with more than 14 years of experience. | Masters in Computer Science, The University of Texas at Arlington, USA | No |
| Saubhagyachand Shah | IT consultant, with more than 14 years of experience. | M.Sc. in Information Technology, University of Mumbai | No |
| Sujal Chauhan | Agronomist from Sankrola, Junagadh district, Gujarat. | Masters in Agriculture (university to follow) | Yes |

**Talk to us:** Want to talk to us about land, investment or bulk orders? Contact us.

**Other pages changed:**
- The team line (`LINES.team` in `src/lib/facts.ts`) changed from "Our team includes experienced agronomists... shared on request" to "HariLeaf is run by five partners: four from computers and software, and an agronomist with a Masters in Agriculture."
- About: the team line now ends with "Meet the partners", linked to the new page. "Our agronomists can share their knowledge" became "Our partners can share their knowledge", because there is one agronomist.
- How we farm: the card "Our agronomists" became "Our partners", linked to the new page.
- Investors: a "Meet the partners" button under "What we bring".
- Natural farming: "We share details of our natural farming team on request" became "Five partners run our farms, one of them an agronomist with a Masters in Agriculture. You can read about them on our partners page."
- Footer: an "Our Partners" link.

## 2. haribhari.com: "Who grows your food" on the About page

The text lives in `src/content/about-page.json` (key `people`). The test is `tests/unit/about-people.test.ts`.

HariBhari is the shop of HariLeaf Farms, run by five partners. Four of us worked in software. One is an agronomist with a Masters in Agriculture.

It started with mangoes. For seven years we have driven to Ganpatipule every season for Konkan Alphonso and Paayri. Those trips took us to the farms, and we began to ask who grows our food, and how. Now we grow it ourselves, in Wada (Palghar) and Sankrola (Junagadh, Gujarat), without synthetic pesticides or fertilisers.

Our rule is simple: your money should pay for food, not polish, added flavours or fillers. We sell only what we eat at home.

Link: "Meet the partners on harileaf.org", to https://harileaf.org/partners/

## 3. Short lines for banners, packs or social posts

Each of these can be used as written:

- "Pay for food, not for polish."
- "Unpolished rice keeps its bran. That is where the fibre and minerals are."
- "Grown without synthetic pesticides or fertilisers."
- "We sell only what we eat at home."
- "Batch code on every pack. Ask us where it came from."

Do not use these: "zero chemicals", "chemical-free", "pure organic", "more vitamins per rupee", "higher nutrient density". The reasons are in the table above.
