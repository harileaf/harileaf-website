# Email addresses and enquiry forms

Written on 3 December 2026, for Ankur and Nishit.

Ankur's instruction of that day, in his words: "replace with harileafagritech@gmail.com on both website" and "Other pages inquiry also should come at harileafagritech@gmail.com".

## 1. What was changed on the pages

| Site | Where | Before | Now |
|---|---|---|---|
| harileaf.org | Foot of every page, the page data read by search engines, the Privacy page (2 places), the Contact page | `contact@harileaf.org` | `harileafagritech@gmail.com` |
| haribhari.com | The Privacy page (4 places) | `privacy@haribhari.com` | `harileafagritech@gmail.com` |

- harileaf.org: live on 3 December 2026 (commit `4c8147e`).
- haribhari.com: pull request 10, https://github.com/harileaf/haribhari/pull/10. It passed its checks on 3 December 2026 and waits for Ankur's yes to merge.
- Checked in a clean browser on 3 December 2026: all 12 pages of harileaf.org show only `harileafagritech@gmail.com`. On haribhari.com, 17 of the 18 menu pages show only that address. The Privacy page still shows `privacy@haribhari.com` until pull request 10 is live.

## 2. Order emails of the shop

Ankur asked for the order emails to come from the Gmail address too. That one cannot be done. This part says why, and what was found on the way.

### The sender cannot be a Gmail address

- The shop sends its emails through a service named Resend. The sender in the code is `HariBhari <orders@haribhari.com>`.
- Resend sends only from a domain that we have verified with it. We do not own `gmail.com`, so a Gmail address cannot be the sender.
- Replies are already handled. Every email to a customer carries a reply address. It is the "Customer care, Email" field in `/admin/settings`. The live pages show that this field holds `harileafagritech@gmail.com`. So when a customer presses Reply, the mail goes to the Gmail inbox.

### What was found: haribhari.com is not set up to send mail

Checked on 3 December 2026 at the domain's own name server (Cloudflare).

| Record a mail sender needs | haribhari.com | harileaf.org |
|---|---|---|
| Sender key (`resend._domainkey`) | none | present |
| Sender name (`send`), with its MX and SPF records | none | present |
| DMARC (`_dmarc`) | none | present |
| MX on the main name, to receive mail | none | present (Zoho) |

- The records on harileaf.org are from the time the shop ran there.
- The shop's own checklist (`docs/launch-checklist.md`, the line "Resend: add and verify the domain haribhari.com") is not ticked.
- Resend refuses mail from a domain that is not verified. So I expect that the shop's order emails are not reaching customers today. This is a conclusion from the records above. I cannot see the Resend account or the shop's logs from this computer.
- Orders are not blocked by this. The shop takes the order and tries the email later.

### How Nishit can confirm it in two minutes

1. Open `/admin`. If it shows the line "background task(s) failed permanently", emails have failed.
2. Open a recent order in `/admin/orders`. The list of background tasks on that page shows each email and its error.

### The fix (Nishit, with the Resend login and the Cloudflare login of the company)

1. In Resend, open Domains and add `haribhari.com`.
2. Resend shows the DNS records to add. Add each one in Cloudflare, under DNS for haribhari.com, as "DNS only".
3. In Resend, press Verify and wait for "Verified".
4. Check that the shop's `RESEND_API_KEY` is set and is allowed to send for haribhari.com.
5. Place one test order with cash on delivery. Check that the order email arrives and that Reply goes to `harileafagritech@gmail.com`. Then cancel the test order.

### Fields to check in `/admin/settings`

Each of these should hold `harileafagritech@gmail.com`, unless Ankur names another address.

| Field | What it is used for |
|---|---|
| Customer care, Email | Shown on product and policy pages. It is also the reply address of every customer email |
| Grievance officer, Email | Shown on the grievance page |
| New-order email | Where the shop sends the notice of each new order. If it is empty, no notice is sent |
| Low-stock email | Where the shop sends the low-stock notice |

## 3. The enquiry forms on harileaf.org

There are four forms. All four are made from one piece of code (`src/components/forms/EnquiryForm.astro`).

| Page | Subject line of the email we receive |
|---|---|
| `/contact/` | Contact enquiry — harileaf.org |
| `/investors/` | Investor enquiry — harileaf.org |
| `/natural-farming/` | Natural farming enquiry — harileaf.org |
| `/produce/` | Bulk produce enquiry — harileaf.org |

What was checked on the four live pages on 3 December 2026:

- Each form sends to the same service (Web3Forms) with the same key. I compared the key on all four pages.
- No page has a rule that stops its form from sending.
- Each form has its fields, its Send button and its return address to the same page.

What this means:

- Web3Forms sends every message for one key to one inbox: the inbox the key was made for. The natural farming enquiries reach `harileafagritech@gmail.com`. So the other three forms send to the same inbox.
- I cannot see the Web3Forms account or the Gmail inbox from this computer. So I cannot see whether anybody has used the other three forms yet.

The test that settles it (2 minutes):

1. Open `/contact/`, `/investors/` and `/produce/` in a browser. Send one message from each. Write TEST in the name.
2. Look in the Gmail inbox for the three subject lines above. Look in Spam too.
3. If one does not arrive, note which page and the time. The cause is then in the Web3Forms account, and its login is needed.

## 4. Mail written to the old addresses

Until 3 December the foot of every harileaf.org page showed `contact@harileaf.org`. A person who wrote an email, and did not use a form, wrote to that address. This may be why some enquiries did not reach the Gmail inbox.

| Old address | Can it receive mail today? | What to do |
|---|---|---|
| `contact@harileaf.org` | Yes. Mail for harileaf.org goes to Zoho | Open the Zoho mailbox and read what is there. Then set Zoho to forward it to `harileafagritech@gmail.com` |
| `care@haribhari.com`, `privacy@haribhari.com`, `orders@haribhari.com` | No. haribhari.com has no MX record, so the sender gets an error back | In Cloudflare, under Email, turn on Email Routing for haribhari.com and forward every address to `harileafagritech@gmail.com`. It is free. It does not change the Resend records, which sit on other names |

The old addresses may still be on visiting cards, in old emails and in Google results. The two forwards make sure that mail is not lost.

## 5. Jobs, in order

1. Nishit: confirm in `/admin` whether order emails have failed (part 2).
2. Nishit: verify haribhari.com in Resend and send a test order (part 2).
3. Nishit: check the four fields in `/admin/settings` (part 2).
4. Ankur or Nishit: send one test from each of the three forms (part 3).
5. Whoever has the Zoho login: read the `contact@harileaf.org` mailbox and set the forward (part 4).
6. Whoever has the company Cloudflare login: turn on Email Routing for haribhari.com (part 4).
