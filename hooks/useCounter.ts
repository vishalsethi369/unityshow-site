"use client";

import { useState, useCallback, useEffect } from "react";

const INITIAL = 18642;

// Module-level so all consumers share the same count
let sharedCount = INITIAL;
const listeners = new Set<(n: number) => void>();

function subscribe(fn: (n: number) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function broadcast() {
  listeners.forEach((fn) => fn(sharedCount));
}

export function useCounter() {
  const [count, setCount] = useState(sharedCount);

  useEffect(() => {
    const unsub = subscribe(setCount);
    // Slow organic tick
    const id = setInterval(() => {
      if (Math.random() < 0.3) {
        sharedCount += 1;
        broadcast();
      }
    }, 9000);
    return () => { unsub(); clearInterval(id); };
  }, []);

  const increment = useCallback((n = 1) => {
    sharedCount += n;
    broadcast();
  }, []);

  return { count, increment };
}
