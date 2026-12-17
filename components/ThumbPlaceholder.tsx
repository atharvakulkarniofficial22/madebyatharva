"use client";

import { useId } from "react";

export type ThumbKind = "explainer" | "documentary" | "map" | "animation" | "short";

/**
 * Original placeholder art for project thumbnails. Map-based art is the only
 * place Map Blue is used. Replaced automatically when a real thumbnail is set.
 */
export default function ThumbPlaceholder({ kind, seed = 1 }: { kind: ThumbKind; seed?: number }) {
  const uid = useId().replace(/:/g, "");
  const r = (n: number) => {
    const x = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
    // Rounded so server and browser produce identical SVG (avoids hydration mismatch)
    return Math.round((x - Math.floor(x)) * 1000) / 1000;
  };

  if (kind === "short") {
    const bars = Array.from({ length: 22 }, (_, i) => 10 + r(i + 3) * 46);
    return (
      <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#111a2e" />
            <stop offset="1" stopColor="#0d1424" />
          </linearGradient>
        </defs>
        <rect width="360" height="640" fill={`url(#g${uid})`} />
        <rect x="20" y="22" width="320" height="3" rx="1.5" fill="#34476b" />
        <rect x="20" y="22" width={90 + r(1) * 150} height="3" rx="1.5" fill="#a9c0ff" />
        <circle cx="180" cy={240 + r(2) * 30} r="64" fill="#293854" />
        <circle cx="180" cy={240 + r(2) * 30} r="64" fill="none" stroke="#a9c0ff" strokeOpacity="0.5" />
        <rect x="150" y={324 + r(2) * 30} width="60" height="90" rx="30" fill="#293854" />
        {bars.map((h, i) => (
          <rect key={i} x={30 + i * 14} y={470 - h / 2} width="6" height={h} rx="3" fill={i % 7 === 3 ? "#a9c0ff" : "#34476b"} />
        ))}
        <rect x="40" y="520" width="220" height="20" rx="6" fill="#f4f7ff" opacity="0.92" />
        <rect x="40" y="550" width="150" height="20" rx="6" fill="#a9c0ff" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="326" cy={380 + i * 48} r="14" fill="#293854" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`v${uid}`} cx="50%" cy="46%" r="70%">
          <stop offset="0" stopColor="#2a2a31" />
          <stop offset="1" stopColor="#0f0f12" />
        </radialGradient>
      </defs>

      {kind === "explainer" && (
        <>
          <rect width="640" height="360" fill="#0d1424" />
          <rect x="40" y="48" width={300 + r(1) * 140} height="24" rx="4" fill="#f4f7ff" opacity="0.92" />
          <rect x="40" y="84" width={200 + r(2) * 180} height="24" rx="4" fill="#f4f7ff" opacity="0.5" />
          <rect x="40" y="128" width="64" height="6" rx="3" fill="#a9c0ff" />
          <line x1="360" y1="310" x2="610" y2="310" stroke="#34476b" />
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 50 + r(i + 5) * 150;
            return <rect key={i} x={372 + i * 48} y={310 - h} width="30" height={h} rx="3" fill={i === 3 ? "#a9c0ff" : "#34476b"} />;
          })}
          <rect x="40" y="250" width="120" height="60" rx="6" fill="#293854" />
          <circle cx="76" cy="280" r="12" fill="#34476b" />
          <rect x="96" y="272" width="50" height="6" rx="3" fill="#a1adc3" opacity="0.7" />
          <rect x="96" y="286" width="34" height="6" rx="3" fill="#a1adc3" opacity="0.4" />
        </>
      )}

      {kind === "documentary" && (
        <>
          <rect width="640" height="360" fill={`url(#v${uid})`} />
          <circle cx={200 + r(1) * 240} cy={150 + r(2) * 20} r={34 + r(3) * 14} fill="#a9c0ff" opacity="0.55" />
          <path
            d={`M0 270 Q 120 ${220 + r(4) * 30} 240 260 T 460 250 T 640 ${240 + r(5) * 30} V360 H0 Z`}
            fill="#080d19"
            opacity="0.9"
          />
          <path d={`M0 300 Q 160 ${270 + r(6) * 20} 320 296 T 640 290 V360 H0 Z`} fill="#0d1424" />
          <rect width="640" height="34" fill="#000" />
          <rect y="326" width="640" height="34" fill="#000" />
          <rect x="40" y="290" width="140" height="8" rx="4" fill="#f4f7ff" opacity="0.8" />
        </>
      )}

      {kind === "map" && (
        <>
          <rect width="640" height="360" fill="#0f1220" />
          <g fill="none" stroke="#5b8cff" strokeWidth="1" opacity="0.55">
            <ellipse cx="320" cy="180" rx="290" ry="140" />
            <ellipse cx="320" cy="180" rx="200" ry="140" />
            <ellipse cx="320" cy="180" rx="95" ry="140" />
            <path d="M30 180H610M320 40V320" />
            <path d="M60 105Q320 60 580 105M60 255Q320 300 580 255" />
          </g>
          <path
            d={`M${90 + r(1) * 60} ${240 - r(2) * 30} Q ${220 + r(3) * 60} ${80 + r(4) * 40} 340 ${170 + r(5) * 30} T ${520 + r(6) * 40} ${100 + r(7) * 30}`}
            fill="none"
            stroke="#a9c0ff"
            strokeWidth="3"
            strokeDasharray="8 7"
          />
          <circle cx={90 + r(1) * 60} cy={240 - r(2) * 30} r="7" fill="#a9c0ff" />
          <circle cx={520 + r(6) * 40} cy={100 + r(7) * 30} r="7" fill="#a9c0ff" />
          <circle cx={520 + r(6) * 40} cy={100 + r(7) * 30} r="18" fill="none" stroke="#a9c0ff" opacity="0.5" />
        </>
      )}

      {kind === "animation" && (
        <>
          <rect width="640" height="360" fill="#0d1424" />
          <circle cx={150 + r(1) * 60} cy={160 + r(2) * 30} r="62" fill="#a9c0ff" />
          <rect x={300 + r(3) * 40} y={90 + r(4) * 30} width="120" height="120" rx="14" fill="none" stroke="#f4f7ff" strokeWidth="2" transform={`rotate(${-12 + r(5) * 24} 360 150)`} />
          <path d={`M${470 + r(6) * 30} 230 L${530 + r(6) * 30} 120 L${590 + r(6) * 20} 230 Z`} fill="#34476b" />
          <path
            d={`M30 ${290 + r(7) * 10} C 120 ${230 + r(8) * 20}, 200 ${340}, 290 ${290} S 460 ${240}, 610 ${300}`}
            fill="none"
            stroke="#f4f7ff"
            strokeOpacity="0.7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={60 + i * 18} cy="60" r="5" fill={i === 0 ? "#a9c0ff" : "#34476b"} />
          ))}
        </>
      )}
    </svg>
  );
}
