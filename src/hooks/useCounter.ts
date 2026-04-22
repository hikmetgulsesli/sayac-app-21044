import { useState, useCallback } from 'react';
import {
  type UseCounterReturn,
  DEFAULT_COUNTER_VALUE,
  MIN_COUNTER_VALUE,
  STORAGE_KEY,
} from '../types/index';

function loadFromStorage(): number {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (typeof parsed === 'number' && !isNaN(parsed)) {
        return Math.max(parsed, MIN_COUNTER_VALUE);
      }
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_COUNTER_VALUE;
}

export function useCounter(initialValue?: number): UseCounterReturn {
  const [counter, setCounter] = useState<number>(() => {
    if (initialValue !== undefined) {
      return Math.max(initialValue, MIN_COUNTER_VALUE);
    }
    return loadFromStorage();
  });

  const increment = useCallback(() => {
    setCounter(prev => {
      const next = prev + 1;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const decrement = useCallback(() => {
    setCounter(prev => {
      const next = Math.max(prev - 1, MIN_COUNTER_VALUE);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setCounter(DEFAULT_COUNTER_VALUE);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COUNTER_VALUE));
    } catch {
      // ignore storage errors
    }
  }, []);

  return {
    counter,
    increment,
    decrement,
    reset,
  };
}
