# Frontend Interview Notes

My own answers to interview questions, written after each practice session.
Revise every Sunday. ⭐ = I got this wrong once, revise twice.

**How to add a new note**

```markdown
### Q: <question>

**Answer (say it in 30 sec):** ...
**Example:** ...
**Keywords:** ...
```

---

## JavaScript

### Q: What is a closure?

**Answer:** A closure is a function that remembers the variables from the place where it was created, even after the outer function has finished running.
**Example:** In `makeCounter()`, the inner function keeps using `count` after `makeCounter` has returned.

```js
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
```

**Keywords:** lexical environment, outer scope, scope chain

### Q: Why do two counters from `makeCounter()` have separate counts?

**Answer:** Every call to `makeCounter()` creates a new lexical environment with its own `count` variable. Each returned function remembers only its own `count`.
**Example:** `counterA()` → 1, 2 · `counterB()` → 1 (not 3)

### ⭐ Q: Why does `once(fn)` need to return an inner function?

**Answer:** To remember something between calls, you must return a function that holds on to that variable. Without the inner function, `hasRun` disappears when `once` finishes, and `fn` runs immediately instead of when the user calls it.
**Example:** "Pay ₹500" button that charges only on the first click.
**Keywords:** closure keeps state alive, guard function

### Q: Where are closures used in React?

**Answer:** Event handlers and effects inside a component are closures. They remember the state values of the render in which they were created.
**Watch out:** stale closure — inside `setInterval`/`setTimeout`, `count` can be an old value. Use the functional update `setCount(c => c + 1)`.

### Q: What is `this` in JavaScript?

**Answer:** `this` is the object a function is called on. It is not stored in the function — it is decided at call time. Simple rule: `this` = the object to the left of the dot when the function is called.
**Example:** `user.sayHi()` → `this` is `user`.
**Watch out:** plain call `fn()` → `this` is `undefined` in strict mode, the global object (`window`) in non-strict mode.
**Keywords:** call-time binding, call site

### ⭐ Q: Why does `const fn = user.sayHi; fn();` lose `this`?

**Answer:** `user.sayHi` is only a reference to the function — the object is not copied with it. `fn()` is a plain call with no object before the dot, so `this` is `undefined` (strict mode). Fix it with `bind`, or wrap it: `() => user.sayHi()`.
**Example (real bug):** `setTimeout(user.sayHi, 1000)` → `this` lost. Fix: `setTimeout(user.sayHi.bind(user), 1000)`.
**Keywords:** losing this, callback, bind

### Q: Difference between call, apply and bind?

**Answer:** All three set `this` manually.

- `call` → runs the function now, arguments one by one: `greet.call(user, "Hi", "!")`
- `apply` → runs the function now, arguments as an array: `greet.apply(user, ["Hi", "!"])`
- `bind` → does NOT run it; returns a new function with `this` fixed forever, to call later.
  **Keywords:** explicit binding, borrow a method

### ⭐ Q: How does `this` work in an arrow function?

**Answer:** Arrow functions don't have their own `this`. They take `this` from the outer (lexical) scope where they were written. An object literal `{ }` is NOT a scope, so an arrow method inside an object does not get the object as `this`.
**Example:**
const user = { name: "Rahul", sayHiArrow: () => console.log(this.name) };
user.sayHiArrow(); // undefined
**Keywords:** lexical this, object literal is not a scope

### Q: What is a Promise?

**Answer:** An object that represents a value that will be ready later. It starts as `pending`, then becomes `fulfilled` (resolve) or `rejected` (reject). It settles only once.
**Example (my own):** like a food order ticket — pending now, later delivered or cancelled.
**Keywords:** pending, fulfilled, rejected, settled, executor

### Q: How do you handle errors in promises?

**Answer:** With `.catch()` at the end of the chain — it catches a `reject` or a `throw` from any `.then()` above it. With `async/await`, use `try/catch`. `.finally()` runs in both cases (e.g. hide a loading spinner).
**Example:**
fetchData().then(process).catch(err => console.log(err)).finally(() => setLoading(false));

### Q: What is promise chaining?

**Answer:** Linking `.then()` calls so async steps run one after another. Each `.then()` returns a new promise; the value you return goes to the next `.then()`. If you return a promise, the next step waits for it. It replaces "callback hell".

### Q: What do async and await do?

**Answer:** `async` makes a function always return a promise. `await` pauses that function until a promise settles and gives back its result. `await` works only inside `async` functions. It's the same promises, just easier to read, top to bottom.
**Errors:** if the awaited promise rejects, `await` throws → catch it with `try/catch`.

### ⭐ Q: Explain the event loop.

