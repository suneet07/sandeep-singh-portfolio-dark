"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const LINE_ONE = "You build it Physically,";
const LINE_TWO = "I design it Digitally.";
const FULL = `${LINE_ONE}\n${LINE_TWO}`;

export default function TypewriterLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;

    const atEnd = count === FULL.length;
    const atStart = count === 0;
    let delay = deleting ? 32 : 72;

    if (!deleting && atEnd) delay = 1800;
    if (deleting && atStart) delay = 420;

    const timer = window.setTimeout(() => {
      if (!deleting && atEnd) {
        setDeleting(true);
        return;
      }
      if (deleting && atStart) {
        setDeleting(false);
        return;
      }
      setCount((value) => value + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, deleting, reduce]);

  const shown = reduce ? FULL : FULL.slice(0, count);
  const [first, second = ""] = shown.split("\n");
  const showSecond = shown.includes("\n");

  return (
    <p className={className} aria-label={`${LINE_ONE} ${LINE_TWO}`}>
      <span aria-hidden="true" className="inline-block min-h-[2.8em]">
        {first}
        {showSecond && <br />}
        {second}
        <span className="ml-1 inline-block animate-[caret-blink_1.05s_steps(1)_infinite]">
          |
        </span>
      </span>
    </p>
  );
}
