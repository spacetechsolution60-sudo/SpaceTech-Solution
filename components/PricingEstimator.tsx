'use client';

import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { estimatorAddons, pricingPlans, site } from '@/lib/site';

export default function PricingEstimator() {
  const [baseIdx, setBaseIdx] = useState(1); // default e-Commerce Standard
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const basePlan = pricingPlans[baseIdx];
  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonTotal = estimatorAddons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const isCustom = basePlan.price === 0;
  const total = basePlan.price + addonTotal;

  const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  const sendEstimate = () => {
    const picked = estimatorAddons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => `- ${a.label} (${formatINR(a.price)})`)
      .join('\n');

    const text = [
      'Hi SpaceTec Solutions! I used your pricing estimator:',
      `Base Plan: ${basePlan.name} (${basePlan.priceLabel})`,
      picked ? `Add-ons:\n${picked}` : 'Add-ons: None',
      `Estimated Total: ${isCustom ? 'Custom quote requested' : formatINR(total)}`,
      '',
      'Please share the next steps and demo timeline.'
    ].join('\n');

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="estimator-box">
      <div>
        <span className="eyebrow">Interactive Estimator</span>
        <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, margin: '10px 0 8px' }}>
          Build your custom <span className="accent-text">quote</span>
        </h3>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 22px' }}>
          Select a starting plan and toggle optional add-ons to estimate your investment instantly.
        </p>

        <div className="chip-selector" style={{ marginBottom: 22 }}>
          {pricingPlans.map((plan, idx) => (
            <button
              key={plan.name}
              type="button"
              className={`sel-chip ${baseIdx === idx ? 'active' : ''}`}
              onClick={() => setBaseIdx(idx)}
            >
              {plan.name} ({plan.priceLabel})
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          {estimatorAddons.map((addon) => {
            const active = selectedAddons.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => toggleAddon(addon.id)}
                className={`addon-toggle ${active ? 'active' : ''}`}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                  <span
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 6,
                      display: 'grid',
                      placeItems: 'center',
                      border: '1px solid var(--line)',
                      background: active ? '#9333ea' : 'transparent',
                      color: '#fff'
                    }}
                  >
                    {active && <Check size={13} />}
                  </span>
                  {addon.label}
                </span>
                <b style={{ fontSize: 12.5, color: 'var(--purple-light)' }}>
                  +{formatINR(addon.price)}
                </b>
              </button>
            );
          })}
        </div>
      </div>

      <div className="estimator-summary">
        <span className="eyebrow">Estimated Investment</span>
        <div className="estimator-total">
          {isCustom ? 'Custom Quote' : formatINR(total)}
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--text-soft)', lineHeight: 1.65, margin: '0 0 22px' }}>
          {isCustom
            ? `Includes custom scope plus ${selectedAddons.length} selected add-on${selectedAddons.length === 1 ? '' : 's'}.`
            : `${basePlan.name} (${basePlan.priceLabel}) + ${selectedAddons.length} add-on${selectedAddons.length === 1 ? '' : 's'} (${formatINR(addonTotal)}).`}
        </p>

        <button type="button" onClick={sendEstimate} className="btn btn-purple" style={{ width: '100%' }}>
          <MessageCircle size={16} /> Send Estimate on WhatsApp
        </button>

        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 11, color: 'var(--muted)', margin: '14px 0 0' }}>
          Demo first <ArrowRight size={12} /> Approve <ArrowRight size={12} /> Pay advance
        </p>
      </div>
    </div>
  );
}
