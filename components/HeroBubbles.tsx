'use client';

const bubbles = [
  { size: 220, left: '6%', top: '18%', dur: '16s', delay: '0s', opacity: 0.24 },
  { size: 140, left: '78%', top: '14%', dur: '13s', delay: '-3s', opacity: 0.3 },
  { size: 96, left: '86%', top: '62%', dur: '11s', delay: '-5s', opacity: 0.28 },
  { size: 170, left: '16%', top: '68%', dur: '18s', delay: '-2s', opacity: 0.22 },
  { size: 68, left: '34%', top: '20%', dur: '10s', delay: '-4s', opacity: 0.32 },
  { size: 54, left: '66%', top: '28%', dur: '12s', delay: '-6s', opacity: 0.28 },
  { size: 42, left: '48%', top: '76%', dur: '9s', delay: '-1s', opacity: 0.34 },
  { size: 84, left: '54%', top: '10%', dur: '14s', delay: '-7s', opacity: 0.24 },
  { size: 32, left: '24%', top: '42%', dur: '8s', delay: '-3s', opacity: 0.42 },
  { size: 28, left: '74%', top: '52%', dur: '10s', delay: '-2s', opacity: 0.38 },
  { size: 22, left: '42%', top: '34%', dur: '7.5s', delay: '-5s', opacity: 0.4 },
  { size: 36, left: '91%', top: '36%', dur: '11.5s', delay: '-4s', opacity: 0.3 }
];

const sparkles = [
  { left: '12%', top: '32%', delay: '0s' },
  { left: '28%', top: '16%', delay: '1.1s' },
  { left: '44%', top: '24%', delay: '2.2s' },
  { left: '62%', top: '18%', delay: '0.6s' },
  { left: '76%', top: '34%', delay: '1.7s' },
  { left: '88%', top: '24%', delay: '2.8s' },
  { left: '19%', top: '58%', delay: '1.4s' },
  { left: '36%', top: '72%', delay: '0.3s' },
  { left: '69%', top: '68%', delay: '2.1s' },
  { left: '84%', top: '76%', delay: '0.9s' },
  { left: '52%', top: '58%', delay: '1.9s' },
  { left: '9%', top: '78%', delay: '2.5s' }
];

export default function HeroBubbles() {
  return (
    <div className="hero-bubbles-layer" aria-hidden="true">
      <div className="hero-diagonal-beam" />
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="hero-bubble"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
            opacity: b.opacity,
            animationDuration: b.dur,
            animationDelay: b.delay
          }}
        />
      ))}
      {sparkles.map((s, i) => (
        <span
          key={`sp-${i}`}
          className="hero-sparkle"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay
          }}
        />
      ))}
    </div>
  );
}
