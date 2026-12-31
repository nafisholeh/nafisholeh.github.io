---
title: "When an input is a web component, React stops controlling it"
date: 2026-01
topic: Engineering judgement
rank: 6
from: []
art: blocks
summary: "Type 2000 into a field with a maximum of 100. A normal input shows 100. The same input inside a web component shows 1000. Here is why, and the small fix."
---

I needed four attempts for this bug, and most of them were guesses. This is the small version that I should have built first.

The field accepts at most 100, and the code corrects everything above it.

```jsx
const clamp = (v) => (v === '' ? '' : String(Math.min(Number(v), 100)));

<input value={v} onChange={(e) => setV(clamp(e.target.value))} />

<number-field value={v} onInput={(e) => setV(clamp(e.currentTarget.value))} />
```

`number-field` is a plain web component with an `<input>` in its shadow root. I typed 2, 0, 0, 0 into both and wrote down what each one shows (React 19.3, Chromium):

| Key | `<input>` | `<number-field>` |
| --- | --- | --- |
| 2 | 2 | 2 |
| 0 | 20 | 20 |
| 0 | 100 | 100 |
| 0 | 100 | **1000** |

## What happens on the last key

On the third key the state goes from 20 to 100. It changed, so React renders and writes 100 into both fields.

On the fourth key the text is 1000 and the code corrects it to 100. But the state is already 100. Nothing changed, so React does not render. With a normal input there is a second step. After every event React puts the old value back when the text does not match the state. That step is what makes an input "controlled", and React does it for `input`, `textarea` and `select`. It does not do it for a custom element, so the inner input keeps 1000.

## The fix that sounds right

"Then force a render." I tried it, and it still shows 1000. React compares the new value with the last value it wrote, not with what is on the screen. 100 is equal to 100, so there is nothing to write.

## The fix that works

Do React's second step yourself. After each event, write the accepted value back:

```jsx
onInput={(e) => {
  const ok = clamp(e.currentTarget.value);
  if (e.currentTarget.value !== ok) e.currentTarget.value = ok;
  setV(ok);
}}
```

No timer is needed. The version I shipped back then used `setTimeout`, and people could see the wrong number for a moment.

## Two more from the same family

An input mask that you attach to the outer element never sees a key, because the typing happens inside the shadow root. Give it the inner input.

A multi-select can lose its values when the list of options changes, because the component syncs its value before it knows the new options. Giving it a React `key` made from the option values starts it clean. Use it only when the options really change, because the field loses its focus.

Before all of that I would now ask one question: does this field need to be controlled at all? If the value only matters when the person leaves the field, let the component own it and check it then.
