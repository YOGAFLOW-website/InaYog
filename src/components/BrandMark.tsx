import { useState } from 'react';

interface BrandMarkProps {
  variant?: 'color' | 'dark' | 'cream';
  showByline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SVG_PATHS: Record<string, string> = {
  'color-byline': '/assets/logos/inayog-by-yogaflow-color.svg',
  'dark-byline': '/assets/logos/inayog-by-yogaflow-dark.svg',
  color: '/assets/logos/inayog-horizontal-color.svg',
  dark: '/assets/logos/inayog-horizontal-dark.svg',
  cream: '/assets/logos/inayog-horizontal-cream.svg',
};

/**
 * BrandMark loads the official SVG from public/assets/logos/ when present.
 * Until those Drive files are dropped in, it renders the drawn arch-and-dot
 * seated figure mark alongside a restrained product attribution label.
 */
export function BrandMark({
  variant = 'color',
  showByline = false,
  size = 'md',
}: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const key = showByline && variant !== 'cream' ? `${variant}-byline` : variant;
  const src = SVG_PATHS[key] ?? SVG_PATHS.color;

  const height = size === 'sm' ? 26 : size === 'lg' ? 40 : 32;
  const ink =
    variant === 'dark' ? '#FFFDF2' : variant === 'cream' ? '#FFF1D6' : '#0C3638';
  const headColor = variant === 'cream' ? '#FFF1D6' : '#FF7A45';
  const muted =
    variant === 'dark'
      ? 'rgba(255, 253, 242, 0.72)'
      : variant === 'cream'
      ? 'rgba(255, 241, 214, 0.75)'
      : '#287A74';

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt="InaYog by Yoga Flow"
        height={height}
        style={{ height, width: 'auto' }}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? 8 : 10,
        lineHeight: 1,
      }}
      aria-label={showByline ? 'InaYog by Yoga Flow' : 'InaYog'}
    >
      {/* Drawn seated-figure symbol: an arch (shoulders) and a dot (head) */}
      <svg
        width={height}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="20" cy="11" r="4.6" fill={headColor} />
        <path
          d="M8.5 31C8.5 23.268 13.649 18 20 18C26.351 18 31.5 23.268 31.5 31"
          stroke={ink}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="23.5"
          x2="20"
          y2="31"
          stroke={ink}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      </svg>

      <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: size === 'sm' ? 16 : size === 'lg' ? 22 : 18,
            letterSpacing: '-0.02em',
            color: ink,
          }}
        >
          InaYog
        </span>
        {showByline && (
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: 10.5,
              letterSpacing: '0.01em',
              color: muted,
            }}
          >
            by yoga flow
          </span>
        )}
      </span>
    </span>
  );
}
