import { useState, useEffect, useCallback } from 'react';
import { CounterButton } from './CounterButton';
import { PlusIcon, MinusIcon, ResetIcon } from './Icons';
import { useCounter } from '../hooks/useCounter';
import { MIN_COUNTER_VALUE } from '../types';

export function Counter() {
  const { counter, increment, decrement, reset } = useCounter();
  const [isAnimating, setIsAnimating] = useState(false);
  const [prevCounter, setPrevCounter] = useState(counter);

  useEffect(() => {
    if (counter !== prevCounter) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 200);
      setPrevCounter(counter);
      return () => clearTimeout(timer);
    }
  }, [counter, prevCounter]);

  const handleIncrement = useCallback(() => {
    increment();
  }, [increment]);

  const handleDecrement = useCallback(() => {
    if (counter > MIN_COUNTER_VALUE) {
      decrement();
    }
  }, [counter, decrement]);

  const handleReset = useCallback(() => {
    reset();
  }, [reset]);

  const isDecrementDisabled = counter <= MIN_COUNTER_VALUE;

  return (
    <div className="flex flex-col items-center gap-8 p-6">
      {/* Sayaç değeri */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`
          text-counter-mobile md:text-counter
          text-primary-800 font-bold
          transition-transform duration-200
          ${isAnimating ? 'scale-110' : 'scale-100'}
        `}
      >
        {counter}
      </div>

      {/* Butonlar */}
      <div className="flex flex-row items-center justify-center gap-4">
        <CounterButton
          onClick={handleDecrement}
          disabled={isDecrementDisabled}
          ariaLabel="Azalt"
          variant="secondary"
        >
          <MinusIcon className="w-5 h-5 mr-1" aria-hidden="true" />
          <span>Azalt</span>
        </CounterButton>

        <CounterButton
          onClick={handleIncrement}
          ariaLabel="Arttır"
          variant="primary"
        >
          <PlusIcon className="w-5 h-5 mr-1" aria-hidden="true" />
          <span>Arttır</span>
        </CounterButton>

        <CounterButton
          onClick={handleReset}
          ariaLabel="Sıfırla"
          variant="secondary"
        >
          <ResetIcon className="w-5 h-5 mr-1" aria-hidden="true" />
          <span>Sıfırla</span>
        </CounterButton>
      </div>
    </div>
  );
}
