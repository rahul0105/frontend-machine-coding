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

---

## Mistakes log

| Date       | Topic                  | What I got wrong                                     | Correct idea                                                                    |
| ---------- | ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| 2026-12-07 | `once()`               | Didn't return an inner function                      | Return a function to keep `hasRun` alive                                        |
| 2026-12-07 | `.map()` toggle        | Said "to traverse items"                             | Immutability → new reference → re-render                                        |
| 2026-12-07 | `key={index}`          | Said "no problem, index is unique"                   | Index is not stable; wrong element reused                                       |
| 2026-12-08 | `this`                 | Thought `const fn = user.sayHi; fn()` prints "Rahul" | Copying a method loses `this`; use `bind`                                       |
| 2026-12-08 | Todo "Clear completed" | Cleared ALL todos with `setTodos([])`                | Remove only completed: `filter(t => !t.completed)`; read requirements carefully |