**Answer:** JS is single-threaded — one thing runs on the call stack at a time. Async work (timers, network, events) is handled by Web APIs; their callbacks wait in queues. Order: all sync code → ALL microtasks (until the queue is empty, even new ones) → ONE macrotask → all microtasks again → repeat. Both queues are FIFO.
**Micro:** promise `.then/.catch/.finally`, code after `await`, `queueMicrotask`
**Macro:** `setTimeout`, `setInterval`, events (click), I/O
**Watch out:** code after `await` joins the micro queue at the moment `await` runs. `setTimeout(fn, 0)` means "at least 0 ms", after sync code and all microtasks. A long sync loop freezes the page — no clicks, no repaint.
**Keywords:** call stack, Web APIs, microtask queue, macrotask/task queue, FIFO, non-blocking

---

## React

### ⭐ Q: Why use `.map()` to toggle a todo instead of `todo.completed = !todo.completed`?

**Answer:** React state must not be mutated. `.map()` returns a new array, and `{ ...todo, completed: !todo.completed }` creates a new object for the changed item. React compares references, so a new reference tells it the state changed and it re-renders. Mutating keeps the same reference, so the screen may not update and old state gets corrupted.
**Keywords:** immutability, new reference, re-render

### Q: Why is `filteredTodos` not stored in `useState`?

**Answer:** It is derived state — calculated from `todos` and `filter` on every render. Storing it separately creates two sources of truth that must be updated together on every add/toggle/delete; missing one update makes them out of sync.
**Keywords:** derived state, single source of truth, out of sync

### ⭐ Q: Why not use `key={index}` in a list?

**Answer:** Index keys are not stable. When items are added, deleted, filtered or reordered, indexes shift and React reuses the wrong element — component state, input text, focus or an uncontrolled checkbox can jump to the wrong item. Use a stable unique id. Index is fine only for a list that never changes.
**Example:** New todo added at the top → old item's DOM/state is reused for the new item.
**Keywords:** stable identity, reconciliation

### Q: What happens if you remove `e.preventDefault()` from a form submit?

**Answer:** The browser does its default form submit and reloads the page. All React state in memory is lost, so the todos disappear. `preventDefault()` stops that default behaviour.

### Q: Accordion — why is open state `string | null` and not `boolean`?

**Answer:** A boolean describes only one item. Storing the id of the open item says exactly which one is open, `null` means none, and it guarantees only one can be open at a time. Each item's `isOpen` is derived: `openId === item.id`. For multiple open items, store `string[]`.

### ⭐ Q: In an accordion with single/multiple mode, what happens to open items when you switch to single mode?

**Answer:** I keep the state valid for the current mode. When the user switches to single mode, I trim the open ids in the event handler (`setOpenIds(prev => prev.slice(-1))` keeps the last opened item). Render just derives `isOpen = openIds.includes(id)`. Hiding extra items with conditions in render is wrong — the state still holds them, so they reappear later.
**Keywords:** keep state valid, fix data not display, derive UI from state, one state for both modes

### ⭐ Q: When do you use `setX(prev => ...)` instead of `setX(value)`?

**Answer:** When the new state depends on the previous state. React batches state updates, so the state variable inside a handler can be stale (an old value from that render). The functional update gets `prev`, which is always the latest value.
**Example:** Calling `setCount(count + 1)` three times in one click adds only 1. `setCount(prev => prev + 1)` three times adds 3. My Counter fix: `setCount(prev => Math.max(0, prev - step))`.
**Watch out:** also use it inside `setInterval`/`setTimeout` to avoid stale closures.
**Keywords:** batching, stale state, functional update, latest value

### Q: When do you need `aria-label`?

**Answer:** When an element has no visible text, like an icon-only button or link. Screen readers can't read an icon, so `aria-label` gives the element a name. Hide the decorative icon with `aria-hidden="true"`.
**Example:** `<a href="..." aria-label="Book an appointment on WhatsApp"><WhatsAppIcon aria-hidden="true" /></a>`
**Watch out:** if the button already has visible text, don't add `aria-label`. It overrides the visible text for screen readers.
**Keywords:** accessible name, icon-only button, screen reader

### Q: When do you extract a reusable component?

**Answer:** When the same UI pattern repeats (3+ times) and the small differences can be covered by props. Avoid over-abstraction: don't add a prop that only one place needs. Keep the one-off part outside the component.
**Example:** `SectionHeading` (`eyebrow`, `title`, `subtitle`, `light`) used in 4 sections. In Doctor.js, `doctor.role` stays outside as a `<p>` because only that section needs it.
**Keywords:** reusable component, props, over-abstraction, DRY

### ⭐ Q: When do you need `useEffect`, and when don't you?

