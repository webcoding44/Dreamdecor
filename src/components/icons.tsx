import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (p: P): P => ({
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  ...p,
});

export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const HeartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4Z" />
  </svg>
);
export const BagIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 4h2.2l2 11h10.6l2-8H6.2" />
    <circle cx="9" cy="19.5" r="1.2" />
    <circle cx="17" cy="19.5" r="1.2" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowRight = (p: P) => (
  <svg {...base({ width: 16, height: 16, ...p })}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = (p: P) => (
  <svg {...base({ width: 16, height: 16, ...p })}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);
export const PlayIcon = (p: P) => (
  <svg {...base({ width: 12, height: 12, ...p })} fill="currentColor" stroke="none">
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);
export const TruckIcon = (p: P) => (
  <svg {...base({ width: 26, height: 26, strokeWidth: 1.3, ...p })}>
    <path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16H13z" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);
export const BoxIcon = (p: P) => (
  <svg {...base({ width: 26, height: 26, strokeWidth: 1.3, ...p })}>
    <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
    <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
  </svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base({ width: 26, height: 26, strokeWidth: 1.3, ...p })}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m8.8 12 2.4 2.4 4.2-4.6" />
  </svg>
);
export const HeadsetIcon = (p: P) => (
  <svg {...base({ width: 26, height: 26, strokeWidth: 1.3, ...p })}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
    <path d="M19 19c0 1.5-2 2.5-5 2.5" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.8" fill="currentColor" />
  </svg>
);
export const PinterestIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10.5 20.5 12.8 10M9.2 13.2c-.9-3 1.2-5.2 3.4-5.2 2 0 3.2 1.4 3.2 3 0 2-1.2 3.6-2.8 3.6-1 0-1.5-.7-1.5-1.4" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3v-2c0-.3.2-.5.5-.5Z" />
  </svg>
);
export const YoutubeIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10.2 9.5 4.6 2.5-4.6 2.5z" fill="currentColor" />
  </svg>
);
export const StarIcon = (p: P) => (
  <svg {...base({ width: 11, height: 11, ...p })} fill="currentColor" stroke="none">
    <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
);
