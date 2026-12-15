'use client';
// Ranch summary footer, laid out exactly like the block summary footer
// (coverage, plants, camera, model version, details button) with ranch-level values.
import React, { useEffect, useRef, useState } from 'react';

const TOTAL_BLOCKS = 11;
const CAMERA = '010';
const MODEL = 7;

const itemStyle = { display: 'flex', alignItems: 'center', gap: '6px' };
const iconStyle = { flex: 'none', color: '#999999' };

function leadingNumber(text) {
  const match = String(text || '').match(/[\d,.]+/);
  return match ? Number(match[0].replace(/,/g, '')) : 0;
}

function shortCount(v) {
  return v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(v);
}

function DetailRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '32px' }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={iconStyle}>{icon}</svg>
      <span style={{ flex: '1 1 auto', color: '#999999', whiteSpace: 'nowrap' }}>{label}</span>
      <span style={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{value}</span>
    </div>
  );
}

export default function RanchFooter({ V, scanned: scannedProp, totalBlocks = TOTAL_BLOCKS, plants: plantsProp, label = 'Ranch details', leadRows = null }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const scanned = scannedProp ?? leadingNumber(V.footBlocks);
  const plants = plantsProp ?? leadingNumber(V.footPlants);
  const cov = Math.round((scanned / (totalBlocks || 1)) * 100);

  return (
    <div role="group" aria-label="Scan details" style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', padding: '8px 24px 20px', fontSize: '12px', color: '#FFFFFF', fontVariantNumeric: 'tabular-nums' }}>
      <span title={V.footBlocksTip || `${scanned} of ${totalBlocks} blocks scanned, ${cov}%`} style={itemStyle}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={iconStyle}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
        <span>{cov}%</span>
      </span>
      <span title={V.footPlantsTip || `Estimated plants seen: ${plants.toLocaleString('en-US')}`} style={itemStyle}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={iconStyle}><path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4M5 21h14" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
        <span>{shortCount(plants)}</span>
      </span>
      <span title="Camera used for this scan" style={itemStyle}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={iconStyle}><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4zM9 13a3 3 0 1 0 6 0a3 3 0 1 0-6 0" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
        <span>{CAMERA}</span>
      </span>
      <span title="Model version run on this scan">{'v' + MODEL}</span>
      <span ref={wrapRef} style={{ position: 'relative', display: 'inline-flex', marginLeft: 'auto' }}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={label}
          title={label}
          style={{ width: '28px', height: '28px', margin: '-6px -6px -6px 0', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, border: 0, borderRadius: '8px', background: open ? 'rgba(255,255,255,0.08)' : 'transparent', color: '#999999', cursor: 'pointer' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11V16.5"></path><circle cx="12" cy="7.75" r="0.6" fill="currentColor"></circle></svg>
        </button>
        {open ? (
          <div role="dialog" aria-label={label} style={{ position: 'absolute', bottom: 'calc(100% + 6px)', right: '-6px', zIndex: 20, width: '248px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '2px', padding: '12px 14px', border: '1px solid #333333', borderRadius: '10px', background: '#1C1C1C', color: '#FFFFFF', fontSize: '14px' }}>
            <div style={{ paddingBottom: '6px', fontSize: '12px', lineHeight: '16px', color: '#999999' }}>{label}</div>
            {leadRows ? leadRows.map((r) => <DetailRow key={r.label} label={r.label} value={r.value} icon={r.icon} />) : null}
            <DetailRow
              label="Blocks scanned"
              value={`${scanned} of ${totalBlocks}`}
              icon={<><path d="M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4Z" /><path d="M14 14H20V20H14Z" strokeDasharray="2 2" /></>}
            />
            <DetailRow
              label="Plants seen"
              value={plants.toLocaleString('en-US')}
              icon={<path d="M12 21V11M12 11C12 7 9 5 5 5C5 9 8 11 12 11ZM12 14C12 10.5 14.5 9 18 9C18 12.5 15.5 14 12 14Z" />}
            />
            <DetailRow
              label="Area scanned"
              value={String(V.footArea || '').replace(/\s*scanned$/, '')}
              icon={<path d="M4 4H20V20H4Z M4 9H20 M9 4V20" />}
            />
          </div>
        ) : null}
      </span>
    </div>
  );
}
