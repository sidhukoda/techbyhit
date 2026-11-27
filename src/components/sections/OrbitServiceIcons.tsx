import type { OrbitServiceId } from "@/data/hero-orbit";

const INK = "#26233a";
const PURPLE = "#6255d8";
const LAVENDER = "#efedff";
const CORAL = "#ea6c4c";
const PAPER = "#FFFFFF";
const NEUTRAL = "#E6E6EA";

export function OrbitServiceIcon({ id }: { id: OrbitServiceId }) {
  switch (id) {
    case "website-development":
      // Miniature browser interface with clean wireframe & coral CTA
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="2.5"
            y="4.5"
            width="23"
            height="19"
            rx="3"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <line x1="2.5" y1="9.5" x2="25.5" y2="9.5" stroke={INK} strokeWidth="1.3" />
          <circle cx="5.75" cy="7" r="0.85" fill={CORAL} />
          <circle cx="8.5" cy="7" r="0.85" fill={PURPLE} />
          <circle cx="11.25" cy="7" r="0.85" fill={NEUTRAL} />
          <rect x="5" y="12" width="11" height="4.5" rx="1" fill={LAVENDER} />
          <rect x="5" y="18.2" width="7" height="2.4" rx="1.2" fill={CORAL} />
          <rect x="17.8" y="12" width="5.2" height="8.6" rx="1.2" fill={NEUTRAL} />
        </svg>
      );

    case "mobile-app-development":
      // Miniature smartphone with structured application UI
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="7"
            y="2.5"
            width="14"
            height="23"
            rx="3.2"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <line
            x1="12"
            y1="5.2"
            x2="16"
            y2="5.2"
            stroke={INK}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect x="9.3" y="7.5" width="9.4" height="5.5" rx="1.2" fill={LAVENDER} />
          <rect x="9.3" y="14.5" width="4.2" height="4.2" rx="1" fill={NEUTRAL} />
          <rect x="14.5" y="14.5" width="4.2" height="4.2" rx="1" fill={CORAL} />
          <rect x="10.5" y="21" width="7" height="1.8" rx="0.9" fill={PURPLE} />
        </svg>
      );

    case "seo-growth":
      // Search bar + ascending organic rank line + lens
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="16"
            height="5.5"
            rx="2.75"
            fill={LAVENDER}
            stroke={INK}
            strokeWidth="1.35"
          />
          <circle cx="6.2" cy="6.75" r="1.2" fill={CORAL} />
          <path
            d="M4 21.5L9.5 16.5L13.5 19L19.5 12"
            stroke={PURPLE}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="18" r="4.2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
          <line
            x1="22.1"
            y1="21.1"
            x2="25"
            y2="24"
            stroke={CORAL}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "digital-marketing":
      // Clean broadcast megaphone + targeted reach arcs
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M5.5 12.2L17.5 6.8V20.2L5.5 14.8V12.2Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="4" y="11.2" width="3" height="4.6" rx="1" fill={PURPLE} />
          <path
            d="M8.5 16L10.2 21.5"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M20.5 10.2C21.8 11.4 22.5 12.6 22.5 13.5C22.5 14.4 21.8 15.6 20.5 16.8"
            stroke={CORAL}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M23 7.8C24.8 9.6 25.6 11.5 25.6 13.5C25.6 15.5 24.8 17.4 23 19.2"
            stroke={PURPLE}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai-automation":
      // Connected intelligent workflow core
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="9.5"
            y="9.5"
            width="9"
            height="9"
            rx="2.4"
            fill={LAVENDER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <circle cx="14" cy="14" r="2" fill={PURPLE} />
          <line x1="14" y1="5.5" x2="14" y2="9.5" stroke={INK} strokeWidth="1.4" />
          <line x1="14" y1="18.5" x2="14" y2="22.5" stroke={INK} strokeWidth="1.4" />
          <line x1="5.5" y1="14" x2="9.5" y2="14" stroke={INK} strokeWidth="1.4" />
          <line x1="18.5" y1="14" x2="22.5" y2="14" stroke={INK} strokeWidth="1.4" />
          <circle cx="14" cy="4.2" r="1.9" fill={CORAL} />
          <circle cx="14" cy="23.8" r="1.9" fill={PURPLE} />
          <circle cx="4.2" cy="14" r="1.9" fill={INK} />
          <circle cx="23.8" cy="14" r="1.9" fill={CORAL} />
        </svg>
      );

    case "branding-design":
      // Vector fountain pen nib & anchor handle
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M14 4L21.5 14.5L17.5 21H10.5L6.5 14.5L14 4Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="14" y1="4" x2="14" y2="12.5" stroke={INK} strokeWidth="1.4" />
          <circle cx="14" cy="14" r="1.8" fill={CORAL} />
          <rect
            x="9.5"
            y="21"
            width="9"
            height="3"
            rx="1"
            fill={LAVENDER}
            stroke={PURPLE}
            strokeWidth="1.2"
          />
        </svg>
      );

    case "ui-ux-design":
      // Interface grid modules & precision cursor
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="3.5"
            y="4"
            width="9"
            height="8.5"
            rx="2"
            fill={LAVENDER}
            stroke={INK}
            strokeWidth="1.4"
          />
          <rect
            x="15"
            y="4"
            width="9.5"
            height="8.5"
            rx="2"
            fill={PAPER}
            stroke={PURPLE}
            strokeWidth="1.4"
          />
          <rect
            x="3.5"
            y="15"
            width="9"
            height="9"
            rx="2"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M16.5 15.2L24 18.6L20.3 20.1L18.8 23.8L16.5 15.2Z"
            fill={CORAL}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ecommerce-solutions":
      // Clean retail shopping bag with coral tag dot
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M9.8 9.5V7.8C9.8 5.48 11.68 3.6 14 3.6C16.32 3.6 18.2 5.48 18.2 7.8V9.5"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M5.5 9.5H22.5L23.5 23.5H4.5L5.5 9.5Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="8.5" y="13.2" width="11" height="4.2" rx="1.2" fill={LAVENDER} />
          <circle cx="19.8" cy="19.8" r="3" fill={CORAL} />
        </svg>
      );

    case "custom-software":
      // Layered system window with code syntax
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="3.5"
            y="4.5"
            width="21"
            height="19"
            rx="3"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <line x1="3.5" y1="10" x2="24.5" y2="10" stroke={INK} strokeWidth="1.3" />
          <rect x="6" y="6.4" width="6" height="1.8" rx="0.9" fill={PURPLE} />
          <path
            d="M10.2 14L7.2 16.8L10.2 19.6"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.8 14L20.8 16.8L17.8 19.6"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="15"
            y1="13.3"
            x2="13"
            y2="20.2"
            stroke={CORAL}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "business-management":
      // Connected operational workflow blocks
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="3.5"
            y="5"
            width="8.5"
            height="6.5"
            rx="1.6"
            fill={LAVENDER}
            stroke={INK}
            strokeWidth="1.4"
          />
          <rect
            x="16"
            y="5"
            width="8.5"
            height="6.5"
            rx="1.6"
            fill={PAPER}
            stroke={CORAL}
            strokeWidth="1.4"
          />
          <rect
            x="9.5"
            y="16.8"
            width="9"
            height="6.5"
            rx="1.6"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M12 8.2H16M7.8 11.5V15H14V16.8M20.2 11.5V15H14"
            stroke={PURPLE}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "social-media":
      // Structured social feed card + heart/share pulse
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="4.5"
            y="4"
            width="19"
            height="20"
            rx="3"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <circle cx="8.2" cy="8" r="1.5" fill={PURPLE} />
          <rect x="11" y="7" width="9" height="2" rx="1" fill={NEUTRAL} />
          <rect x="7" y="11.2" width="14" height="7" rx="1.4" fill={LAVENDER} />
          <circle cx="8.8" cy="21" r="1.4" fill={CORAL} />
          <rect x="12" y="20.2" width="9" height="1.6" rx="0.8" fill={INK} />
        </svg>
      );

    case "content-creation":
      // Editorial article sheet + headline bar
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="5"
            y="3.5"
            width="18"
            height="21"
            rx="2.6"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect x="8.2" y="7.5" width="9" height="2.4" rx="1.1" fill={CORAL} />
          <line
            x1="8.2"
            y1="13"
            x2="19.8"
            y2="13"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="8.2"
            y1="16.5"
            x2="19.8"
            y2="16.5"
            stroke={PURPLE}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="8.2"
            y1="20"
            x2="15"
            y2="20"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "event-management":
      // Event calendar / registration pass frame
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <rect
            x="4"
            y="5.5"
            width="20"
            height="18.5"
            rx="3"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />
          <line x1="9" y1="3.5" x2="9" y2="7.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="19" y1="3.5" x2="19" y2="7.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="4.6" y="9" width="18.8" height="3" fill={LAVENDER} />
          <circle cx="9.2" cy="16" r="1.4" fill={PURPLE} />
          <circle cx="14" cy="16" r="1.4" fill={CORAL} />
          <circle cx="18.8" cy="16" r="1.4" fill={NEUTRAL} />
          <rect x="8" y="19.5" width="12" height="1.8" rx="0.9" fill={INK} />
        </svg>
      );

    case "educational-solutions":
      // Open architectural book / learning portal
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M4 6.5C4 5.9 4.5 5.4 5.1 5.4H12.2C13.2 5.4 14 6.2 14 7.2V22C14 21 13.1 20.3 12 20.3H5.1C4.5 20.3 4 19.8 4 19.2V6.5Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 6.5C24 5.9 23.5 5.4 22.9 5.4H15.8C14.8 5.4 14 6.2 14 7.2V22C14 21 14.9 20.3 16 20.3H22.9C23.5 20.3 24 19.8 24 19.2V6.5Z"
            fill={LAVENDER}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="6.8" y1="10" x2="11.2" y2="10" stroke={PURPLE} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="6.8" y1="13.5" x2="11.2" y2="13.5" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
          <line x1="16.8" y1="10" x2="21.2" y2="10" stroke={CORAL} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "digital-consulting":
      // Strategic geometric compass & directional diamond
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-full w-full" aria-hidden="true">
          <circle cx="14" cy="14" r="10.2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
          <polygon
            points="17.8,10.2 15.2,15.2 10.2,17.8 12.8,12.8"
            fill={CORAL}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="1.3" fill={PAPER} stroke={INK} strokeWidth="1" />
          <circle cx="14" cy="5.8" r="1" fill={PURPLE} />
        </svg>
      );
  }
}
