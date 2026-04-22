export interface CounterState {
  counter: number;
}

export interface CounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export type UseCounterReturn = CounterState & CounterActions;

export const STORAGE_KEY = 'sayac-deger';

export const DEFAULT_COUNTER_VALUE = 0;
export const MIN_COUNTER_VALUE = 0;
