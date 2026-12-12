/**
 * The "I am human" box (hCaptcha) on the enquiry forms. The owner chose it on 6 December 2026
 * for every form, because the hidden honey trap stops only simple bots.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HCAPTCHA_ONLOAD, HCAPTCHA_SCRIPT, HCAPTCHA_SITEKEY, HUMAN_CHECK_LINES, boxSize, humanCheck } from '../src/lib/human-check';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('the size of the box', () => {
  it('is the normal box where 303 px or more are free', () => {
    expect(boxSize(303)).toBe('normal');
    expect(boxSize(640)).toBe('normal');
  });

  it('is the small box on a narrow phone, so the page does not scroll sideways', () => {
    expect(boxSize(302)).toBe('compact');
    expect(boxSize(256)).toBe('compact');
  });
});

describe('the state of the check when the visitor presses Send', () => {
  it('lets the form go only when the box is drawn and ticked', () => {
    expect(humanCheck(true, 'P1_token')).toBe('ticked');
  });

  it('says "not ticked" when the box is drawn and holds no token', () => {
    expect(humanCheck(true, '')).toBe('not-ticked');
    expect(humanCheck(true, undefined)).toBe('not-ticked');
  });

  it('says "not loaded" when the box was never drawn, whatever the token', () => {
    expect(humanCheck(false, '')).toBe('not-loaded');
    expect(humanCheck(false, 'P1_token')).toBe('not-loaded');
  });

  it('has a line of text for each state that stops the form', () => {
    expect(HUMAN_CHECK_LINES['not-ticked']).toBe('Please tick "I am human" before you send.');
    expect(HUMAN_CHECK_LINES['not-loaded']).toContain('WhatsApp or email');
  });
});

describe('the hCaptcha script', () => {
  it('comes from hCaptcha and leaves the drawing to our own script', () => {
    const url = new URL(HCAPTCHA_SCRIPT);
    expect(url.origin + url.pathname).toBe('https://js.hcaptcha.com/1/api.js');
    expect(url.searchParams.get('render')).toBe('explicit');
    expect(url.searchParams.get('recaptchacompat')).toBe('off');
    expect(url.searchParams.get('onload')).toBe(HCAPTCHA_ONLOAD);
  });

  it('uses a site key in the form of a UUID', () => {
    expect(HCAPTCHA_SITEKEY).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });
});

describe('the enquiry form', () => {
  const form = read('src/components/forms/EnquiryForm.astro');
  const inside = form.slice(form.indexOf('<form'), form.indexOf('</form>'));

  it('has the box inside the form, above the Send button', () => {
    const box = inside.indexOf('data-captcha="true"');
    expect(box).toBeGreaterThan(-1);
    expect(box).toBeLessThan(inside.indexOf('type="submit"'));
  });

  it('has a place for the line of text and a line for visitors with JavaScript off', () => {
    expect(inside).toContain('data-human-check-line');
    expect(inside).toContain('<noscript>');
  });

  it('keeps the honey trap', () => {
    expect(inside).toContain('name="botcheck"');
  });

  it('loads the script that draws the box and checks the tick', () => {
    expect(form).toContain("import '../../scripts/human-check';");
  });
});
