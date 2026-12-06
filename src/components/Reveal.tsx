"use client";

import { useEffect, useRef, useState } from "react";

// Fades a block in once when it scrolls into view.
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      setReady(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    io.observe(el);
    setReady(true);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${ready ? " reveal-ready" : ""}${shown ? " reveal-in" : ""} ${className}`}
      onFocusCapture={() => setShown(true)}
    >
      {children}
    </div>
  );
}
