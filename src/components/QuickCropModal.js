'use client';

import { useState, useEffect } from 'react';
import { Crop, RotateCcw, X, Check } from 'lucide-react';

/**
 * Mobile & Desktop friendly Quick Crop modal using live percentage inset sliders
 * and 1-tap margin presets. Slices directly at full native image resolution.
 */
export default function QuickCropModal({ image, onApplyCrop, onClose }) {
  const sourceEl = image?.originalElement || image?.element;
  const [topPct, setTopPct] = useState(0);
  const [bottomPct, setBottomPct] = useState(0);
  const [leftPct, setLeftPct] = useState(0);
  const [rightPct, setRightPct] = useState(0);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!sourceEl) return null;

  const natW = sourceEl.naturalWidth || image.width || 800;
  const natH = sourceEl.naturalHeight || image.height || 600;
  const cropW = Math.max(20, Math.round(natW * (1 - (leftPct + rightPct) / 100)));
  const cropH = Math.max(20, Math.round(natH * (1 - (topPct + bottomPct) / 100)));

  const handleApply = () => {
    setApplying(true);
    const sx = Math.round((natW * leftPct) / 100);
    const sy = Math.round((natH * topPct) / 100);
    const sw = Math.max(20, natW - sx - Math.round((natW * rightPct) / 100));
    const sh = Math.max(20, natH - sy - Math.round((natH * bottomPct) / 100));

    const offCanvas = document.createElement('canvas');
    offCanvas.width = sw;
    offCanvas.height = sh;
    const ctx = offCanvas.getContext('2d');
    if (!ctx) {
      setApplying(false);
      return;
    }
    ctx.drawImage(sourceEl, sx, sy, sw, sh, 0, 0, sw, sh);
    const dataUrl = offCanvas.toDataURL('image/png');
    const croppedImg = new Image();
    croppedImg.onload = () => {
      onApplyCrop({
        ...image,
        element: croppedImg,
        src: dataUrl,
        width: croppedImg.naturalWidth,
        height: croppedImg.naturalHeight,
        originalElement: sourceEl,
      });
      setApplying(false);
      onClose();
    };
    croppedImg.src = dataUrl;
  };

  const applyPreset = (pct) => {
    setTopPct(pct);
    setBottomPct(pct);
    setLeftPct(pct);
    setRightPct(pct);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        backgroundColor: 'rgba(9, 9, 11, 0.72)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Crop Screenshot"
    >
      <div
        className="card-brutal"
        style={{
          width: '100%',
          maxWidth: '520px',
          maxHeight: '90vh',
          backgroundColor: 'var(--surface)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '8px 8px 0px var(--shadow-color)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderBottom: 'var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Crop size={17} />
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.98rem' }}>
              Quick Crop Screenshot
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: '2px solid var(--border-color)',
              borderRadius: 'var(--radius-xs)',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              color: 'var(--ink)',
            }}
            aria-label="Close crop modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Visual Preview with Crop Overlay */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxHeight: '220px',
              backgroundColor: '#09090B',
              border: '2px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              padding: '10px',
            }}
          >
            <div style={{ position: 'relative', display: 'inline-block', maxHeight: '196px' }}>
              <img
                src={sourceEl.src}
                alt="Crop preview"
                style={{
                  display: 'block',
                  maxWidth: '100%',
                  maxHeight: '196px',
                  objectFit: 'contain',
                  opacity: 0.92,
                }}
              />
              {/* Active Crop Frame */}
              <div
                style={{
                  position: 'absolute',
                  top: `${topPct}%`,
                  bottom: `${bottomPct}%`,
                  left: `${leftPct}%`,
                  right: `${rightPct}%`,
                  border: '2.5px dashed #FFD93D',
                  boxShadow: '0 0 0 9999px rgba(9, 9, 11, 0.55)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>

          {/* 1-Tap Margin Presets */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                { label: 'Reset (0%)', val: 0 },
                { label: 'Trim 5%', val: 5 },
                { label: 'Trim 10%', val: 10 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className="btn-brutal"
                  onClick={() => applyPreset(p.val)}
                  style={{
                    padding: '4px 10px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    backgroundColor: 'var(--card-bg-subtle)',
                    color: 'var(--ink)',
                    border: '1.5px solid var(--border-color)',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <span className="tag-mono" style={{ fontSize: '0.72rem' }}>
              {cropW} × {cropH}px
            </span>
          </div>

          {/* 4 Edge Sliders */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 14px' }}>
            {[
              { label: 'Top', val: topPct, set: setTopPct, max: Math.max(0, 90 - bottomPct) },
              { label: 'Bottom', val: bottomPct, set: setBottomPct, max: Math.max(0, 90 - topPct) },
              { label: 'Left', val: leftPct, set: setLeftPct, max: Math.max(0, 90 - rightPct) },
              { label: 'Right', val: rightPct, set: setRightPct, max: Math.max(0, 90 - leftPct) },
            ].map((edge) => (
              <div key={edge.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 700 }}>{edge.label}</span>
                  <span className="tag-mono">{edge.val}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={Math.min(45, edge.max)}
                  value={edge.val}
                  onChange={(e) => edge.set(Number(e.target.value))}
                  className="slider-brutal"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            borderTop: 'var(--border)',
            backgroundColor: 'var(--card-bg-subtle)',
            gap: '10px',
          }}
        >
          <button
            type="button"
            className="btn-brutal"
            onClick={() => applyPreset(0)}
            style={{
              padding: '7px 12px',
              fontSize: '0.78rem',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            className="btn-brutal btn-primary"
            onClick={handleApply}
            disabled={applying}
            style={{
              padding: '8px 16px',
              fontSize: '0.82rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Check size={14} />
            <span>{applying ? 'Cropping...' : 'Apply Crop'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
