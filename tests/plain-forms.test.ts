/**
 * The enquiry forms are plain. On 14 December 2026 the owner removed every check
 * (the hCaptcha "I am human" box and the hidden spam trap) to see how many enquiries
 * arrive. Bring a check back only on his word.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const at = (path: string) => new URL(`../${path}`, import.meta.url);
const read = (path: string) => readFileSync(at(path), 'utf8');

describe('the enquiry form', () => {
  const form = read('src/components/forms/EnquiryForm.astro');
  const inside = form.slice(form.indexOf('<form'), form.indexOf('</form>'));

  it('still goes straight to Web3Forms with the key, subject and return page', () => {
    expect(inside).toContain('action="https://api.web3forms.com/submit"');
    expect(inside).toContain('name="access_key"');
    expect(inside).toContain('name="subject"');
    expect(inside).toContain('name="redirect"');
  });

  it('has no captcha box and no hidden spam trap', () => {
    const code = form.slice(form.indexOf('<form'));
    expect(code).not.toMatch(/captcha|botcheck|turnstile|human-check/i);
  });
});

describe('the captcha code', () => {
  it('is gone', () => {
    expect(existsSync(at('src/lib/human-check.ts'))).toBe(false);
    expect(existsSync(at('src/scripts/human-check.ts'))).toBe(false);
  });
});

describe('the privacy page', () => {
  it('no longer names hCaptcha', () => {
    expect(read('src/content/privacy-page.json')).not.toMatch(/hcaptcha|captcha/i);
  });
});
