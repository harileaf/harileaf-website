/**
 * The "I am human" box on the enquiry forms. It is hCaptcha, the check that the form
 * service Web3Forms offers. Web3Forms asks for a valid tick with every enquiry once the
 * setting is on in its dashboard; the page stops the form earlier, so the visitor
 * keeps the typed text and reads a line that says what to do.
 *
 * This file holds the facts and the small decisions. `src/scripts/human-check.ts`
 * does the work on the page.
 */

/** The hCaptcha site key that Web3Forms publishes for its free plan (their page on hCaptcha). It is public. */
export const HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

/** Name of the function hCaptcha calls when its script is ready. */
export const HCAPTCHA_ONLOAD = 'humanCheckReady';

/**
 * hCaptcha's own script. `render=explicit`: our script draws the box, because the site
 * moves between pages without a full load and hCaptcha draws by itself only once.
 */
export const HCAPTCHA_SCRIPT = `https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=${HCAPTCHA_ONLOAD}`;

/** Width of hCaptcha's normal box in px. Its small box is 164 px wide. */
const NORMAL_BOX_WIDTH = 303;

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
  'not-ticked': 'Please tick "I am human" before you send.',
  'not-loaded': 'The "I am human" box has not loaded yet. Please wait a moment and try again, or reach us by WhatsApp or email.',
};
