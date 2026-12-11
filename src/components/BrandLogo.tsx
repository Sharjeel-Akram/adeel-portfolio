import React from "react";

interface BrandLogoProps {
  subtitle?: string;
  compact?: boolean;
}

export default function BrandLogo({ subtitle, compact = false }: BrandLogoProps) {
  return (
    <span className="brand-lockup">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-mark"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="9"
          fill="#FFFFFF"
          stroke="#1B365D"
          strokeWidth="2"
        />
        <path
          d="M11.5 31L18.2 13H21L27.7 31H24.6L23.1 26.6H16.1L14.6 31H11.5ZM17 24H22.2L19.6 16.3L17 24Z"
          fill="#1B365D"
        />
        <path
          d="M25.6 31L30 18.6H32.2L36.6 31H34.1L33 27.6H29.1L28 31H25.6ZM29.9 25.3H32.3L31.1 21.4L29.9 25.3Z"
          fill="#5A7391"
        />
      </svg>
      <span className="brand-text">
        <strong>Adeel Akram</strong>
        {subtitle && <small>{subtitle}</small>}
      </span>
    </span>
  );
}
