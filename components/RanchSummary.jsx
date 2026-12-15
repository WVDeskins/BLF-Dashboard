'use client';
// React host for the ranch summary (all blocks in view): keeps one RanchSummaryLogic instance
// and re-renders when it calls setState.
import React, { useEffect, useReducer, useRef } from 'react';
import RanchSummaryLogic from '../lib/ranchSummaryLogic';
import RanchSummaryView from './RanchSummaryView';

export default function RanchSummary({ crop, phase, onOpenBlock, onOpenCompany, ranchLabel }) {
  const [, rerender] = useReducer((n) => n + 1, 0);
  const ref = useRef(null);
  if (!ref.current) ref.current = new RanchSummaryLogic();
  const logic = ref.current;
  logic.props = { crop: crop || 'grapes', phase: phase || 'near' };
  logic._rerender = rerender;

  useEffect(() => {
    // Re-attach on every mount: React Strict Mode runs cleanup then re-mounts without re-rendering.
    logic._rerender = rerender;
    return () => { logic._rerender = null; };
  }, [logic]);

  const V = logic.renderVals();
  if (Array.isArray(V.blocks)) {
    // The prototype logic never sets isBtn, but the button carries the block fill and click target.
    // It only pins a block in place; in this app a map block opens its block summary.
    const ranchCrop = logic.cfg(logic.st().r).crop;
    V.blocks = V.blocks.map((bk) => ({
      ...bk,
      isBtn: true,
      pick: onOpenBlock ? () => onOpenBlock(ranchCrop) : bk.pick,
    }));
  }

  // Opened from the company view: show the ranch name that was clicked, while still on that crop.
  const entryCrop = crop || 'grapes';
  if (ranchLabel && logic.cfg(logic.st().r).crop === entryCrop) {
    const original = V.ranchName;
    V.ranchName = ranchLabel;
    if (Array.isArray(V.ranchOpts)) V.ranchOpts = V.ranchOpts.map((o) => (o.label === original ? { ...o, label: ranchLabel } : o));
  }
  if (onOpenCompany && Array.isArray(V.ranchOpts)) {
    V.ranchOpts = [{ label: 'All ranches', meta: 'Company', pressed: 'false', bg: 'transparent', weight: 400, fg: '#FFFFFF', pick: onOpenCompany }, ...V.ranchOpts];
  }

  return <RanchSummaryView V={V} />;
}
