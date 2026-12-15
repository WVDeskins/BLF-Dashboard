'use client';
// React host for the scan summary panel: keeps one ScanSummaryLogic instance,
// re-renders when it calls setState, and runs its mount / unmount hooks.
import React, { useEffect, useReducer, useRef } from 'react';
import ScanSummaryLogic from '../lib/scanSummaryLogic';
import propDefaults from '../lib/propDefaults';
import ScanSummaryView from './ScanSummaryView';
import RanchSummary from './RanchSummary';

// Block-summary block index for each crop (matches CROPB in scanSummaryLogic).
const CROP_BLOCK = { grapes: 0, blueberry: 1, citrus: 2, growth: 3 };

export default function ScanSummary(props) {
  const [, rerender] = useReducer((n) => n + 1, 0);
  const ref = useRef(null);
  if (!ref.current) ref.current = new ScanSummaryLogic();
  const logic = ref.current;
  logic.props = { ...propDefaults, ...props };
  logic._rerender = rerender;

  useEffect(() => {
    // Re-attach on every mount: React Strict Mode runs cleanup then re-mounts without re-rendering.
    logic._rerender = rerender;
    if (logic.componentDidMount) logic.componentDidMount();
    return () => { logic._rerender = null; if (logic.componentWillUnmount) logic.componentWillUnmount(); };
  }, [logic]);

  const s = logic.st();
  if (s.b < 0 && s.pt == null) {
    const openBlock = (crop) => {
      const b = CROP_BLOCK[crop] ?? 0;
      logic._tx = 0; logic._ty = 0; logic._mask = null; logic._poly = [];
      logic.setState({ r: 0, b, lastB: b, scope: 'block', open: null, view: 'count', solo: null, offM: false, offE: false, hide: {}, mHide: {}, pf: null, menu: null, hover: null, pin: null, sel: null });
    };
    return <RanchSummary crop={logic.cropOf(s.r, s.lastB)} phase={s.phase || logic.props.phase} onOpenBlock={openBlock} onOpenCompany={props.onOpenCompany} ranchLabel={props.ranchLabel} />;
  }
  const V = logic.renderVals();
  return <ScanSummaryView V={V} />;
}
