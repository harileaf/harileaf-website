import { HCAPTCHA_ONLOAD, HCAPTCHA_SCRIPT, HCAPTCHA_SITEKEY, HUMAN_CHECK_LINES, boxSize, humanCheck } from '../lib/human-check';
import { onEveryPage } from './page-load';

/**
 * Draws the "I am human" box (hCaptcha) in every enquiry form and stops a form
 * that is sent without the tick. See `src/lib/human-check.ts` for the why.
 *
 * hCaptcha's script is loaded once, when a form first comes near the screen. The
 * box is drawn again on every visit to a form page, because the site swaps pages
 * without a full load and each swap brings a new, empty box.
 */

interface HCaptcha {
  render(box: HTMLElement, options: { sitekey: string; size: 'normal' | 'compact'; callback: () => void }): string;
  getResponse(widget: string): string;
}

declare global {
  interface Window {
    hcaptcha?: HCaptcha;
  }
}

/** Each drawn box and the number hCaptcha gave it. */
const drawn = new WeakMap<HTMLElement, string>();
let script: HTMLScriptElement | undefined;

const boxes = () => [...document.querySelectorAll<HTMLElement>('[data-captcha="true"]')];

/** Shows a line under the box, or clears it when there is no text. */
function say(box: HTMLElement, text = ''): void {
  const line = box.closest('form')?.querySelector<HTMLElement>('[data-human-check-line]');
  if (!line) return;
  line.textContent = text;
  line.hidden = !text;
}

function draw(): void {
  const hcaptcha = window.hcaptcha;
  if (!hcaptcha) return;
  for (const box of boxes()) {
    if (drawn.has(box)) continue;
    drawn.set(box, hcaptcha.render(box, { sitekey: HCAPTCHA_SITEKEY, size: boxSize(box.clientWidth), callback: () => say(box) }));
  }
}

function load(): void {
  if (window.hcaptcha) return draw();
  // A page swap takes the tag out of the page; one that failed takes itself out. Both may be asked for again.
  if (script?.isConnected) return;
  const tag = document.createElement('script');
  tag.src = HCAPTCHA_SCRIPT;
  tag.async = true;
  tag.onerror = () => tag.remove();
  document.head.append(tag);
  script = tag;
}

(window as unknown as Record<string, unknown>)[HCAPTCHA_ONLOAD] = draw;

onEveryPage((signal) => {
  const all = boxes();
  if (!all.length) return;

  for (const box of all) {
    box.closest('form')?.addEventListener(
      'submit',
      (event) => {
        const widget = drawn.get(box);
        const state = humanCheck(widget !== undefined, widget === undefined ? undefined : window.hcaptcha?.getResponse(widget));
        if (state === 'ticked') return;
        event.preventDefault();
        say(box, HUMAN_CHECK_LINES[state]);
        if (state === 'not-loaded') load();
      },
      { signal },
    );
  }

  if (!('IntersectionObserver' in window)) return load();
  const watcher = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watcher.disconnect();
      load();
    },
    { rootMargin: '600px' },
  );
  for (const box of all) watcher.observe(box);
  signal.addEventListener('abort', () => watcher.disconnect());
});
