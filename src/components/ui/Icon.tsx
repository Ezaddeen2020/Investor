const paths = {
  trend: "M4 17l6-6 4 4 6-8M14 7h6v6",
  cart: "M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01",
  file: "M4 6h16v12H4zM4 10h16",
  bell: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
  chart: "M5 20V10M12 20V4M19 20v-7",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19h.01M17 19h.01",
  report: "M6 3h8l4 4v14H6zM9 12h6M9 16h6",
  users: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 8a3 3 0 010 6M18 15a5 5 0 014 5",
  menu: "M4 7h16M4 12h16M4 17h16",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  box: "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10",
  database: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  cup: "M5 9h12v5a5 5 0 01-5 5h-2a5 5 0 01-5-5zM17 11h1a2.5 2.5 0 010 5h-1.5M8 3v3M11 3v3M14 3v3M4 22h14",
  dripper: "M6 4h12l-3 7H9zM12 11v2M7 15h10v2a4 4 0 01-4 4h-2a4 4 0 01-4-4zM5 22h14",
  burger: "M4 10a8 6 0 0116 0zM3 14h18M5 17h14a3 3 0 01-3 3H8a3 3 0 01-3-3z",
  scissors: "M6 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM8.5 8L20 19M8.5 16L20 5",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
