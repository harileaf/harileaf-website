# Website emails going to spam in Gmail

13 December 2026. The owner sees many emails from the websites in the Spam folder of harileafagritech@gmail.com. I cannot open that inbox, so this note is based on the code and the public mail records. The first step is to find out which kind of email lands in Spam.

## Two kinds of website email

| Kind | Sent by | Comes from | Subject looks like |
|---|---|---|---|
| Enquiry forms on both sites (contact, bulk, international, waitlist) | Web3Forms | Web3Forms' own address (`notify@web3forms.com` or similar) | the form's subject line |
| Shop emails: new-order note to us, order emails to customers, "notify me" | Resend | `HariBhari <contact@harileaf.org>` (since 14 December 2026) | "Order HB-... confirmed — HariBhari", "New order ..." |

## What the public records show (checked 13 December 2026)

- **harileaf.org:**
  - Resend's signing record (`resend._domainkey`) is in place, so shop mail is signed for harileaf.org.
  - Mail for harileaf.org is handled by Zoho (`mx.zoho.in`), and the SPF record allows Zoho.
  - DMARC is `p=none`, which only reports and blocks nothing.
- **haribhari.com:** no SPF and no DMARC record. The shop does not send from this domain today, so this is no problem now. It must be fixed before mail moves to `orders@haribhari.com`.

My reading: the shop emails are set up correctly, so the likely cause is the enquiry-form emails. They come from Web3Forms' shared address, which Gmail often treats with suspicion. Bot enquiries make it worse: until the "I am human" check is switched on in the Web3Forms dashboard, bots can send junk through the forms, and Gmail learns to treat all mail from that sender as spam.

## What to do

1. **Look at three or four of the spam emails and note the sender address.** That tells us which kind it is.
2. **Mark the real ones "Not spam"** (open the email, then press "Not spam" at the top).
3. **Add a Gmail filter so these never go to Spam again.** In Gmail, open Settings, then "Filters and blocked addresses", then "Create a new filter":
   - In "From", type the sender address seen in step 1. For both kinds at once: `notify@web3forms.com OR contact@harileaf.org`. If the Web3Forms address in step 1 is different, use that one.
   - Press "Create filter", tick **"Never send it to Spam"**, and also tick "Also apply filter to matching conversations".
4. **Switch on the "I am human" check in the Web3Forms dashboard** ("Block Spam", hCaptcha), as planned in "Enquiry forms - the I am human check and how enquiries are handled.md". The code is already live on both sites. This stops the bot enquiries.
5. Decided 14 December 2026: enquiries keep going to the Gmail address, with a copy to `contact@harileaf.org`. Both addresses are shown on both websites.

## Mailboxes (owner, 14 December 2026, and the public records)

- The owner says Zoho has one mailbox, `contact@harileaf.org`. There is no separate enquiry address. Only the Zoho admin page can list mailboxes; the Chrome prompt below reads that list.
- haribhari.com has no mail records at all (no MX), so no address at haribhari.com can receive mail, `order@` or `orders@` included. The `orders@haribhari.com` in the shop code is only a comment about a later move.
- Before 14 December 2026 the shop sent from a separate orders address on harileaf.org that had no mailbox. It now sends from `contact@harileaf.org`. Customer replies go to the customer-care address set in `/admin`.

Steps 1 and 2 were done by the owner on 14 December 2026. Steps 3 and 4 go through the Chrome prompt in the chat of that day.

Steps 1 to 4 are done by the owner or Nishit in Gmail and in the Web3Forms dashboard. I do not log in to those.

## Two addresses only, and a copy of every website email (owner, 14 December 2026)

- The company has two email addresses: `harileafagritech@gmail.com`, the one inbox to track, and `contact@harileaf.org`. Both are shown on both websites (owner, 14 December 2026; harileaf.org commit `421d20a`, shop pull request 27). Every email from the websites to us goes to both: the shop's order notes by a copy in the code (pull request 27, merged 14 December 2026); website enquiries through Web3Forms by a Gmail forwarding filter, because the Web3Forms copy field is a paid feature.
- **Shop emails:** shop pull request 27 sends from `contact@harileaf.org` and copies the new-order note to it. Merged and live on 14 December 2026.
- **Enquiry forms:** Web3Forms can add a copy (the `ccemail` field) only on a paid plan. The free way is a Gmail filter that forwards Web3Forms emails to `contact@harileaf.org`. Gmail first sends a code to `contact@harileaf.org` to confirm the forwarding address; the owner reads it in Zoho and types it in. Paying for Web3Forms instead is the owner's decision.
- The Gmail filter for website emails therefore uses `contact@harileaf.org` as the shop sender.
- Both repositories now hold no other company address. Made-up customers in tests use reserved `example.com` addresses, which can never be real mailboxes.

