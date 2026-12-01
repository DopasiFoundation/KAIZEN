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
        viewBox={showTagline ? "0 0 320 96" : showSubtitle ? "0 0 320 76" : "0 0 320 56"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Kaizen Strategic Consultants Impex"
      >
        {/* 'K' matching geometric stem + angled top + slightly curved lower leg */}
        <path
          d="M12 8H19.2V28.5L38.5 8H47.5L28 29.2C34 36.2 40.5 44.5 47.2 52H37.8C32.2 45.2 26.8 38.2 21.8 31.8L19.2 34.6V52H12V8Z"
          fill={primaryText}
        />

        {/* Exact Crimson 'a' circle + diagonal sweep down-right */}
        <path
          d="M77.5 34.5C77.5 43.6 70.6 50.8 62 50.8C53.4 50.8 46.5 43.6 46.5 34.5C46.5 25.4 53.4 18.2 62 18.2C67.8 18.2 72.5 21.3 75.8 26.8L87.8 47.6"
          stroke={crimson}
          strokeWidth="6.4"
          strokeLinecap="butt"
          strokeLinejoin="round"
        />

        {/* Exact Crimson 'i' open C-arc on the right with clean white gap from 'a' tail */}
        <path
          d="M99.2 18.7C101.1 18.4 103.1 18.2 105.2 18.2C113.8 18.2 120.7 25.4 120.7 34.5C120.7 43.6 113.8 50.8 105.2 50.8C101.6 50.8 98.3 49.6 95.6 47.5"
          stroke={crimson}
          strokeWidth="6.4"
          strokeLinecap="butt"
        />

        {/* Dot above 'i' */}
        <circle cx="102.5" cy="9.2" r="4.6" fill={primaryText} />

        {/* 'z' */}
        <path
          d="M132 18.5H163V24.2L140.5 45.5H163.5V52H131V46.3L153.5 25H132V18.5Z"
          fill={primaryText}
        />

        {/* 'e' */}
        <path
          d="M189.5 52.8C178.2 52.8 170.5 45.1 170.5 35C170.5 24.7 178 17.2 189 17.2C200.2 17.2 207 24.5 207 34.6C207 35.6 206.9 36.6 206.8 37.3H177.8C178.5 43.2 183.1 46.8 189.8 46.8C194.4 46.8 198 45.1 200.8 42.3L205.2 46.5C201.3 50.5 196.1 52.8 189.5 52.8ZM178 31.8H199.8C199.1 26.2 194.9 22.8 189 22.8C183.2 22.8 178.9 26.2 178 31.8Z"
          fill={primaryText}
        />

        {/* 'n' */}
        <path
          d="M215.5 18.5H222.7V23.2C225.3 19.6 229.6 17.5 234.8 17.5C243.7 17.5 249.5 23.5 249.5 32.5V52H242.2V33.5C242.2 27.3 238.6 23.8 232.8 23.8C226.9 23.8 222.8 27.8 222.8 34V52H215.5V18.5Z"
          fill={primaryText}
        />

        {/* STRATEGIC CONSULTANTS IMPEX */}
        {showSubtitle && (
          <text
            x="12"
            y="71"
            fill={primaryText}
            fontSize="12.8"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="1.6"
          >
            STRATEGIC CONSULTANTS IMPEX
          </text>
        )}

        {/* Infinite Best Practices. Lasting Impact */}
        {showTagline && (
          <text
            x="12"
            y="90"
            fill={secondaryText}
            fontSize="11.5"
            fontStyle="italic"
            fontWeight="500"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="0.4"
          >
            Infinite Best Practices. Lasting Impact
          </text>
        )}
      </svg>
    </div>
  );
}
