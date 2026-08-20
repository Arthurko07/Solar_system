interface IconProps {
  className?: string;
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const PlayIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M8 5.4v13.2a1 1 0 0 0 1.53.85l10.2-6.6a1 1 0 0 0 0-1.7L9.53 4.55A1 1 0 0 0 8 5.4Z" />
  </svg>
);

export const PauseIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <rect x="6.4" y="5" width="4.1" height="14" rx="1.3" />
    <rect x="13.5" y="5" width="4.1" height="14" rx="1.3" />
  </svg>
);

export const OrbitIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9.2" ry="4.6" transform="rotate(-18 12 12)" />
    <circle cx="20" cy="8.4" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

export const TagIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M4 5.6A1.6 1.6 0 0 1 5.6 4h5.5c.42 0 .83.17 1.13.47l7.3 7.3a1.6 1.6 0 0 1 0 2.26l-5.5 5.5a1.6 1.6 0 0 1-2.26 0l-7.3-7.3A1.6 1.6 0 0 1 4 11.1V5.6Z" />
    <circle cx="8.6" cy="8.6" r="1.3" fill="currentColor" stroke="none" />
  </svg>
);

export const CrosshairIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <circle cx="12" cy="12" r="7.4" />
    <path d="M12 2.6v3.6M12 17.8v3.6M2.6 12h3.6M17.8 12h3.6" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
  </svg>
);

export const XIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </svg>
);

/* ---- статистические иконки ---- */

export const RulerIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M3.4 16.4 16.4 3.4l4.2 4.2L7.6 20.6l-4.2-4.2Z" />
    <path d="m7.2 12.6 1.9 1.9M10.4 9.4l1.9 1.9M13.6 6.2l1.9 1.9" />
  </svg>
);

export const DistanceIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <circle cx="5.6" cy="12" r="2.7" />
    <path d="M11 12h9.4m0 0-2.7-2.7M20.4 12l-2.7 2.7" />
  </svg>
);

export const PeriodIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.4V12l3.1 2" />
  </svg>
);

export const SpinIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
    <path d="M20 3.6V8h-4.4" />
  </svg>
);

export const MoonsIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M19.6 13.6A7.6 7.6 0 1 1 10.4 4.4a6.1 6.1 0 0 0 9.2 9.2Z" />
  </svg>
);

export const TempIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M10.4 4a1.9 1.9 0 0 1 3.8 0v9.1a4.1 4.1 0 1 1-3.8 0V4Z" />
    <circle cx="12.3" cy="16.9" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

export const MassIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M9.9 5.4a2.1 2.1 0 1 1 4.2 0" />
    <path d="M9.9 5.4H6.7L4.9 18a2 2 0 0 0 2 2.3h10.2a2 2 0 0 0 2-2.3l-1.8-12.6h-3.2" />
  </svg>
);

export const AgeIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" {...stroke} className={className}>
    <path d="M6.8 3.4h10.4M6.8 20.6h10.4" />
    <path d="M8 3.4v2.8c0 2.6 4 3.6 4 5.8s-4 3.2-4 5.8v2.8M16 3.4v2.8c0 2.6-4 3.6-4 5.8s4 3.2 4 5.8v2.8" />
  </svg>
);
