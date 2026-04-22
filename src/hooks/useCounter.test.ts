import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';
import { STORAGE_KEY, DEFAULT_COUNTER_VALUE, MIN_COUNTER_VALUE } from '../types';

describe('useCounter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('varsayılan değer ile başlar', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.counter).toBe(DEFAULT_COUNTER_VALUE);
  });

  it('değeri artırır', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.counter).toBe(1);
  });

  it('değeri azaltır', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
      result.current.increment();
    });
    act(() => {
      result.current.decrement();
    });
    expect(result.current.counter).toBe(1);
  });

  it('sıfırın altına düşmez', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.decrement();
    });
    expect(result.current.counter).toBe(MIN_COUNTER_VALUE);
  });

  it('sıfırlama işlemi yapar', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.counter).toBe(3);
    act(() => {
      result.current.reset();
    });
    expect(result.current.counter).toBe(DEFAULT_COUNTER_VALUE);
  });

  it('localStorage\'a kayıt yapar', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
      result.current.increment();
    });
    expect(localStorage.getItem(STORAGE_KEY)).toBe('2');
  });

  it('localStorage\'dan değer yükler', () => {
    localStorage.setItem(STORAGE_KEY, '5');
    const { result } = renderHook(() => useCounter());
    expect(result.current.counter).toBe(5);
  });
});
