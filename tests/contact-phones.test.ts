/**
 * The phone numbers the company answers. The owners decided on 2 December 2026 that
 * both numbers show on the Contact page and go into the company details search engines read.
 */
import { describe, expect, it } from 'vitest';
import contact from '../src/content/contact-page.json';
import site from '../src/content/site-settings.json';

const digits = (n: string) => n.replace(/\D/g, '');

describe('contact phone numbers', () => {
  it('shows two different Indian mobile numbers on the Contact page', () => {
    const { number, number2 } = contact.contactInfo.whatsapp;
    for (const n of [number, number2]) expect(n).toMatch(/^\+91 [6-9]\d{9}$/);
    expect(digits(number)).not.toBe(digits(number2));
  });

  it('gives search engines the same two numbers as the Contact page', () => {
    const { number, number2 } = contact.contactInfo.whatsapp;
    expect(digits(site.phone)).toBe(digits(number));
    expect(digits(site.phone2)).toBe(digits(number2));
  });

  // Both numbers are on WhatsApp (owner, 3 December 2026).
  it('gives each number its own WhatsApp link', () => {
    const { number, number2, link, link2 } = contact.contactInfo.whatsapp;
    expect(link).toBe(`https://wa.me/${digits(number)}`);
    expect(link2).toBe(`https://wa.me/${digits(number2)}`);
  });
});
