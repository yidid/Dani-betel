import React from "react";

/**
 * Delicate fine-line Ethiopian Orthodox processional cross etching
 * matching the editorial pencil-sketch style.
 */
export function EthiopianCrossEtching({
  className = "w-32 h-40 text-[#262523]/25",
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Finial trefoils */}
      <path
        d="M60 8L67 21H53L60 8ZM60 118L67 105H53L60 118ZM10 63L23 56V70L10 63ZM110 63L97 56V70L110 63Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Flared arms */}
      <path
        d="M50 21H70L65 53L97 53V73L65 73L70 105H50L55 73L23 73V53L55 53L50 21Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Inner latticework */}
      <path
        d="M60 32V94M29 63H91"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />
      <path
        d="M60 44L79 63L60 82L41 63L60 44Z"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      <circle cx="60" cy="63" r="3" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="42" cy="45" r="2.2" stroke="currentColor" strokeWidth="0.85" />
      <circle cx="78" cy="45" r="2.2" stroke="currentColor" strokeWidth="0.85" />
      <circle cx="42" cy="81" r="2.2" stroke="currentColor" strokeWidth="0.85" />
      <circle cx="78" cy="81" r="2.2" stroke="currentColor" strokeWidth="0.85" />
      {/* Subtle stem */}
      <path
        d="M60 118V134"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Small crisp Ethiopian Orthodox cross icon for navigation & details.
 */
export function EthiopianCrossIcon({ className = "w-5 h-5 text-[#262523]" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 4L27.5 11H20.5L24 4ZM24 44L27.5 37H20.5L24 44ZM4 24L11 20.5V27.5L4 24ZM44 24L37 20.5V27.5L44 24Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M20 11H28L26 20L37 20V28L26 28L28 37H20L22 28L11 28V20L22 20L20 11Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}
