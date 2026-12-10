import Link from "next/link";
import { SITE_CONFIG } from "@/lib/siteData";

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="11"
          fill="#0F161E"
          stroke="rgba(20, 184, 166, 0.35)"
        />
        <path
          d="M9 21C12.5 29.5 20.5 32 28.5 27.5C32.2 25.4 34.8 22 36 18"
          stroke="#14B8A6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M12 16.5L17.5 22L23.5 14L29 20.5L35 13"
          stroke="#5EEAD4"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="35" cy="13" r="2.2" fill="#14B8A6" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span
          style={{
            fontFamily: "var(--font-jakarta), sans-serif",
            fontWeight: 800,
            fontSize: compact ? "0.98rem" : "1.05rem",
            color: "#F8FAFC",
            letterSpacing: "-0.01em",
          }}
        >
          {SITE_CONFIG.shortName}
        </span>
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 600,
            color: "#14B8A6",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Integrales · {SITE_CONFIG.domain}
        </span>
      </div>
    </Link>
  );
}
