# Farm photos used on both websites

Date: 2 December 2026, with the photos of 3 December added on top. For Ankur and Nishit.

## In short

- **3 December 2026:** 56 more photos were checked and 8 are used. harileaf.org shows 24 farm photos on six pages. The shop's `/rice/` shows 6 farm photos (pull request 14, merged on Ankur's yes). Both are live. The details are in the next section.
- 2 December 2026: 79 photos and 3 videos were checked in the 11 folders.
- **harileaf.org: 19 photos on six pages. Live.** 17 went live first. Two more (threshing, winnowing) were added the same evening, after Ankur said the workers agree.
- **haribhari.com: 4 photos on four pages, in pull request https://github.com/harileaf/haribhari/pull/3.** Merged on 2 December 2026 at 23:24 India time (merge commit `040c1fc`), on Ankur's word "merge now". GitHub's own check could not start that evening because GitHub had an outage; the same five steps passed on this computer before the merge. **Live since 2 December 2026, 23:45 India time.** GitHub's publish job first failed at its last step: Cloudflare's API answered "unknown error" (code 10002). The same job was run again with no change and passed. Checked from outside at 23:46: all four pages show the photos, and the 24 photo files answer with the right type and the 30-day cache rule.
- The 3 videos are cleared for Instagram Reels and YouTube Shorts. They are not on the websites, because they are too small for a web page.
- Three subjects you named were not in the folders: organic manure making, land preparation for Patasha muskmelon, raw groundnuts.

## Added on 3 December 2026: the folder "other images"

Ankur added 56 photos in `Pinjal, Vada\Social Media\Images\other images` and asked for the fitting ones to be polished and placed on both sites. Every photo was looked at. Eight are used.

### In short

