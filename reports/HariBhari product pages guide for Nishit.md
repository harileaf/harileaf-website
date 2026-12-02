# HariBhari product pages guide for Nishit

Prepared on 30 November 2026.

This file explains how to set up the categories and product pages for the full HariBhari range. It goes with two other things:

- `reports/HariBhari product catalogue.md` holds the product tree and the facts, nutrition tables and suggested text for each product.
- `reports/HariBhari infographic/` holds the product range images for WhatsApp.

No website code was changed while preparing this. The field names below were read from this repository's `main` branch (`migrations/0001_store_core.sql`, `migrations/0008_story_pages.sql`, `src/lib/store/claims.ts` and `src/lib/store/catalog.ts`). The code that runs haribhari.com was not in this folder, so check that the names match before relying on them.

## 1. Categories

The shop has three categories today. Keep their addresses, because Google already knows them. Change only the names shown to customers, and add two new categories.

| No. | Name shown to customers | Address | Today |
|---|---|---|---|
| 1 | Edible Oils and Oilseeds | `/oils-oilseeds/` | New |
| 2 | Rice and Grains | `/rice/` | Exists as "Rice". Keep the address |
| 3 | Dals and Pulses | `/dals-pulses/` | New |
| 4 | Spices and Masalas | `/spices/` | Exists as "Spices". Keep the address |
| 5 | Seasonal Fruits | `/produce/` | Exists as "Produce". Keep the address |

The numbers give the order in the menu and on the shop page (`categories.sort`).

The third category is "Dals and Pulses" for now. The owners want "Organic Dals and Pulses". That name can be used once every product in the category has an organic certificate number (see section 6).

Each new category needs a row in `categories` with its `slug`, `name`, `intro`, `seo_title`, `seo_description` and `google_product_category`. One category holds both oil and nuts, and Google files those under different headings, so check the right Google heading for each product against Google's list.

Suggested search titles and descriptions for the two new category pages:

| Category | Title | Description |
|---|---|---|
| Edible Oils and Oilseeds | `Cold-Pressed Groundnut Oil and Raw Groundnuts | HariBhari` | `Groundnut oil pressed cold from Girnar 4 groundnuts, in 1 kg, 5 kg and 15 kg containers, and raw Girnar 4 groundnuts. Wood-pressed oil made to order.` |
| Dals and Pulses | `Urad, Tur, Moong and Masoor Dal | HariBhari` | `Urad dal, tur dal, moong dal and masoor dal from [OWNER: source]. Cleaned and packed in [OWNER: pack sizes]. Delivered across India.` |

The SEO file, `reports/HariBhari SEO optimization points.md`, has the titles for the pages that exist today.

## 2. One layout for every product page

The brief lists thirteen parts for a product page. The shop already has a field for almost every one. The table shows where each part goes.

| No. | Part of the page | Field in the shop today | Note |
|---|---|---|---|
| 1 | Product name | `products.name` | Use the names in the catalogue. Keep "Kolam Rice from Wada" |
| 2 | Product photo | `product_images` with `alt` | Real photos only. `alt` says what is in the photo |
| 3 | Short description | `products.short_description` | One or two sentences. Suggested text is in the catalogue |
| 4 | Variety and origin | `products.attributes` | Rows such as Variety, Grown at, Grown by, Seed source |
| 5 | Farming | `products.how_its_made` and `products.process_claims` | Each claim needs its evidence note |
| 6 | How it is processed | `products.how_its_made` | Only what is done today. No future plans |
| 7 | Nutrition | `products.nutrition` | See section 4 |
| 8 | Vitamins and minerals | `products.nutrition`, lower rows | Same table, shown as a second group |
| 9 | Uses in the kitchen | `products.description_md` | Kitchen uses and nutrient amounts. No health promises (section 6) |
| 10 | Pack sizes | `variants` | One row for each pack (section 3) |
| 11 | Price | `variants.price_paise` and `variants.mrp_paise` | Both are needed for every pack |
| 12 | Season | `season_start_md`, `season_end_md`, `off_season_mode` | Fruit only (section 5) |
| 13 | Other notes | `faq`, `storage_instructions`, `best_before_days`, `allergen_info` | Groundnut oil and raw groundnuts must show "Contains peanuts" in `allergen_info` |

