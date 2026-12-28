import type { ReactNode } from "react";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
  "aria-hidden"?: boolean;
}

const ICONS: Record<string, ReactNode> = {
  // Navigation & UI
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow_forward: <path d="M5 12h14m-6-6 6 6-6 6" />,
  arrow_back: <path d="M19 12H5m6 6-6-6 6-6" />,
  chevron_left: <path d="M15 6l-6 6 6 6" />,
  chevron_right: <path d="M9 6l6 6-6 6" />,
  expand_more: <path d="M6 9l6 6 6-6" />,
  open_in_new: (
    <>
      <path d="M14 5h5v5M19 5l-9 9" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  photo_camera: (
    <>
      <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),

  // Contact & Location
  call: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  chat: (
    <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  location_on: (
    <>
      <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </>
  ),
  schedule: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  confirmation_number: (
    <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 6 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-6Z" />
  ),

  // Rooms & Amenities
  bed: (
    <>
      <path d="M3 7v12M21 11v8M3 16h18M7 12h11a3 3 0 0 1 3 3v1H3v-2a2 2 0 0 1 2-2Z" />
      <circle cx="7.5" cy="10" r="1.5" />
    </>
  ),
  square_foot: (
    <>
      <path d="M4 20V4h16L4 20Z" />
      <path d="M8 16h4v-4" />
    </>
  ),
  group: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M16 14.3c2.8.3 5 2 5 4.7" />
    </>
  ),
  shower: (
    <>
      <path d="M4 20v-7a6 6 0 0 1 12 0M10 13h6" />
      <path d="M11 17v.01M14 17v.01M17 17v.01M12.5 20v.01M15.5 20v.01" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 9a13 13 0 0 1 18 0M6.5 12.5a8.5 8.5 0 0 1 11 0M10 16a4 4 0 0 1 4 0" />
      <circle cx="12" cy="19" r=".8" fill="currentColor" stroke="none" />
    </>
  ),
  coffee_maker: (
    <>
      <path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" />
      <path d="M16 10h2.5a2 2 0 0 1 0 4H16M8 5.5c0 1 .5 1.5 0 2.5M12 5.5c0 1 .5 1.5 0 2.5" />
    </>
  ),
  chair: <path d="M6 12V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5M4 12h16v4H4v-4ZM6 16v3M18 16v3" />,

  // Hotel Services, Facilities, Safety & Policies
  support_agent: (
    <>
      <path d="M4 13a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2h-1v-6h3M4 13h3v6H6a2 2 0 0 1-2-2v-4Z" />
      <path d="M17 18a4 4 0 0 1-4 3h-1" />
    </>
  ),
  cleaning_services: <path d="M12 3v8M7 11h10l1.5 9h-13L7 11ZM9.5 16v4M14.5 16v4" />,
  room_service: <path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10 7h4" />,
  local_laundry_service: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="12" cy="13" r="4" />
      <path d="M8 6h2M14 6h.01" />
    </>
  ),
  dry_cleaning: <path d="M12 5a2 2 0 1 1 2 2c0 1-2 1.5-2 3l8 6H4l8-6" />,
  luggage: (
    <>
      <rect x="5" y="7" width="14" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M9 11v5M15 11v5" />
    </>
  ),
  airport_shuttle: (
    <>
      <rect x="3" y="6" width="18" height="11" rx="2" />
      <path d="M3 12h18M8 17v2M16 17v2" />
      <circle cx="7" cy="14.5" r=".8" fill="currentColor" stroke="none" />
      <circle cx="17" cy="14.5" r=".8" fill="currentColor" stroke="none" />
    </>
  ),
  local_parking: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9.5 16V8h3.5a2.5 2.5 0 0 1 0 5H9.5" />
    </>
  ),
  directions_car: (
    <>
      <path d="M5 11l1.5-4.5h11L19 11v6H5v-6ZM5 17v2M19 17v2M7 11h10" />
      <circle cx="8" cy="14" r=".8" fill="currentColor" stroke="none" />
      <circle cx="16" cy="14" r=".8" fill="currentColor" stroke="none" />
    </>
  ),
  restaurant: (
    <>
      <path d="M7 3v7a2 2 0 0 0 2 2M11 3v7a2 2 0 0 1-2 2v9M9 3v4" />
      <path d="M17 3v18M17 3a3 3 0 0 1 3 3v5h-3" />
    </>
  ),
  shield: <path d="M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6l8-3Z" />,
  videocam: (
    <>
      <rect x="3" y="7" width="13" height="10" rx="2" />
      <path d="M16 10l5-3v10l-5-3" />
    </>
  ),
  fire_extinguisher: (
    <>
      <rect x="8" y="9" width="8" height="11" rx="3" />
      <path d="M12 9V6M9 6h6l2 2M12 13v3" />
    </>
  ),
  exit_to_app: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M15 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M16 7l2 2M18.5 4.5l2 2" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" />,
  medical_services: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 10.5v6M9 13.5h6" />
    </>
  ),
  family_restroom: (
    <>
      <circle cx="7" cy="7" r="2" />
      <path d="M4 19v-6a3 3 0 0 1 6 0v6" />
      <circle cx="17" cy="8" r="1.8" />
      <path d="M14 19v-5a3 3 0 0 1 6 0v5" />
    </>
  ),
  smoke_free: (
    <>
      <path d="M4 15h12M19 15h1M4 4l16 16" />
      <path d="M15 11c0-2 1.5-2 1.5-4" />
    </>
  ),
  favorite: (
    <path d="M12 20s-7-4.5-8.5-9A5 5 0 0 1 12 6.8 5 5 0 0 1 20.5 11C19 15.5 12 20 12 20Z" />
  ),
  child_care: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h.01M15 10h.01M9 15a4 4 0 0 0 6 0" />
    </>
  ),
  login: (
    <>
      <path d="M14 17l5-5-5-5M19 12H8" />
      <path d="M8 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H4" />
      <path d="M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5" />
    </>
  ),

  // Discover Categories & Destinations
  location_city: (
    <>
      <path d="M4 20V7l5-2v15M9 20V11l6-2v11M15 20V5l5 2v13M2 20h20" />
    </>
  ),
  phishing: (
    <>
      <path d="M12 3v12a4 4 0 1 1-4-4" />
      <circle cx="12" cy="3" r="1" />
    </>
  ),
  account_balance: <path d="M3 9l9-5 9 5H3ZM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18" />,
  synagogue: <path d="M12 3l6 4v13H6V7l6-4ZM12 10l2.5 4h-5L12 10Z" />,
  church: <path d="M12 3v5M9.5 5.5h5M6 20v-8l6-4 6 4v8H6ZM10 20v-4h4v4" />,
  water: <path d="M3 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />,
  beach_access: (
    <>
      <path d="M12 12L4 9a9 9 0 0 1 16 0l-8 3Z" />
      <path d="M12 12v8M5 20h14" />
    </>
  ),
  villa: <path d="M4 11l8-6 8 6v9H4v-9ZM9 20v-5h6v5" />,
  museum: <path d="M3 9l9-5 9 5M4 20h16M6 9v8M12 9v8M18 9v8" />,
  local_mall: (
    <>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  shopping_bag: (
    <>
      <path d="M6 7h12l1 13H5L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </>
  ),
  storefront: <path d="M4 9l1.5-5h13L20 9v11H4V9ZM4 9h16M9 20v-6h6v6" />,
  theater_comedy: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h.01M15 10h.01M8.5 14a4.5 4.5 0 0 0 7 0" />
    </>
  ),
  train: (
    <>
      <rect x="6" y="4" width="12" height="13" rx="2" />
      <path d="M6 11h12M8 20l2-3M16 20l-2-3" />
    </>
  ),
  directions_railway: (
    <>
      <rect x="6" y="4" width="12" height="13" rx="2" />
      <path d="M6 11h12M7 20l2-3M17 20l-2-3M9 14h.01M15 14h.01" />
    </>
  ),
  directions_bus: (
    <>
      <rect x="5" y="4" width="14" height="14" rx="2" />
      <path d="M5 11h14M8 18v2M16 18v2" />
    </>
  ),
  flight: <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" />,
  local_hospital: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  terrain: <path d="M3 19l6-10 4 6 3-4 5 8H3Z" />,
  landscape: <path d="M2 19l6-9 4 5 4-7 6 11H2Z" />,
  sailing: <path d="M12 4v12M12 4l6 10h-6M4 18h16l-2 2H6l-2-2Z" />,
  forest: <path d="M12 3l-5 7h3l-4 6h12l-4-6h3l-5-7ZM12 16v5" />,
};

export default function Icon({
  name,
  className = "",
  size,
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  const glyph = ICONS[name] ?? ICONS.info;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      focusable="false"
      className={`shrink-0 ${className || "w-5 h-5"}`}
    >
      {glyph}
    </svg>
  );
}
