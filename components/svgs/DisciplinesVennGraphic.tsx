import React from "react";

export function DisciplinesVennGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 660 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Four Core Disciplines Diagram"
    >
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B82025" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#1C1917" stopOpacity="0" />
        </radialGradient>
        <filter id="shadowFilter" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* Outer subtle orbital ring */}
      <circle
        cx="330"
        cy="260"
        r="210"
        stroke="#E7E5E4"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* 4 Interconnected Core Quadrant Circles */}
      {/* 1. Top Circle: Unmet Need */}
      <circle
        cx="330"
        cy="175"
        r="115"
        fill="#B82025"
        fillOpacity="0.06"
        stroke="#B82025"
        strokeWidth="2"
      />

      {/* 2. Right Circle: Accessing Innovation */}
      <circle
        cx="415"
        cy="260"
        r="115"
        fill="#44403C"
        fillOpacity="0.06"
        stroke="#44403C"
        strokeWidth="2"
      />

      {/* 3. Bottom Circle: Regulatory Realities */}
      <circle
        cx="330"
        cy="345"
        r="115"
        fill="#991B1B"
        fillOpacity="0.06"
        stroke="#991B1B"
        strokeWidth="2"
      />

      {/* 4. Left Circle: Reliable Availability */}
      <circle
        cx="245"
        cy="260"
        r="115"
        fill="#1C1917"
        fillOpacity="0.06"
        stroke="#1C1917"
        strokeWidth="2"
      />

      {/* Center Ambient Glow */}
      <circle cx="330" cy="260" r="85" fill="url(#hubGlow)" />

      {/* Central Value Hub */}
      <circle
        cx="330"
        cy="260"
        r="54"
        fill="#1C1917"
        stroke="#B82025"
        strokeWidth="3"
        filter="url(#shadowFilter)"
      />
      <circle
        cx="330"
        cy="260"
        r="48"
        fill="#1C1917"
        stroke="#EF4444"
        strokeWidth="1"
      />
      <text
        x="330"
        y="254"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        letterSpacing="1"
      >
        KAIZEN
      </text>
      <text
        x="330"
        y="272"
        textAnchor="middle"
        fill="#FCA5A5"
        fontSize="10"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        INTERSECTION
      </text>

      {/* 1. Top Badge: Understanding Unmet Need */}
      <g transform="translate(330, 36)" filter="url(#shadowFilter)">
        <rect
          x="-110"
          y="0"
          width="220"
          height="34"
          rx="17"
          fill="#FFFFFF"
          stroke="#B82025"
          strokeWidth="1.5"
        />
        <circle cx="-88" cy="17" r="5" fill="#B82025" />
        <text
          x="4"
          y="22"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="12"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          Understanding Unmet Need
        </text>
      </g>

      {/* 2. Right Badge: Accessing Innovation */}
      <g transform="translate(540, 260)" filter="url(#shadowFilter)">
        <rect
          x="-95"
          y="-17"
          width="190"
          height="34"
          rx="17"
          fill="#FFFFFF"
          stroke="#44403C"
          strokeWidth="1.5"
        />
        <circle cx="-74" cy="0" r="5" fill="#44403C" />
        <text
          x="10"
          y="5"
          textAnchor="middle"
          fill="#292524"
          fontSize="12"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          Accessing Innovation
        </text>
      </g>

      {/* 3. Bottom Badge: Regulatory & Market Realities */}
      <g transform="translate(330, 452)" filter="url(#shadowFilter)">
        <rect
          x="-120"
          y="0"
          width="240"
          height="34"
          rx="17"
          fill="#FFFFFF"
          stroke="#991B1B"
          strokeWidth="1.5"
        />
        <circle cx="-98" cy="17" r="5" fill="#991B1B" />
        <text
          x="6"
          y="22"
          textAnchor="middle"
          fill="#7F1D1D"
          fontSize="12"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          Regulatory & Market Realities
        </text>
      </g>

      {/* 4. Left Badge: Measuring Reliable Availability */}
      <g transform="translate(120, 260)" filter="url(#shadowFilter)">
        <rect
          x="-95"
          y="-17"
          width="190"
          height="34"
          rx="17"
          fill="#FFFFFF"
          stroke="#1C1917"
          strokeWidth="1.5"
        />
        <circle cx="-74" cy="0" r="5" fill="#1C1917" />
        <text
          x="10"
          y="5"
          textAnchor="middle"
          fill="#1C1917"
          fontSize="12"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          Measuring Availability
        </text>
      </g>
    </svg>
  );
}
