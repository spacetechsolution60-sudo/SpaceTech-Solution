'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { site } from '@/lib/site';
import SpaceTecBot from './SpaceTecBot';

/** Exact official WhatsApp brand logo SVG */
function OfficialWhatsAppIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.31.6 4.48 1.66 6.36L3 29l6.82-1.63A12.93 12.93 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.06 0-3.98-.6-5.6-1.63l-.4-.25-4.05.97.99-3.94-.26-.41A10.56 10.56 0 015.38 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62z"
        fill="#FFFFFF"
      />
      <path
        d="M21.84 18.67c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function FloatingDock() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hi SpaceTec Solutions! I would like to discuss a project.'
  )}`;

  return (
    <div className="floating-dock">
      {showTop && (
        <button
          type="button"
          className="dock-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      <SpaceTecBot />

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-btn wa"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <OfficialWhatsAppIcon size={28} />
      </a>
    </div>
  );
}
