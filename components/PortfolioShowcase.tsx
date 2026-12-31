'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { projects, type ProjectItem } from '@/lib/site';

function getDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toUpperCase();
  } catch {
    return url.replace(/^https?:\/\//, '').replace(/\/.*$/, '').toUpperCase();
  }
}

function LivePreviewCard({
  p,
  idx,
  onPreview
}: {
  p: ProjectItem;
  idx: number;
  onPreview: (item: ProjectItem) => void;
}) {
  const domain = getDomain(p.url);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay: (idx % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="recent-work-card"
    >
      <button
        type="button"
        onClick={() => onPreview(p)}
        className="recent-shot-wrap recent-shot-btn"
        aria-label={`Open preview for ${p.name}`}
        style={{
          background: `radial-gradient(circle at 80% 18%, ${p.palette[0]}, ${p.palette[1]} 76%)`
        }}
      >
        {p.image ? (
          <img
            src={p.image}
            alt={`${p.name} live website preview`}
            className="recent-shot-img"
            loading="lazy"
          />
        ) : (
          <div className="recent-shot-fallback">
            <b>{p.name}</b>
            <span>{domain}</span>
          </div>
        )}

        <div className="recent-shot-overlay" />
        <span className="live-badge">
          <i /> LIVE
        </span>
        <span className="shot-corner-btn">
          <ArrowUpRight size={14} />
        </span>
      </button>

      <div className="recent-work-body">
        <span className="eyebrow" style={{ fontSize: 9.5 }}>
          {p.category.toUpperCase()} · {domain}
        </span>
        <h3>{p.name}</h3>
        <p>{p.tagline}</p>

        {p.tags && p.tags.length > 0 && (
          <div className="recent-tags">
            {p.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <div className="recent-work-foot">
          <button
            type="button"
            onClick={() => onPreview(p)}
            className="recent-link-plain recent-link-btn"
          >
            See the project <ArrowUpRight size={14} />
          </button>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="recent-visit-pill"
          >
            Visit website <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function PortfolioShowcase({
  featuredOnly = false,
  showControls = true
}: {
  featuredOnly?: boolean;
  showControls?: boolean;
}) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const visible = useMemo(() => {
    let base = featuredOnly ? projects.slice(0, 6) : projects;
    if (category !== 'All') {
      base = base.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      base = base.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      );
    }
    return base;
  }, [category, featuredOnly, query]);

  return (
    <div>
      {showControls && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            marginBottom: 26
          }}
        >
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 230 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--muted)'
              }}
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search portfolio projects"
              style={{
                width: '100%',
                padding: '10px 14px 10px 38px',
                borderRadius: 999,
                border: '1px solid var(--line-soft)',
                background: 'var(--surface)',
                color: 'var(--text)',
                fontSize: 12.5,
                outline: 'none'
              }}
            />
          </div>
        </div>
      )}

      <motion.div layout className="work-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p, idx) => (
            <LivePreviewCard
              key={p.no}
              p={p}
              idx={idx}
              onPreview={setSelected}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '48px 0' }}>
          No projects match &ldquo;{query}&rdquo;. Try another filter.
        </p>
      )}

      {/* Animated Project Quick-View Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="work-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="work-modal-card"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="work-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close project preview"
              >
                <X size={18} />
              </button>

              <div
                className="work-modal-shot"
                style={{
                  background: `radial-gradient(circle at 80% 18%, ${selected.palette[0]}, ${selected.palette[1]} 76%)`
                }}
              >
                {selected.image ? (
                  <img src={selected.image} alt={selected.name} />
                ) : (
                  <div className="recent-shot-fallback">
                    <b>{selected.name}</b>
                    <span>{getDomain(selected.url)}</span>
                  </div>
                )}
              </div>

              <div className="work-modal-body">
                <span className="eyebrow">
                  {selected.category} · {getDomain(selected.url)}
                </span>
                <h3>{selected.name}</h3>
                <p>{selected.tagline}</p>

                {selected.tags && (
                  <div className="recent-tags">
                    {selected.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-purple btn-sm"
                  >
                    Visit live website <ArrowUpRight size={14} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelected(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
