"use client";

import { useState, useRef, useCallback } from "react";

export default function BinaryEgg({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const text = children;
  const [display, setDisplay] = useState(text);
  const [morphed, setMorphed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tickRef = useRef(0);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const encode = useCallback(() => {
    stop();
    tickRef.current = 0;
    setMorphed(true);
    timerRef.current = setInterval(() => {
      tickRef.current++;
      const t = Math.min(tickRef.current / 10, 1);
      setDisplay(
        [...text]
          .map((ch, i) => {
            if (ch === " ") return " ";
            const p = i / text.length;
            if (p < t - 0.15) return Math.random() > 0.5 ? "1" : "0";
            if (p < t && Math.random() < 0.6)
              return Math.random() > 0.5 ? "1" : "0";
            return ch;
          })
          .join("")
      );
      if (tickRef.current >= 10) stop();
    }, 45);
  }, [text, stop]);

  const decode = useCallback(() => {
    stop();
    tickRef.current = 0;
    timerRef.current = setInterval(() => {
      tickRef.current++;
      const t = Math.min(tickRef.current / 8, 1);
      setDisplay(
        [...text]
          .map((ch, i) => {
            if (ch === " ") return " ";
            const p = i / text.length;
            if (p < t) return ch;
            return Math.random() > 0.5 ? "1" : "0";
          })
          .join("")
      );
      if (tickRef.current >= 8) {
        setDisplay(text);
        setMorphed(false);
        stop();
      }
    }, 45);
  }, [text, stop]);

  return (
    <span
      className={`binary-egg${morphed ? " morphed" : ""}${className ? ` ${className}` : ""}`}
      onMouseEnter={encode}
      onMouseLeave={decode}
    >
      {display}
    </span>
  );
}
