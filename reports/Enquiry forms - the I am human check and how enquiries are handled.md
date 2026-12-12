# Enquiry forms: the "I am human" check, and how enquiries are handled

Date: 6 December 2026
Status on 13 December 2026:

- The owner approved this plan on 12 December ("yes for both points").
- harileaf.org: the box is live on the four forms and checked in a clean browser (commit `0f98c81`).
- haribhari.com: the owner said yes to merge on 13 December. Shop pull request 19 is merged and live. The box was checked on the live `/contact/` and `/international/` at 320, 360 and 1366 px.
- Web3Forms dashboard: hCaptcha is not switched on yet. The owner or Nishit can now switch it on as the "Block Spam" choice. Then a person sends one test enquiry from each of the six forms.
- Privacy pages: the owner approved the wording on 13 December. It is live on harileaf.org (commit `c9a48db`). On the shop it is pull request 22, which waits for the owner's "yes to merge".
- The steps of the build are in `reports/Enquiry forms - build plan for the I am human check.md`.

## 1. Decision so far

The owner said on 6 December 2026: "yes to option 1 on all six forms". Option 1 is the hCaptcha check that the form service Web3Forms offers. He asked for a discussion and a plan before any coding. This note is that plan.

## 2. How the forms work today

Both sites have six enquiry forms on live pages.

| Site | Page | Subject line of the email we get | What the form asks |
|---|---|---|---|
| harileaf.org | `/contact/` | Contact enquiry — harileaf.org | name, email, phone, "You are", message |
| harileaf.org | `/investors/` | Investor enquiry — harileaf.org | name, organisation, email, phone, kind of investor, message |
| harileaf.org | `/natural-farming/` | Natural farming enquiry — harileaf.org | name, WhatsApp number, city, village and district, state, acres, water source, need, existing trees |
| harileaf.org | `/produce/` | Bulk produce enquiry — harileaf.org | name, WhatsApp number or email, business, city, crops and quantity |
| haribhari.com | `/contact/` | Contact — HariBhari | name, email, subject, message |
| haribhari.com | `/international/` | International enquiry — HariBhari | name, email, country, buying for, products, message |

Facts read from the code and the live pages:

- All six forms send from the visitor's browser straight to Web3Forms. Web3Forms sends an email to the company inbox. Our own servers do not see the message.
- Both sites use the same Web3Forms form key. So Web3Forms treats all six forms as one form with one group of settings.
- Each form has a honey trap: a hidden tick box named `botcheck`. A simple bot ticks it and Web3Forms drops the message.
- No form has a captcha.
- The shop's code has a seventh form with the same key, the waitlist form on the old rice and spices pages. It is not on a live page today. It shows only if a rice or spices page is unpublished in `/admin`.
- The form pages have no rule that blocks outside scripts. Only the shop's cart, checkout, order and review pages have one, and this plan does not touch them.

## 3. What changes

On each of the six forms, and on the hidden waitlist form:

1. A box "I am human" appears above the Send button. The visitor ticks it once.
2. If the visitor presses Send without the tick, a line under the box says `Please tick "I am human" before you send.` The typed text stays in the form.
3. The page loads hCaptcha's own script (`js.hcaptcha.com`) when the form comes near the screen, and the site draws the box. The first plan named the script from `web3forms.com`. That script draws the box only when a page is loaded in full, and both sites move from page to page without a full load. This is the way the Web3Forms documents show for React sites.
4. The honey trap stays. It costs nothing.
5. Added during the build: if the box could not load (a blocker, a slow line), the form is not sent and a line says to wait and try again, or to reach us by WhatsApp or email. With JavaScript off, a line says the form needs JavaScript and names WhatsApp, phone and email.

In the Web3Forms account:

6. One setting is switched on: hCaptcha as the "Block Spam" choice for our form. From then on Web3Forms wants a valid tick with every enquiry.

On the two privacy pages:

7. One sentence that names hCaptcha. The wording needs the owner's yes, because it is a legal text.

