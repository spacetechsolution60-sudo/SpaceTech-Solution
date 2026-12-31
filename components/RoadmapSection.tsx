'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { roadmapStages } from '@/lib/site';

export default function RoadmapSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section roadmap-section">
      <div className="wrap">
        <div className="section-header">
          <div>
            <span className="eyebrow">Project Journey</span>
            <h2>
              Know where your project is at{' '}
              <span className="accent-text">every stage</span>
            </h2>
          </div>
          <p>
            From the first discovery call to launch and ongoing SEO growth, you
            always have full visibility into progress and milestones.
          </p>
        </div>

        <div className="roadmap-stage">
          <div className="roadmap-svg-wrap" aria-hidden="true">
            <svg viewBox="0 0 1200 220" fill="none">
              <defs>
                <linearGradient id="roadGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#581c87" />
                  <stop offset="35%" stopColor="#9333ea" />
                  <stop offset="70%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
              </defs>

              {/* Soft outer ribbon glow */}
              <path
                d="M 20 110 C 190 25, 310 195, 480 120 C 650 45, 760 190, 930 105 C 1035 55, 1110 85, 1180 100"
                stroke="url(#roadGrad)"
                strokeWidth="36"
                strokeLinecap="round"
                opacity="0.28"
              />
              {/* Main 3D purple highway */}
              <path
                d="M 20 110 C 190 25, 310 195, 480 120 C 650 45, 760 190, 930 105 C 1035 55, 1110 85, 1180 100"
                stroke="url(#roadGrad)"
                strokeWidth="22"
                strokeLinecap="round"
              />
              {/* Animated dashed center lane */}
              <path
                className="roadmap-dash"
                d="M 20 110 C 190 25, 310 195, 480 120 C 650 45, 760 190, 930 105 C 1035 55, 1110 85, 1180 100"
                stroke="rgba(255,255,255,0.72)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {[
                { cx: 185, cy: 76 },
                { cx: 465, cy: 126 },
                { cx: 745, cy: 120 },
                { cx: 1030, cy: 78 }
              ].map((pt, i) => (
                <g
                  key={i}
                  onClick={() => setActive(i)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={active === i ? 20 : 13}
                    fill="#a855f7"
                    opacity={active === i ? 0.38 : 0.2}
                  />
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={active === i ? 9 : 6}
                    fill="#ffffff"
                    stroke="#7c3aed"
                    strokeWidth="3"
                  />
                </g>
              ))}
            </svg>
          </div>

          <div className="roadmap-cards">
            {roadmapStages.map((stage, i) => (
              <motion.button
                key={stage.no}
                type="button"
                className={`roadmap-card ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                whileHover={{ y: -4 }}
                style={{ textAlign: 'left' }}
              >
                <small>STAGE {stage.no}</small>
                <h4>{stage.title}</h4>
                <p>{stage.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
