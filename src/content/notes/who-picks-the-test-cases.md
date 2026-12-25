---
title: "The one who writes the code should not pick the test cases"
date: 2026-12
topic: Engineering judgement
rank: 7
from: []
art: batch
summary: "When the same mind writes the code and picks the tests, both have the same blind spot. A small example, with numbers you can check."
---

Here is a small shop. These are the rules, as somebody from the business would write them:

1. Delivery costs 5.
2. Orders of 50 or more get free delivery.
3. Members get free delivery from 30.
4. Express costs 4 extra.
5. A voucher takes 10 off the order.

And here is the code:

```js
function toPay({ order, member, express, voucher }) {
  const goods = voucher ? order - 10 : order;
  const free = goods >= (member ? 30 : 50);
  return goods + (free ? 0 : 5) + (express ? 4 : 0);
}
```

It comes with five tests: a normal order, a big order, a member, an express order and a voucher. All green. It looks fine to me.

Now I let a script list every combination that can change the price: five order sizes (20, 35, 45, 55 and 70), member or not, express or not, voucher or not. That is 40. The five tests touch five of them.

My first reflex is to write 35 more tests. But that is not where the problem is. In four of the 40, the rules have two right answers. A member orders for 35 and uses a voucher. When we check for free delivery, is it an order of 35 or of 25? The member pays 30 or 25, depending on which rule goes first.

The rules do not say. The code picked one silently. The tests could not notice, because the author of the tests had made the same silent choice.

## How I use this

I ask for the list of inputs before any test. Every input needs a source: the code, the data, the ticket, or the word "guess". The guesses are the interesting ones.

Then a script lists the combinations and I hold my tests against it. I look for the ones nobody thought about, and for the ones with two answers. Those go to the product owner as a small table. It is not my decision, and it should not be the AI's either.

Last, I break the code on purpose. If no test fails, my tests are too weak.

## Why now

An AI writes the code and the tests in the same minute, from the same understanding. I noticed that its tests tend to make the code look correct, and do not really strengthen it. Asking it for more tests gives me more of the same.

## What it is not

It is not a score. The 40 depends on how I cut the order sizes, so I never say "we cover 12%". It only helps me to find holes. And a change of layout does not need any of this. One line, "nothing to combine here", is enough.
