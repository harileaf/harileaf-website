import { expect, it } from 'vitest';
import { gaMeasurementId } from '../../src/lib/analytics';

it('gives each site its own Measurement ID', () => {
  expect(gaMeasurementId('harileaf.org', '/')).toBe('G-NGGWY37YPN');
  expect(gaMeasurementId('www.harileaf.org', '/about/')).toBe('G-NGGWY37YPN');
  expect(gaMeasurementId('haribhari.com', '/rice/karjat-3')).toBe('G-QHQM372805');
  expect(gaMeasurementId('HariBhari.com', '/')).toBe('G-QHQM372805');
});

it('adds no tag on local, preview or unknown hosts', () => {
  for (const h of ['localhost', '127.0.0.1', 'harileaf.workers.dev', 'example.com', 'haribhari.org']) expect(gaMeasurementId(h, '/')).toBeNull();
});

it('adds no tag on cart, checkout, order and review pages', () => {
  for (const p of ['/cart', '/checkout/', '/order/HL-2610-0001', '/review']) expect(gaMeasurementId('harileaf.org', p)).toBeNull();
  expect(gaMeasurementId('harileaf.org', '/shop/')).toBe('G-NGGWY37YPN');
});
