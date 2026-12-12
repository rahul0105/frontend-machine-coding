import React, { useState, type ChangeEvent } from "react";

interface CounterProps {
  initialCount?: number;
  initialStep?: number;
}

export default function Counter({
  initialCount = 0,
  initialStep = 1,
}: CounterProps) {
  const [count, setCount] = useState<number>(initialCount);
  const [step, setStep] = useState<number>(initialStep);

  const handleDecrease = () => {
    setCount((prevCount) => Math.max(0, prevCount - step));
  };

  const handleIncrease = () => {
    setCount((prevCount) => prevCount + step);
  };

  const handleReset = () => {
    setCount(initialCount);
    setStep(initialStep);
  };

  const handleStepChange = (e: ChangeEvent<HTMLInputElement>) => {
    const parsedValue = Number(e.target.value);

    // Fallback to 1 if input is cleared or invalid, and clamp between 1 and 10
    if (Number.isNaN(parsedValue) || parsedValue < 1) {
      setStep(1);
    } else if (parsedValue > 10) {
      setStep(10);
    } else {
      setStep(parsedValue);
    }
  };

  const isDecreaseDisabled = count - step < 0;

  return (
    <section className="max-w-sm mx-auto my-10 p-6 bg-zinc-950 text-white rounded-2xl shadow-xl border border-zinc-800 flex flex-col items-center gap-6">
      <h1 className="text-lg font-semibold uppercase tracking-wider text-zinc-400">
        Counter
      </h1>

      {/* Count Display */}
      <div
        aria-live="polite"
        className="text-6xl font-bold tabular-nums text-white"
      >
        {count}
      </div>

      {/* Step Input */}
      <div className="flex items-center gap-3">
        <label
          htmlFor="step-input"
          className="text-sm font-medium text-zinc-300"
        >
          Step (1–10):
        </label>
        <input
          id="step-input"
          type="number"
          value={step}
          onChange={handleStepChange}
          min={1}
          max={10}
          className="w-20 px-3 py-1.5 text-center bg-zinc-900 text-white border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-3 w-full">
        <button
          type="button"
          onClick={handleDecrease}
          disabled={isDecreaseDisabled}
          aria-label="Decrease count"
          className={`flex-1 py-2.5 text-xl font-bold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            isDecreaseDisabled
              ? "bg-zinc-900 text-zinc-600 cursor-not-allowed border border-zinc-800"
              : "bg-zinc-800 text-white hover:bg-zinc-700 cursor-pointer"
          }`}
        >
          −
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2.5 text-sm font-semibold text-zinc-300 bg-zinc-900 border border-zinc-700 rounded-lg hover:bg-zinc-800 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          Reset
        </button>

        <button
          type="button"
          onClick={handleIncrease}
          aria-label="Increase count"
          className="flex-1 py-2.5 text-xl font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
        >
          +
        </button>
      </div>
    </section>
  );
}