Order of the parts on the page, top to bottom:

1. Photo, name, short description, pack selector, price, add to cart.
2. Product information block (the legal details, as on the pages today).
3. Variety and origin.
4. How it is grown and made.
5. Nutrition, then vitamins and minerals.
6. Uses in the kitchen, with links to recipes.
7. Questions and answers.
8. More from the farm.

Four things the present pages do not have yet:

1. **Who grew it.** Some products will be bought from other farmers. Add a "Grown by" row to `attributes` for every product. For our own crops it says HariLeaf Farms, Wada. For bought-in products it names the grower or the place.
2. **What kind of nutrition number it is.** See section 4.
3. **Two groups in the nutrition table.** The main nutrients first, then vitamins and minerals under a small heading.
4. **The allergen line.** Check that `allergen_info` is shown on the page and in the product information block.

## 3. Packs, varieties and product codes

### Rules

- **Pack sizes are variants of one product.** Karjat 3 Rice with 1 kg and 5 kg packs is one product page with two variants. This is how the shop works today.
- **A different origin is a different product.** Alphonso from Ratnagiri and Alphonso from Wada come from different growers, at different prices and with different stock. Make them two products, each with its own page. The same goes for Paayri.
- **A different process is a different product.** Cold-pressed groundnut oil is one product with three packs. Wood-pressed oil is made on request, so make it a second product that takes orders ahead (`off_season_mode = 'preorder'` with a dispatch date), or leave it as an enquiry form until the owners set a smallest order and a waiting time.
- **A different variety is a different product.** Each rice variety and each mango variety has its own page.

### Units

`variants.unit_qty_g` is in grams. That fits rice, dal, spices, groundnuts and oil sold by weight. Two cases need thought:

- **Oil.** The owners plan 1 kg, 5 kg and 15 kg containers. If the labels end up in litres, the pack label and the price per unit must show litres, and the gram field will not fit.
- **Fruit.** Mangoes are often sold by the dozen or by the box, and melons by the piece. The label can say "1 dozen, about 3 kg", with the gram field holding the approximate weight. The owners will say which unit each fruit uses.

### Product codes

The codes today follow the pattern `HL-` product `-` pack, for example `HL-KJ3-1KG`. Suggested codes for the rest:

| Product | Code | Product | Code |
|---|---|---|---|
| Groundnut Oil, cold-pressed | `GNO` | Cumin Powder | `CMP` |
| Groundnut Oil, wood-pressed | `GNW` | Red Chilli Powder | `RCP` |
| Raw Groundnuts | `GN4` | Kesar Mango | `MKS` |
| Kolam Rice from Wada | `KW` (in use) | Alphonso Mango, Ratnagiri | `MAR` |
| Karjat 3 Rice | `KJ3` (in use) | Alphonso Mango, Wada | `MAW` |
| Suvarna Rice | `SUV` | Paayri Mango, Ratnagiri | `MPR` |
| Indrayani Rice | `IND` | Paayri Mango, Wada | `MPW` |
| Red Rice | `RR` (in use) | Bitki Mango | `MBT` |
| Urad Dal | `URD` | Badami Mango | `MBD` |
| Tur Dal | `TUR` | Rajapuri Mango | `MRJ` |
| Moong Dal | `MNG` | Chikoo | `CHK` |
| Masoor Dal | `MSR` | Muskmelon | `MML` |
| Turmeric Powder | `TP` (in use) | Whole Turmeric Fingers | `TF` (in use) |

## 4. The nutrition block

The `nutrition` field holds `{ per, source, rows }`. A comment in the code calls it measured nutrition, with a lab report as the example source. Most products will not have a lab report for some time, so the block needs to show reference values honestly.

**Rule:** every nutrition block states what kind of number it shows.

| Kind | Line to show under the table |
|---|---|
| Reference | "Standard reference values for [food name] from the Indian Food Composition Tables 2017 (ICMR-NIN). They are not a test of this batch." |
| Lab | "Tested by [lab name] on [date], batch [code]." with a link to the report |

The `source` field can carry this line today. A cleaner way is one more key, for example `basis` set to `reference` or `lab`, so the page can show a small label and so reference numbers are never mistaken for our own test.

