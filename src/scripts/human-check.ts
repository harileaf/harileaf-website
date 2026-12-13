import { HUMAN_CHECK_LINES, HUMAN_CHECK_ONLOAD, HUMAN_CHECK_SCRIPT, HUMAN_CHECK_SITEKEY, boxSize, humanCheck } from '../lib/human-check';
import { onEveryPage } from './page-load';

/**
 * Draws the "I am human" box (Cloudflare Turnstile) in every enquiry form and stops a
 * form that is sent before the check is done. See `src/lib/human-check.ts` for the why.
 *
 * Turnstile's script is loaded once, when a form first comes near the screen. The box is
 * drawn again on every visit to a form page, because the site swaps pages without a full
 * load and each swap brings a new, empty box. Turnstile puts its answer in a hidden field
 * named `cf-turnstile-response` inside the box, so it is sent with the form to Web3Forms.
 */

interface Turnstile {
  render(box: HTMLElement, options: { sitekey: string; size: 'normal' | 'compact'; callback: () => void }): string | undefined;
  getResponse(widget: string): string | undefined;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

/** Each drawn box and the id Turnstile gave it. */
const drawn = new WeakMap<HTMLElement, string>();
let script: HTMLScriptElement | undefined;

const boxes = () => [...document.querySelectorAll<HTMLElement>('[data-human-check-box]')];

/** Shows a line under the box, or clears it when there is no text. */
function say(box: HTMLElement, text = ''): void {
  const line = box.closest('form')?.querySelector<HTMLElement>('[data-human-check-line]');
  if (!line) return;
  line.textContent = text;
  line.hidden = !text;
}

function draw(): void {
  const turnstile = window.turnstile;
  if (!turnstile) return;
  for (const box of boxes()) {
    if (drawn.has(box)) continue;
    const id = turnstile.render(box, { sitekey: HUMAN_CHECK_SITEKEY, size: boxSize(box.clientWidth), callback: () => say(box) });
    if (id !== undefined) drawn.set(box, id);
  }
}

function load(): void {
  if (window.turnstile) return draw();
  // A page swap takes the tag out of the page; one that failed takes itself out. Both may be asked for again.
  if (script?.isConnected) return;
  const tag = document.createElement('script');
  tag.src = HUMAN_CHECK_SCRIPT;
  tag.async = true;
  tag.onerror = () => tag.remove();
  document.head.append(tag);
  script = tag;
}

(window as unknown as Record<string, unknown>)[HUMAN_CHECK_ONLOAD] = draw;

onEveryPage((signal) => {
  const all = boxes();
  if (!all.length) return;

  for (const box of all) {
    box.closest('form')?.addEventListener(
      'submit',
      (event) => {
        const widget = drawn.get(box);
        const state = humanCheck(widget !== undefined, widget === undefined ? undefined : window.turnstile?.getResponse(widget));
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
