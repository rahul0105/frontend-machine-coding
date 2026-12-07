import React, { useState } from "react";

interface CounterProps {
  initialCount?: number;
  initialStep?: number;
}

function Counter({ initialCount = 0, initialStep = 1 }: CounterProps) {
  const [count, setCount] = useState<number>(initialCount);
  const [step, setstep] = useState<number>(initialStep);

  function decrease() {
    setCount((count) => count - step);
  }

  function increase() {
    setCount((count) => count + step);
  }

  function Reset() {
    setCount(initialCount);
    setstep(initialStep);
  }

  return (
    <section className="bg-black">
      <h2>Counter</h2>

      <h1>{count}</h1>
      <input
        type="number"
        value={step}
        onChange={(e) => setstep(Number(e.target.value))}
        min="1"
        max="10"
      />
      <button onClick={decrease} disabled={count - step < 0}>
        -
      </button>
      <button onClick={Reset}>Reset</button>
      <button onClick={increase}>+</button>
    </section>
  );
}

export default Counter;
