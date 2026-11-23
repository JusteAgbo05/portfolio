import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface PhotoCarouselProps {
  photos: string[];
  intervalMs?: number;
  label: string;
  photoAlt: string;
  previousLabel: string;
  nextLabel: string;
  playLabel: string;
  pauseLabel: string;
}

export function PhotoCarousel({
  photos,
  intervalMs = 9000,
  label,
  photoAlt,
  previousLabel,
  nextLabel,
  playLabel,
  pauseLabel,
}: PhotoCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (paused || hovered || photos.length <= 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [paused, hovered, photos.length, intervalMs]);

  function showPhoto(nextIndex: number) {
    setIndex((nextIndex + photos.length) % photos.length);
  }

  return (
    <div
      className="relative overflow-hidden rounded-xl aspect-4/5"
      role="group"
      aria-label={label}
      style={{
        border: '0.5px solid var(--line)',
        background: 'var(--surface)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* coins "detection frame", cohérents avec le reste du design system */}
      <span
        className="absolute top-3 left-3 w-4 h-4 z-10"
        style={{ borderTop: '2px solid var(--amber)', borderLeft: '2px solid var(--amber)' }}
      />
      <span
        className="absolute top-3 right-3 w-4 h-4 z-10"
        style={{ borderTop: '2px solid var(--amber)', borderRight: '2px solid var(--amber)' }}
      />
      <span
        className="absolute bottom-3 left-3 w-4 h-4 z-10"
        style={{ borderBottom: '2px solid var(--amber)', borderLeft: '2px solid var(--amber)' }}
      />
      <span
        className="absolute bottom-3 right-3 w-4 h-4 z-10"
        style={{ borderBottom: '2px solid var(--amber)', borderRight: '2px solid var(--amber)' }}
      />

      {photos.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={photoAlt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: i === index ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
        />
      ))}

      <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between">
        <button
          type="button"
          aria-label={previousLabel}
          onClick={() => showPhoto(index - 1)}
          className="w-9 h-9 inline-flex items-center justify-center rounded-full"
          style={{ color: 'var(--text)', background: 'var(--header-bg)', backdropFilter: 'blur(8px)' }}
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${photoAlt} ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => showPhoto(i)}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === index ? '18px' : '8px',
                background: i === index ? 'var(--amber)' : 'var(--text-muted)',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={nextLabel}
          onClick={() => showPhoto(index + 1)}
          className="w-9 h-9 inline-flex items-center justify-center rounded-full"
          style={{ color: 'var(--text)', background: 'var(--header-bg)', backdropFilter: 'blur(8px)' }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <button
        type="button"
        aria-label={paused ? playLabel : pauseLabel}
        onClick={() => setPaused((value) => !value)}
        className="absolute top-3 right-3 z-10 w-9 h-9 inline-flex items-center justify-center rounded-full"
        style={{ color: 'var(--text)', background: 'var(--header-bg)', backdropFilter: 'blur(8px)' }}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}