Example for urad dal, using the present shape:

```json
{
  "per": "100 g",
  "source": "Standard reference values for black gram dal from the Indian Food Composition Tables 2017 (ICMR-NIN). They are not a test of this batch.",
  "rows": [
    { "name": "Energy", "amount": "324 kcal" },
    { "name": "Protein", "amount": "23.1 g" },
    { "name": "Carbohydrate", "amount": "51 g" },
    { "name": "Dietary fibre", "amount": "11.9 g" },
    { "name": "Total fat", "amount": "1.7 g" },
    { "name": "Iron", "amount": "4.7 mg" },
    { "name": "Calcium", "amount": "56 mg" },
    { "name": "Potassium", "amount": "1,157 mg" },
    { "name": "Magnesium", "amount": "173 mg" },
    { "name": "Folate", "amount": "89 µg" }
  ]
}
```

Other points:

- All the numbers are in the catalogue, in one table for each category.
- For rice there are two reference columns, one for rice with the bran on and one for milled white rice. Use the one that matches the pack. The owners still have to settle this.
- For Alphonso, Badami, Rajapuri and Bitki mango there is no number for the variety. Either show the range given in the catalogue, marked as a range across other varieties, or leave the block out until there is a lab value.
- For spices, add one line: "A dish uses a few grams, so one serving gives a small part of these amounts."
- When a lab report is added for a batch, its values replace the reference values on that product.
- The admin checker reads the nutrition rows as well (`catalog-admin.ts`). A row named "Cholesterol" will be flagged as a health word, even though it is an ordinary nutrition row for oil. Either leave that row out or let the nutrition rows skip that check. This is your call.

## 5. Seasonal fruit

Everything in "Seasonal Fruits" is on sale for only part of the year. The shop already has the fields for this.

| Need | Field | How to use it |
|---|---|---|
| Open and close the page with the season | `season_start_md`, `season_end_md` | Month and day, such as `05-01` and `06-20`. The owners will give the dates |
| What the page does out of season | `off_season_mode` | `notify` shows "Tell me when it is back". `preorder` takes orders ahead |
| Orders taken before picking | `preorder_dispatch_date` | The date the first boxes leave |
| Fruit cannot be paid for on delivery | `perishable = 1`, `cod_allowed = 0` | The database already enforces this pair |
| Fruit is delivered only in certain cities | `delivery_zone` | The pincode lists for Mumbai, Pune and Surat, where our partners deliver, and for the cities reached by courier. Today the field holds the Mumbai list only. Check whether it can hold several zones, each with its own charge and delivery days |
| The price changes during the season | `variants.price_paise`, `variants.mrp_paise` | Edited in admin whenever the rate changes. The price must stay at or below the MRP |
| The stock is one picking at a time | `variants.stock_qty` | Set to the boxes in that picking. At zero the page shows sold out |

Three rules for fruit pages:

1. **Never delete a fruit page out of season.** Keep the address live all year, with the season months and the "Tell me when it is back" form. A deleted page loses its place on Google.
2. **Say the season on the page in words**, for example "Season: May to mid June". The dates in the fields are not enough for a reader.
3. **Show the unit clearly**: per kg, per dozen or per box, with the approximate weight where the unit is a count.

The product facts that search engines read should list the places each fruit is really delivered to: Mumbai, Pune and Surat, and any city reached by courier. The rice pages say all of India, and the fruit pages must not copy that unless it is true.

## 6. Words the shop will not accept

The admin screen already checks the text of every product (`src/lib/store/claims.ts`). The catalogue's suggested text was written to pass it. Anyone writing new text should know the rules.

| Word or phrase | Rule in the checker |
|---|---|
| Organic, organically | Blocked unless the product has an organic scheme and a certificate number (`organic_scheme`, `organic_cert_number`) |
| Chemical-free, no chemicals, 100% organic, naturally grown, superfood | Always blocked |
| Natural, fresh, pure, traditional, authentic, genuine, real, original | Allowed only when the product has a process claim with that code and an evidence note. "Fresh" is allowed for raw fruit |
| Immunity, digestion, heart health, cholesterol, blood sugar, diabetes, detox, antioxidant, inflammation, weight loss, cure, cancer | Flagged as a health claim |
| "Wada Kolam", "GI", "GI-tagged", "geographical indication" | Blocked unless the product has a registered-user number (`gi_name`, `gi_au_reg_number`) |

