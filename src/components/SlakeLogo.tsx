import React from "react";

interface SlakeLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function SlakeLogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="url(#slake_badge_grad)" />
      <path
        d="M18 7C18 7 10 16.2 10 21.6C10 26.0183 13.5817 29.6 18 29.6C22.4183 29.6 26 26.0183 26 21.6C26 16.2 18 7 18 7Z"
        fill="white"
      />
      <path
        d="M14.2 21.5C14.2 23.6 15.9 25.3 18 25.3"
        stroke="#0284C7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="slake_badge_grad"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1F5FCC" />
          <stop offset="0.55" stopColor="#0284C7" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Brand wordmark combining the signature sweeping arc mark from Slake Water bottles
 * and slakewater.com with optional tagline.
 */
export function SlakeWordmark({
  variant = "dark",
  className = "h-10 w-auto",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const fill = variant === "light" ? "#FFFFFF" : "#1F5FCC";
  const accent = variant === "light" ? "#38BDF8" : "#0284C7";

  return (
    <svg
      viewBox="0 0 236 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Slake Water Inc."
    >
      {/* Triple crescent arcs inspired by the SLAKE bottle label */}
      <path
        d="M25 8C11.5 14.5 6 24.5 11.5 34.5C15 40.5 23 43.5 34 44"
        stroke={fill}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M32 11.5C21 16.5 16.5 24.5 20.5 32.5C23.5 38 30 40.5 39 41"
        stroke={accent}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M12 44C60 54 150 52 226 40"
        stroke={accent}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <text
        x="38"
        y="36"
        fill={fill}
        fontSize="33"
        fontWeight="800"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
      >
        SLAKE
      </text>
      <text
        x="167"
        y="14"
        fill={fill}
        opacity={variant === "light" ? 0.85 : 0.8}
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.5"
        style={{ fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
      >
        WATER INC.
      </text>
    </svg>
  );
}

export function SlakeLogo({
  variant = "dark",
  showTagline = true,
  className = "",
}: SlakeLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <SlakeLogoMark className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <div className="text-left">
        <span
          className={`block text-lg font-extrabold tracking-tight leading-none ${
            isLight ? "text-white" : "text-[#0B1F3A]"
          }`}
        >
          {isLight ? "SLAKE WATER INC." : "Slake Water Inc."}
        </span>
        {showTagline && (
          <span
            className={`block text-[11px] font-medium mt-0.5 tracking-wide ${
              isLight ? "text-sky-300" : "text-[#0284C7]"
            }`}
          >
            Refresh Your Routine.
          </span>
        )}
      </div>
    </div>
  );
}