Nothing else changes: the fields, the inbox, the subject lines and the "Thank you" line stay the same. Shop orders, cart, checkout, payments, "Notify me" and `/admin` are not touched.

## 4. The order of the work

The order matters, because all six forms share one key.

1. Code for harileaf.org (four forms). Tests, `astro check`, build, publish, live check.
2. Code for the shop (two forms and the waitlist form). Branch, pull request, the owner's "yes to merge", live check.
3. Only then: switch on hCaptcha in the Web3Forms dashboard. If it is switched on earlier, a form that has no box yet would be refused, and a real enquiry would be lost.
4. The owner or a partner sends one test enquiry from each of the six forms and checks that six emails arrive. An AI agent must not solve a captcha, so a person does this.
5. To go back: switch the setting off in the dashboard. The box on the pages then does no harm.

Who does what:

- Code: Claude, as in steps 1 and 2.
- Web3Forms dashboard: the owner or Nishit, whoever has the login. Claude does not log in.
- Cloudflare: not needed.

## 5. The ways we looked at

| Way | What it is | Why picked or not |
|---|---|---|
| 1. hCaptcha through Web3Forms | A tick box on each form, checked by Web3Forms | Picked. Free by their documents. Small change. No new account. |
| 2. Cloudflare Turnstile through Web3Forms | The same idea with Cloudflare's check | Their documents list it under the paid Pro plan. |
| 3. Our own enquiry address | The form posts to our server, which checks the visitor, limits repeats, saves the enquiry and sends the email | Strongest, and it gives a record and a status. Much more work. Kept for later, see part 7. |

## 6. Answers to the owner's questions

1. **What changes on each form:** see part 3. It is the same on all six.
2. **Does any function change:** no, apart from the box. A visitor whose browser has JavaScript switched off cannot send the form. Phone, WhatsApp and email are on the pages for them.
3. **Cloudflare access:** not needed. One login to the Web3Forms dashboard is needed.
4. **Can it stop a genuine enquiry:** a small risk. A visitor with JavaScript off, a visitor whose blocker stops hCaptcha, or a visitor who gives up on a picture puzzle cannot send.
5. **Too many steps:** one more tick. A picture puzzle comes only when hCaptcha doubts the visitor.
6. **Are the emails saved in the Cloudflare database:** enquiries are not. Web3Forms says it does not store them. The email in the inbox is the only copy. The shop's database holds orders, the queue of order emails and the "Notify me" addresses, and no enquiries.
7. **Status of each enquiry:** there is no list and no status anywhere. Not in `/admin`, not at Web3Forms.
8. **Acknowledgement:** the visitor sees a "Thank you" line on the page. No email or WhatsApp message goes back.
9. **A template for each kind:** no. All six emails use the standard Web3Forms layout, a list of the fields and the answers. Only the subject line and the fields differ.
10. **Other suggestions:** see part 7.

## 7. Suggestions for handling enquiries

Now, with no code:

- **Gmail labels.** One label and one filter for each of the six subject lines. New enquiries then sort themselves.
- **Saved replies.** One saved reply in Gmail for each kind of enquiry. A partner sends it the same day as the acknowledgement.
- **One line to check.** The shop's contact page says "Our team will get back to you within one business day." Keep it only if we do that.
- **The monthly limit.** Check in the Web3Forms dashboard how many enquiries a month the plan allows. A bot flood can use the limit up, and then real enquiries fail.

Later, as its own project ("enquiry desk"):

- The six forms post to our own server.
- Each enquiry is saved in the Cloudflare database.
- A page "Enquiries" in `/admin` shows each one with a status: New, Replied, Closed.
- An acknowledgement email goes out at once through Resend, where the visitor gave an email. Two forms do not ask for an email today.
- Each kind of enquiry gets its own email text.
- A limit for each visitor and Cloudflare's own check replace hCaptcha.

This answers questions 6 to 9 in one piece of work. It is a decision for the owners.

## 8. Not known yet