What this means for the new range:

- **The brief asks for health benefits and antioxidants on each page.** Those words will be flagged. The catalogue gives nutrient amounts and kitchen uses in their place. "23 g of protein in 100 g" passes. "Good for the heart" does not.
- **The brief describes the brand as natural, pure and authentic.** Each of those words needs a stated reason on the product. It is simpler to state the fact: "cut by hand", "milled once", "ripened in hay".
- **Alphonso and Hapus are protected names**, registered for five Konkan districts. The checker's list of protected names holds only "Wada Kolam" today. If Alphonso goes on sale, add "Alphonso" and "Hapus" to that list, and fill the registration fields on those products once the owners have a registered-user number.
- **Kesar and chikoo:** do not use "Gir Kesar" or "Dahanu Gholvad Chikoo". Those names belong to other areas.

## 7. Price table to fill in

No prices are entered. The owners will send them. The prices of the five products on sale today were left out on purpose, so that the owners confirm every price in one go.

The brief asked for one price column. The shop needs two for every pack: the MRP printed on the pack, and the selling price, which must be the same or lower. Both columns are here.

| Category | Product | Variety | Packaging / Unit | MRP (INR) | Selling price (INR) | Availability |
|---|---|---|---|---|---|---|
| Edible Oils and Oilseeds | Groundnut Oil, cold-pressed | Girnar 4 | 1 kg container | | | Planned |
| Edible Oils and Oilseeds | Groundnut Oil, cold-pressed | Girnar 4 | 5 kg container | | | Planned |
| Edible Oils and Oilseeds | Groundnut Oil, cold-pressed | Girnar 4 | 15 kg container | | | Planned |
| Edible Oils and Oilseeds | Groundnut Oil, wood-pressed | Girnar 4 | 1 kg container | | | On request |
| Edible Oils and Oilseeds | Groundnut Oil, wood-pressed | Girnar 4 | 5 kg container | | | On request |
| Edible Oils and Oilseeds | Groundnut Oil, wood-pressed | Girnar 4 | 15 kg container | | | On request |
| Edible Oils and Oilseeds | Raw Groundnuts | Girnar 4 | [pack size] | | | In stock, 200 kg |
| Rice and Grains | Kolam Rice from Wada | Kolam | 1 kg | | | On sale |
| Rice and Grains | Kolam Rice from Wada | Kolam | 5 kg | | | On sale |
| Rice and Grains | Karjat 3 Rice | Karjat 3 | 1 kg | | | On sale |
| Rice and Grains | Karjat 3 Rice | Karjat 3 | 5 kg | | | On sale |
| Rice and Grains | Suvarna Rice | [to confirm] | [pack size] | | | Planned |
| Rice and Grains | Indrayani Rice | Indrayani | [pack size] | | | Planned |
| Rice and Grains | Red Rice | [to confirm] | 1 kg | | | On sale |
| Rice and Grains | Red Rice | [to confirm] | 5 kg | | | On sale |
| Dals and Pulses | Urad Dal (Black Gram) | | [pack size] | | | Planned |
| Dals and Pulses | Tur Dal (Pigeon Pea) | | [pack size] | | | Planned |
| Dals and Pulses | Moong Dal (Green Gram) | | [pack size] | | | Planned |
| Dals and Pulses | Masoor Dal (Red Lentil) | | [pack size] | | | Planned |
| Spices and Masalas | Turmeric Powder (Haldi) | Salem | 100 g | | | On sale |
| Spices and Masalas | Turmeric Powder (Haldi) | Salem | 250 g | | | On sale |
| Spices and Masalas | Turmeric Powder (Haldi) | Salem | 500 g | | | On sale |
| Spices and Masalas | Whole Dried Turmeric Fingers | Salem [to confirm] | 250 g | | | On sale |
| Spices and Masalas | Whole Dried Turmeric Fingers | Salem [to confirm] | 500 g | | | On sale |
| Spices and Masalas | Cumin Powder (Jeera) | | [pack size] | | | Planned |
| Spices and Masalas | Red Chilli Powder (Lal Mirchi) | | [pack size] | | | Planned |
| Seasonal Fruits | Kesar Mango | Kesar, Wada | Per kg or per box of [size] | | | In season only |
| Seasonal Fruits | Alphonso Mango (Hapus) | Alphonso, Ratnagiri | Per dozen or per box of [size] | | | In season only |
| Seasonal Fruits | Alphonso Mango (Hapus) | Alphonso, Wada | Per dozen or per box of [size] | | | In season only |
| Seasonal Fruits | Paayri Mango | Paayri, Ratnagiri | Per kg or per dozen | | | In season only |
| Seasonal Fruits | Paayri Mango | Paayri, Wada | Per kg or per dozen | | | In season only |
| Seasonal Fruits | Bitki Mango | Bitki, Ratnagiri | Per kg or per dozen | | | In season only |
| Seasonal Fruits | Badami Mango | Badami | Per kg or per dozen | | | In season only |
| Seasonal Fruits | Rajapuri Mango | Rajapuri | Per kg | | | In season only |
| Seasonal Fruits | Chikoo (Sapota) | [to confirm], Wada | Per kg or per box of [size] | | | In season only |
| Seasonal Fruits | Muskmelon (Kharbuja) | [to confirm] | Per kg or per piece | | | In season only |

