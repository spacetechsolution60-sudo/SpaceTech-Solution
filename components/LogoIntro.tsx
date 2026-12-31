'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SpaceTecWordmark from './SpaceTecWordmark';

/**
 * Exact ogspace.in-style 3D glowing logo splash intro:
 * Dark obsidian screen + shimmering purple pixel-square mosaic halo +
 * 3D rotating glowing purple rounded-square SpaceTec logo cube that zooms smoothly into the homepage.
 */
export default function LogoIntro() {
  const [visible, setVisible] = useState(true);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1450);

    const replayHandler = () => {
      setRunKey((k) => k + 1);
      setVisible(true);
    };

    window.addEventListener('spacetec-replay-intro', replayHandler);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('spacetec-replay-intro', replayHandler);
    };
  }, [runKey]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`intro-${runKey}`}
          className="logo-intro-overlay"
          role="dialog"
          aria-label="SpaceTec Solutions 3D opening animation"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }}
        >
          {/* Radial purple pixel-square mosaic halo matching ogspace.in */}
          <div className="intro-pixel-halo" aria-hidden="true" />
          <div className="intro-radial-bloom" aria-hidden="true" />

          <div className="intro-3d-stage">
            {/* 3D Floating Glowing Purple App-Icon Tile */}
            <motion.div
              className="intro-3d-cube"
              initial={{
                opacity: 0,
                scale: 0.35,
                rotateX: 38,
                rotateY: -55,
                rotateZ: -8
              }}
              animate={{
                opacity: 1,
                scale: [0.35, 1.08, 1],
                rotateX: [38, -8, 0],
                rotateY: [-55, 18, 0],
                rotateZ: [-8, 3, 0]
              }}
              transition={{
                duration: 1.15,
                times: [0, 0.65, 1],
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              {/* Glossy inner highlight */}
              <div className="intro-tile-sheen" />
              {/* Stylized SpaceTec logo mark inside the 3D purple square */}
              <img
                src="/spacetec-logo.png"
                alt="SpaceTec logo"
                className="intro-cube-logo"
              />
            </motion.div>

            {/* Clean animated vector wordmark beneath the 3D logo tile */}
            <motion.div
              className="intro-wordmark-under"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpaceTecWordmark animated glow />
            </motion.div>
          </div>

          <button
            type="button"
            className="intro-skip-btn"
            onClick={() => setVisible(false)}
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
