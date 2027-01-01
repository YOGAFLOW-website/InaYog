interface ArchMotifProps {
  tone?: 'on-soft' | 'on-cream' | 'on-night' | 'on-deep-teal';
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
}

/**
 * Nested arches rising like a slow breath — kept one step away from the ground color
 * so they remain quiet background architecture.
 */
export function ArchMotif({
  tone = 'on-soft',
  position = 'bottom-right',
}: ArchMotifProps) {
  const stroke =
    tone === 'on-night'
      ? 'rgba(174, 238, 211, 0.09)'
      : tone === 'on-deep-teal'
      ? 'rgba(255, 241, 214, 0.11)'
      : tone === 'on-cream'
      ? 'rgba(12, 54, 56, 0.055)'
      : 'rgba(40, 122, 116, 0.075)';

  const posStyle: React.CSSProperties =
    position === 'bottom-left'
      ? { left: '-8%', bottom: '-12%' }
      : position === 'bottom-center'
      ? { left: '50%', bottom: '-18%', transform: 'translateX(-50%)' }
      : { right: '-6%', bottom: '-14%' };

  return (
    <svg
      width="560"
      height="420"
      viewBox="0 0 560 420"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        zIndex: 0,
        maxWidth: 'none',
        ...posStyle,
      }}
    >
      <path d="M40 420C40 210 148 56 280 56C412 56 520 210 520 420" stroke={stroke} strokeWidth="1.5" />
      <path d="M98 420C98 250 179 114 280 114C381 114 462 250 462 420" stroke={stroke} strokeWidth="1.5" />
      <path d="M156 420C156 286 211 172 280 172C349 172 404 286 404 420" stroke={stroke} strokeWidth="1.5" />
      <path d="M214 420C214 322 243 230 280 230C317 230 346 322 346 420" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}
