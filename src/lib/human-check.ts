/**
 * The "I am human" box on the enquiry forms. Since 14 December 2026 it is Cloudflare
 * Turnstile, through Web3Forms Pro: the owner found hCaptcha's picture puzzles too hard
 * for customers. Turnstile usually checks the visitor by itself and shows "Success";
 * at most it asks for one tick. Web3Forms checks the answer with every enquiry; the page
 * stops the form earlier, so the visitor keeps the typed text and reads a line that says
 * what to do.
 *
 * Both websites send to one Web3Forms form, and Web3Forms holds one Turnstile secret, so
 * both use the same Turnstile widget: the one the shop already uses at checkout. Its
 * hostname list in Cloudflare must name haribhari.com and harileaf.org.
 *
 * This file holds the facts and the small decisions. `src/scripts/human-check.ts`
 * does the work on the page.
 */

/** The Turnstile site key (the shop's widget, PUBLIC_TURNSTILE_SITE_KEY in its wrangler.toml). It is public. */
export const HUMAN_CHECK_SITEKEY = '0x4AAAAAAGYNUfRd5_XIyDNa';

/** Name of the function Turnstile calls when its script is ready. */
export const HUMAN_CHECK_ONLOAD = 'humanCheckReady';

/**
 * Turnstile's own script. `render=explicit`: our script draws the box, because the site
 * moves between pages without a full load and Turnstile draws by itself only once.
 */
export const HUMAN_CHECK_SCRIPT = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=${HUMAN_CHECK_ONLOAD}`;

/** Width of Turnstile's normal box in px. Its small box is 150 px wide. */
const NORMAL_BOX_WIDTH = 300;

/** The box that fits the free width, so a narrow phone does not scroll sideways. */
export function boxSize(freeWidth: number): 'normal' | 'compact' {
  return freeWidth >= NORMAL_BOX_WIDTH ? 'normal' : 'compact';
}

export type HumanCheck = 'ticked' | 'not-ticked' | 'not-loaded';

/** The state of the check when the visitor presses Send. Only `ticked` lets the form go. */
export function humanCheck(boxDrawn: boolean, token: string | null | undefined): HumanCheck {
  if (!boxDrawn) return 'not-loaded';
  return token ? 'ticked' : 'not-ticked';
}

/** What the visitor reads when the form is stopped. */
export const HUMAN_CHECK_LINES: Record<Exclude<HumanCheck, 'ticked'>, string> = {
  'not-ticked': 'Please wait until the box shows "Success" (or tick it if it asks), then press Send again.',
  'not-loaded': 'The "I am human" box has not loaded yet. Please wait a moment and try again, or reach us by WhatsApp or email.',
};