## Gmail settings done on 14 December 2026 (about 01:00 IST)

- **Filter A, shop emails:** from `contact@harileaf.org` or the old orders address: never send to Spam. Applied to 6 existing conversations.
- **Filter B, enquiry forms:** from `notify@web3forms.com`: never send to Spam. Applied to 10 existing conversations. Web3Forms adds a different tag after "notify+" on each email; this filter still matches all of them.
- **Forwarding:** every incoming email is copied to the owner's personal Gmail, and the copy stays in this inbox (owner's choice). Spam is not forwarded.
- **Not done yet:** `contact@harileaf.org` is not a forwarding address, so website enquiries do not reach it. Order notes do reach it, because the shop copies them there itself (pull request 27).
- **The "I am human" check:** both websites' forms already contain the hCaptcha box (`EnquiryForm.astro` on harileaf.org, `HumanCheck.astro` on the shop). The switch in the Web3Forms dashboard is still off. After the owner switches it on, a person sends one test enquiry from each site.
- **The old orders address:** since pull request 27 (14 December 2026) the shop no longer sends from it. Filter A still names it, which does no harm and covers older emails.

### To get enquiry copies into contact@harileaf.org

1. In Gmail: Settings > Forwarding and POP/IMAP > "Add a forwarding address" > `contact@harileaf.org`.
2. Gmail sends a confirmation code to that Zoho mailbox. The owner opens Zoho Mail, reads the code and enters it in Gmail. (Gmail allows one "forward all" address, but a filter may forward to any confirmed address.)
3. Keep the "forward all" setting as it is.
4. Edit Filter B: also tick "Forward it to" `contact@harileaf.org`.

## Test of 14 December 2026 (owner)

The owner sent one enquiry from harileaf.org and one from haribhari.com. Both reached the harileafagritech@gmail.com inbox, not Spam, and both were forwarded to his personal Gmail. Still open: the copy to `contact@harileaf.org` (steps above).

## Plain enquiry forms, no captcha (owner, 14 December 2026)

**Why:** hCaptcha was switched on and worked, but visitors got hard picture puzzles (for example "pick the items that need electricity"). On the free Web3Forms plan the puzzle level cannot be changed. The owner chose not to buy Web3Forms Pro for now and decided to remove every check, then count how many enquiries arrive.

**What changed (live on 14 December 2026):**
- harileaf.org (Contact, Investors, Natural farming, Bulk produce) and haribhari.com (Contact, International, Rice and Spices waitlist, bulk wood-pressed oil form): no "I am human" box and no hidden spam trap. The privacy pages no longer name hCaptcha.
- Web3Forms dashboard > HariLeaf form > Settings > Spam & Security: "Captcha Protection" is "None".
- Not changed: checkout, "find your order" and the product-page "Notify me" box on haribhari.com still use Cloudflare Turnstile on our own server. They are not enquiry forms and do not go to the inbox.
- Test: the owner sent one enquiry from each site on 14 December. Both arrived in the inbox, and no captcha was shown.

**Checks still left between a visitor and the inbox:**
1. The browser asks for the required fields (name, message and so on).
2. Web3Forms "Advanced Spam Filter" stays on. It cannot be switched off on the free plan (the dashboard asks for Pro). The dashboard counts what it drops under "Total Spam Blocked" (2 on 14 December).
3. Gmail Filter B keeps mail from `notify@web3forms.com` out of Spam.

**Limit:** the free plan allows 250 submissions a month and resets on the 1st. On 14 December, 14 of 250 were used.

**How to count enquiries:**
- Gmail (harileafagritech@gmail.com): search `from:notify@web3forms.com harileaf.org` for harileaf.org and `from:notify@web3forms.com HariBhari` for haribhari.com. Each subject names its form, for example "Contact enquiry — harileaf.org", "Investor enquiry — harileaf.org", "Contact — HariBhari", "International enquiry — HariBhari", "Rice Waitlist — HariBhari".
- Or in the Web3Forms dashboard: HariLeaf > Submissions, and "Total Spam Blocked" on the Dashboard page.
- Suggested: write down the count per site once a week, together with how many were spam.

**If spam starts arriving:** tell the developer. The options already studied are:
- hCaptcha again: one dashboard switch plus a code change. Free, but has puzzles.
- Cloudflare Turnstile, checked by our own Cloudflare code: free, no picture puzzles, but more work.
- Turnstile through Web3Forms Pro: paid.
- ALTCHA: free, no puzzles, but it needs the same own-server work as Turnstile and gives weaker protection.
