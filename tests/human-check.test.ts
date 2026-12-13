/**
 * The "I am human" box on the enquiry forms. The owner chose a box on 6 December 2026 for every
 * form, because the hidden honey trap stops only simple bots; on 14 December 2026 he moved it from
 * hCaptcha to Cloudflare Turnstile, because the picture puzzles were too hard for customers.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HUMAN_CHECK_LINES, HUMAN_CHECK_ONLOAD, HUMAN_CHECK_SCRIPT, HUMAN_CHECK_SITEKEY, boxSize, humanCheck } from '../src/lib/human-check';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('the size of the box', () => {
  it('is the normal box where 300 px or more are free', () => {
    expect(boxSize(300)).toBe('normal');
    expect(boxSize(640)).toBe('normal');
  });

  it('is the small box on a narrow phone, so the page does not scroll sideways', () => {
    expect(boxSize(299)).toBe('compact');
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
    expect(HUMAN_CHECK_LINES['not-ticked']).toBe('Please wait until the box shows "Success" (or tick it if it asks), then press Send again.');
    expect(HUMAN_CHECK_LINES['not-loaded']).toContain('WhatsApp or email');
  });
});

describe('the Turnstile script', () => {
  it('comes from Cloudflare and leaves the drawing to our own script', () => {
    const url = new URL(HUMAN_CHECK_SCRIPT);
    expect(url.origin + url.pathname).toBe('https://challenges.cloudflare.com/turnstile/v0/api.js');
    expect(url.searchParams.get('render')).toBe('explicit');
    expect(url.searchParams.get('onload')).toBe(HUMAN_CHECK_ONLOAD);
  });

  it('uses the Turnstile site key of the shop, which both websites share', () => {
    expect(HUMAN_CHECK_SITEKEY).toBe('0x4AAAAAAGYNUfRd5_XIyDNa');
  });
});

describe('the enquiry form', () => {
  const form = read('src/components/forms/EnquiryForm.astro');
  const inside = form.slice(form.indexOf('<form'), form.indexOf('</form>'));

  it('has the box inside the form, above the Send button', () => {
    const box = inside.indexOf('data-human-check-box');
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
