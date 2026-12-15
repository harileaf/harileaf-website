# GST on HariBhari products

Written 15 December 2026 at the owner's question "do we need to charge GST on products we are selling?". This is background for the owner and the CA, not tax advice. Every rate below must be confirmed by the CA before it is set in `/admin`.

## Short answer

Yes, on most of them. Harileaf Agri Tech LLP is GST-registered (GSTIN 27AATFH0091H1Z5), so it must charge GST on every taxable item it sells, whatever its turnover.

- The farmer exemption (an "agriculturist" selling their own unprocessed crop) covers an individual or a family (HUF). It does not cover an LLP.
- Since 18 July 2022, cereals, pulses and similar food sold "pre-packaged and labelled" under the Legal Metrology rules, in packs up to 25 kg, carry 5% GST. All our shop packs are labelled and are 15 kg or less, so they fall in this rule. Packs above 25 kg (bulk sales) are not taxed.

## What the shop already does

- Each product in `/admin` has an "HSN code" and a "GST rate" field (the screen says "Confirm with your CA").
- Prices on the site are MRP "inclusive of all taxes". GST is taken out of the price; it is not added at checkout. The customer pays the same price.
- Each order gets a tax invoice (CGST and SGST inside Maharashtra, IGST outside), or a "bill of supply" when every item is exempt.

## Likely rates, to confirm with the CA

| Product | Likely rate | Note |
|---|---|---|
| Rice (all five) | 5% | Pre-packaged and labelled, up to 25 kg. Loose or above 25 kg: nil. |
| Dals (all four) | 5% | Same rule as rice. |
| Raw groundnuts | 5% | To confirm. |
| Cold-pressed groundnut oil | 5% | To confirm. Not found in the September 2025 sources checked. |
| Turmeric powder, turmeric fingers, chilli powder, cumin powder, whole cumin | 5% | To confirm. One state chart lists cumin seed and fresh turmeric as nil, but that seems to cover seed for sowing and fresh (not dried) turmeric. Ask the CA. |
| Fresh fruit (mango, chikoo, muskmelon) | Nil | Fresh fruit is exempt. |
| Ghee (if sold later) | 5% | Cut to 5% from 22 September 2025. |

## For the owner to decide or do

1. Ask the CA to confirm the HSN code and GST rate for each of the 23 products (list: `reports/HariBhari products and prices 15-12-2026.xlsx`).
2. Nishit checks that each product in `/admin` carries the confirmed HSN code and rate. I cannot see the values set in `/admin` from the live site.
3. The CA confirms how GST is filed for shop orders (GSTR-1 and GSTR-3B).

## Sources checked

- GST Council and CBIC FAQ on "pre-packaged and labelled" goods (2022): https://gstcouncil.gov.in/sites/default/files/2024-02/faqs_gst_prepackaged.pdf
- CBIC Circular 229/23/2024-GST (farm produce above 25 kg): https://cbic-gst.gov.in/pdf/circular-229-23-2024-GST.pdf
- GST Council press release, September 2025 rate changes: https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau.pdf
- West Bengal consolidated GST rate chart of goods, 16 April 2026: https://comtax.wb.gov.in/GST/GST_PPU/CONSOLIDATED%20GST%20RATE%20CHART%20OF%20GOODS_20260416.pdf
