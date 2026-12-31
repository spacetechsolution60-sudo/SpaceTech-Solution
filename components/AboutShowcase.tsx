'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

type Slide = {
  id: string;
  word: string;
  caption: string;
  color: string;
  grid: string[];
};

const slides: Slide[] = [
  {
    id: 'web',
    word: 'WEB',
    caption: 'Websites and online stores',
    color: '#a855f7',
    grid: [
      '01111111111110',
      '10000000000001',
      '10101000000001',
      '11111111111111',
      '10010010010001',
      '10001001001001',
      '10000000000001',
      '01111111111110',
      '00000011000000',
      '00001111110000'
    ]
  },
  {
    id: 'app',
    word: 'APP',
    caption: 'Android and iOS apps',
    color: '#38bdf8',
    grid: [
      '00011111111000',
      '00100011000100',
      '00100000000100',
      '00101100110100',
      '00101100110100',
      '00100000000100',
      '00101111110100',
      '00100000000100',
      '00100011000100',
      '00011111111000'
    ]
  },
  {
    id: 'crm',
    word: 'CRM',
    caption: 'Custom CRM & automation',
    color: '#34d399',
    grid: [
      '11110000001111',
      '10010011001001',
      '11111100111111',
      '00000011000000',
      '00011111111000',
      '00010011001000',
      '11111100111111',
      '10010011001001',
      '11110000001111',
      '00000111100000'
    ]
  },
  {
    id: 'seo',
    word: 'SEO',
    caption: '2.24M+ organic impressions',
    color: '#fb923c',
    grid: [
      '00000000000111',
      '00000000001011',
      '00000000010001',
      '00000001100000',
      '00000110000110',
      '00011000000110',
      '01100000110110',
      '00001100110110',
      '00001100110110',
      '11111111111111'
    ]
  }
];

export default function AboutShowcase() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const current = slides[idx];

  return (
    <div className="intro-grid">
      <div className="intro-copy">
        <span className="eyebrow">// ABOUT US</span>
        <h2>
          We are a software company that believes good technology should make
          daily work simple. We design and build websites, apps and online
          stores where{' '}
          <span style={{ color: '#a855f7', fontWeight: 700 }}>
            quality comes first,
          </span>{' '}
          from the first sketch to the support after launch.
        </h2>

        <Link href="/about" className="btn btn-purple">
          More about us
          <span
            className="btn-icon-circle"
            style={{ background: '#ffffff', color: '#7c3aed' }}
          >
            <ArrowRight size={13} />
          </span>
        </Link>
      </div>

      <div className="about-pixel-card" style={{ ['--slide-accent' as string]: current.color }}>
        <div className="about-pixel-bg" aria-hidden="true" />
        <div className="about-pixel-glow" aria-hidden="true" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="about-pixel-content"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.06, y: -12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pixel-icon-grid" aria-hidden="true">
              {current.grid.map((row, r) => (
                <div className="pixel-row" key={r}>
                  {row.split('').map((cell, c) => (
                    <span
                      key={c}
                      className={`pixel-cell ${cell === '1' ? 'on' : ''}`}
                      style={
                        cell === '1'
                          ? {
                              background:
                                r === 2 || r === 5 ? current.color : '#f5f3ff',
                              boxShadow:
                                r === 2 || r === 5
                                  ? `0 0 10px ${current.color}`
                                  : '0 0 8px rgba(255,255,255,0.45)'
                            }
                          : undefined
                      }
                    />
                  ))}
                </div>
              ))}
            </div>

            <div className="pixel-word" style={{ color: current.color }}>
              {current.word}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="about-pixel-footer">
          <span
            className="about-pixel-caption"
            style={{ background: current.color }}
          >
            {current.caption}
          </span>

          <div className="about-pixel-dots" role="tablist" aria-label="About slides">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={s.caption}
                className={`pixel-dot-btn ${i === idx ? 'active' : ''}`}
                onClick={() => setIdx(i)}
                style={i === idx ? { borderColor: current.color } : undefined}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
