import React from 'react';

const icons = {
  compass: <>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.4 8.6-2.2 4.8-4.8 2.2 2.2-4.8z" />
  </>,
  home: <>
    <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
    <path d="M9 21v-8h6v8" />
  </>,
  plane: <>
    <path d="M22 2 9.5 14.5" />
    <path d="m22 2-6.8 20-4.4-8.8L2 8.8z" />
  </>,
  map: <>
    <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
    <path d="M9 3v15M15 6v15" />
  </>,
  wallet: <>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M3 9V6a3 3 0 0 1 3-3h12M16 14h5" />
    <circle cx="16" cy="14" r=".7" fill="currentColor" stroke="none" />
  </>,
  chart: <>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M7 16v-4M12 16V8M17 16v-6" />
  </>,
  settings: <>
    <path d="M10 2h4l.6 2.3 2.1.9 2.1-1.2 2.8 2.8-1.2 2.1.9 2.1L23 12v4l-2.3.6-.9 2.1 1.2 2.1-2.8 2.8-2.1-1.2-2.1.9L14 25h-4l-.6-2.3-2.1-.9-2.1 1.2-2.8-2.8 1.2-2.1-.9-2.1L0 16v-4l2.3-.6.9-2.1-1.2-2.1 2.8-2.8 2.1 1.2 2.1-.9Z" transform="translate(1 -2) scale(.92)" />
    <circle cx="12" cy="12" r="3" />
  </>,
  plus: <path d="M12 5v14M5 12h14" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  arrowRight: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  arrowLeft: <><path d="M19 12H5m6-6-6 6 6 6" /></>,
  search: <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>,
  calendar: <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M7 3v4m10-4v4M3 10h18" />
  </>,
  clock: <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l4 2" />
  </>,
  pin: <>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </>,
  heart: <path d="M20.8 8.6c0 4.6-8.8 10.9-8.8 10.9S3.2 13.2 3.2 8.6a5 5 0 0 1 8.8-3.1 5 5 0 0 1 8.8 3.1Z" />,
  check: <path d="m4 12 5 5L20 6" />,
  checkCircle: <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12 3 3 5-6" />
  </>,
  more: <>
    <circle cx="5" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="19" cy="12" r="1" fill="currentColor" />
  </>,
  edit: <><path d="m14 5 5 5M4 20l4.6-.9L20 7.7 16.3 4 4.9 15.4z" /></>,
  trash: <><path d="M4 7h16M9 7V4h6v3m4 0-1 14H6L5 7M10 11v6m4-6v6" /></>,
  close: <path d="M5 5 19 19M19 5 5 19" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  sparkles: <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM20 17v5M17.5 19.5h5" /></>,
  globe: <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c4.2 4.1 4.2 13.9 0 18M12 3c-4.2 4.1-4.2 13.9 0 18" />
  </>,
  download: <><path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" /></>,
  upload: <><path d="M12 17V4m-5 5 5-5 5 5M4 17v4h16v-4" /></>,
  trending: <><path d="m3 17 7-7 4 4 7-7m-6 0h6v6" /></>,
  star: <path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z" />,
  tag: <>
    <path d="M3 4h9l9 9-8 8-10-10z" />
    <circle cx="8" cy="8" r="1" />
  </>,
  coffee: <><path d="M4 7h13v6a6 6 0 0 1-12 0V7Zm13 1h2a3 3 0 0 1 0 6h-2M3 21h16" /></>,
  info: <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6M12 7h.01" />
  </>,
  filter: <><path d="M3 5h18l-7 8v6l-4 2v-8z" /></>,
  suitcase: <>
    <rect x="3" y="7" width="18" height="15" rx="3" />
    <path d="M9 7V5a3 3 0 0 1 6 0v2M3 14h18" />
  </>,
  moon: <path d="M21 14.2A9 9 0 0 1 9.8 3 9 9 0 1 0 21 14.2Z" />,
  sun: <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4 4l1.5 1.5m13 13L20 20M2 12h2m16 0h2M4 20l1.5-1.5m13-13L20 4" />
  </>,
  list: <>
    <path d="M8 6h13M8 12h13M8 18h13" />
    <path d="M3 6h.01M3 12h.01M3 18h.01" />
  </>,
  grid: <>
    <rect x="3" y="3" width="8" height="8" rx="1" />
    <rect x="13" y="3" width="8" height="8" rx="1" />
    <rect x="3" y="13" width="8" height="8" rx="1" />
    <rect x="13" y="13" width="8" height="8" rx="1" />
  </>,
  bell: <><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 21h4" /></>,
  target: <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </>,
  route: <>
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="19" r="2" />
    <path d="M5 7v8a4 4 0 0 0 4 4h8M11 5h5a3 3 0 0 1 0 6h-4" />
  </>,
  alert: <>
    <path d="m12 2 10 18H2Z" />
    <path d="M12 8v5m0 3h.01" />
  </>,
};
export default function Icon({ name, size = 20, className = '', style = {}, filled = false }) {
  return <svg className={`icon ${className}`}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    aria-hidden="true">{icons[name] || icons.compass}</svg>;
}
