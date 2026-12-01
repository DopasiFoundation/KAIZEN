import React from "react";

export function GovernanceFirewallGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 680 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Institutional Independence Firewall Diagram"
    >
      <defs>
        <pattern id="diagonalHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#B82025" strokeWidth="1.5" opacity="0.3" />
        </pattern>
      </defs>

      {/* Left Entity: Kaizen */}
      <g transform="translate(30, 30)">
        <rect width="240" height="180" rx="14" fill="#1C1917" stroke="#B82025" strokeWidth="2" />
        <rect x="15" y="15" width="210" height="26" rx="6" fill="#292524" />
        <text x="120" y="32" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
          KAIZEN STRATEGIC CONSULTANTS
        </text>
        <text x="25" y="70" fill="#FAFAF9" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
          • Private Limited, For-Profit
        </text>
        <text x="25" y="95" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          • Independent CEO & Personnel
        </text>
        <text x="25" y="120" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          • Sole Distribution (Pluslife TB)
        </text>
        <text x="25" y="145" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          • Separate Bank Accounts & Records
        </text>
        <text x="25" y="170" fill="#A8A29E" fontSize="10" fontFamily="sans-serif">
          • Technical & Market-Access Services
        </text>
      </g>

      {/* Center Barrier: Structural Safeguards Firewall */}
      <g transform="translate(300, 20)">
        <rect width="80" height="200" rx="8" fill="url(#diagonalHatch)" stroke="#B82025" strokeWidth="1.5" />
        <rect x="8" y="70" width="64" height="60" rx="6" fill="#FEF2F2" stroke="#B82025" strokeWidth="1" />
        <text x="40" y="88" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800" fontFamily="sans-serif">
          STRICT
        </text>
        <text x="40" y="103" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="800" fontFamily="sans-serif">
          FIREWALL
        </text>
        <text x="40" y="118" textAnchor="middle" fill="#B82025" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
          NO DIRECT
        </text>
        <text x="40" y="127" textAnchor="middle" fill="#B82025" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
          TRANSACTIONS
        </text>
      </g>

      {/* Right Entity: DOPASI Foundation */}
      <g transform="translate(410, 30)">
        <rect width="240" height="180" rx="14" fill="#FAFAF9" stroke="#78716C" strokeWidth="2" />
        <rect x="15" y="15" width="210" height="26" rx="6" fill="#E7E5E4" />
        <text x="120" y="32" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
          DOPASI FOUNDATION
        </text>
        <text x="25" y="70" fill="#1C1917" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
          • Section 42 Registered Non-Profit
        </text>
        <text x="25" y="95" fill="#57534E" fontSize="10" fontFamily="sans-serif">
          • Independent Governance & Staff
        </text>
        <text x="25" y="120" fill="#57534E" fontSize="10" fontFamily="sans-serif">
          • Public Health Research Operations
        </text>
        <text x="25" y="145" fill="#57534E" fontSize="10" fontFamily="sans-serif">
          • Direct Manufacturer Procurement
        </text>
        <text x="25" y="170" fill="#57534E" fontSize="10" fontFamily="sans-serif">
          • Mandatory Shareholder Recusal
        </text>
      </g>
    </svg>
  );
}
