// A toy shop that really works, and a tester that uses it like a customer: it clicks, types, reads the result and keeps a
// picture of every check. Visitors hide a bug in the shop and watch it being found. The tester only sees what is on the
// screen, it is never told which bug was hidden.
import { track } from './track';

type Part = 'more' | 'code' | 'use' | 'total' | 'order';
type Finding = { part: Part; wrong: string };

const PRICE = 3;
const CODE = 'LATTE';
const STOPPED = Symbol('a newer run took over');
const PEN = '<svg viewBox="0 0 100 50" preserveAspectRatio="none"><path pathLength="1" d="M14 15C28 3 66 1 85 11c14 8 13 25-4 32-20 8-57 7-71-4C-2 29 4 14 26 8"/></svg>';

/** The shop. A bug changes how it works, nothing else knows about it. */
function openShop(card: HTMLElement, part: (name: Part) => HTMLElement) {
  let bug = '';
  let count = 1;
  let off = 0;
  let sent = false;
  const show = () => {
    card.querySelector('[data-count]')!.textContent = String(count);
    part('total').textContent = `$${PRICE * (bug === 'total' ? 1 : count) - off}`;
    part('order').textContent = sent ? 'Order received' : 'Order';
    part('order').classList.toggle('is-sent', sent);
  };
  card.addEventListener('click', (ev) => {
    const name = (ev.target as HTMLElement).dataset.part;
    if (name === 'more') {
      count += 1;
    } else if (name === 'use' && part('code').textContent === CODE && (off === 0 || bug === 'twice')) {
      off += 1;
    } else if (name === 'order' && bug !== 'button') {
      sent = true;
    }
    show();
  });

  return (hidden: string) => {
    bug = hidden;
    count = 1;
    off = 0;
    sent = false;
    part('code').textContent = '';
    show();
  };
}

export function mountTester(root: HTMLElement) {
  const find = (s: string) => root.querySelector<HTMLElement>(s)!;
  const shop = find('.shop');
  const card = find('.shop-card');
  const hand = find('.tester-hand');
  const result = find('.tester-result');
  const rows = [...root.querySelectorAll<HTMLElement>('.checks li')];
  const chips = [...root.querySelectorAll<HTMLButtonElement>('.bugs button')];
  const part = (name: Part) => card.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const reopen = openShop(card, part);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let latest = 0;

  const circle = (el: HTMLElement, onto: HTMLElement) => {
    const pen = document.createElement('span');
    pen.className = 'pen';
    pen.innerHTML = PEN;
    pen.style.cssText = `left:${el.offsetLeft - 13}px;top:${el.offsetTop - 8}px;width:${el.offsetWidth + 26}px;height:${el.offsetHeight + 16}px`;
    onto.append(pen);
  };

  /** Cut the part of the screen that proves the result and pin it to the list. */
  const keepPicture = (row: HTMLElement, about: Part, wrong: boolean) => {
    const shot = row.querySelector<HTMLElement>('.shot')!;
    const copy = card.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('.pen').forEach((p) => p.remove());
    if (wrong) {
      circle(part(about), copy);
      circle(part(about), card);
    }
    const scale = shot.clientWidth / card.offsetWidth;
    const seen = shot.clientHeight / scale;
    const top = Math.max(0, Math.min(part(about).offsetTop + part(about).offsetHeight / 2 - seen / 2, card.offsetHeight - seen));
    copy.style.cssText = `position:absolute;left:0;top:0;width:${card.offsetWidth}px;transform-origin:0 0;transform:scale(${scale}) translateY(${-top}px)`;
    shot.replaceChildren(copy);
    if (!calm.matches) {
      const from = card.getBoundingClientRect();
      const to = shot.getBoundingClientRect();
      shot.animate(
        [{ transform: `translate(${from.left - to.left}px, ${from.top + top - to.top}px) scale(${1 / scale})`, zIndex: 3 }, { transform: 'none', zIndex: 3 }],
        { duration: 460, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' },
      );
      card.animate([{ filter: 'brightness(1.18)' }, { filter: 'none' }], 260);
    }
  };

  async function test(hidden: string) {
    const run = ++latest;
    const pause = async (ms: number) => {
      await new Promise((done) => setTimeout(done, calm.matches ? 0 : ms));
      if (run !== latest) {
        throw STOPPED;
      }
    };
    const moveTo = async (el: HTMLElement) => {
      const x = el.offsetLeft + card.offsetLeft + el.offsetWidth * 0.58;
      const y = el.offsetTop + card.offsetTop + el.offsetHeight * 0.6;
      hand.classList.toggle('is-left', x > shop.clientWidth - 92);
      hand.style.transform = `translate(${x}px, ${y}px)`;
      await pause(430);
    };
    const press = async (name: Part) => {
      await moveTo(part(name));
      part(name).classList.add('is-down');
      await pause(120);
      part(name).classList.remove('is-down');
      part(name).click();
      await pause(260);
    };
    const type = async (text: string) => {
      await press('code');
      for (const letter of text) {
        part('code').textContent += letter;
        await pause(75);
      }
    };
    const total = () => Number(part('total').textContent!.slice(1));
    const expect = (want: number): Finding | undefined => (total() === want ? undefined : { part: 'total', wrong: `$${total()} instead of $${want}` });
    const checks: [Part, () => Promise<Finding | undefined>][] = [
      ['total', async () => {
        await press('more');

        return expect(6);
      }],
      ['total', async () => {
        const before = total();
        await type(CODE);
        await press('use');

        return expect(before - 1);
      }],
      ['total', async () => {
        const before = total();
        await press('use');

        return expect(before);
      }],
      ['order', async () => {
        await press('order');

        return part('order').textContent === 'Order received' ? undefined : { part: 'order', wrong: 'Nothing happens' };
      }],
    ];

    reopen(hidden);
    card.querySelectorAll('.pen').forEach((p) => p.remove());
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.value === hidden)));
    rows.forEach((row) => {
      row.dataset.state = '';
      row.querySelector('.shot')!.replaceChildren();
      row.querySelector('.wrong')!.textContent = '';
    });
    result.textContent = 'Testing the shop';
    root.classList.add('is-testing');
    let bugs = 0;
    for (const [i, [about, check]] of checks.entries()) {
      rows[i].dataset.state = 'now';
      const finding = await check();
      keepPicture(rows[i], finding?.part ?? about, Boolean(finding));
      await pause(finding ? 900 : 380);
      rows[i].dataset.state = finding ? 'bug' : 'ok';
      rows[i].querySelector('.wrong')!.textContent = finding?.wrong ?? '';
      bugs += finding ? 1 : 0;
      await pause(finding ? 500 : 120);
    }
    result.textContent = bugs > 0 ? 'Bug found, with a screenshot as proof' : 'All four checks passed';
    root.classList.remove('is-testing');
  }

  const start = (hidden: string) =>
    test(hidden).catch((e: unknown) => {
      if (e !== STOPPED) {
        throw e;
      }
    });
  chips.forEach((c) =>
    c.addEventListener('click', () => {
      track('tester_run', { bug: c.value || 'none' });
      start(c.value);
    }),
  );

  // It plays once by itself, as soon as most of it is on the screen, or most of the screen is filled by it.
  const seen = new IntersectionObserver(
    ([e]) => {
      if (e.intersectionRatio >= 0.8 || e.intersectionRect.height >= innerHeight * 0.7) {
        seen.disconnect();
        if (latest === 0) {
          start('twice');
        }
      }
    },
    { threshold: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8] },
  );
  seen.observe(find('.tester-print'));
}