- **harileaf.org: live.** Seven new photos. Two of them took the place of older photos, so the site shows 24 farm photos on six pages (it showed 19).
- **haribhari.com: live.** Pull request 14 (https://github.com/harileaf/haribhari/pull/14) was merged on 3 December 2026, on Ankur's yes (merge commit `8352aec`). Five new photos show on `/rice/`.
- All source files are named `WhatsApp Image 2026-12-03 at <time>.jpeg`. The tables give the time.

### What was done to each photo

1. **Crop**, to the shape of its place on the page (2:1 for the wide places, 4:3 for the others). Things at the edge were cut off: a fence corner, a tub, a person's shawl, a building edge.
2. **Light and colour.** Brightness range, a lift of the dark areas, a little contrast, the sky a little darker so the clouds show. The green of the rice seedlings and the blue of the plastic sheet were reduced, because the phone had made them too strong.
3. **Nothing was added and nothing was removed.** No part of any photo is AI-made.
4. **Size and format.** AVIF, with WebP for older browsers, in two to four widths from 480 px to 1600 px. One AVIF file is 19 KB to 224 KB.
5. **Location data.** The source files had none. The published files have none.

The two scripts that did this work are in `reports/photo-tools/`: `polish.py` (crop, light and colour) and `export_web.py` (the web sizes in AVIF and WebP). They need Python with Pillow, numpy and scipy.

### Table 3: harileaf.org (live, commits `5199a49`, `4e0e989`, `e4ab4b1` and `f860ea3`)

| # | Page | Place on the page | The photo shows | Source (time in the file name) | Published file name |
|---|---|---|---|---|---|
| 1 | `https://harileaf.org/how-we-farm/` | Rice season, photo 1 (wide) | The plot flooded and worked into mud, under monsoon clouds | 12.17.16 PM | `paddy-plot-puddled-monsoon` |
| 2 | `https://harileaf.org/how-we-farm/` | Rice season, photo 2 | Rice seedlings growing as a green carpet beside a paved path | 12.17.51 PM | `rice-nursery-seedlings` |
| 3 | `https://harileaf.org/how-we-farm/` | Rice season, photo 6 (wide) | The ripe golden field | 11.42.11 AM | `paddy-field-ripe` |
| 4 | `https://harileaf.org/how-we-farm/` | Rice season, photo 8 | Sheaves of cut paddy stacked in the field at dusk | 11.40.45 AM | `paddy-sheaves-stacked-dusk` |
| 5 | `https://harileaf.org/how-we-farm/` | Rice season, photo 11 (wide) | A worker spreading threshed paddy to dry on a sheet | 11.42.21 AM | `paddy-drying-in-sun` |
| 6 | `https://harileaf.org/our-farm/` | Under the table of facts | The Pinjal river, with cattle grazing on the bank | 12.16.50 PM | `river-view-pinjal` |
| 7 | `https://harileaf.org/how-we-farm/` | Rice season, photo 7 | Two workers cutting ripe paddy by hand | 11.40.58 AM | `paddy-cutting-by-hand` |

The rice season on `/how-we-farm/` now has 12 photos, in this order: field preparation, nursery, seedling mats, transplanting, ripening, the ripe field, harvest, stacking, threshing, winnowing, drying, the grain. On a desktop three of them are wide, and every photo in a row has the same height.

Three older entries changed:

- Row 10 of Table 1 (`paddy-sheaves-stack`, the heap on a blue sheet) is no longer on the site. The new stack photo took its place, and its four files were removed.
- Row 6 of Table 1 (the seedling mats in a crate): the caption is now "Seedling mats: the seedlings are rolled with their soil, ready to go to the field."
- Row 9 of Table 1 (`rice-harvest-reaper`) is no longer on the site. The paddy is cut by hand, and the reaper in that photo cleared grass. The photo of cutting by hand took its place, and its four files were removed.

One fault was found and repaired on the way. Five older photos (home page, `/our-farm/`, `/technology/`) lost their reserved space until the photo arrived, so the page moved a little on a slow connection. Each photo now keeps its space. A test guards this.

Checked after publishing, in a clean browser: all 12 pages at 1366, 390 and 320 px. Each page answers 200, loads its styles, has no failed file, does not scroll sideways, and every farm photo loads. Every photo box has the same size before and after its photo loads.

The same check was run again after the last publish of 3 December 2026 (commit `f860ea3`): 36 page loads, no problem. On a desktop the three photos beside a wide photo now load the 800 px file. Before, the browser took the 480 px file and enlarged it.

### Table 4: haribhari.com (pull request 14, merged on 3 December 2026, live)

| # | Page | Place on the page | The photo shows | Source (time in the file name) |
|---|---|---|---|---|
| 1 | `/rice/` | Beside "Grown in Wada, Palghar" | The flooded paddy plot under monsoon clouds | 12.17.24 PM |
| 2 | `/rice/` | "Monsoon to milling", step 1 "A monsoon crop" | Workers transplanting rice, and a man with a tray of seedlings on his head | 12.17.37 PM |
| 3 | `/rice/` | Step 2 "No synthetic inputs" | The ripe golden field | 11.42.11 AM |
| 4 | `/rice/` | Step 3 "Cut by hand" | Two workers cutting ripe paddy by hand | 11.40.58 AM |
| 5 | `/rice/` | Step 4 "Sun-dried" | A worker spreading paddy to dry on a sheet | 11.42.21 AM |
| 6 | `/rice/` | Step 5 "Milled once" | Paddy in an open hand (already on the site, on a guide) | from 2 December |

The rice page already had a place for a photo beside the story and on each step. A photo uploaded in the admin pages fills it. None was uploaded, so the steps showed as a plain list. With the pull request the page shows a farm photo from the code until a photo is uploaded. An uploaded photo still wins.

The photo of the stacked sheaves (11.40.45 AM) is also in the shop's code. It shows only if a step is named with "sheaves", "bundled" or "stack".

Checked on the live page on 3 December 2026 at 1366, 1024, 768, 390 and 320 px: all six photos load, every step name is inside its card, the page does not scroll sideways, and each photo box has the same size before and after its photo loads.

### Left out, and why

| Photos (time in the file name) | Why |
|---|---|
| 12.16.55 PM, 12.16.56 PM | Children are in the photos. |
| 12.16.51 PM (paddy in bags) | The bags are reused sugar bags. They carry another company's name and its FSSAI licence number. |
| The threshing and winnowing photos of this folder | Faces are clear, and the site already shows threshing and winnowing photos the workers agreed to. |
| The photos taken at night, through a fence or from the road | Dark, or the fence fills the photo. |
| The other photos | Near copies of a photo already used, or of one chosen above. Three are the sources of photos used since 2 December (the bund between two plots, the transplanting, the seedling mats). |

### Ankur's answers of 3 December 2026

1. **The river photo.** It is the Pinjal river. The caption now says "The Pinjal river, with cattle grazing on its bank."
2. **The worker in the drying photo** has agreed to be shown.
3. **The photo of cutting by hand** may be used, with the name printed on one T-shirt. It is now photo 7 of the rice season on harileaf.org and step 3 on the shop's rice page.
4. Within two weeks the 7 staff of the farm get T-shirts printed with our brand name. Photos taken after that can take the place of this one.
5. **The nursery photo** shows the seedlings before they are rolled into mats. The caption stays as it is.
6. **Drying.** The paddy is dried in the sun before threshing and again after it. The rice card on harileaf.org `/how-we-farm/` (commit `864f417`) and the rice story on the shop's `/our-process/` (pull request 15) now say so.

Nothing about these photos is open now.

---

## The photos of 2 December 2026

### What was done to each photo

1. **Crop.** Each photo was cut to the shape of its place on the page. Things at the edge were cut off: a finger over the lens, a foot, the edge of a mat.
2. **Light correction.** Brightness range, a small lift of dark areas, a little contrast, a little colour. For two photos the green was reduced, because the phone had made it too strong (methi beds, rice seedling mats).
3. **Nothing was added and nothing was removed.** No part of any photo is AI-made. The photos still look like the farm.
4. **Size.** Each photo is saved in two to four widths, from 400 px to 1600 px. The browser takes the smallest one that fits the screen.
5. **Format.** AVIF, with WebP for older browsers. One file is 15 KB to 130 KB. The source files were 140 KB to 5.3 MB.
6. **Location data.** The source files had no GPS data. The published files have none.

One limit: most source files are WhatsApp copies, 960 px to 1600 px wide. They are sharp at the sizes used. They cannot be shown larger without looking soft. For a full-width banner, send the original file from the phone. In WhatsApp, send it as "Document", which keeps the full quality.

## Table 1: harileaf.org (live)

The published files are at `https://harileaf.org/images/farm/<file name>-<width>.avif` and `.webp`.

| # | Page | Place on the page | The photo shows | Source file | Published file name |
|---|---|---|---|---|---|
| 1 | `https://harileaf.org/` | Beside the main heading | Rice panicles, with the tractor reaper behind | `Products\Rice\rice-harvest-27-10-2026\rice-harvest-2.jpeg` | `rice-panicles-reaper-harvest` |
| 2 | `https://harileaf.org/our-farm/` | Wide photo under the heading | Flooded paddy plots and a bund in the monsoon | `Pinjal, Vada\Social Media\Images\Rice\new-plot-2.png` | `paddy-plots-bund-monsoon` |
| 3 | `https://harileaf.org/our-farm/` | "What we grow at Pinjal", row of three | Mango tree | `Pinjal, Vada\Social Media\Images\Situation of trees - 28-11-2025\IMG-20251201-WA0017.jpg` | `mango-tree-orchard` |
| 4 | `https://harileaf.org/our-farm/` | Same row | Chikoo tree | `...\Situation of trees - 28-11-2025\IMG-20251201-WA0018.jpg` | `chikoo-tree-orchard` |
| 5 | `https://harileaf.org/our-farm/` | Same row | Methi beds with drip | `Pinjal, Vada\Social Media\Images\Methi\Methi1.jpeg` | `methi-beds-drip` |
| 6 | `https://harileaf.org/how-we-farm/` | "One rice season at Pinjal", photo 1 | Rice seedlings raised as mats | `Pinjal, Vada\Social Media\Images\Rice\rice-basement-3.png` | `rice-seedling-mats` |
| 7 | `https://harileaf.org/how-we-farm/` | Photo 2 | Transplanting in the flooded field | `Pinjal, Vada\Social Media\Images\Rice\new-plot-rice-sowing3.png` | `rice-transplanting-monsoon` |
| 8 | `https://harileaf.org/how-we-farm/` | Photo 3 | Ripening paddy | `Products\Rice\rice-harvest-27-10-2026\rice-harvest-3.jpeg` | `paddy-field-ripening` |
| 9 | `https://harileaf.org/how-we-farm/` | Photo 4 | Tractor reaper cutting the paddy | `Products\Rice\rice-harvest-27-10-2026\rice-harvest-2.jpeg` (a second crop of photo 1) | `rice-harvest-reaper` |
| 10 | `https://harileaf.org/how-we-farm/` | Photo 5 | Cut paddy in a heap | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.49 PM.jpeg` | `paddy-sheaves-stack` |
| 10a | `https://harileaf.org/how-we-farm/` | Photo 6 (added later the same evening) | A group threshing paddy by hand on a frame | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.49 PM (2).jpeg` | `paddy-threshing-by-hand` |
| 10b | `https://harileaf.org/how-we-farm/` | Photo 7 (added later the same evening) | Two workers winnowing with hand trays | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.51 PM (1).jpeg` | `paddy-winnowing` |
| 11 | `https://harileaf.org/how-we-farm/` | Photo 8 | Paddy grain, close | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.50 PM (2).jpeg` | `paddy-grain-close-up` |
| 12 | `https://harileaf.org/technology/` | Under the "In use today" cards | Drip lines along rows of young methi | `Pinjal, Vada\Social Media\Images\Methi\Methi-20-01-2026.jpeg` | `drip-lines-methi-rows` |
| 13 | `https://harileaf.org/natural-farming/` | Top of "Why HariLeaf" | A worker sowing Kadu Vaal by hand, tractor behind | `...\Situation of trees - 28-11-2025\IMG-20251201-WA0027.jpg` | `sowing-kadu-vaal-by-hand` |
| 14 | `https://harileaf.org/produce/` | "What we grow at Pinjal", row of four | Raw mangoes in a crate with hay | `Products\Mangoes\Images\MangoesImage3.jpeg` | `raw-mangoes-crate-hay` |
| 15 | `https://harileaf.org/produce/` | Same row | Chikoo fruit on the tree | `...\Situation of trees - 28-11-2025\IMG-20251201-WA0019.jpg` | `chikoo-fruit-on-tree` |
| 16 | `https://harileaf.org/produce/` | Same row | Paddy in an open hand | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.50 PM.jpeg` | `paddy-in-hand` |
| 17 | `https://harileaf.org/produce/` | Same row | A bunch of methi | `Pinjal, Vada\Social Media\Images\Methi\Methi5.jpeg` | `methi-bunch` |

Checked after publishing: all six pages answer 200, all 76 photo files of the first 17 photos answer 200, the 8 files of the two later photos answer 200, every photo loads on a desktop screen and on a phone screen, and no page scrolls sideways.

Not changed: `/investors/`, `/about/`, `/registrations/`, `/contact/`. None of the photos fits these pages better than text does.

## Table 2: haribhari.com (live since 2 December 2026)

| # | Page | Place on the page | The photo shows | Source file | What it replaces |
|---|---|---|---|---|---|
| 1 | `https://haribhari.com/about/` | Top picture | Green rice panicles in an open hand | `Products\Rice\rice-harvest-27-10-2026\rice-harvest-1.jpeg` | The generic picture `hero-field.png` (1.7 MB). The new file is 28 KB to 68 KB. |
| 2 | `https://haribhari.com/contact/` | Top banner, behind the heading | Workers transplanting rice in the flooded field | `Pinjal, Vada\Social Media\Images\Rice\new-plot-rice-sowing3.png` | The same generic picture |
| 3 | `https://haribhari.com/learn/carbide-free-mangoes-hay-ripening/` | Under the heading | Raw mangoes in a wooden crate with hay | `Products\Mangoes\Images\MangoesImage4.jpeg` | Nothing. The guide had no photo. |
| 4 | `https://haribhari.com/learn/polished-vs-unpolished-rice/` | Under the heading | Paddy in an open hand | `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.50 PM.jpeg` | Nothing. The guide had no photo. |

For the two guides, the photo is also named in the page data that Google reads for articles.

Tested on this computer before the merge, the same five steps GitHub runs: the type check (0 errors), 338 unit tests, the build, the type check of the browser tests, and 29 browser tests. All pass. GitHub's own check never started on 2 December, because GitHub had an incident with Actions and webhooks that evening.

Not changed on the shop:

- **Product photos.** They are uploaded in the admin pages (`/admin`), and the folders have no photo of a packed product as the buyer receives it.
- **The home page top picture.** It still shows the generic picture. Say yes if you want a farm photo tried there.

## Workers in the photos: agreed

On 2 December 2026 Ankur said the workers agree to be shown. So:

| File | Shows | What was done |
|---|---|---|
| `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.49 PM (2).jpeg` | A group threshing paddy by hand | Live on harileaf.org `/how-we-farm/`, photo 6 |
| `Products\Rice\rice-pics\WhatsApp Image 2026-11-27 at 7.14.51 PM (1).jpeg` | Two workers winnowing | Live on harileaf.org `/how-we-farm/`, photo 7 |
| `...\Situation of trees - 28-11-2025\VID-20251201-WA0001.mp4` | Seed soaking | Cleared for Instagram Reels or YouTube Shorts. Not on the websites. |
| `Products\Rice\rice-harvest-27-10-2026\rice-harvest-video1.mp4` | The reaper at work | The same |
| `Products\Rice\rice-harvest-27-10-2026\rice-harvest-video2.mp4` | The reaper at work | The same |

The three videos are 478 x 850 px and upright. That is too small for a web page. They fit Reels and Shorts as they are. Claude cannot post on Instagram or YouTube: one of the partners posts them.

Other published photos also show workers, from the side, from the back or far away: harileaf.org `/natural-farming/`, `/how-we-farm/` photos 2 and 4, the home page, and haribhari.com `/contact/`. These stay.

## Left out, and why

| Files | Why |
|---|---|
| `...\Methi\WhatsApp Image 2026-02-09 at 10.05.35 PM.jpeg` and `(1).jpeg` | Children are in the photos. |
| `Products\Bhindi\Bhindi-23-03-2026.jpeg`, `Bhindi-old.jpeg`, `Products\Chavlai\Chavli-07-03-2026-Insect.jpeg` | Phone screenshots, 540 px wide. One shows insect damage. |
| The ten photos in `Products\chickoo\Images` | Close photos of leaves with pest or disease. Useful for diagnosis, not for a buyer or an investor. |
| `...\Methi\Methi2.jpeg`, `...\Rice\rice-basement-2.png` | A smudge on the lens, and a white band across the photo. |
| The other photos | Near copies of a photo already used, or not sharp. |

## Not found in the folders

You named these, but the 11 folders have no photo of them. Send the folder and I will add them.

| Subject | Where it would go |
|---|---|
| Organic manure making | harileaf.org `/natural-farming/` |
| Raw groundnuts | harileaf.org `/produce/`, and the groundnut oil pages of the shop |

## Muskmelon sowing, December 2026 (added 13 December 2026)

Folder: `D:\Agriculture\Products\muskmelon\muskmelon-sowing` (5 WhatsApp photos and one 13-second video, 5 December 2026).

Ankur, 13 December 2026: the field and the nursery are on our own farm at Pinjal, Wada (the "Vada" sticker in the video is only the taluka name); the seed is the Patasha hybrid variety; the plastic mulch may be shown.

| Photo | Where |
|---|---|
| Power tiller shaping the beds | harileaf.org `/how-we-farm/`, row "Muskmelon sowing at Pinjal, December 2026" |
| Seedling trays under the shade net | harileaf.org `/how-we-farm/`, same row |
| Beds under silver plastic mulch (cropped: the torn black sheet and the loose drip pipe in the front are left out) | harileaf.org `/how-we-farm/`, same row; shop `/produce/muskmelon` beside "The variety" (shop pull request 23, merged and live 13 December 2026) |

Not used, and why:
- The puja on the sowing day: the seed company's name is readable on the packets. It can be used if the packets are cropped or blurred.
- The worker's lunch (bhakri and usal): it does not show the farm or the crop. Better for Instagram.
- The video: a nearly still picture of the puja with Instagram text burnt in (the Hindi line has a spelling error, "उम्मीदो" for "उम्मीदों"), and the sound may be Instagram music.

Open: the shop's muskmelon text (in the admin pages) says the melons are sown "at the end of winter". This year's sowing was in early December.

## Confirmed by Ankur on 2 December 2026

1. **Tree kinds: right.** `IMG-20251201-WA0017.jpg` is a mango tree, `WA0018` and `WA0019` are chikoo.
2. **The mangoes in the crates are from our farm.** The captions now say so: "Mangoes from our farm, packed in hay." on harileaf.org `/produce/` (live), and "Raw mangoes from our farm, in a wooden crate lined with hay." in the shop pull request.
3. **Workers agree.** See the block above.
4. **Photo strip on harileaf.org:** Ankur said "its fine". Read as: leave the 11 photos as they are.

## Closed: the word "organic" for the mangoes

The question was whether the mango captions may say "organic". Ankur confirmed on 2 December 2026 that the mango orchard is sprayed with Arka Mango Special. So the word stays off both sites, by the owners' own rules:

- harileaf.org says: "We will use the word "organic" for our produce only after the certificate is issued." PGS-India is applied, approval awaited.
- Because of the spray, the mangoes are also not described as grown without synthetic fertilisers.
- The shop's claims checker blocks "organic" until a certificate is on record.

The captions say only where the mangoes are from and how they are packed.

## Still to confirm

1. **"Kadu Vaal"** in the caption of `WA0027`. The crop name was taken from your own label in the photo strip on harileaf.org.
2. **Dates in the captions.** "October 2026" for the rice harvest (from the folder name `rice-harvest-27-10-2026`), "November 2025" for the two trees (folder `28-11-2025`), "January 2026" for the drip lines (file `Methi-20-01-2026.jpeg`).

## Do the pages need a new indexing request?

A request is not required. Google and Bing find a new photo when they next read the page. A request only makes that next read come sooner. The addresses and the ready prompts are in `Search Console and Bing prompts for the Chrome agent.md`, under "After the farm photos".

| Site | Address | Google | Bing |
|---|---|---|---|
| harileaf.org | `https://harileaf.org/` | Prompt A3, 3 December after 14:00 (added as the tenth address) | Prompt B2, any day |
| harileaf.org | `https://harileaf.org/our-farm/` | Already in Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/how-we-farm/` | Already in Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/technology/` | Already in Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/produce/` | Already in Prompt A3 | Prompt B2 |
| harileaf.org | `https://harileaf.org/natural-farming/` | Already in Prompt A3 | Prompt B2 |
| haribhari.com | `https://haribhari.com/about/` | Prompt A4, 4 December or later | Prompt B2 |
| haribhari.com | `https://haribhari.com/contact/` | Prompt A4 | Prompt B2 |
| haribhari.com | `https://haribhari.com/learn/carbide-free-mangoes-hay-ripening/` | Prompt A4 | Prompt B2 |
| haribhari.com | `https://haribhari.com/learn/polished-vs-unpolished-rice/` | Prompt A4 | Prompt B2 |

Google allows about ten requests a day for the whole account. Prompt A3 uses all ten on 3 December. So the four shop addresses go on a later day.

## The photo strip on harileaf.org

The 11 photos uploaded through `/admin/photos` are shown as they were uploaded. Some are 2688 x 1512 px and 1.6 MB. Ankur said on 2 December 2026 that this is fine, so they stay as they are. They can be replaced only through `/admin/photos`.
