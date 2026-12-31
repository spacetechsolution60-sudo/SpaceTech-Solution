'use client';

import { motion } from 'framer-motion';
import { processStack } from '@/lib/site';

export default function ProcessStack() {
  return (
    <div className="process-stack">
      {processStack.map((step, idx) => (
        <motion.div
          key={step.no}
          className="process-bar"
          style={{ background: step.gradient }}
          initial={{ opacity: 0, x: -38, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          whileHover={{ x: 6, scale: 1.01 }}
          viewport={{ once: false, amount: 0.28 }}
          transition={{
            duration: 0.58,
            delay: idx * 0.11,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <div className="process-bar-left">
            <span className="process-bar-no">{step.no}</span>
            <div>
              <small>{step.phase}</small>
              <h3>{step.title}</h3>
            </div>
          </div>
          <p>{step.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
