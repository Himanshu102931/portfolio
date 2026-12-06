"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { MascotOutfit, MascotVariant } from "@/lib/mascot";

type MascotPose = "climb" | "wave";
type OutfitColors = { light: string; dark: string; mark: string; label: string };

const outfits: Record<MascotOutfit, OutfitColors> = {
  builder: { light: "#83a95d", dark: "#315c3c", mark: "#eaf2dc", label: "CODE" },
  data: { light: "#7189bd", dark: "#34466f", mark: "#f0d47a", label: "DATA" },
  focus: { light: "#c27a5c", dark: "#804536", mark: "#f7e4c2", label: "FOCUS" },
  community: { light: "#c6a253", dark: "#76502f", mark: "#fff1cf", label: "HC" },
  arcade: { light: "#b65b68", dark: "#693b72", mark: "#f5d166", label: "PLAY" },
  hello: { light: "#678b75", dark: "#344f41", mark: "#edf2e8", label: "HI" },
};

function Mark({ colors, y = 110 }: { colors: OutfitColors; y?: number }) {
  return (
    <text
      className="mascot-shirt-mark"
      x="70"
      y={y}
      fill={colors.mark}
      textAnchor="middle"
      fontFamily="ui-monospace, monospace"
      fontSize="7"
      fontWeight="800"
      letterSpacing="0.35"
    >
      {colors.label}
    </text>
  );
}

function Robot({ colors, shirtId }: { colors: OutfitColors; shirtId: string }) {
  return (
    <>
      <g className="mascot-legs">
        <g className="mascot-leg mascot-leg-left">
          <path d="M54 128h13v22H54z" fill={`url(#${shirtId})`} />
          <path d="M50 148h20l5 8c0 5-6 8-16 8-8 0-13-3-13-7z" fill="#c7d0cf" />
          <path d="M48 158c8 3 19 3 28-1v5c-7 6-22 6-30 0z" fill={colors.dark} />
        </g>
        <g className="mascot-leg mascot-leg-right">
          <path d="M73 128h13v22H73z" fill={`url(#${shirtId})`} />
          <path d="M70 148h19l7 8c0 5-6 8-16 8-8 0-13-3-13-7z" fill="#c7d0cf" />
          <path d="M67 158c8 3 19 3 29-1v5c-7 6-22 6-31 0z" fill={colors.dark} />
        </g>
      </g>
      <g className="mascot-arm mascot-arm-left">
        <path d="M50 82 37 94l-9 16" fill="none" stroke={colors.dark} strokeWidth="11" strokeLinecap="round" />
        <path d="M29 108l-7 4" fill="none" stroke="#c7d0cf" strokeWidth="9" strokeLinecap="round" />
        <circle cx="22" cy="112" r="4" fill={colors.mark} />
      </g>
      <g className="mascot-arm mascot-arm-right">
        <path d="M90 82l13 12 9 16" fill="none" stroke={colors.dark} strokeWidth="11" strokeLinecap="round" />
        <path d="m112 108 7 4" fill="none" stroke="#c7d0cf" strokeWidth="9" strokeLinecap="round" />
        <circle cx="120" cy="112" r="4" fill={colors.mark} />
      </g>
      <path d="M50 79q20-10 40 0l7 48q-27 12-54 0z" fill={`url(#${shirtId})`} />
      <rect x="55" y="91" width="30" height="28" rx="7" fill="#20312f" stroke={colors.mark} strokeOpacity=".65" />
      <Mark colors={colors} y={108} />
      <path d="M70 19v-8" stroke="#607a75" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="8" r="5" fill={colors.mark} stroke="#607a75" strokeWidth="2" />
      <rect x="39" y="19" width="62" height="58" rx="16" fill={`url(#${shirtId})`} stroke="#263b38" strokeWidth="3" />
      <rect x="47" y="28" width="46" height="38" rx="11" fill="#1d2b31" />
      <rect x="34" y="38" width="7" height="20" rx="3" fill={colors.mark} />
      <rect x="99" y="38" width="7" height="20" rx="3" fill={colors.mark} />
      <g className="mascot-eyes" fill="#b9f4df">
        <ellipse cx="60" cy="45" rx="4" ry="5" />
        <ellipse cx="80" cy="45" rx="4" ry="5" />
      </g>
      <path d="M62 56q8 6 16 0" fill="none" stroke="#88bea8" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="70" cy="72" r="2" fill={colors.mark} />
    </>
  );
}

