---
title: "A dropdown does not need a delay, it needs a cancel"
date: 2026-12
topic: Engineering judgement
rank: 5
from: []
art: speed
summary: "Every choice starts a slow search. The reflex is to add a small delay. The real bug is the old answer that arrives last."
---

Take a page with a dropdown. Pick a shop, and the list below shows its orders. The search is slow.

The usual advice is a delay, a "debounce": wait 300 milliseconds before you search, so that fast changes do not start ten searches. That makes sense for a text field. It makes less sense for a dropdown. The dropdown closes after each choice, so nobody can fire changes faster than they can open and click it again. The delay only punishes a person who knows what they want.

The bug that I look for is another one. Somebody picks North, and that search is slow. They change to South, and that one is quick. The list shows South. Then the answer for North finally arrives, and the list shows the orders of North under the title South.

I built a small copy to be sure. North takes 900 ms, South takes 200 ms, and the person changes the choice after 400 ms:

| | What the list shows in the end |
| --- | --- |
| Nothing added | orders of North, **wrong** |
| Delay of 300 ms | orders of North, **wrong**, and 300 ms later |
| Old search cancelled | orders of South |

The fix is a few lines with an `AbortController`:

```js
let current;

async function pick(shop) {
  current?.abort();
  current = new AbortController();
  const { signal } = current;

  try {
    const orders = await search(shop, { signal });
    if (!signal.aborted) show(orders);
  } catch (error) {
    if (error.name !== 'AbortError') throw error;
  }
}
```

If your data library cannot cancel a request, at least remember which choice is the latest and ignore every other answer. The list must match the title.
