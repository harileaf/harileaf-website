import { describe, expect, it } from 'vitest';
import { legacyRedirect } from '../src/lib/legacy-redirects';

const at = (path: string) => legacyRedirect(new URL(path, 'https://harileaf.org'));

describe('legacyRedirect', () => {
  it('sends store pages to haribhari.com with path and query, 301', () => {
    expect(at('/shop/')).toEqual({ status: 301, location: 'https://haribhari.com/shop/' });
    expect(at('/rice/karjat-3?x=1')).toEqual({ status: 301, location: 'https://haribhari.com/rice/karjat-3?x=1' });
    for (const p of ['/shop', '/cart', '/rice', '/spices/turmeric-powder/', '/order/HL-1/invoice', '/recipes/haldi-doodh/', '/learn',
      '/international/', '/turmeric', '/produce/kesar-mango/', '/feeds/google.xml', '/sitemap-store.xml', '/media/products/a.jpg', '/SHOP//'])
      expect(at(p)?.status, p).toBe(301);
  });

  it('keeps POST webhooks working with 308', () => {
    expect(at('/api/webhooks/razorpay')).toEqual({ status: 308, location: 'https://haribhari.com/api/webhooks/razorpay' });
    expect(at('/api/webhooks/courier/')?.status).toBe(308);
  });

  it('leaves harileaf.org pages alone', () => {
    for (const p of ['/', '/produce', '/produce/', '/technology/', '/contact', '/admin', '/api/produce', '/shopping', '/rices', '/ordering'])
      expect(at(p), p).toBeNull();
  });
});
