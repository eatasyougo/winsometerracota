import type { ReactNode } from "react";
import type { PlateName } from "@/lib/types";

function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-12" cy="2" rx="7" ry="13" transform="rotate(-32)" fill="#a24b34" />
      <ellipse cx="12" cy="2" rx="7" ry="13" transform="rotate(32)" fill="#a24b34" />
      <ellipse cx="0" cy="4" rx="7" ry="15" fill="#7a3424" />
      <ellipse cx="0" cy="-1" rx="5" ry="11" fill="#e39a62" />
      <circle cx="0" cy="1" r="3.2" fill="#c6a15a" />
    </g>
  );
}

function Bead({ cx, cy, r = 5 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#c6a15a" />
      <circle cx={cx - 1.2} cy={cy - 1.2} r={r * 0.35} fill="#f3e2b8" />
    </g>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <rect width="400" height="500" fill="#f6f0e6" />
      <circle cx="200" cy="230" r="150" fill="#efe4d4" />
      <ellipse cx="200" cy="400" rx="86" ry="14" fill="#e4d0bb" />
      {children}
    </>
  );
}

export function Plate({ name }: { name: PlateName }) {
  return (
    <svg viewBox="20 90 360 370" role="img" aria-hidden="true" className="plate">
      <Frame>
        {name === "lotus" && (
          <g>
            <path d="M78 168 Q200 128 322 168" fill="none" stroke="#2a211c" strokeWidth="2.5" />
            {[110, 150, 250, 290].map((x) => (
              <Bead key={x} cx={x} cy={156 - Math.abs(x - 200) * 0.12} r={4.5} />
            ))}
            <path d="M120 168 V214" stroke="#8c6a32" strokeWidth="1.6" />
            <path d="M200 150 V188" stroke="#8c6a32" strokeWidth="1.6" />
            <path d="M280 168 V214" stroke="#8c6a32" strokeWidth="1.6" />
            <Lotus x={120} y={250} s={1.45} />
            <Lotus x={200} y={228} s={1.7} />
            <Lotus x={280} y={250} s={1.45} />
            <Bead cx={200} cy={300} r={6} />
          </g>
        )}
        {name === "crescent" && (
          <g transform="translate(200 125) scale(1.35)">
            <path d="M0 0 V22" stroke="#8c6a32" strokeWidth="2" />
            <circle cx="0" cy="0" r="4.5" fill="#c6a15a" />
            <path d="M-40 46 A42 36 0 0 1 40 46 L30 58 A30 18 0 0 0 -30 58 Z" fill="#1f7a56" />
            <ellipse cx="0" cy="92" rx="36" ry="32" fill="#1c1a19" />
            <rect x="-36" y="84" width="72" height="8" rx="2" fill="#9d2438" />
            <circle cx="-14" cy="104" r="2.2" fill="#c6a15a" />
            <circle cx="0" cy="108" r="2.2" fill="#c6a15a" />
            <circle cx="14" cy="104" r="2.2" fill="#c6a15a" />
            <path d="M-16 122 V138" stroke="#8c6a32" strokeWidth="1.5" />
            <path d="M0 124 V146" stroke="#8c6a32" strokeWidth="1.5" />
            <path d="M16 122 V138" stroke="#8c6a32" strokeWidth="1.5" />
            <Bead cx={-16} cy={146} r={5} />
            <Bead cx={0} cy={154} r={5} />
            <Bead cx={16} cy={146} r={5} />
          </g>
        )}
        {name === "royal" && (
          <g>
            <path d="M70 150 Q200 118 330 150" fill="none" stroke="#241612" strokeWidth="3" />
            {[100, 145, 255, 300].map((x) => (
              <Bead key={x} cx={x} cy={142} r={5} />
            ))}
            <path d="M200 150 V196" stroke="#8c6a32" strokeWidth="2" />
            <circle cx="200" cy="214" r="18" fill="#c6a15a" />
            <circle cx="200" cy="214" r="11" fill="#1d4e89" />
            <path d="M150 230 Q200 268 250 230" fill="none" stroke="#241612" strokeWidth="2.5" />
            <Bead cx={168} cy={252} r={5} />
            <Bead cx={232} cy={252} r={5} />
            <path d="M200 214 V300" stroke="#8c6a32" strokeWidth="1.6" />
            <circle cx="200" cy="312" r="8" fill="#9d2438" />
            <Bead cx={160} cy={300} r={4} />
            <Bead cx={240} cy={300} r={4} />
          </g>
        )}
        {name === "leaf" && (
          <g>
            <path d="M70 170 Q140 210 200 188 Q260 166 330 190" fill="none" stroke="#1c1a19" strokeWidth="8" strokeLinecap="round" />
            <path d="M78 176 Q40 230 70 280" fill="none" stroke="#1c1a19" strokeWidth="7" strokeLinecap="round" />
            <path d="M322 196 Q360 250 328 300" fill="none" stroke="#1c1a19" strokeWidth="7" strokeLinecap="round" />
            {[150, 250].map((x) => (
              <g key={x} transform={`translate(${x} 300)`}>
                <ellipse cx="0" cy="0" rx="28" ry="36" fill="#241612" />
                <path d="M0 -22 C8 -4 8 16 0 28 C-8 16 -8 -4 0 -22" fill="none" stroke="#5c463c" strokeWidth="1.4" />
                <path d="M-10 -6 Q0 8 12 2" fill="none" stroke="#5c463c" strokeWidth="1.2" />
                <path d="M-12 6 Q0 18 10 8" fill="none" stroke="#5c463c" strokeWidth="1.2" />
              </g>
            ))}
          </g>
        )}
        {name === "ruby" && (
          <g transform="translate(200 130) scale(1.55)">
            <path d="M0 0 V22" stroke="#8c6a32" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#c6a15a" />
            <path d="M-32 40 h64 l-10 62 h-44z" fill="#8c6a32" />
            <path d="M-22 52 h44 l-6 36 h-32z" fill="#c6a15a" />
            <Bead cx={-18} cy={118} r={5} />
            <Bead cx={0} cy={126} r={5} />
            <Bead cx={18} cy={118} r={5} />
            <path d="M0 140 l12 18 l-24 0z" fill="#9d2438" />
          </g>
        )}
        {name === "temple" && (
          <g>
            <path d="M80 140 Q200 180 320 140" fill="none" stroke="#8c6a32" strokeWidth="3" />
            {Array.from({ length: 9 }).map((_, i) => (
              <Bead key={i} cx={90 + i * 28} cy={146 + (i % 2) * 6} r={5} />
            ))}
            <circle cx="200" cy="230" r="42" fill="#c6a15a" />
            <circle cx="200" cy="230" r="30" fill="#f3e2b8" />
            <path d="M200 208 q14 16 0 36 q-14 -20 0 -36" fill="#3f5344" />
            <circle cx="200" cy="214" r="3" fill="#c6a15a" />
            <Bead cx={150} cy={250} r={8} />
            <Bead cx={250} cy={250} r={8} />
            <path d="M160 290 Q200 330 240 290" fill="none" stroke="#8c6a32" strokeWidth="2" />
          </g>
        )}
      </Frame>
    </svg>
  );
}