**Answer:** Use an Effect only to sync with something OUTSIDE React: fetching data, subscriptions, timers, or browser APIs like `document.title`. If there is no external system, you usually don't need an Effect. Effects run after render, so setting state inside them causes an extra render and a flash of old data.
**Don't use an Effect to:**

1. **Calculate derived data:** compute it during render. (`filteredTodos`, `itemsLeft`, `isDecreaseDisabled`)
2. **Reset state when a prop changes:** change the component's `key`. (ClientFlow client form)
3. **Run logic after a user action:** put it in the event handler. (Accordion: trim `openIds` in `onChange`)
4. **Chain updates (effect -> setState -> another effect):** update related state together in one handler.
   **Example (ClientFlow):** I removed a `useEffect` that copied `client` props into form state. Now `useState(client?.name ?? "")` reads the initial value, and the parent changes `key` on every open, so the form always starts fresh.
   **Watch out:** if an Effect only does `setX(...)` from props or state, it's almost always a code smell.
   **Keywords:** external system, derived state, key reset, event handler, extra render

### Q: How does a `useDebounce` hook work? What if you remove the cleanup?

**Answer:** It keeps a `debouncedValue` in state. A `useEffect` starts a `setTimeout` whenever `value` changes, and the cleanup clears the previous timer. So only the last timer fires, after the user stops typing.
**Without cleanup:** every keystroke's timer fires, so the value updates for every character, just delayed. It becomes a delay, not a debounce (one API call per keystroke). Cleanup also stops the timer from firing after unmount.
**Watch out:** debounce delays the VALUE, not the RENDER. Filtering in render still runs on every keystroke. Use `useMemo([debouncedValue])` for expensive work.
**Keywords:** setTimeout, clearTimeout, cleanup, "no cleanup = no reset", useMemo

### Q: Why use a library Popover (Base UI) instead of an absolutely positioned div?

**Answer:** My hand-made `absolute` div went off-screen on mobile. A library Popover handles collision: it flips or shifts to stay inside the viewport. It also gives accessibility for free: Escape closes it, focus moves in and back, ARIA attributes, and closing on outside click.
**Keywords:** collision detection, viewport, focus management, don't reinvent

### Q: Why is `debouncedSearchQuery` (not `searchQuery`) in the `useMemo` dependencies?

**Answer:** The pipeline is clients -> search -> filter -> sort, all derived in one `useMemo([clients, debouncedSearchQuery, appliedFilters, sortBy])`. `searchQuery` changes on every keystroke, so the whole pipeline would re-run on each key. `debouncedSearchQuery` changes only after typing pauses (300ms).
**Keywords:** derived state, useMemo dependencies, debounce

### ⭐ Q: Why is `clients.filter(...).sort(...)` safe, but `clients.sort(...)` isn't?

**Answer:** `.sort()` mutates the array in place. `clients` comes from props, so sorting it directly would change data React doesn't own. `.filter()` returns a new array, so sorting that copy is safe. Without a filter, copy first: `[...clients].sort(...)`.
**Keywords:** immutability, in-place mutation, props are read-only

---

## Next.js

### ⭐ Q: Are Server Actions safe because they run on the server?

**Answer:** No. Every Server Action is a public POST endpoint that anyone can call directly. Each action must check authentication and authorization inside the action itself, and every query must be scoped to the user's workspace. Checking only in a layout or middleware is not enough.
**Example (ClientFlow):** `updateMany({ where: { id: clientId, workspaceId: workspace.id } })`. The `workspaceId` comes from `requireWorkspace()` on the server, never from the client.
**Watch out:** never accept `workspaceId`, `userId` or role as an action argument from the client.
**Keywords:** public endpoint, authorization, IDOR, multi-tenant, scope every query

---

## Deployment (ClientFlow: Vercel + Neon)

### Q: `prisma migrate dev` vs `prisma migrate deploy`?

**Answer:** `migrate dev` is for local development: it creates a new migration file from schema changes and applies it to the dev database. It can ask to reset the database if it detects drift. `migrate deploy` is for staging and production: it only applies pending migration files, never creates new ones, never resets, never prompts.
**Keywords:** migration files, drift, never reset production

### Q: Why add `"postinstall": "prisma generate"`?

**Answer:** The generated Prisma client (`/generated`) is gitignored, so Vercel's fresh copy from GitHub doesn't have it. `postinstall` runs automatically after `npm install`, so the client (with its TypeScript types) is generated before `next build`.
**Keywords:** gitignored build output, npm lifecycle script

### Q: Why use `upsert` in a seed script?

