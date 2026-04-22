import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEY, DEFAULT_COUNTER_VALUE, MIN_COUNTER_VALUE } from '../types';

function getStoredValue(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return DEFAULT_COUNTER_VALUE;
    }
    const parsed = parseInt(stored, 10);
    if (isNaN(parsed)) {
      return DEFAULT_COUNTER_VALUE;
    }
    return parsed;
  } catch {
    console.warn('localStorage erişim hatası, varsayılan değer kullanılıyor.');
    return DEFAULT_COUNTER_VALUE;
  }
}

function setStoredValue(value: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, value.toString());
  } catch {
    console.warn('localStorage kaydetme hatası.');
  }
}

export function useCounter() {
  const [counter, setCounter] = useState<number>(getStoredValue);

  useEffect(() => {
    setStoredValue(counter);
  }, [counter]);

  const increment = useCallback(() => {
    setCounter(prev => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCounter(prev => Math.max(prev - 1, MIN_COUNTER_VALUE));
  }, []);

  const reset = useCallback(() => {
    setCounter(DEFAULT_COUNTER_VALUE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      console.warn('localStorage silme hatası.');
    }
  }, []);

  return {
    counter,
    increment,
    decrement,
    reset,
  };
}