The fourteen future spices have no rows yet. Add them when the owners decide to sell them.

Fruit may cost more in one city than in another because of delivery. If so, add one row for each city.

## 8. Order of work

1. Rename the three present categories for customers and add the two new ones. Keep the three present addresses.
2. Add the "Grown by" row and the kind-of-number line to the product page (sections 2 and 4).
3. Put reference nutrition on the five products on sale today, using the catalogue tables.
4. Add raw groundnuts, because the stock is ready (200 kg).
5. Add the Kesar mango and chikoo pages before their seasons. The SEO file gives late January to early February 2027 for mango.
6. Add groundnut oil when the owners confirm the press, the container and the label.
7. Add the dals, Suvarna and Indrayani rice, cumin and chilli when their sources and pack sizes are confirmed.
8. Add the other mangoes and muskmelon when the growers and the season dates are confirmed, and Alphonso only with the registered-user number.

Each new product also needs the usual legal details: ingredients, best-before days, storage, HSN code and GST rate. These were not researched.

## 9. The infographic files

The folder `reports/HariBhari infographic/` holds:

| File | What it is |
|---|---|
| `haribhari-0-product-range.png` | One card with all five categories and every product name. This is also the product tree at a glance |
| `haribhari-1-oils-oilseeds.png` to `haribhari-5-seasonal-fruits.png` | One card for each category, with the nutrition numbers and how the products are made |
| `haribhari-product-range-sheet.png` | All six cards on one sheet, for print or a large screen |
| `organic-version/` | The overview card and the dals card with the word "Organic" in the category name. Use these only after the certificate covers the dals |
| `infographic.html` and `render.mjs` | The source. Change the text in the HTML file, then run `node "reports/HariBhari infographic/render.mjs"` from the repository folder to make the images again |

The cards are 1080 by 1350 pixels, which WhatsApp shows without shrinking the text much. Send the six cards together as one album.

The pictures on the cards are drawings, because no photos of most products were available. When real photos exist, they can replace the drawings.

### The cards on the websites (3 December 2026)

The six cards are on harileaf.org at `/produce/`. On haribhari.com they are in pull request https://github.com/harileaf/haribhari/pull/6, one on each category page and beside each making story on `/our-process/`. The web copies are in `public/images/infographics/` and the words of each card are in `src/lib/product-cards.ts` in both repositories. When a card is changed, make the web copies again and change that file too. The full note is in `HariBhari making stories and search wording.md`.

Four company cards were added on 3 December 2026: `haribhari-6-our-objective.png`, `haribhari-7-our-vision.png`, `haribhari-8-our-approach.png` and `haribhari-9-our-practice.png`. They are in the same `infographic.html`. To draw only these four again, run `node "reports/HariBhari infographic/render.mjs" company`. The sheet of all cards still shows the six product cards only.
