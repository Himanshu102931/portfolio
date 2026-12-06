"use client";

import { useEffect, useState } from "react";

// The one signature touch: a small session timer, a nod to PomoFocus Clock.
// It counts time spent on the page. Remove the component from page.tsx to drop it.
export default function FocusClock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <p className="font-mono text-xs text-muted" aria-hidden="true">
      <span className="text-accent">{mm}:{ss}</span> focus session, a small nod to PomoFocus Clock
    </p>
  );
}
