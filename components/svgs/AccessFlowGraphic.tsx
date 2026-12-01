import React from "react";

export function AccessFlowGraphic({ className = "" }: { className?: string }) {
  const stages = [
    { name: "Understand", sub: "Unmet Need & Setting", num: "01" },
    { name: "Assess", sub: "Evidence & Regulation", num: "02" },
    { name: "Enable", sub: "Partnership & Scope", num: "03" },
    { name: "Deliver", sub: "Supply & Training", num: "04" },
    { name: "Sustain", sub: "Uptime & Continuity", num: "05" },
    { name: "Learn", sub: "Metrics & Reporting", num: "06" },
  ];

  return (
    <svg
      viewBox="0 0 940 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="6-Stage Access Model Flowchart"
    >
      <defs>
        <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B82025" />
          <stop offset="50%" stopColor="#1C1917" />
          <stop offset="100%" stopColor="#B82025" />
        </linearGradient>
      </defs>

      {/* Main Track Line */}
      <line x1="80" y1="80" x2="860" y2="80" stroke="url(#flowGrad)" strokeWidth="3" strokeDasharray="4 4" />

      {/* 6 Stage Nodes */}
      {stages.map((s, idx) => {
        const cx = 80 + idx * 155;
        return (
          <g key={s.name}>
            {/* Outer ring */}
            <circle cx={cx} cy="80" r="28" fill="#FFFFFF" stroke="#B82025" strokeWidth="2.5" />
            {/* Inner circle */}
            <circle cx={cx} cy="80" r="20" fill="#FEF2F2" />
            {/* Number */}
            <text
              x={cx}
              y="84"
              textAnchor="middle"
              fill="#991B1B"
              fontSize="12"
              fontWeight="800"
              fontFamily="monospace"
            >
              {s.num}
            </text>

            {/* Stage Title */}
            <text
              x={cx}
              y="126"
              textAnchor="middle"
              fill="#1C1917"
              fontSize="13"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.name}
            </text>

            {/* Subtitle */}
            <text
              x={cx}
              y="142"
              textAnchor="middle"
              fill="#57534E"
              fontSize="10"
              fontFamily="sans-serif"
            >
              {s.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
