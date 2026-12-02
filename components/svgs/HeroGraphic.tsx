import React from "react";

export function HeroGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Bridging Innovation and Access Diagram"
    >
      <defs>
        <linearGradient id="heroCrimsonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#991B1B" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#292524" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1C1917" stopOpacity="0.98" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background connecting grid lines */}
      <path
        d="M 50 190 Q 200 80 300 190 T 550 190"
        stroke="url(#heroCrimsonGrad)"
        strokeWidth="3"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      <path
        d="M 50 190 Q 200 300 300 190 T 550 190"
        stroke="#DC2626"
        strokeWidth="1.5"
        opacity="0.35"
      />

      {/* Global Innovation Node (Left) */}
      <g transform="translate(40, 110)">
        <rect
          width="170"
          height="160"
          rx="16"
          fill="url(#cardGrad)"
          stroke="#44403C"
          strokeWidth="1.5"
        />
        <circle cx="85" cy="45" r="24" fill="#DC2626" fillOpacity="0.15" stroke="#DC2626" strokeWidth="1.5" />
        {/* Globe / Innovation Icon */}
        <circle cx="85" cy="45" r="14" stroke="#FCA5A5" strokeWidth="1.5" />
        <ellipse cx="85" cy="45" rx="6" ry="14" stroke="#FCA5A5" strokeWidth="1.2" />
        <line x1="71" y1="45" x2="99" y2="45" stroke="#FCA5A5" strokeWidth="1.2" />
        <text x="85" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          Global Innovation
        </text>
        <text x="85" y="115" textAnchor="middle" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          Diagnostics & Therapeutics
        </text>
        <text x="85" y="130" textAnchor="middle" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          Climate Technologies
        </text>
      </g>

      {/* Kaizen Strategic Bridge (Center Hub) */}
      <g transform="translate(230, 80)">
        <rect
          width="140"
          height="220"
          rx="18"
          fill="#1C1917"
          stroke="#DC2626"
          strokeWidth="2"
          filter="url(#glow)"
        />
        <rect
          x="3"
          y="3"
          width="134"
          height="214"
          rx="16"
          fill="#1C1917"
          stroke="#EF4444"
          strokeWidth="1"
        />
        {/* Signature Kaizen 'ai' Mark */}
        <circle cx="70" cy="55" r="28" fill="#DC2626" fillOpacity="0.16" stroke="#F87171" strokeWidth="1.5" />
        {/* Compact Crimson 'a' loop sweeping down-right into bottom curve */}
        <path
          d="M67.2 62.6A7.2 7.2 0 1 1 66.8 54C69.6 57.3 72.1 62.3 75.1 64.1"
          stroke="#EF4444"
          strokeWidth="3.8"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
        {/* Compact Crimson 'i' continuing from bottom break */}
        <path
          d="M77.3 64.4A7.2 7.2 0 1 0 79 51.8"
          stroke="#EF4444"
          strokeWidth="3.8"
          strokeLinecap="butt"
        />
        <circle cx="78.3" cy="43.8" r="2.6" fill="#FFFFFF" />
        <text x="70" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif" letterSpacing="1">
          KAIZEN
        </text>
        <text x="70" y="122" textAnchor="middle" fill="#F87171" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
          STRATEGIC BRIDGE
        </text>
        <line x1="25" y1="135" x2="115" y2="135" stroke="#44403C" strokeWidth="1" />
        <text x="70" y="153" textAnchor="middle" fill="#D6D3D1" fontSize="9" fontFamily="sans-serif">
          DRAP Compliance
        </text>
        <text x="70" y="170" textAnchor="middle" fill="#D6D3D1" fontSize="9" fontFamily="sans-serif">
          Market Access
        </text>
        <text x="70" y="187" textAnchor="middle" fill="#D6D3D1" fontSize="9" fontFamily="sans-serif">
          Technical Service
        </text>
      </g>

      {/* Real-World Local Access Node (Right) */}
      <g transform="translate(390, 110)">
        <rect
          width="170"
          height="160"
          rx="16"
          fill="url(#cardGrad)"
          stroke="#44403C"
          strokeWidth="1.5"
        />
        <circle cx="85" cy="45" r="24" fill="#FFFFFF" fillOpacity="0.08" stroke="#A8A29E" strokeWidth="1.5" />
        {/* Community / Access Icon */}
        <circle cx="85" cy="41" r="7" stroke="#E7E5E4" strokeWidth="1.5" />
        <path d="M 72 55 C 72 49, 78 47, 85 47 C 92 47, 98 49, 98 55" stroke="#E7E5E4" strokeWidth="1.5" />
        <text x="85" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          Real-World Access
        </text>
        <text x="85" y="115" textAnchor="middle" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          Priority Health Settings
        </text>
        <text x="85" y="130" textAnchor="middle" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          Resilient Communities
        </text>
      </g>

      {/* Connection Dots */}
      <circle cx="210" cy="190" r="5" fill="#EF4444" />
      <circle cx="380" cy="190" r="5" fill="#F87171" />
    </svg>
  );
}
