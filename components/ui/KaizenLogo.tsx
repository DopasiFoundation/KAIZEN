import React from "react";

interface KaizenLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function KaizenLogo({
  variant = "light",
  showSubtitle = true,
  showTagline = false,
  className = "",
}: KaizenLogoProps) {
  const primaryText = variant === "dark" ? "#FFFFFF" : "#231F20";
  const secondaryText = variant === "dark" ? "#D6D3D1" : "#3F3F46";
  const crimson = variant === "dark" ? "#EF4444" : "#B82025";

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <svg
        viewBox={showTagline ? "0 0 236 94" : showSubtitle ? "0 0 236 74" : "0 0 236 56"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Kaizen Strategic Consultants Impex"
      >
        {/* 'K' */}
        <path
          d="M8 6H15V28.5L35.5 6H44L24 28.4C30.2 35.6 36.6 44.2 43.4 52H34.6C29 45.2 23.8 38.2 18.8 31.6L15 36.1V52H8V6Z"
          fill={primaryText}
        />

        {/* Compact Crimson 'a' loop open at ~4 o'clock, sweeping down-right into bottom curve */}
        <path
          d="M70.8 42.4A13.4 13.4 0 1 1 70.2 26.8C75.2 32.8 79.4 42 84.8 45.4"
          stroke={crimson}
          strokeWidth="6.1"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />

        {/* Compact Crimson 'i' continuing from bottom break, sweeping counter-clockwise up to top */}
        <path
          d="M88.6 46.1A13.4 13.4 0 1 0 91.6 22.8"
          stroke={crimson}
          strokeWidth="6.1"
          strokeLinecap="butt"
        />

        {/* Charcoal dot positioned above top-left of 'i' arc */}
        <circle cx="91.2" cy="11.8" r="4.4" fill={primaryText} />

        {/* 'z' (compact kerning) */}
        <path
          d="M115 20H145V25.5L123.2 46H145.5V52H114V46.5L135.8 26H115V20Z"
          fill={primaryText}
        />

        {/* 'e' (compact kerning) */}
        <path
          d="M169.5 52.8C158.8 52.8 151.5 45.4 151.5 35.6C151.5 25.6 158.7 18.4 169 18.4C179.5 18.4 186 25.4 186 35.2C186 36.2 185.9 37.1 185.8 37.8H158.6C159.3 43.4 163.5 46.9 169.8 46.9C174.1 46.9 177.4 45.3 180.1 42.6L184.2 46.7C180.6 50.6 175.6 52.8 169.5 52.8ZM158.8 32.5H179.2C178.5 27.1 174.5 23.8 169 23.8C163.6 23.8 159.6 27.1 158.8 32.5Z"
          fill={primaryText}
        />

        {/* 'n' (compact kerning) */}
        <path
          d="M193.5 20H200.4V24.5C202.9 21 207 19 211.8 19C220.2 19 225.8 24.8 225.8 33.5V52H218.8V34.4C218.8 28.4 215.4 25 210 25C204.3 25 200.4 28.9 200.4 34.9V52H193.5V20Z"
          fill={primaryText}
        />

        {/* STRATEGIC CONSULTANTS IMPEX */}
        {showSubtitle && (
          <text
            x="8"
            y="69"
            fill={primaryText}
            fontSize="10.4"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="1.1"
          >
            STRATEGIC CONSULTANTS IMPEX
          </text>
        )}

        {/* Infinite Best Practices. Lasting Impact */}
        {showTagline && (
          <text
            x="8"
            y="87"
            fill={secondaryText}
            fontSize="9.8"
            fontStyle="italic"
            fontWeight="500"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.25"
          >
            Infinite Best Practices. Lasting Impact
          </text>
        )}
      </svg>
    </div>
  );
}
