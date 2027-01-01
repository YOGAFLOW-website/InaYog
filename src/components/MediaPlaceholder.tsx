import { useState } from 'react';
import { Camera } from 'lucide-react';

interface MediaPlaceholderProps {
  src: string;
  alt: string;
  label: string;
  hint: string;
  aspectRatio?: string;
  tone?: 'mint' | 'cream' | 'night';
  children?: React.ReactNode;
}

/**
 * Displays a real image when placed in public/assets/media/.
 * Falls back cleanly to a quiet editorial art-direction frame until supplied.
 */
export function MediaPlaceholder({
  src,
  alt,
  label,
  hint,
  aspectRatio = '4 / 3',
  tone = 'cream',
  children,
}: MediaPlaceholderProps) {
  const [missing, setMissing] = useState(false);

  if (!missing) {
    return (
      <figure
        style={{
          borderRadius: 'var(--radius-m)',
          overflow: 'hidden',
          border: tone === 'night' ? '1px solid var(--hairline-dark)' : '1px solid var(--hairline)',
          aspectRatio,
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setMissing(true)}
        />
      </figure>
    );
  }

  return (
    <figure
      className={`media-slot ${
        tone === 'cream' ? 'media-slot--cream' : tone === 'night' ? 'media-slot--night' : ''
      }`}
      style={{ aspectRatio }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px 0',
        }}
      >
        {children || (
          <Camera
            size={28}
            strokeWidth={1.5}
            style={{ opacity: 0.42 }}
            aria-hidden="true"
          />
        )}
      </div>
      <figcaption className="media-slot__meta">
        <span className="media-slot__label">{label}</span>
        <span className="media-slot__hint">{hint}</span>
      </figcaption>
    </figure>
  );
}
