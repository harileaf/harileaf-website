# Enquiry forms: build plan for the "I am human" check

Date: 12 December 2026
The owner approved the plan note on 12 December 2026 ("yes for both points").
Plan note: `reports/Enquiry forms - the I am human check and how enquiries are handled.md`

State on 13 December 2026:

- Task 1 (harileaf.org) is done and live, commit `0f98c81`. Checked in a clean browser on the live site at 320, 360 and 1366 px, and all 12 menu pages opened.
- Task 2 (haribhari.com) is done and live. The owner said yes to merge on 13 December, and shop pull request 19 was merged (merge commit `adc901c`). The live `/contact/` and `/international/` were checked in a clean browser at 320, 360 and 1366 px with the same results as on the local server. All 41 menu and product pages opened. The waitlist form is not on a live page, so it was checked by the unit test and the build only.
- Task 3 can start now: the owner or Nishit switches on hCaptcha in the Web3Forms dashboard, then a person sends one test enquiry from each of the six forms.
- Privacy sentence: approved on 13 December. Live on harileaf.org (commit `c9a48db`). Shop pull request 22 waits for the owner's "yes to merge".

**Goal:** every enquiry form on harileaf.org and haribhari.com shows the hCaptcha box "I am human" above the Send button, and the form is not sent until the box is ticked.

**How it is built:** one small script on each site draws the box and checks the tick. Web3Forms checks the tick again on its side once the setting is switched on in its dashboard.

## One change against the plan note

The plan note said the page loads one script from `web3forms.com`. That script draws the box only once, when a page is loaded in full. Both sites move from page to page without a full load, so a visitor who clicks from "About" to "Contact" would get no box.

So the sites load hCaptcha's own script (`js.hcaptcha.com`) and draw the box themselves, on every visit to a form page. This is the way the Web3Forms documents show for React sites. It uses the hCaptcha site key that Web3Forms publishes for its free plan. The Web3Forms script would load the same hCaptcha script, so a visitor's browser contacts one outside service less, not one more.

## Rules that hold for every task

- The honey trap field `botcheck` stays on every form.
- No field, subject line, inbox or "Thank you" line changes.
- The shop's cart, checkout, order and review pages and `src/lib/store/csp.ts` are not touched.
- The Web3Forms form key is not printed in any note, test output or message.
- hCaptcha is loaded only when the form comes near the screen, so a reader of a long page who never reaches the form does not load it.
- Wording is plain English. The words reserved by the shop's claims checker are not used.
- Claude does not solve a captcha and does not send a form on the live sites.

## What a visitor sees

1. Above the Send button: the hCaptcha box "I am human". On a narrow phone the small form of the box is used, so the page does not scroll sideways.
2. Send without the tick: the form is not sent. A line under the box says `Please tick "I am human" before you send.` The typed text stays.
3. The box could not load (a blocker, a slow line): the form is not sent. The line says `The "I am human" box has not loaded yet. Please wait a moment and try again, or reach us by WhatsApp or email.`
4. JavaScript switched off: a line says `This form needs JavaScript. You can also reach us by WhatsApp, phone or email.`

## Task 1: harileaf.org (four forms, one component)

Files:

- New: `src/lib/human-check.ts`. The site key, the address of the hCaptcha script, the two lines of text, and two small functions: which size of box fits a given width, and what the state of the check is (ticked, not ticked, not loaded).
- New: `src/scripts/human-check.ts`. Loads hCaptcha when a form comes near the screen, draws the box on every visit to a form page, and stops the form when the check is not "ticked".
- Changed: `src/components/forms/EnquiryForm.astro`. The box, the line for JavaScript off, the place for the line of text, and the script.
- New: `tests/human-check.test.ts`.

Tests (written first, seen to fail, then made to pass):

- The size is `normal` at 303 px or more and `compact` below.
- The state is `ticked` only when the box is drawn and holds a token; `not-ticked` when drawn with no token; `not-loaded` when not drawn.
- The form component holds the box inside the form and before the button, still holds `botcheck`, and loads the script.
- The hCaptcha address asks for `render=explicit` and `recaptchacompat=off`.

Then: `npm test`, `npm run check`, `npm run build`. Then a look in a real browser at the built site on this computer: the box is drawn on a full load and after a click from another page, Send without the tick shows the line and keeps the text, and no page scrolls sideways from 320 px to 1366 px. Then commit to `main` with the noreply author and push. Then the live check of every menu page in a clean browser.

## Task 2: haribhari.com (two forms and the waitlist form)

Files:

- New: `src/lib/human-check.ts` and `src/scripts/human-check.ts`, the same as on harileaf.org.
- New: `src/components/forms/HumanCheck.astro`. The box and its lines, used by the three forms.
- Changed: `src/pages/contact.astro`, `src/pages/international.astro`, `src/components/produce/WaitlistForm.astro`.
- New: a unit test with the same checks as in task 1.

Then: the shop's unit tests, `astro check`, build, the same look in a real browser. Work on a branch, open a pull request, tell the owner what a visitor will see, and ask "yes to merge?". After the merge, the live check of every menu page.

## Task 3: after both sites show the box (people, not Claude)

1. The owner or Nishit switches on hCaptcha as the "Block Spam" choice in the Web3Forms dashboard.
2. A person sends one test enquiry from each of the six forms and checks that six emails arrive.
3. To go back: switch the setting off, and tell Claude to take the box off the pages.

## Things the tests cannot show, to look at by hand

1. A click from a page without a form to a page with a form: the box must be drawn.
2. Back and forward in the browser: the box must be drawn again, once.
3. A 320 px phone: no sideways scroll with the box.
4. A token that ran out (the box unticks itself after about two minutes): Send must show the line again.
5. hCaptcha blocked: the "has not loaded yet" line must show.

## Still needs the owner's yes

- The merge of shop pull request 22 (the sentence that names hCaptcha on the shop's privacy page). The owner approved the wording on 13 December; the merge needs its own yes.