function Cat({ colors, shirtId }: { colors: OutfitColors; shirtId: string }) {
  return (
    <>
      <path className="mascot-tail" d="M93 133c25 3 26-18 17-25-6-5-13 0-10 6" fill="none" stroke="#c47a48" strokeWidth="9" strokeLinecap="round" />
      <g className="mascot-legs">
        <g className="mascot-leg mascot-leg-left">
          <path d="M53 125h15v25H54z" fill="#b66d40" />
          <ellipse cx="58" cy="153" rx="10" ry="7" fill="#e8c9a7" />
        </g>
        <g className="mascot-leg mascot-leg-right">
          <path d="M73 125h15l2 25H75z" fill="#b66d40" />
          <ellipse cx="83" cy="153" rx="10" ry="7" fill="#e8c9a7" />
        </g>
      </g>
      <g className="mascot-arm mascot-arm-left">
        <path d="M49 84 36 96l-5 16" fill="none" stroke={`url(#${shirtId})`} strokeWidth="12" strokeLinecap="round" />
        <circle cx="30" cy="114" r="6" fill="#e8c9a7" />
      </g>
      <g className="mascot-arm mascot-arm-right">
        <path d="m91 84 13 12 5 16" fill="none" stroke={`url(#${shirtId})`} strokeWidth="12" strokeLinecap="round" />
        <circle cx="110" cy="114" r="6" fill="#e8c9a7" />
      </g>
      <path d="M48 79q22-10 44 0l8 49q-30 13-60 0z" fill={`url(#${shirtId})`} />
      <path d="M59 78q11 13 22 0l6 8-5 8H58l-5-8z" fill="#f3e7d4" />
      <Mark colors={colors} y={112} />
      <path d="m46 38-5-24 21 13q8-4 16 0l21-13-5 26v14c0 19-10 29-24 29S46 71 46 52z" fill="#c47a48" stroke="#8f512f" strokeWidth="2" strokeLinejoin="round" />
      <path d="m46 21 11 8-8 8zM94 21l-11 8 8 8z" fill="#f0b2a1" />
      <path d="M52 48q18-10 36 0v9q0 17-18 17T52 57z" fill="#f1ddc2" />
      <g className="mascot-eyes" fill="#302b29">
        <ellipse cx="61" cy="48" rx="2.8" ry="4" />
        <ellipse cx="79" cy="48" rx="2.8" ry="4" />
      </g>
      <path d="m67 57 3-2 3 2-3 3z" fill="#985c5a" />
      <path d="M70 60q-3 5-7 2m7-2q3 5 7 2M52 57l-10-2m10 7-10 2m46-7 10-2m-10 7 10 2" fill="none" stroke="#85513b" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M60 30q10-6 20 0" fill="none" stroke="#8f512f" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Sprout({ colors, shirtId }: { colors: OutfitColors; shirtId: string }) {
  return (
    <>
      <g className="mascot-arm mascot-arm-left">
        <path d="M52 91Q38 86 31 72" fill="none" stroke="#4d8752" strokeWidth="6" strokeLinecap="round" />
        <path d="M30 74q-13-17-1-22 13-4 17 10-3 9-16 12z" fill="#6faa62" />
      </g>
      <g className="mascot-arm mascot-arm-right">
        <path d="M88 91q14-5 21-19" fill="none" stroke="#4d8752" strokeWidth="6" strokeLinecap="round" />
        <path d="M109 73q13-17 1-22-13-4-17 10 3 9 16 12z" fill="#6faa62" />
      </g>
      <path d="M57 134q-6 12-2 20m28-20q7 12 3 20" fill="none" stroke="#7d9a59" strokeWidth="6" strokeLinecap="round" />
      <path d="M51 148q-7 7-1 12 9 3 13-4m16-3q7 7 1 12-9 3-13-4" fill="none" stroke="#68854b" strokeWidth="5" strokeLinecap="round" />
      <path d="M51 91h38l-5 45q-14 8-28 0z" fill={`url(#${shirtId})`} />
      <path d="M48 91h44v8H48z" fill={colors.mark} />
      <Mark colors={colors} y={121} />
      <path d="M68 47q-14-17 1-34 15 13 5 31 20-12 30 3-16 13-32 6-12 15-29 6 1-17 25-16z" fill="#70a76a" stroke="#456e4a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M70 49v-24" stroke="#426f49" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="70" cy="61" rx="24" ry="20" fill="#e6c27a" stroke="#bf9550" strokeWidth="2" />
      <g className="mascot-eyes" fill="#2f4032">
        <ellipse cx="62" cy="60" rx="2.5" ry="3.5" />
        <ellipse cx="78" cy="60" rx="2.5" ry="3.5" />
      </g>
      <path d="M64 69q6 5 12 0" fill="none" stroke="#876646" strokeWidth="2" strokeLinecap="round" />
      <circle cx="53" cy="67" r="3" fill="#d9957c" opacity=".8" />
      <circle cx="87" cy="67" r="3" fill="#d9957c" opacity=".8" />
    </>
  );
}

function Rocket({ colors, shirtId }: { colors: OutfitColors; shirtId: string }) {
  return (
    <>
      <g className="mascot-legs">
        <path className="mascot-leg mascot-leg-left" d="M55 143q-2 15 5 22l8-5-4-17z" fill="#f1b85c" />
        <path className="mascot-leg mascot-leg-right" d="M76 143q2 15-5 22l-8-5 4-17z" fill="#ed7450" />
      </g>
      <g className="mascot-arm mascot-arm-left">
        <path d="M49 91 33 104l-8 18 18 1 12-18z" fill={colors.dark} stroke="#482f5a" strokeWidth="2" />
      </g>
      <g className="mascot-arm mascot-arm-right">
        <path d="m91 91 16 13 8 18-18 1-12-18z" fill={colors.dark} stroke="#482f5a" strokeWidth="2" />
      </g>
      <path d="M70 15c19 15 27 37 26 65l-7 67H51l-7-67c-1-28 7-50 26-65z" fill={`url(#${shirtId})`} stroke="#4a365c" strokeWidth="3" />
      <path d="M52 106h36l-2 29H54z" fill="#fff1d2" opacity=".95" />
      <Mark colors={colors} y={124} />
      <circle cx="70" cy="70" r="19" fill="#20333d" stroke="#e9e2d2" strokeWidth="5" />
      <circle cx="70" cy="70" r="12" fill="#77b5c5" />
      <g className="mascot-eyes" fill="#183039">
        <ellipse cx="65" cy="69" rx="2.3" ry="3.5" />
        <ellipse cx="75" cy="69" rx="2.3" ry="3.5" />
      </g>
      <path d="M66 77q4 3 8 0" fill="none" stroke="#183039" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m49 120-17 13 14 8 9-16m37-5 17 13-14 8-9-16" fill="#f4d36e" stroke="#806044" strokeWidth="2" />
      <path d="M64 156q6 6 0 16-5 8 1 11 7-2 6-12 0-7-7-15zm12 0q-6 6 0 16 5 8-1 11-7-2-6-12 0-7 7-15z" fill="#f08055" />
      <circle cx="70" cy="43" r="3" fill={colors.mark} />
    </>
  );
}

export default function Mascot({
  className = "",
  outfit = "builder",
  pose = "climb",
  variant = "robot",
}: {
  className?: string;
  outfit?: MascotOutfit;
  pose?: MascotPose;
  variant?: MascotVariant;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [entered, setEntered] = useState(false);
  const gradientId = useId().replace(/:/g, "");
  const colors = outfits[outfit];

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`portfolio-mascot portfolio-mascot-${pose} portfolio-mascot-${variant} portfolio-mascot-outfit-${outfit}${entered ? " is-entered" : ""} ${className}`}
      viewBox="0 0 140 190"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${gradientId}-shirt`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={colors.light} />
          <stop offset="1" stopColor={colors.dark} />
        </linearGradient>
      </defs>
      <ellipse className="mascot-shadow" cx="70" cy="178" rx="31" ry="5" />
      <g className="mascot-body">
        {variant === "robot" && <Robot colors={colors} shirtId={`${gradientId}-shirt`} />}
        {variant === "cat" && <Cat colors={colors} shirtId={`${gradientId}-shirt`} />}
        {variant === "sprout" && <Sprout colors={colors} shirtId={`${gradientId}-shirt`} />}
        {variant === "rocket" && <Rocket colors={colors} shirtId={`${gradientId}-shirt`} />}
      </g>
    </svg>
  );
}
