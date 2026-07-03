import type { SVGProps } from "react";

type SVGPropsType = SVGProps<SVGSVGElement>;

// Cattle Icon (Total Active Cattle)
export function Users({ className, ...props }: SVGPropsType) {
  return (
    <svg
      width={40}
      height={40}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Outer circular badge */}
      <circle cx="12" cy="12" r="10" fill="#18BFFF" stroke="none" />
      {/* Cow Head Symbol */}
      <path
        d="M8 8.5C8 8.5 7 6 9 5.5C11 5 12 7.5 12 7.5C12 7.5 13 5 15 5.5C17 6 16 8.5 16 8.5"
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M7 11.5C7 9.5 9 9 12 9C15 9 17 9.5 17 11.5C17 14 15 15.5 12 15.5C9 15.5 7 14 7 11.5Z"
        fill="#fff"
        stroke="none"
      />
      <circle cx="9.5" cy="11.5" r="0.75" fill="#18BFFF" />
      <circle cx="14.5" cy="11.5" r="0.75" fill="#18BFFF" />
      <path
        d="M10 13.5C10.5 14 13.5 14 14 13.5"
        stroke="#18BFFF"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

// Withdrawal Holds Icon (Quarantine/Hold)
export function Views({ className, ...props }: SVGPropsType) {
  return (
    <svg
      width={40}
      height={40}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10" fill="#FF9C55" stroke="none" />
      {/* Shield / Alert for quarantine hold */}
      <path
        d="M12 6.5V12.5"
        stroke="#fff"
        strokeWidth="2"
      />
      <circle cx="12" cy="15.5" r="1" fill="#fff" stroke="none" />
      <path
        d="M12 3L4 6v5c0 4.5 3.5 8.5 8 9.5 4.5-1 8-5 8-9.5V6l-8-3z"
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

// Cold Room Lots Icon (Steak/Meat + Snowflake/Temperature)
export function Product({ className, ...props }: SVGPropsType) {
  return (
    <svg
      width={40}
      height={40}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10" fill="#8155FF" stroke="none" />
      {/* Hanging Meat outline & Snowflake */}
      <path
        d="M9 7C9 5.5 10.5 5 12 5C13.5 5 15 5.5 15 7C15 9.5 9 10.5 9 13C9 14.5 10.5 15 12 15C13.5 15 15 14.5 15 13"
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M12 4V16M8 6H16M8 14H16"
        stroke="#fff"
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Snowflake symbol */}
      <path
        d="M12 6.5V13.5M8.5 10H15.5M9.5 7.5L14.5 12.5M14.5 7.5L9.5 12.5"
        stroke="#fff"
        strokeWidth="1"
      />
    </svg>
  );
}

// Critical QC Rejections (Steak/Meat with warning cross)
export function Profit({ className, ...props }: SVGPropsType) {
  return (
    <svg
      width={40}
      height={40}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10" fill="#3FD97F" stroke="none" />
      {/* Steak silhouette */}
      <path
        d="M7.5 12C7.5 9.5 9.5 8 12.5 8C15.5 8 16.5 10.5 16.5 12C16.5 13.5 15 15 12 15C9 15 7.5 14.5 7.5 12Z"
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
      />
      {/* T-Bone marrow line */}
      <path
        d="M12.5 8V12M12.5 12C11 12 10 13 9.5 13.5"
        stroke="#fff"
        strokeWidth="1.5"
      />
      {/* Red cross warning dot */}
      <circle cx="15.5" cy="15.5" r="3.5" fill="#EA580C" stroke="#fff" strokeWidth="1" />
      <path d="M14.5 14.5L16.5 16.5M16.5 14.5L14.5 16.5" stroke="#fff" strokeWidth="1" />
    </svg>
  );
}
