import CounterButton from './CounterButton';
import { useCounter } from '../hooks/useCounter';
import { MIN_COUNTER_VALUE } from '../types/index';

export function Counter() {
  const { counter, increment, decrement, reset } = useCounter();

  return (
    <div className="flex flex-col items-center gap-10">
      {/* Counter Display */}
      <div className="flex flex-col items-center">
        <span
          className="text-9xl font-bold text-[#00288e] tabular-nums select-all leading-none"
          aria-live="polite"
          aria-atomic="true"
        >
          {counter}
        </span>
        <span className="mt-4 text-sm font-medium text-[#757684] uppercase tracking-widest">
          Mevcut Değer
        </span>
      </div>

      {/* Counter Controls */}
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <CounterButton
            variant="decrement"
            onClick={decrement}
            disabled={counter <= MIN_COUNTER_VALUE}
          />
          <CounterButton variant="increment" onClick={increment} />
        </div>
        <CounterButton variant="reset" onClick={reset} disabled={counter === 0} />
      </div>
    </div>
  );
}
