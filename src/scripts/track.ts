// Visitor analytics (PostHog free tier). Events sent before PostHog loads are queued, then flushed.
import type { PostHog } from 'posthog-js';

type Props = Record<string, string | number | boolean>;
let ph: PostHog | undefined;
const queue: [string, Props?][] = [];

export function track(event: string, props?: Props) {
  if (ph) {
    ph.capture(event, props);
  } else if (queue.length < 200) {
    queue.push([event, props]);
  }
}

export async function startAnalytics(key: string, host: string, test = false) {
  const { default: posthog } = await import('posthog-js');
  posthog.init(key, {
    api_host: host,
    capture_pageview: true,
    // Page leave carries time on page and max scroll depth, which is the "time per case study" metric.
    capture_pageleave: true,
    autocapture: true,
    persistence: 'localStorage',
    person_profiles: 'always',
    // Test builds only: keep events in the page so a browser test can read them.
    ...(test && {
      opt_out_useragent_filter: true,
      before_send: (e) => {
        if (e) {
          ((window as unknown as { __events: unknown[] }).__events ??= []).push({ event: e.event, props: e.properties });
        }

        return null;
      },
    }),
  });
  ph = posthog;
  queue.splice(0).forEach(([e, p]) => posthog.capture(e, p));
}

// Named events for the links that matter, read from the href so markup needs no extra attributes.
export function trackClicks() {
  document.addEventListener(
    'click',
    (ev) => {
      const a = (ev.target as Element | null)?.closest?.('a');
      if (!a) {
        return;
      }
      const href = a.getAttribute('href') ?? '';
      const place = a.closest('nav') ? 'nav' : a.closest('.hero-actions') ? 'hero' : a.closest('footer') ? 'footer' : a.closest('.article') ? 'case_page' : a.closest('.tester') ? 'ai_tester' : 'body';
      const caseId = href.match(/\/work\/([^/]+)\/?$/)?.[1];
      if (href.startsWith('mailto:')) {
        track('email_click', { place });
      } else if (href.endsWith('.pdf') || href.endsWith('cv.html')) {
        track('cv_download', { place });
      } else if (href.includes('github.com')) {
        track('github_click', { place });
      } else if (href.includes('linkedin.com')) {
        track('linkedin_click', { place });
      } else if (a.closest('.tester') && caseId) {
        track('case_open', { case: caseId, featured: true, position: 0 });
      } else if (a.closest('.case-row') && caseId) {
        const card = a.closest('.case-row')!;
        const list = [...document.querySelectorAll('.case-row')];
        track('case_open', { case: caseId, featured: !card.closest('.more-cases'), position: list.indexOf(card) + 1 });
      } else if (href.includes('/notes/')) {
        track('note_open', { note: href.match(/\/notes\/([^/]+)\/?/)?.[1] ?? 'all', place });
      } else if (a.classList.contains('org')) {
        track('company_click', { company: a.textContent ?? '' });
      }
    },
    { capture: true },
  );
}