- Which login owns the Web3Forms account.
- The monthly limit of the plan. Their price page could not be read.
- What Web3Forms shows a visitor when the tick is missing. Their documents do not say. It is tested during the work.
- Whether Web3Forms can send an acknowledgement email, and on which plan.
- The wording of the privacy sentence. (Approved by the owner on 13 December 2026.)

## 9. WhatsApp message for the partners (draft)

Status: READY TO SEND, as a message about the plan.

> Update on website enquiries (harileaf.org and haribhari.com)
>
> 1. What we are adding: a small box "I am human" on all six enquiry forms. A visitor ticks it once before pressing Send.
> 2. Why: today the forms have only a hidden trap for bots. A stronger bot can still send us false enquiries again and again. The box stops most of them.
> 3. Example: on harileaf.org/contact a person fills name, email and message, ticks "I am human" and presses "Send message". Most people need one tick. A few may be asked to pick pictures.
> 4. What stays the same: the fields, the email inbox, the subject of the email and the "Thank you" line. Shop orders and payments are not touched.
> 5. Cost: free.
> 6. Please note: enquiries still reach us only as emails. They are not saved in our database and there is no status list yet. We will decide on that separately.
>
> After it is live we will test all six forms.

The same message in Gujarati, for Sujal:

> વેબસાઇટની ઇન્ક્વાયરી અંગે અપડેટ (harileaf.org અને haribhari.com)
>
> 1. શું ઉમેરીએ છીએ: બધા છ ઇન્ક્વાયરી ફોર્મમાં "I am human" નું એક નાનું બોક્સ. મુલાકાતીએ Send દબાવતા પહેલાં તેમાં એક વાર ટિક કરવાની રહેશે.
> 2. કેમ: અત્યારે ફોર્મમાં બોટ માટે ફક્ત એક છુપાયેલું ખાનું છે. મજબૂત બોટ હજી પણ વારંવાર ખોટી ઇન્ક્વાયરી મોકલી શકે છે. આ બોક્સ મોટા ભાગના બોટને રોકે છે.
> 3. ઉદાહરણ: harileaf.org/contact પર વ્યક્તિ નામ, ઇમેલ અને મેસેજ લખે, "I am human" પર ટિક કરે અને "Send message" દબાવે. મોટા ભાગના લોકોને ફક્ત એક ટિક કરવી પડશે. થોડા લોકોને ચિત્રો પસંદ કરવાનું કહેવામાં આવી શકે.
> 4. શું બદલાતું નથી: ફોર્મના ખાનાં, ઇમેલ ઇનબોક્સ, ઇમેલનો વિષય અને "Thank you" લાઇન એ જ રહેશે. દુકાનના ઓર્ડર અને પેમેન્ટમાં કોઈ ફેરફાર નથી.
> 5. ખર્ચ: મફત.
> 6. નોંધ: ઇન્ક્વાયરી હજી પણ ફક્ત ઇમેલ તરીકે આવે છે. તે આપણા ડેટાબેઝમાં સેવ થતી નથી અને તેની સ્ટેટસ યાદી હજી નથી. તે અંગે અલગથી નક્કી કરીશું.
>
> લાઇવ થયા પછી આપણે બધા છ ફોર્મ ટેસ્ટ કરીશું.

Check before sending:

- "Free" comes from the Web3Forms documents. Their price page could not be read.
- The message says "all six forms". The seventh, hidden form is left out on purpose.
- The Gujarati text was written by Claude. A Gujarati reader should read it once.
- No date is promised.

## 10. Sources

- Web3Forms, spam protection: https://docs.web3forms.com/getting-started/customizations/spam-protection
- Web3Forms, hCaptcha: https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
- Web3Forms, honey trap: https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection
- Web3Forms, reCaptcha and Turnstile: https://docs.web3forms.com/getting-started/customizations/spam-protection/recaptcha-and-turnstile
- Web3Forms, questions and answers: https://docs.web3forms.com/getting-started/faq
