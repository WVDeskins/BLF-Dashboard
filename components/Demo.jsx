'use client';
// Demo shell: choose crop, device and design phase from the URL,
// e.g. /?crop=blueberry&phase=long&device=mobile
// With no crop or preset in the URL it opens on the company view (All ranches).
// The map only shows the crops the selected customer is set up for.
import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ScanSummary from './ScanSummary';
import CompanyOverview from './CompanyOverview';
import { propOptions } from '../lib/propDefaults';
import { mapCropIds } from '../lib/navigation';
import { useSettings } from '../lib/settings/store';

// Wait for the saved customer to load so the map never flashes another customer's crops.
export default function Demo() {
  const { ready } = useSettings();
  return ready ? <DemoView /> : null;
}

function DemoView() {
  const q = useSearchParams();
  const { crops } = useSettings();
  const allowedCrops = useMemo(() => mapCropIds(crops), [crops]);
  const cropKey = allowedCrops.join(',');

  const pick = (k) => { const v = q.get(k); return v && (!propOptions[k] || propOptions[k].includes(v)) ? v : undefined; };
  const urlProps = {};
  ['crop', 'device', 'phase', 'panelSide', 'imgBar', 'preset'].forEach((k) => { const v = pick(k); if (v) urlProps[k] = v; });
  // A crop in the URL that this customer does not have is ignored, so the map opens on the company view.
  if (urlProps.crop && !allowedCrops.includes(urlProps.crop)) delete urlProps.crop;

  const [entry, setEntry] = useState(() => (urlProps.crop || urlProps.preset ? null : { level: 'company', n: 0 }));
  const openCompany = () => setEntry((e) => ({ level: 'company', n: (e ? e.n : 0) + 1 }));
  const openRanch = (r) => setEntry((e) => ({ level: 'ranch', n: (e ? e.n : 0) + 1, crop: r.crop, phase: r.phase, name: r.name }));

  // Switching customer while inside a ranch of a crop the new customer lacks goes back to the company view.
  const ranchAllowed = entry && entry.level === 'ranch' && allowedCrops.includes(entry.crop);
  if (entry && (entry.level === 'company' || (entry.level === 'ranch' && !ranchAllowed))) {
    return <CompanyOverview key={`${entry.n}:${cropKey}`} allowedCrops={allowedCrops} onOpenRanch={openRanch} />;
  }

  const props = { ...urlProps, allowedCrops };
  if (entry && entry.level === 'ranch') {
    props.crop = entry.crop;
    props.preset = 'ranch';
    if (entry.phase) props.phase = entry.phase;
    props.ranchLabel = entry.name;
  }
  const mobile = props.device === 'mobile';
  // remount when the crop, device, customer or entry changes so the panel starts fresh
  const key = (props.crop || '') + (props.device || '') + (entry ? entry.n : '') + cropKey;
  const panel = <ScanSummary key={key} {...props} onOpenCompany={openCompany} />;
  if (!mobile) return panel;
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f0f0f' }}>
      <div style={{ width: 402, height: 874, overflow: 'hidden', borderRadius: 32, border: '1px solid #333333' }}>{panel}</div>
    </div>
  );
}