**Answer:** `upsert` updates the record if it exists, or creates it if not, in one operation. That makes the seed idempotent: running it 10 times gives the same result as once, with no unique-constraint errors. In ClientFlow I also `deleteMany` + `createMany` the demo clients, so re-running the seed resets the demo.
**Keywords:** idempotent, upsert, safe to re-run, demo reset

### Q: Why set env vars in both `.env` and Vercel?

**Answer:** `.env` is gitignored, so secrets never reach GitHub and Vercel can't read them from the repo. Each environment also needs different values: local Postgres vs Neon, and a different `AUTH_SECRET`. Same code, different config.
**Keywords:** secrets out of git, per-environment config

### ⭐ Q: Why upgrade dependencies through a PR + preview deploy?

**Answer:** `main` is the live site, and every push to it deploys to users. A branch + PR isolates the change, and Vercel gives the PR its own preview URL running on real servers with real env vars. I tested the Next.js 16.4.3 -> 16.5.1 security upgrade on the preview, then merged. If it had broken, I'd close the PR and production would be untouched.
**Keywords:** preview deployment, test before production, safe rollout

---

## Testing (Playwright)

### Q: What's the difference between an E2E test and a unit test?

**Answer:** A unit test checks one function or component in isolation, fast, with fake dependencies. An E2E test drives a real browser through the real app (UI, server, database) like a user would. ClientFlow's E2E tests register a user, create a client, and check workspace isolation.
**Keywords:** isolation vs full flow, speed vs confidence

### ⭐ Q: What does your workspace isolation test check, and why is it the most important one?

**Answer:** User A creates a client and copies its URL. User B logs in from a separate browser context and opens that URL. The test expects a 404 and that the client name never appears. It also has a positive control: User A CAN see it first, so a 404 isn't just a broken page. In a multi-tenant SaaS, leaking one customer's data to another is the worst possible bug.
**Keywords:** multi-tenancy, browser context, positive control, data leak

### Q: Why use `getByRole` / `getByLabel` locators?

**Answer:** They find elements the way users and screen readers do (by role and accessible name), not by CSS classes that change with styling. If `getByRole("button", { name: "Sign out" })` can't find it, a screen reader user probably can't either, so the tests also catch accessibility problems.
**Keywords:** user-facing locators, resilient tests, accessibility

### Q: What was the hydration race in your login test?

**Answer:** The server sends the login form as HTML, so Playwright can type before React hydrates. When React takes over, it resets the controlled inputs, so the login failed sometimes (a flaky test). I waited for `networkidle` after the redirect. A stronger fix is asserting `toHaveValue` after `fill`, which retries until the value sticks.
**Keywords:** SSR, hydration, flaky test, auto-retrying assertions

---

## Mistakes log

| Date       | Topic                  | What I got wrong                                                   | Correct idea                                                                    |
| ---------- | ---------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| 2026-12-07 | `once()`               | Didn't return an inner function                                    | Return a function to keep `hasRun` alive                                        |
| 2026-12-07 | `.map()` toggle        | Said "to traverse items"                                           | Immutability → new reference → re-render                                        |
| 2026-12-07 | `key={index}`          | Said "no problem, index is unique"                                 | Index is not stable; wrong element reused                                       |
| 2026-12-08 | `this`                 | Thought `const fn = user.sayHi; fn()` prints "Rahul"               | Copying a method loses `this`; use `bind`                                       |
| 2026-12-08 | Todo "Clear completed" | Cleared ALL todos with `setTodos([])`                              | Remove only completed: `filter(t => !t.completed)`; read requirements carefully |
| 2026-12-09 | Promises               | `failsAfter(ms)` ignored `ms` (hardcoded 1000)                     | Always use the parameter; test with different values                            |
| 2026-12-09 | Todo                   | Used `filteredTodos` to count completed                            | Derived counts must use the full list (`todos`)                                 |
| 2026-12-11 | Accordion              | Used if/else in render to hide extra open items                    | Trim state in the mode-change handler; render stays `includes(id)`              |
| 2026-12-11 | Event loop             | Thought later setTimeout runs first; called setTimeout a microtask | Macro queue is FIFO; setTimeout = macrotask                                     |
| 2026-12-11 | Event loop             | Put P before R2                                                    | Micro queue is FIFO too; await's rest is queued when the await line runs        |
| 2026-12-12 | Functional update      | Answer 7/10: didn't explain batching clearly                       | Batched updates → state in handler is stale; `prev` is always latest            |
| 2026-12-12 | WhatsApp button        | Kept both `absolute` and `fixed` classes                           | One positioning class only: `fixed`                                             |
| 2026-12-12 | ClientFlow             | Didn't push code for 40 days                                       | Commit + push at the end of every work day                                      |
