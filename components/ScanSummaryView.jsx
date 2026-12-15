'use client';
// Generated from the Claude Design artboard by convert.py. Markup only: every value comes from
// ScanSummaryLogic.renderVals() and arrives here as `V`.
import React from 'react';
import { AppNavigation } from './navigation/AppNavigation';

export default function ScanSummaryView({ V }) {
  return (
    <>

<div style={{"position": "relative", "display": "flex", "width": "100%", "height": "100vh", "minHeight": "640px", "overflow": "hidden", "background": "#161616", "color": "#FFFFFF", "fontFamily": "Inter, Helvetica, Arial, sans-serif", "fontSize": "14px", "lineHeight": "1.25rem", "WebkitFontSmoothing": "antialiased"}}>
{V.isDesk ? (<>
<AppNavigation />
</>) : null}
<div style={{"position": "relative", "flex": "1 1 auto", "minWidth": "0", "margin": V.mapMargin, "borderRadius": V.mapRadius, "overflow": "hidden", "background": "#161616"}}>

<canvas data-map="1" ref={V.mapRef} onClick={V.mapClick} onDoubleClick={V.mapDbl} onMouseDown={V.mapDown} onMouseMove={V.mapMove} onWheel={V.mapWheel} role="img" aria-label="Density point map of the scanned block. Each dot is one scan point, brighter where counts are higher. Select a point to open its image." style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block", "cursor": V.mapCursor}}></canvas>
{V.isMob ? (<>
<div aria-hidden="true" style={{"position": "absolute", "top": "0", "left": "0", "right": "0", "height": "54px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "padding": "0 30px 0 44px", "background": "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)", "fontSize": "17px", "fontWeight": "600", "pointerEvents": "none"}}>
<span>9:41</span>
<span style={{"position": "absolute", "top": "11px", "left": "50%", "width": "126px", "height": "37px", "marginLeft": "-63px", "borderRadius": "19px", "background": "#000000"}}></span>
<span style={{"display": "flex", "alignItems": "center", "gap": "6px"}}><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#FFFFFF"></rect><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#FFFFFF"></rect><rect x="10" y="3" width="3" height="9" rx="1" fill="#FFFFFF"></rect><rect x="15" y="0" width="3" height="12" rx="1" fill="#FFFFFF"></rect></svg><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5L5.6 8.9a3.4 3.4 0 0 1 4.8 0zM3.4 6.7a6.6 6.6 0 0 1 9.2 0l1.5-1.6a8.8 8.8 0 0 0-12.2 0zM.6 3.9a10.6 10.6 0 0 1 14.8 0L16 3.3 14.9 2.1a12.6 12.6 0 0 0-13.8 0L0 3.3z" fill="#FFFFFF"></path></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.5"></rect><rect x="2" y="2" width="18" height="9" rx="2" fill="#FFFFFF"></rect><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="#FFFFFF" fillOpacity="0.5"></path></svg></span>
</div>
<div aria-hidden="true" style={{"position": "absolute", "bottom": "8px", "left": "50%", "zIndex": "30", "width": "134px", "height": "5px", "marginLeft": "-67px", "borderRadius": "3px", "background": "#FFFFFF", "pointerEvents": "none"}}></div>
</>) : null}

{V.menuOpen ? (<>
<button type="button" onClick={V.closeMenu} aria-label="Close menu" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "padding": "0", "border": "0", "background": "transparent", "cursor": "default"}}></button>
</>) : null}


{V.showLegend ? (<>
<div role="group" aria-label="Map legend" style={{"position": "absolute", "bottom": V.legendBottom, "left": V.legendLeft, "right": V.legendRight, "color": "#FFFFFF", "textShadow": "0 1px 2px rgba(0,0,0,0.6)"}}>
<div style={{"width": "208px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "center", "gap": "6px", "padding": "6px 10px"}}>
<div style={{"fontSize": "12px", "lineHeight": "16px", "fontWeight": "500", "color": "#FFFFFF"}}>{V.legendTitle}</div>
<div style={{"height": "10px", "borderRadius": "4px", "background": V.legendRamp}}></div>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "color": "#E6E6E6", "fontVariantNumeric": "tabular-nums"}}>
<span>{V.legendLo}</span>
<span>{V.legendHi}</span>
</div>
</div>

</div>

<section aria-label="Scan summary" style={{"position": "absolute", "top": V.panelTop, "bottom": V.panelBottom, "zIndex": "5", "left": V.panelLeft, "right": V.panelRight, "width": V.panelW, "maxHeight": V.panelMaxH, "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "background": V.panelBg, "border": V.panelBorder, "boxShadow": V.panelShadow, "backdropFilter": V.panelFx, "WebkitBackdropFilter": V.panelFx, "borderRadius": V.panelRadius, "overflow": "visible", "paddingTop": "0px", "paddingRight": "0px", "paddingBottom": V.panelPadB, "paddingLeft": "0px", "gap": "0px"}}>
{V.isMob ? (<>
<button type="button" onClick={V.toggleMin} aria-expanded={V.bodyExpanded} aria-label={V.minLabel} style={{"flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "width": "100%", "height": "22px", "padding": "0", "border": "0", "borderRadius": "28px 28px 0 0", "background": "transparent", "cursor": "pointer"}}><span style={{"width": "36px", "height": "5px", "borderRadius": "3px", "background": "#666666"}}></span></button>
</>) : null}

<div style={{"display": "flex", "alignItems": "flex-start", "justifyContent": "space-between", "padding": "16px 14px 12px 20px", "paddingTop": V.headPadT, "paddingRight": "16px", "paddingBottom": V.headPadB, "paddingLeft": "24px", "gap": "0px"}}>
<div style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "0", "minWidth": "0"}}>
{V.showPoint ? (<>
<div style={{"display": "flex", "alignItems": "center", "gap": "6px", "marginLeft": "-8px"}}>
<button type="button" onClick={V.closePoint} aria-label="Close image and return to the block summary" title="Back to block summary" className="img-icon" style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6L18 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<h1 style={{"margin": "0", "fontSize": "18px", "lineHeight": "26px", "fontWeight": "500", "whiteSpace": "nowrap"}}>Image selection</h1>
</div>
<div style={{"marginTop": "4px", "fontSize": "14px", "lineHeight": "20px", "color": "#999999", "whiteSpace": "nowrap", "fontVariantNumeric": "tabular-nums"}}>{V.ptWhen}</div>
</>) : null}
{V.hdrBlock ? (<>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.ranchClick} aria-expanded={V.ranchExpanded} aria-label={V.ranchAria} title={V.ranchAria} style={{"display": "flex", "alignItems": "center", "gap": "2px", "minHeight": "22px", "padding": "0 4px 0 0", "marginLeft": "-4px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#999999", "fontSize": "14px", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M15 6L9 12L15 18"></path></svg><span>{V.ranchName}</span></button>
{V.mRanch ? (<>
<div role="group" aria-label={V.menuLabel} style={{"position": "absolute", "top": V.ddTop, "bottom": V.ddBot, "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.menuOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<h1 style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "fontWeight": "500", "minWidth": "0"}}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.toggleBlock} aria-expanded={V.blockExpanded} aria-label="Change block" style={{"display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "26px", "padding": "0 4px", "marginLeft": "-4px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "16px", "fontWeight": "500", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"fontSize": "18px"}}>{V.blockName}</span>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M17 15L12 20L7 15M17 9L12 4L7 9" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
{V.mBlock ? (<>
<div role="group" aria-label={V.menuLabel} style={{"position": "absolute", "top": V.ddTop, "bottom": V.ddBot, "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.menuOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</h1>
</>) : null}
{V.showMinLine ? (<><div style={{"marginTop": "4px", "fontSize": "14px", "lineHeight": "20px", "color": "#999999", "whiteSpace": "nowrap", "fontVariantNumeric": "tabular-nums"}}>{V.minLine}</div></>) : null}
</div>
<div style={{"display": "flex", "gap": "2px", "flex": "none", "marginTop": "-5px", "marginLeft": V.actGap}}>
<button type="button" onClick={V.toggleMin} aria-expanded={V.bodyExpanded} aria-label={V.minLabel} style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}>
{V.isDesk ? (<><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.75" y="4.5" width="16.5" height="15" rx="3"></rect><path d="M9.75 4.5V19.5"></path></svg></>) : null}{V.isMob ? (<><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.minChevron} fill="none" stroke="currentColor" strokeWidth="1"></path></svg></>) : null}
</button>
{V.showBody ? (<>
<button type="button" aria-label="Download this summary" style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 21H3M6 11L12 17L18 11M12 17V3" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
{V.isDesk ? (<>
<button type="button" onClick={V.toggleBig} aria-pressed={V.bigPressed} aria-label={V.bigLabel} style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13.7778 10.2222L20 4M20 9.33333V4H14.6667M10.2222 13.7778L4 20M4 14.6667L4 20H9.33333" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
</>) : null}
{V.hdrBlock ? (<>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.togglePanelMenu} aria-expanded={V.panelMenuExpanded} aria-haspopup="menu" aria-label="Panel options" title="Panel options" style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.panelMenuBg, "color": "#FFFFFF", "cursor": "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3C7 3 3 6.6 3 11.2C3 15.6 6.8 19 11.2 19H12.6C13.5 19 14 19.8 13.6 20.6C13.2 21.3 13.8 22 14.6 21.8C18.4 21 21 17.6 21 13.5C21 7.7 17 3 12 3Z"></path><circle cx="7.5" cy="11" r="1.2"></circle><circle cx="10" cy="7.2" r="1.2"></circle><circle cx="14.5" cy="7.2" r="1.2"></circle><circle cx="17" cy="11" r="1.2"></circle></svg></button>
{V.mPanelMenu ? (<>
<div role="menu" aria-label="Panel options" style={{"position": "absolute", "top": "calc(100% + 6px)", "right": "0", "zIndex": "20", "minWidth": "236px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Design phase</div>
<div role="group" aria-label="Design phase" style={{"display": "flex", "gap": "2px", "margin": "0 6px 4px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.bPhaseOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"flex": "1 1 0", "minHeight": "30px", "padding": "2px 8px", "border": "0", "borderRadius": "8px", "background": o?.bg, "color": o?.fg, "fontSize": "12px", "fontWeight": o?.weight, "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
<div style={{"padding": "0 10px 6px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999", "whiteSpace": "normal", "maxWidth": "220px"}}>{V.bPhaseNote}</div>
<div style={{"height": "1px", "margin": "4px 0", "background": "#333333"}}></div>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Panel background</div>
{(V.moreStyle || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</>) : null}
{V.showPoint ? (<>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgImore} aria-expanded={V.mImoreX} aria-haspopup="menu" aria-label="More image options" title="More image options" className="img-icon" style={{"width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.imoreBg, "color": "#FFFFFF", "cursor": "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3C7 3 3 6.6 3 11.2C3 15.6 6.8 19 11.2 19H12.6C13.5 19 14 19.8 13.6 20.6C13.2 21.3 13.8 22 14.6 21.8C18.4 21 21 17.6 21 13.5C21 7.7 17 3 12 3Z"></path><circle cx="7.5" cy="11" r="1.2"></circle><circle cx="10" cy="7.2" r="1.2"></circle><circle cx="14.5" cy="7.2" r="1.2"></circle><circle cx="17" cy="11" r="1.2"></circle></svg></button>
{V.mImore ? (<>
<div role="menu" aria-label="More image options" style={{"position": "absolute", "top": "calc(100% + 6px)", "right": "0", "zIndex": "20", "minWidth": "236px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Design phase</div>
<div role="group" aria-label="Design phase" style={{"display": "flex", "gap": "2px", "margin": "0 6px 4px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.phaseOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"flex": "1 1 0", "minHeight": "30px", "padding": "2px 8px", "border": "0", "borderRadius": "8px", "background": o?.bg, "color": o?.fg, "fontSize": "12px", "fontWeight": o?.weight, "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
<div style={{"padding": "0 10px 6px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999", "whiteSpace": "normal", "maxWidth": "220px"}}>{V.phaseNote}</div>
<div style={{"height": "1px", "margin": "4px 0", "background": "#333333"}}></div>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Magnifier on hover</div>
<div role="group" aria-label="Magnifier zoom" style={{"display": "flex", "gap": "2px", "margin": "0 6px 4px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.magOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"flex": "1 1 0", "minHeight": "30px", "padding": "2px 6px", "border": "0", "borderRadius": "8px", "background": o?.bg, "color": o?.fg, "fontSize": "12px", "fontWeight": o?.weight, "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
<div style={{"height": "1px", "margin": "4px 0", "background": "#333333"}}></div>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Chart style</div>
<div role="group" aria-label="Chart style" style={{"display": "flex", "gap": "2px", "margin": "0 6px 4px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.vizOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"flex": "1 1 0", "display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "6px", "minHeight": "30px", "padding": "2px 8px", "border": "0", "borderRadius": "8px", "background": o?.bg, "color": o?.fg, "fontSize": "12px", "fontWeight": o?.weight, "whiteSpace": "nowrap", "cursor": "pointer"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={o?.icon}></path></svg>{o?.label}</button>
</React.Fragment>))}
</div>
{V.tilesMenuOn ? (<>
<button type="button" onClick={V.tgTiles} role="menuitemcheckbox" aria-checked={V.tilesX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "40px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}><span>Summary values</span><span style={{"fontSize": "12px", "color": "#999999"}}>This image, Row avg, Block avg</span></span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.tilesSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.tilesSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
</>) : null}
<div style={{"height": "1px", "margin": "4px 0", "background": "#333333"}}></div>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Demo · crop to review</div>
{(V.cropOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</>) : null}
</>) : null}
</div>
</div>

{V.showImgBar ? (<>
<div role="toolbar" aria-label="Image controls" style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "nowrap", "padding": "0 16px 14px 24px"}}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgMask} aria-expanded={V.mMaskX} aria-haspopup="true" aria-label={`Masks: ${V.maskState ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": V.maskFg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="2.6 2.4"></rect><path d="M8.2 15.6C6.8 13.4 7.9 9.4 11 8.4C14.1 7.4 16.7 9.6 16.1 12.6C15.5 15.7 10.1 18.4 8.2 15.6Z" fill="currentColor" fillOpacity="0.3"></path></svg>
<span>{V.maskBtn}</span>
</button>
{V.mMask ? (<>
<div role="group" aria-label="Masks" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "248px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<button type="button" onClick={V.maskAll} role="switch" aria-checked={V.maskOnX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "40px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "textAlign": "left", "cursor": "pointer"}}>
<span>Show masks</span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.maskSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.maskSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
<div style={{"height": "1px", "margin": "2px 0", "background": "#333333"}}></div>
<div style={{"padding": "6px 10px 2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Detections to outline</div>
{(V.maskOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemcheckbox" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "opacity": o?.op, "fontSize": "14px", "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"width": "16px", "height": "16px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": "4px", "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{o?.n}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgBri} aria-expanded={V.mBriX} aria-haspopup="dialog" aria-label={`Brightness: ${V.briBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5V4.5M12 19.5V21.5M21.5 12H19.5M4.5 12H2.5M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7M18.7 18.7L17.3 17.3M6.7 6.7L5.3 5.3"></path></svg>
<span style={{"fontVariantNumeric": "tabular-nums"}}>{V.briBtn}</span>
</button>
{V.mBri ? (<>
<div role="dialog" aria-label="Image brightness" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "width": "264px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "12px", "padding": "12px 14px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px"}}>
<label htmlFor="img-bri" style={{"fontSize": "14px", "fontWeight": "500"}}>Brightness</label>
<span style={{"fontSize": "14px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{V.briPct}</span>
</div>
<input id="img-bri" className="img-range" type="range" min="25" max="250" step="5" value={V.briVal} onInput={V.briSet} onChange={V.briSet} aria-valuetext={V.briPct} />
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "color": "#999999"}}><span>Darker</span><span>Brighter</span></div>
<button type="button" onClick={V.briAuto} role="switch" aria-checked={V.briAutoX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "minHeight": "40px", "padding": "6px 0", "border": "0", "borderTop": "1px solid #333333", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}><span style={{"fontWeight": "500"}}>Auto</span><span style={{"fontSize": "12px", "color": "#999999"}}>Evens out dark and bright images</span></span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.briSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.briSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgRes} aria-expanded={V.mResX} aria-haspopup="menu" aria-label={`Image resolution: ${V.resBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="4.5" width="18" height="15" rx="3"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M21 15L16 10L5 19.5"></path></svg>
<span>{V.resBtn}</span>
</button>
{V.mRes ? (<>
<div role="menu" aria-label="Image resolution" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Resolution</div>
{(V.resOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<div style={{"display": "flex", "alignItems": "center", "gap": "0", "marginLeft": "auto", "flex": "none"}}>
<button type="button" onClick={V.ptPrev} aria-label="Previous image" title="Previous image" className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6L4 12L10 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptPlay} aria-pressed={V.playX} aria-label={V.playLabel} title={V.playLabel} className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.playBg, "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.playIcon} fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptNext} aria-label="Next image" title="Next image" className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
</div>
</div>
</>) : null}

{V.barToolsOnly ? (<>
<div role="toolbar" aria-label="Image controls" style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "nowrap", "padding": "0 16px 14px 24px"}}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgMask} aria-expanded={V.mMaskX} aria-haspopup="true" aria-label={`Masks: ${V.maskState ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": V.maskFg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="2.6 2.4"></rect><path d="M8.2 15.6C6.8 13.4 7.9 9.4 11 8.4C14.1 7.4 16.7 9.6 16.1 12.6C15.5 15.7 10.1 18.4 8.2 15.6Z" fill="currentColor" fillOpacity="0.3"></path></svg>
<span>{V.maskBtn}</span>
</button>
{V.mMask ? (<>
<div role="group" aria-label="Masks" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "248px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<button type="button" onClick={V.maskAll} role="switch" aria-checked={V.maskOnX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "40px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "textAlign": "left", "cursor": "pointer"}}>
<span>Show masks</span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.maskSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.maskSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
<div style={{"height": "1px", "margin": "2px 0", "background": "#333333"}}></div>
<div style={{"padding": "6px 10px 2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Detections to outline</div>
{(V.maskOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemcheckbox" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "opacity": o?.op, "fontSize": "14px", "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"width": "16px", "height": "16px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": "4px", "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{o?.n}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgBri} aria-expanded={V.mBriX} aria-haspopup="dialog" aria-label={`Brightness: ${V.briBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5V4.5M12 19.5V21.5M21.5 12H19.5M4.5 12H2.5M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7M18.7 18.7L17.3 17.3M6.7 6.7L5.3 5.3"></path></svg>
<span style={{"fontVariantNumeric": "tabular-nums"}}>{V.briBtn}</span>
</button>
{V.mBri ? (<>
<div role="dialog" aria-label="Image brightness" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "width": "264px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "12px", "padding": "12px 14px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px"}}>
<label htmlFor="img-bri" style={{"fontSize": "14px", "fontWeight": "500"}}>Brightness</label>
<span style={{"fontSize": "14px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{V.briPct}</span>
</div>
<input id="img-bri" className="img-range" type="range" min="25" max="250" step="5" value={V.briVal} onInput={V.briSet} onChange={V.briSet} aria-valuetext={V.briPct} />
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "color": "#999999"}}><span>Darker</span><span>Brighter</span></div>
<button type="button" onClick={V.briAuto} role="switch" aria-checked={V.briAutoX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "minHeight": "40px", "padding": "6px 0", "border": "0", "borderTop": "1px solid #333333", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}><span style={{"fontWeight": "500"}}>Auto</span><span style={{"fontSize": "12px", "color": "#999999"}}>Evens out dark and bright images</span></span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.briSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.briSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgRes} aria-expanded={V.mResX} aria-haspopup="menu" aria-label={`Image resolution: ${V.resBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="4.5" width="18" height="15" rx="3"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M21 15L16 10L5 19.5"></path></svg>
<span>{V.resBtn}</span>
</button>
{V.mRes ? (<>
<div role="menu" aria-label="Image resolution" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Resolution</div>
{(V.resOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</div>
</>) : null}

{V.showRow ? (<>
<div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap", "padding": "0 20px 14px", "paddingBottom": "8px", "paddingRight": "24px", "paddingLeft": "24px", "paddingTop": "0px"}}>
{V.cmpOn ? (<>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.toggleCmpA} aria-expanded={V.cmpAExpanded} aria-label="Choose the earlier date to compare" className="ui-default" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "padding": "8px 14px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer", "transition": "background 0.2s ease-in-out"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
<span style={{"color": "#999999"}}>A</span>
<span style={{"fontVariantNumeric": "tabular-nums"}}>{V.dateNumA}</span>
</button>
{V.mCmpA ? (<>
<div role="group" aria-label={V.menuLabel} style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.menuOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</>) : null}
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.toggleDate} aria-expanded={V.dateExpanded} aria-label="Choose scan date" className="ui-default" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "padding": "8px 14px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer", "transition": "background 0.2s ease-in-out"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
{V.cmpOn ? (<><span style={{"color": "#999999"}}>B</span></>) : null}
<span style={{"fontVariantNumeric": "tabular-nums"}}>{V.dateNum}</span>
</button>
{V.mDate ? (<>
<div role="group" aria-label={V.menuLabel} style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.menuOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} aria-pressed={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
{V.bFar ? (<><span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.toggleMore} aria-expanded={V.moreExpanded} aria-haspopup="menu" aria-label={`Count per: ${V.unitName ?? ""}`} className="ui-default" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "padding": "8px 14px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer", "transition": "background 0.2s ease-in-out"}}>
<span>{V.unitButton}</span>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
{V.mMore ? (<>
<div role="menu" aria-label="Count per" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "220px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Count per</div>
{(V.moreUnits || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{o?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{o?.meta}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span></>) : null}{V.showScopeB ? (<>
<div role="group" aria-label="Compare" title="Compare" style={{"display": "flex", "gap": "2px", "padding": "2px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.scopes || []).map((sc, sc_i) => (<React.Fragment key={sc_i}>
<button type="button" onClick={sc?.pick} aria-pressed={sc?.pressed} className={sc?.cls} style={{"padding": "6px 12px", "border": "0", "borderRadius": "8px", "color": sc?.fg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer", "transition": "background 0.2s ease-in-out"}}>{sc?.label}</button>
</React.Fragment>))}
</div>
</>) : null}

{V.cmpOn ? (<>
<div role="group" aria-label="Map shows" title="Map shows" style={{"display": "flex", "gap": "2px", "padding": "2px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "background": "#1C1C1C"}}>
{(V.cmpMaps || []).map((cmo, cmo_i) => (<React.Fragment key={cmo_i}>
<button type="button" onClick={cmo?.pick} aria-pressed={cmo?.pressed} className={cmo?.cls} style={{"padding": "6px 12px", "border": "0", "borderRadius": "8px", "color": cmo?.fg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer", "transition": "background 0.2s ease-in-out"}}>{cmo?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
</div>
</>) : null}

{V.showBody ? (<>
<div className="ui-scroll" style={{"flex": "1 1 auto", "minHeight": "0", "display": "flex", "flexDirection": "column", "overflowY": "auto", "overflowX": "hidden", "borderRadius": "0 0 20px 20px"}}>

<dl style={{"display": "none", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "12px", "margin": "0", "padding": "0 18px 16px"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
<dt style={{"fontSize": "12px", "color": "#999999"}}>Scan points</dt>
<dd style={{"margin": "0", "fontSize": "16px", "fontWeight": "600", "fontVariantNumeric": "tabular-nums"}}>2,856</dd>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
<dt style={{"fontSize": "12px", "color": "#999999"}}>Rows</dt>
<dd style={{"margin": "0", "fontSize": "16px", "fontWeight": "600", "fontVariantNumeric": "tabular-nums"}}>15</dd>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
<dt style={{"fontSize": "12px", "color": "#999999"}}>Detections</dt>
<dd style={{"margin": "0", "fontSize": "16px", "fontWeight": "600", "fontVariantNumeric": "tabular-nums"}}>192,674</dd>
</div>
</dl>

{V.hasArea ? (<>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "margin": "0 24px 12px", "padding": "8px 8px 8px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#262626"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "1px", "minWidth": "0"}}>
<div style={{"fontSize": "14px", "fontWeight": "500"}}>{V.areaLabel}</div>
<div style={{"fontSize": "12px", "color": "#999999"}}>{V.areaSub}</div>
</div>
<button type="button" onClick={V.clearArea} className="ui-default" style={{"flex": "none", "display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "padding": "4px 10px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "whiteSpace": "nowrap", "cursor": "pointer"}}>Clear selection</button>
</div>
</>) : null}

{V.showOverview ? (<>
{V.bFar ? (<>
<ul style={{"listStyle": "none", "margin": "0 8px", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "8px", "border": "0", "background": "transparent", "flex": "none", "marginRight": "0px", "marginLeft": "0px", "paddingRight": "24px", "paddingLeft": "24px", "paddingTop": "12px", "paddingBottom": "12px"}}>
{(V.items || []).map((item, item_i) => (<React.Fragment key={item_i}>
<li style={{"borderTop": item?.sep, "background": item?.liBg, "padding": "0 12px", "border": "1px solid #333333", "borderRadius": "10px", "paddingRight": "24px", "paddingLeft": "24px"}}>
<button type="button" onClick={item?.toggle} aria-expanded={item?.expanded} style={{"width": "100%", "boxSizing": "border-box", "minHeight": item?.headH, "display": "grid", "gridTemplateColumns": "150px minmax(0, 1fr)", "alignItems": "center", "columnGap": "20px", "padding": "0 20px", "border": "0", "color": "#FFFFFF", "opacity": item?.headOp, "fontSize": "14px", "textAlign": "left", "cursor": "pointer", "fontWeight": "400", "paddingTop": "16px", "paddingBottom": "16px", "paddingRight": "0px", "paddingLeft": "0px", "backgroundColor": "transparent"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "4px", "minWidth": "0"}}>
<span style={{"fontWeight": "500", "fontSize": "16px", "lineHeight": "24px"}}>{item?.name}</span>
<span style={{"display": "flex", "alignItems": "baseline", "gap": "6px", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap"}}><span style={{"fontSize": "14px", "lineHeight": "20px"}}>{item?.avg}</span><span style={{"fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>{item?.unitLabel}</span><span style={{"fontSize": "12px", "color": "#999999"}}>{item?.delta}</span></span>
</span>
{item?.hbOn ? (<>
<span aria-hidden="true" style={{"display": "flex", "alignItems": "center", "width": "100%", "height": "36px", "visibility": item?.sparkVis}}>
<span style={{"display": "flex", "width": "100%", "height": "12px", "borderRadius": "3px", "background": "#262626", "overflow": "hidden"}}>
{(item?.hbSegs || []).map((hs, hs_i) => (<React.Fragment key={hs_i}>
<span style={{"display": "block", "flex": "none", "height": "100%", "width": hs?.w, "background": hs?.color, "opacity": hs?.op, "borderRight": hs?.sep, "boxSizing": "border-box"}}></span>
</React.Fragment>))}
</span>
</span>
</>) : null}
{item?.spOn ? (<>
<svg width="72" height="24" viewBox="0 0 72 24" preserveAspectRatio="none" aria-hidden="true" style={{"display": "block", "width": "100%", "height": "36px", "visibility": item?.sparkVis}}>
<path d={item?.sparkArea} fill={item?.headColor} fillOpacity={item?.sparkOp} style={{"opacity": "0.4"}} strokeWidth="0.5"></path>
<path d={item?.sparkLine} fill="none" stroke={item?.headColor} strokeWidth="0.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke"></path>
<path d={item?.sparkLineA} fill="none" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" strokeDasharray="3 2" vectorEffect="non-scaling-stroke"></path>
</svg>
</>) : null}
</button>

{item?.open ? (<>
<div role="region" aria-label={item?.regionLabel} style={{"display": "flex", "flexDirection": "column", "gap": "14px", "padding": "0 0 20px"}}>

<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "flexWrap": "nowrap"}}>
{item?.hasViews ? (<>
<div role="group" aria-label={item?.viewsLabel} style={{"display": "flex", "gap": "20px"}}>
{(item?.views || []).map((v, v_i) => (<React.Fragment key={v_i}>
<button type="button" onClick={v?.pick} aria-pressed={v?.pressed} style={{"minHeight": "32px", "padding": "4px 0", "border": "0", "borderBottom": `1.5px solid ${v?.line ?? ""}`, "background": "transparent", "color": v?.fg, "fontSize": "14px", "fontWeight": "500", "cursor": "pointer"}}>{v?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
{item?.canTbl ? (<>
<button type="button" onClick={item?.swap} aria-label={item?.swapLabel} title={item?.swapLabel} className="img-icon" style={{"marginLeft": "auto", "width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item?.swapIcon}></path></svg></button>
</>) : null}
</div>

{item?.hasStats ? (<>
<dl aria-live="polite" style={{"display": "grid", "gridTemplateColumns": item?.statCols, "gap": "10px", "margin": "0"}}>
{(item?.stats || []).map((sx, sx_i) => (<React.Fragment key={sx_i}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px", "padding": "10px 14px 12px", "borderRadius": "10px", "minWidth": "0", "paddingLeft": "0px", "paddingRight": "0px", "paddingBottom": "8px", "paddingTop": "8px"}}>
<dt style={{"display": "flex", "alignItems": "center", "gap": "4px", "minWidth": "0", "fontSize": "12px", "color": sx?.kc}}><span style={{"minWidth": "0", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{sx?.k}</span>{sx?.hasInfo ? (<><button type="button" className="ntip" aria-label={sx?.info} style={{"flex": "none", "width": "16px", "height": "16px", "padding": "0", "border": "0", "background": "transparent", "color": "#999999", "cursor": "help"}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11V16.5M12 7.6V7.5"></path></svg><span className="ntip-pop" role="tooltip">{sx?.info}</span></button></>) : null}</dt>
<dd title={sx?.v} style={{"margin": "0", "fontSize": "16px", "fontWeight": "500", "color": sx?.vc, "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{sx?.v}</dd>
</div>
</React.Fragment>))}
</dl>
</>) : null}

{item?.keyRow ? (<>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "flexWrap": "wrap", "minHeight": "24px"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "16px", "width": "100%"}}>
{item?.hasKey ? (<>
<div role="group" aria-label="Chart legend" style={{"display": "flex", "gap": "4px", "fontSize": "12px", "color": "#999999"}}>
{(item?.key || []).map((k, k_i) => (<React.Fragment key={k_i}>
<button type="button" onClick={k?.pick} aria-pressed={k?.pressed} title={k?.tip} style={{"display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "24px", "padding": k?.pad, "border": k?.border, "borderRadius": "6px", "background": "transparent", "color": k?.fg, "fontSize": "12px", "cursor": k?.cursor}}>
<span style={{"width": "8px", "height": "8px", "borderRadius": "2px", "flex": "none", "background": k?.color, "opacity": k?.swOp}}></span>
<span style={{"textDecoration": k?.deco}}>{k?.label}</span>
</button>
</React.Fragment>))}
</div>
</>) : null}
{item?.pinned ? (<>
<button type="button" onClick={V.clearPin} className="ui-default" style={{"flex": "none", "marginLeft": "auto", "minHeight": "24px", "padding": "2px 10px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "cursor": "pointer"}}>Clear</button>
</>) : null}
</div>
</div>
</>) : null}{item?.isNear ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
<div onMouseMove={item?.nMove} style={{"position": "relative", "height": item?.chartH, "borderBottom": "1px solid #404040"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "pointerEvents": "none"}}>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block"}}></span>
</div>
<div onMouseLeave={item?.nLeave} style={{"position": "absolute", "top": "0", "bottom": "0", "left": "52px", "right": "52px", "display": "flex", "alignItems": "stretch", "justifyContent": "center", "gap": "8px"}}>
{(item?.nBars || []).map((b, b_i) => (<React.Fragment key={b_i}>
<button type="button" onMouseEnter={b?.enter} onFocus={b?.enter} onBlur={item?.nLeave} onClick={b?.pick} aria-pressed={b?.pressed} aria-label={b?.aria} style={{"flex": "1 1 0", "minWidth": "0", "maxWidth": "72px", "height": "100%", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end", "padding": "0", "border": "0", "borderRadius": "4px 4px 0 0", "background": b?.bg, "cursor": "pointer"}}>
{(b?.segs || []).map((sg, sg_i) => (<React.Fragment key={sg_i}>
<span style={{"display": "block", "flex": "none", "width": "100%", "boxSizing": "border-box", "height": sg?.h, "borderTop": sg?.sep, "background": sg?.color, "opacity": b?.op}}></span>
</React.Fragment>))}
</button>
</React.Fragment>))}
</div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "zIndex": "1"}}>
{(item?.nYl || []).map((yl, yl_i) => (<React.Fragment key={yl_i}>
<span style={{"position": "absolute", "right": "0", "top": yl?.top, "paddingTop": "2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999", "opacity": item?.nYlOp, "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap"}}>{yl?.t}</span>
</React.Fragment>))}
</div>
{item?.nTipOn ? (<>
<div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "top": item?.nMarkTop, "zIndex": "2", "pointerEvents": "none", "borderTop": "1px dashed #FFFFFF", "opacity": "0.6"}}></div>
<span aria-hidden="true" style={{"position": "absolute", "right": "0", "top": item?.nMarkTop, "zIndex": "3", "transform": "translateY(-50%)", "padding": "1px 6px", "borderRadius": "4px", "background": "#FFFFFF", "color": "#161616", "fontSize": "12px", "lineHeight": "16px", "fontWeight": "500", "fontVariantNumeric": "tabular-nums", "pointerEvents": "none", "whiteSpace": "nowrap"}}>{item?.nTipVal}</span>
<span data-ntip="1" role="tooltip" style={{"position": "absolute", "left": "50%", "top": "0", "zIndex": "4", "display": "flex", "alignItems": "center", "gap": "6px", "padding": "4px 8px", "border": "1px solid #333333", "borderRadius": "6px", "background": "#262626", "color": "#FFFFFF", "fontSize": "12px", "lineHeight": "16px", "pointerEvents": "none", "whiteSpace": "nowrap"}}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": item?.nTipColor}}></span>{item?.nTipName}</span>
</>) : null}
</div>
<div style={{"marginTop": "6px", "fontSize": "14px", "color": "#999999", "textAlign": "center"}}>{item?.nAxis}</div>
</div>
</>) : null}{item?.isBars ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
<div style={{"position": "relative", "height": item?.chartH, "borderBottom": "1px solid #404040"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "pointerEvents": "none"}}>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block"}}></span>
</div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "zIndex": "1"}}>
{(item?.yLabels || []).map((yl, yl_i) => (<React.Fragment key={yl_i}>
<span style={{"position": "absolute", "right": "0", "top": yl?.top, "paddingTop": "2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap"}}>{yl?.t}</span>
</React.Fragment>))}
</div>
<div onMouseLeave={V.leave} style={{"position": "absolute", "inset": "0", "display": "flex", "alignItems": "stretch"}}>
{(item?.bins || []).map((b, b_i) => (<React.Fragment key={b_i}>
<button type="button" onMouseEnter={b?.enter} onFocus={b?.enter} onBlur={V.leave} onMouseDown={b?.down} onClick={b?.pin} aria-label={b?.aria} aria-pressed={b?.pressed} style={{"flex": "1 1 0", "minWidth": "0", "height": "100%", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end", "position": "relative", "padding": "0 0.5px", "border": "0", "background": b?.colBg, "cursor": "ew-resize", "userSelect": "none"}}>
<span style={{"display": b?.aDisp, "position": "absolute", "left": "0", "right": "0", "bottom": b?.aH, "height": "2px", "marginBottom": "-1px", "background": "#FFFFFF", "pointerEvents": "none"}}></span>
{(b?.segs || []).map((sg, sg_i) => (<React.Fragment key={sg_i}>
<span style={{"display": "block", "flex": "none", "width": "100%", "boxSizing": "border-box", "height": sg?.h, "minHeight": sg?.minH, "borderTop": sg?.sepTop, "background": sg?.fill, "boxShadow": sg?.ring, "opacity": sg?.op}}></span>
</React.Fragment>))}
</button>
</React.Fragment>))}
</div>
</div>
<div aria-hidden="true" style={{"position": "relative", "height": "16px", "fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>
{(item?.ticks || []).map((t, t_i) => (<React.Fragment key={t_i}>
<span style={{"position": "absolute", "top": "0", "left": t?.left, "transform": `translateX(${t?.tx ?? ""})`}}>{t?.label}</span>
</React.Fragment>))}
</div><div style={{"marginTop": "6px", "fontSize": "14px", "color": "#999999", "textAlign": "center"}}>{item?.axis}</div>

</div>
</>) : null}

{item?.isTable ? (<>
<div role="table" aria-label={item?.tableLabel} style={{"maxHeight": item?.tableH, "overflow": "auto", "border": "1px solid #333333", "borderRadius": "8px"}}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": item?.tableCols, "minWidth": item?.tableMinW, "position": "sticky", "top": "0", "background": "#262626"}}>
{(item?.tableHead || []).map((th, th_i) => (<React.Fragment key={th_i}>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": th?.align, "whiteSpace": "nowrap"}}>{th?.t}</span>
</React.Fragment>))}
</div>
{(item?.tableRows || []).map((tr, tr_i) => (<React.Fragment key={tr_i}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": item?.tableCols, "minWidth": item?.tableMinW, "borderTop": "1px solid #333333"}}>
{(tr?.cells || []).map((td, td_i) => (<React.Fragment key={td_i}>
<span role="cell" style={{"padding": "5px 10px", "fontSize": "14px", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap", "textAlign": td?.align, "color": td?.color}}>{td?.t}</span>
</React.Fragment>))}
</div>
</React.Fragment>))}
</div>
</>) : null}

{item?.isRows ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
<div style={{"fontSize": "12px", "color": "#999999"}}>{item?.rowsCaption}</div>
<div onMouseLeave={V.leave} style={{"display": "flex", "flexDirection": "column"}}>
{(item?.rows || []).map((r, r_i) => (<React.Fragment key={r_i}>
<button type="button" onMouseEnter={r?.enter} onFocus={r?.enter} onBlur={V.leave} onClick={r?.pin} aria-label={r?.aria} aria-pressed={r?.pressed} style={{"display": "grid", "gridTemplateColumns": "64px minmax(0, 1fr) 86px", "alignItems": "center", "columnGap": "8px", "width": "calc(100% + 12px)", "margin": "0 -6px", "boxSizing": "border-box", "height": "24px", "padding": "0 6px", "border": "0", "borderRadius": "4px", "background": r?.bg, "color": "#FFFFFF", "fontSize": "12px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{r?.label}</span>
<span style={{"position": "relative", "display": "block", "height": "10px", "borderRadius": "4px", "background": "#262626"}}>
<span style={{"position": "absolute", "left": "0", "top": "0", "bottom": "0", "width": r?.w, "borderRadius": "4px", "background": r?.fill, "opacity": r?.op}}></span>
<span style={{"position": "absolute", "left": r?.w, "top": "0", "bottom": "0", "width": r?.w2, "borderRadius": "0 4px 4px 0", "background": r?.fill2, "opacity": r?.op}}></span>
<span style={{"position": "absolute", "top": "-4px", "bottom": "-4px", "left": item?.avgLeft, "width": "0", "borderLeft": "1.5px dashed #FFFFFF"}}></span>
</span>
<span style={{"textAlign": "right", "fontWeight": "500", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap"}}>{r?.val}</span>
</button>
</React.Fragment>))}
</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>
<span style={{"width": "0", "height": "14px", "borderLeft": "1.5px dashed #FFFFFF"}}></span>
<span>{item?.avgText}</span>
</div>
</div>
</>) : null}

{item?.isHeat ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<div style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>
<span>{item?.heatLo}</span>
<span style={{"flex": "1", "maxWidth": "150px", "height": "8px", "borderRadius": "4px", "background": "linear-gradient(90deg, #262626, #82BB41)"}}></span>
<span>{item?.heatHi}</span>
</div>
<div onMouseLeave={V.leave} style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
{(item?.heatRows || []).map((hr, hr_i) => (<React.Fragment key={hr_i}>
<div style={{"display": "grid", "gridTemplateColumns": "38px repeat(15, minmax(0, 1fr))", "gap": "2px", "alignItems": "center"}}>
<span style={{"fontSize": "12px", "color": "#999999", "textAlign": "right", "paddingRight": "4px", "fontVariantNumeric": "tabular-nums"}}>{hr?.label}</span>
{(hr?.cells || []).map((c, c_i) => (<React.Fragment key={c_i}>
<button type="button" onMouseEnter={c?.enter} onFocus={c?.enter} onBlur={V.leave} aria-label={c?.aria} style={{"height": "22px", "minWidth": "0", "padding": "0", "border": "0", "borderRadius": "4px", "background": c?.bg, "boxShadow": c?.ring, "cursor": "pointer"}}></button>
</React.Fragment>))}
</div>
</React.Fragment>))}
<div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": "38px repeat(15, minmax(0, 1fr))", "gap": "2px"}}>
<span></span>
{(item?.heatCols || []).map((hc, hc_i) => (<React.Fragment key={hc_i}>
<span style={{"fontSize": "12px", "color": "#999999", "textAlign": "center", "fontVariantNumeric": "tabular-nums"}}>{hc?.label}</span>
</React.Fragment>))}
</div>
</div>
<div style={{"fontSize": "12px", "color": "#999999", "textAlign": "center"}}>Uniformity level by cluster size (sixteenths of an inch)</div>
</div>
</>) : null}



{item?.showNote ? (<>
<div style={{"fontSize": "12px", "color": "#999999"}}>{item?.note}</div>
</>) : null}
</div>
</>) : null}
</li>
</React.Fragment>))}
</ul>
</>) : null}<div role="group" aria-label={V.footLabel} style={{"display": "flex", "alignItems": "center", "gap": "18px", "flexWrap": "wrap", "padding": "16px 24px 18px", "fontSize": "12px", "color": "#FFFFFF", "fontVariantNumeric": "tabular-nums", "paddingTop": "8px", "paddingRight": "24px", "paddingBottom": "20px", "paddingLeft": "24px"}}>
<span title={V.footCovTitle} style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
<span>{V.footCovShort}</span>
</span>
<span title={V.footPlantsTitle} style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4M5 21h14" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
<span>{V.footPlantsShort}</span>
</span>
<span title="Camera used for this scan" style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4zM9 13a3 3 0 1 0 6 0a3 3 0 1 0-6 0" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
<span>{V.footCamera}</span>
</span>
<span title="Model version run on this scan">{V.footModelShort}</span>
<span style={{"position": "relative", "display": "inline-flex", "marginLeft": "auto"}}>
<button type="button" onClick={V.toggleInfo} aria-expanded={V.infoExpanded} aria-label="Block details" title="Block details" style={{"width": "28px", "height": "28px", "margin": "-6px -6px -6px 0", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.infoBg, "color": "#999999", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11V16.5"></path><circle cx="12" cy="7.75" r="0.6" fill="currentColor"></circle></svg>
</button>
{V.mInfo ? (<>
<div role="dialog" aria-label={V.infoTitle} style={{"position": "absolute", "bottom": "calc(100% + 6px)", "right": "-6px", "zIndex": "20", "width": "248px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "12px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C", "color": "#FFFFFF", "fontSize": "14px"}}>
<div style={{"paddingBottom": "6px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>{V.infoTitle}</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "32px"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M4.0 3.5H10.0A0.5 0.5 0 0 1 10.5 4.0V10.0A0.5 0.5 0 0 1 10.0 10.5H4.0A0.5 0.5 0 0 1 3.5 10.0V4.0A0.5 0.5 0 0 1 4.0 3.5Z"></path><path d="M4.0 13.5H10.0A0.5 0.5 0 0 1 10.5 14.0V20.0A0.5 0.5 0 0 1 10.0 20.5H4.0A0.5 0.5 0 0 1 3.5 20.0V14.0A0.5 0.5 0 0 1 4.0 13.5Z"></path><path d="M14.0 3.5H20.0A0.5 0.5 0 0 1 20.5 4.0V10.0A0.5 0.5 0 0 1 20.0 10.5H14.0A0.5 0.5 0 0 1 13.5 10.0V4.0A0.5 0.5 0 0 1 14.0 3.5Z"></path><path d="M14.0 13.5H20.0A0.5 0.5 0 0 1 20.5 14.0V20.0A0.5 0.5 0 0 1 20.0 20.5H14.0A0.5 0.5 0 0 1 13.5 20.0V14.0A0.5 0.5 0 0 1 14.0 13.5Z"></path></svg>
<span style={{"flex": "1 1 auto", "color": "#999999", "whiteSpace": "nowrap"}}>{V.infoNameLabel}</span>
{V.infoView ? (<><span style={{"maxWidth": "140px", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap", "fontWeight": "500"}}>{V.infoName}</span></>) : null}
{V.infoEdit ? (<><input type="text" aria-label={V.infoNameLabel} defaultValue={V.infoName} onInput={V.nameSet} onChange={V.nameSet} style={{"boxSizing": "border-box", "width": "140px", "height": "30px", "padding": "4px 8px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "background": "#161616", "color": "#FFFFFF", "font": "inherit", "fontSize": "14px"}} /></>) : null}
</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "32px"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M4 3V21M20 3V21"></path><path d="M8 12H16M10.5 9.5L8 12L10.5 14.5M13.5 9.5L16 12L13.5 14.5"></path></svg>
<span style={{"flex": "1 1 auto", "color": "#999999"}}>Row spacing</span>
{V.infoView ? (<><span style={{"fontWeight": "500", "fontVariantNumeric": "tabular-nums"}}>{V.footRowSp}</span></>) : null}
{V.infoEdit ? (<><span style={{"display": "flex", "alignItems": "center", "gap": "6px"}}><input type="number" step="0.1" min="0" aria-label="Row spacing in meters" defaultValue={V.geoIn?.row} onInput={V.geoSet?.row} onChange={V.geoSet?.row} style={{"boxSizing": "border-box", "width": "64px", "height": "30px", "padding": "4px 8px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "background": "#161616", "color": "#FFFFFF", "font": "inherit", "fontSize": "14px", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}} /><span style={{"width": "18px", "color": "#999999", "fontSize": "12px"}}>m</span></span></>) : null}
</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "32px"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M5 21V15M5 15C5 12.5 3.5 11.5 2 11.5C2 13.5 3 15 5 15ZM5 15C5 12.5 6.5 11.5 8 11.5C8 13.5 7 15 5 15Z"></path><path d="M19 21V15M19 15C19 12.5 17.5 11.5 16 11.5C16 13.5 17 15 19 15ZM19 15C19 12.5 20.5 11.5 22 11.5C22 13.5 21 15 19 15Z"></path><path d="M8 5H16M10 3L8 5L10 7M14 3L16 5L14 7"></path></svg>
<span style={{"flex": "1 1 auto", "color": "#999999"}}>Plant spacing</span>
{V.infoView ? (<><span style={{"fontWeight": "500", "fontVariantNumeric": "tabular-nums"}}>{V.footPlantSp}</span></>) : null}
{V.infoEdit ? (<><span style={{"display": "flex", "alignItems": "center", "gap": "6px"}}><input type="number" step="0.1" min="0" aria-label="Plant spacing in meters" defaultValue={V.geoIn?.plant} onInput={V.geoSet?.plant} onChange={V.geoSet?.plant} style={{"boxSizing": "border-box", "width": "64px", "height": "30px", "padding": "4px 8px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "background": "#161616", "color": "#FFFFFF", "font": "inherit", "fontSize": "14px", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}} /><span style={{"width": "18px", "color": "#999999", "fontSize": "12px"}}>m</span></span></>) : null}
</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "32px"}}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none", "color": "#999999"}}><path d="M4 7L12 3L20 7V17L12 21L4 17V7Z"></path><path d="M4 7L12 11L20 7M12 11V21"></path></svg>
<span style={{"flex": "1 1 auto", "color": "#999999"}}>Total area</span>
{V.infoView ? (<><span style={{"fontWeight": "500", "fontVariantNumeric": "tabular-nums"}}>{V.footHa}</span></>) : null}
{V.infoEdit ? (<><span style={{"display": "flex", "alignItems": "center", "gap": "6px"}}><input type="number" step="0.1" min="0" aria-label="Total area in hectares" defaultValue={V.geoIn?.ha} onInput={V.geoSet?.ha} onChange={V.geoSet?.ha} style={{"boxSizing": "border-box", "width": "64px", "height": "30px", "padding": "4px 8px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "background": "#161616", "color": "#FFFFFF", "font": "inherit", "fontSize": "14px", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}} /><span style={{"width": "18px", "color": "#999999", "fontSize": "12px"}}>ha</span></span></>) : null}
</div>
<div style={{"height": "1px", "margin": "8px 0 6px", "background": "#333333"}}></div>
{V.infoView ? (<>
<button type="button" onClick={V.infoStartEdit} className="ui-default" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "padding": "8px 14px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.5 5.5L18.5 9.5M4 20L5 15.5L16 4.5C16.8 3.7 18.2 3.7 19 4.5L19.5 5C20.3 5.8 20.3 7.2 19.5 8L8.5 19L4 20Z"></path></svg>
<span>Edit</span>
</button>
</>) : null}
{V.infoWarn ? (<>
<div role="alert" style={{"padding": "0 0 8px", "fontSize": "12px", "lineHeight": "16px", "color": "#FFC836"}}>You have unsaved changes. Save or cancel to close.</div>
</>) : null}
{V.infoEdit ? (<>
<div style={{"display": "flex", "gap": "8px"}}>
<button type="button" onClick={V.infoCancel} className="ui-default" style={{"flex": "1 1 0", "padding": "8px 14px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "cursor": "pointer"}}>Cancel</button>
<button type="button" onClick={V.infoSave} style={{"flex": "1 1 0", "padding": "8px 14px", "border": "0.5px solid #B4D68D", "borderRadius": "10px", "background": "linear-gradient(180deg, #82BB41 0%, #4E7027 100%)", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "cursor": "pointer"}}>Save</button>
</div>
</>) : null}
</div>
</>) : null}
</span>
</div>
</>) : null}

{V.showPoint ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "padding": "0 0 8px"}}>
<div onPointerMove={V.lensMove} onPointerDown={V.lensMove} onPointerLeave={V.lensHide} style={{"position": "relative", "aspectRatio": "4096 / 3000", "background": "#050608", "overflow": "hidden", "cursor": V.imgCursor, "touchAction": V.imgTouch}}>
<canvas ref={V.imgRef} role="img" aria-label={V.ptImgLabel} style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "display": "block", "filter": `brightness(${V.briCss ?? ""})`}}></canvas>
<canvas ref={V.lensRef} aria-hidden="true" style={{"position": "absolute", "left": "0", "top": "0", "width": "176px", "height": "176px", "boxSizing": "border-box", "display": "none", "borderRadius": "50%", "border": "2px solid rgba(255,255,255,0.9)", "background": "#050608", "boxShadow": "0 8px 28px rgba(0,0,0,0.65)", "pointerEvents": "none", "filter": `brightness(${V.briCss ?? ""})`}}></canvas>
{V.barOverlay ? (<>
<div role="toolbar" aria-label="Image controls" style={{"position": "absolute", "top": "10px", "left": "10px", "zIndex": "3", "display": "flex", "gap": "6px"}}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgMask} aria-expanded={V.mMaskX} aria-haspopup="true" aria-label={`Masks: ${V.maskState ?? ""}`} title="Masks" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "width": "36px", "height": "36px", "padding": "0", "border": "0.5px solid rgba(255,255,255,0.2)", "borderRadius": "10px", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="2.6 2.4"></rect><path d="M8.2 15.6C6.8 13.4 7.9 9.4 11 8.4C14.1 7.4 16.7 9.6 16.1 12.6C15.5 15.7 10.1 18.4 8.2 15.6Z" fill="currentColor" fillOpacity="0.3"></path></svg>
</button>
{V.mMask ? (<>
<div role="group" aria-label="Masks" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "248px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<button type="button" onClick={V.maskAll} role="switch" aria-checked={V.maskOnX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "40px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "textAlign": "left", "cursor": "pointer"}}>
<span>Show masks</span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.maskSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.maskSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
<div style={{"height": "1px", "margin": "2px 0", "background": "#333333"}}></div>
<div style={{"padding": "6px 10px 2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Detections to outline</div>
{(V.maskOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemcheckbox" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "opacity": o?.op, "fontSize": "14px", "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"width": "16px", "height": "16px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": "4px", "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{o?.n}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgBri} aria-expanded={V.mBriX} aria-haspopup="dialog" aria-label={`Brightness: ${V.briBtn ?? ""}`} title="Brightness" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "width": "36px", "height": "36px", "padding": "0", "border": "0.5px solid rgba(255,255,255,0.2)", "borderRadius": "10px", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5V4.5M12 19.5V21.5M21.5 12H19.5M4.5 12H2.5M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7M18.7 18.7L17.3 17.3M6.7 6.7L5.3 5.3"></path></svg>
</button>
{V.mBri ? (<>
<div role="dialog" aria-label="Image brightness" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "width": "264px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "12px", "padding": "12px 14px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px"}}>
<label htmlFor="img-bri" style={{"fontSize": "14px", "fontWeight": "500"}}>Brightness</label>
<span style={{"fontSize": "14px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{V.briPct}</span>
</div>
<input id="img-bri" className="img-range" type="range" min="25" max="250" step="5" value={V.briVal} onInput={V.briSet} onChange={V.briSet} aria-valuetext={V.briPct} />
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "color": "#999999"}}><span>Darker</span><span>Brighter</span></div>
<button type="button" onClick={V.briAuto} role="switch" aria-checked={V.briAutoX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "minHeight": "40px", "padding": "6px 0", "border": "0", "borderTop": "1px solid #333333", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}><span style={{"fontWeight": "500"}}>Auto</span><span style={{"fontSize": "12px", "color": "#999999"}}>Evens out dark and bright images</span></span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.briSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.briSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgRes} aria-expanded={V.mResX} aria-haspopup="menu" aria-label={`Image resolution: ${V.resBtn ?? ""}`} title="Image quality" style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "width": "36px", "height": "36px", "padding": "0", "border": "0.5px solid rgba(255,255,255,0.2)", "borderRadius": "10px", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="4.5" width="18" height="15" rx="3"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M21 15L16 10L5 19.5"></path></svg>
</button>
{V.mRes ? (<>
<div role="menu" aria-label="Image resolution" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Resolution</div>
{(V.resOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
</div>
<div role="group" aria-label="Image navigation" style={{"position": "absolute", "top": "10px", "right": "10px", "zIndex": "3", "display": "flex", "gap": "2px", "padding": "2px", "border": "0.5px solid rgba(255,255,255,0.2)", "borderRadius": "12px", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)"}}>
<button type="button" onClick={V.ptPrev} aria-label="Previous image" title="Previous image" className="img-icon" style={{"width": "36px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6L4 12L10 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptPlay} aria-pressed={V.playX} aria-label={V.playLabel} title={V.playLabel} className="img-icon" style={{"width": "36px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.playBg, "color": "#FFFFFF", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.playIcon} fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptNext} aria-label="Next image" title="Next image" className="img-icon" style={{"width": "36px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
</div>
</>) : null}
{V.barCarousel ? (<>
<button type="button" onClick={V.ptPrev} aria-label="Previous image" title="Previous image" style={{"position": "absolute", "left": "10px", "top": "50%", "transform": "translateY(-50%)", "zIndex": "3", "width": "44px", "height": "44px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "borderRadius": "50%", "border": "0.5px solid rgba(255,255,255,0.2)", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6L4 12L10 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptNext} aria-label="Next image" title="Next image" style={{"position": "absolute", "right": "10px", "top": "50%", "transform": "translateY(-50%)", "zIndex": "3", "width": "44px", "height": "44px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "borderRadius": "50%", "border": "0.5px solid rgba(255,255,255,0.2)", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptPlay} aria-pressed={V.playX} aria-label={V.playLabel} title={V.playLabel} style={{"position": "absolute", "left": "50%", "bottom": "12px", "transform": "translateX(-50%)", "zIndex": "3", "width": "40px", "height": "40px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "borderRadius": "50%", "border": "0.5px solid rgba(255,255,255,0.2)", "background": "rgba(22,22,22,0.62)", "backdropFilter": "blur(8px)", "WebkitBackdropFilter": "blur(8px)", "color": "#FFFFFF", "background": V.playBg2, "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.playIcon} fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
</>) : null}
{V.hovOn ? (<>
<div role="status" aria-live="polite" style={{"position": "absolute", "left": "0", "right": "0", "bottom": V.hovBottom, "display": "flex", "flexWrap": "wrap", "alignItems": "baseline", "gap": "2px 16px", "padding": "10px 14px 12px", "background": "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 28%, rgba(0,0,0,0.82) 100%)", "fontSize": "14px", "lineHeight": "20px", "color": "#FFFFFF", "pointerEvents": "none", "fontVariantNumeric": "tabular-nums"}}>
{(V.hovItems || []).map((hi, hi_i) => (<React.Fragment key={hi_i}>
<span style={{"whiteSpace": "nowrap"}}><span style={{"color": "#B2B2B2"}}>{hi?.k}:</span> {hi?.v}</span>
</React.Fragment>))}
</div>
</>) : null}
<div aria-hidden="true" style={{"position": "absolute", "left": "10px", "right": "10px", "bottom": "10px", "display": "flex", "alignItems": "center", "justifyContent": "flex-end", "gap": "8px", "pointerEvents": "none"}}>
</div>
{V.playing ? (<>
<div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "height": "3px", "background": "rgba(255,255,255,0.16)"}}><div className={V.progCls} style={{"height": "100%", "background": "#82BB41"}}></div></div>
</>) : null}
</div>

{V.barBelow ? (<>
<div role="toolbar" aria-label="Image controls" style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "nowrap", "padding": "0 16px 0 24px"}}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgMask} aria-expanded={V.mMaskX} aria-haspopup="true" aria-label={`Masks: ${V.maskState ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": V.maskFg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="2.6 2.4"></rect><path d="M8.2 15.6C6.8 13.4 7.9 9.4 11 8.4C14.1 7.4 16.7 9.6 16.1 12.6C15.5 15.7 10.1 18.4 8.2 15.6Z" fill="currentColor" fillOpacity="0.3"></path></svg>
<span>{V.maskBtn}</span>
</button>
{V.mMask ? (<>
<div role="group" aria-label="Masks" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "248px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<button type="button" onClick={V.maskAll} role="switch" aria-checked={V.maskOnX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "minHeight": "40px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "textAlign": "left", "cursor": "pointer"}}>
<span>Show masks</span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.maskSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.maskSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
<div style={{"height": "1px", "margin": "2px 0", "background": "#333333"}}></div>
<div style={{"padding": "6px 10px 2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Detections to outline</div>
{(V.maskOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemcheckbox" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#FFFFFF", "opacity": o?.op, "fontSize": "14px", "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"width": "16px", "height": "16px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": "4px", "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{o?.n}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgBri} aria-expanded={V.mBriX} aria-haspopup="dialog" aria-label={`Brightness: ${V.briBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5V4.5M12 19.5V21.5M21.5 12H19.5M4.5 12H2.5M18.7 5.3L17.3 6.7M6.7 17.3L5.3 18.7M18.7 18.7L17.3 17.3M6.7 6.7L5.3 5.3"></path></svg>
<span style={{"fontVariantNumeric": "tabular-nums"}}>{V.briBtn}</span>
</button>
{V.mBri ? (<>
<div role="dialog" aria-label="Image brightness" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "width": "264px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "12px", "padding": "12px 14px 14px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px"}}>
<label htmlFor="img-bri" style={{"fontSize": "14px", "fontWeight": "500"}}>Brightness</label>
<span style={{"fontSize": "14px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>{V.briPct}</span>
</div>
<input id="img-bri" className="img-range" type="range" min="25" max="250" step="5" value={V.briVal} onInput={V.briSet} onChange={V.briSet} aria-valuetext={V.briPct} />
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "color": "#999999"}}><span>Darker</span><span>Brighter</span></div>
<button type="button" onClick={V.briAuto} role="switch" aria-checked={V.briAutoX} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "minHeight": "40px", "padding": "6px 0", "border": "0", "borderTop": "1px solid #333333", "background": "transparent", "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>
<span style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}><span style={{"fontWeight": "500"}}>Auto</span><span style={{"fontSize": "12px", "color": "#999999"}}>Evens out dark and bright images</span></span>
<span style={{"position": "relative", "width": "32px", "height": "18px", "flex": "none", "borderRadius": "9px", "background": V.briSwBg}}><span style={{"position": "absolute", "top": "2px", "left": V.briSwX, "width": "14px", "height": "14px", "borderRadius": "50%", "background": "#FFFFFF"}}></span></span>
</button>
</div>
</>) : null}
</span>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={V.tgRes} aria-expanded={V.mResX} aria-haspopup="menu" aria-label={`Image resolution: ${V.resBtn ?? ""}`} className="ui-outline" style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "8px 12px", "border": "1px solid #4D4D4D", "borderRadius": "10px", "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><rect x="3" y="4.5" width="18" height="15" rx="3"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M21 15L16 10L5 19.5"></path></svg>
<span>{V.resBtn}</span>
</button>
{V.mRes ? (<>
<div role="menu" aria-label="Image resolution" style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "200px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>Resolution</div>
{(V.resOpts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role="menuitemradio" aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": o?.weight, "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>{o?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
</span>
<div style={{"display": "flex", "alignItems": "center", "gap": "0", "marginLeft": "auto", "flex": "none"}}>
<button type="button" onClick={V.ptPrev} aria-label="Previous image" title="Previous image" className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6L4 12L10 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptPlay} aria-pressed={V.playX} aria-label={V.playLabel} title={V.playLabel} className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": V.playBg, "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.playIcon} fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
<button type="button" onClick={V.ptNext} aria-label="Next image" title="Next image" className="img-icon" style={{"width": "30px", "height": "36px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
</div>
</div>
</>) : null}
{V.playing ? (<><div role="status" style={{"padding": "0 24px", "fontSize": "12px", "color": "#999999"}}>Playing · next image every 10 seconds</div></>) : null}

<section aria-label="Detections in this image" style={{"margin": "12px 24px 0", "padding": "16px 24px 20px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px"}}>
<h2 style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "fontWeight": "500"}}>Detections</h2>
<button type="button" onClick={V.viewSwap} aria-label={V.viewSwapLabel} title={V.viewSwapLabel} className="img-icon" style={{"marginLeft": "auto", "width": "32px", "height": "32px", "flex": "none", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={V.viewSwapIcon}></path></svg></button>
</div>

<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "flexWrap": "wrap", "marginBottom": "10px"}}>
<div role="tablist" aria-label="Detection views" style={{"display": "flex", "gap": "20px"}}>
{(V.tabs || []).map((v, v_i) => (<React.Fragment key={v_i}>
<button type="button" role="tab" onClick={v?.pick} aria-selected={v?.pressed} style={{"minHeight": "32px", "padding": "4px 0", "border": "0", "borderBottom": `1.5px solid ${v?.line ?? ""}`, "background": "transparent", "color": v?.fg, "fontSize": "14px", "fontWeight": "500", "cursor": "pointer"}}>{v?.label}</button>
</React.Fragment>))}
</div>

</div>

{V.mHasParts ? (<>
<div role="group" aria-label="Detection measured" style={{"alignSelf": "flex-start", "display": "flex", "gap": "2px", "padding": "2px", "border": "0.5px solid #4D4D4D", "borderRadius": "10px", "background": "#161616"}}>
{(V.mParts || []).map((mp, mp_i) => (<React.Fragment key={mp_i}>
<button type="button" onClick={mp?.pick} aria-pressed={mp?.pressed} className={mp?.cls} style={{"padding": "6px 12px", "border": "0", "borderRadius": "8px", "color": mp?.fg, "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>{mp?.label}</button>
</React.Fragment>))}
</div>
</>) : null}

{V.showTiles ? (<>
<dl aria-live="polite" style={{"display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "10px", "margin": "0"}}>
{(V.tiles || []).map((sx, sx_i) => (<React.Fragment key={sx_i}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px", "minWidth": "0", "padding": "8px 0"}}>
<dt title={sx?.k} style={{"fontSize": "12px", "color": "#999999", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{sx?.k}</dt>
<dd title={sx?.v} style={{"margin": "0", "fontSize": "16px", "fontWeight": "500", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{sx?.v}</dd>
</div>
</React.Fragment>))}
</dl>
</>) : null}

{V.dChart ? (<>
<div role="group" aria-label="Legend. Select a detection to outline only its masks." style={{"display": "flex", "flexWrap": "wrap", "gap": "2px 4px", "margin": "10px -6px 0"}}>
{(V.dKey || []).map((k, k_i) => (<React.Fragment key={k_i}>
<button type="button" onClick={k?.pick} aria-pressed={k?.pressed} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "minHeight": "24px", "padding": "2px 6px", "border": "0", "borderRadius": "6px", "background": k?.bg, "color": "#999999", "opacity": k?.op, "fontSize": "12px", "whiteSpace": "nowrap", "cursor": "pointer"}}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": k?.color}}></span>{k?.label}</button>
</React.Fragment>))}
</div>
</>) : null}
{V.dHBars ? (<>
<div style={{"position": "relative"}}>
<div aria-hidden="true" style={{"position": "absolute", "top": "0", "bottom": "24px", "left": "82px", "right": "0", "pointerEvents": "none"}}>
{(V.dTicks || []).map((t, t_i) => (<React.Fragment key={t_i}>
<span style={{"position": "absolute", "top": "-4px", "bottom": "0", "left": t?.left, "width": "0", "borderLeft": "1px dotted #4D4D4D"}}></span>
</React.Fragment>))}
</div>
<div onMouseLeave={V.segLeave} style={{"position": "relative", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
{(V.dBars || []).map((br, br_i) => (<React.Fragment key={br_i}>
<div style={{"display": "grid", "gridTemplateColumns": "72px minmax(0, 1fr)", "alignItems": "center", "columnGap": "10px"}}>
<span style={{"fontSize": "12px", "lineHeight": "16px", "color": "#CCCCCC", "textAlign": "right", "whiteSpace": "nowrap"}}>{br?.label}</span>
<div style={{"position": "relative", "height": "12px"}}>
<div style={{"display": "flex", "height": "100%", "width": br?.w, "borderRadius": "3px", "overflow": "hidden"}}>
{(br?.segs || []).map((sg, sg_i) => (<React.Fragment key={sg_i}>
<button type="button" onMouseEnter={sg?.enter} onFocus={sg?.enter} onBlur={V.segLeave} onClick={sg?.pick} aria-label={sg?.aria} style={{"flex": "none", "width": sg?.w, "height": "100%", "boxSizing": "border-box", "padding": "0", "border": "0", "borderRight": "1px solid #1C1C1C", "background": sg?.color, "opacity": sg?.op, "cursor": "pointer"}}></button>
</React.Fragment>))}
</div>
</div>
</div>
</React.Fragment>))}
<div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": "72px minmax(0, 1fr)", "columnGap": "10px"}}>
<span></span>
<div style={{"position": "relative", "height": "16px", "fontSize": "12px", "color": "#999999", "fontVariantNumeric": "tabular-nums"}}>
{(V.dTicks || []).map((t, t_i) => (<React.Fragment key={t_i}>
<span style={{"position": "absolute", "top": "0", "left": t?.left, "transform": `translateX(${t?.tx ?? ""})`, "whiteSpace": "nowrap"}}>{t?.label}</span>
</React.Fragment>))}
</div>
</div>
</div>
</div>
<div style={{"marginTop": "-8px", "fontSize": "14px", "color": "#999999", "textAlign": "center"}}>{V.dAxis}</div>
</>) : null}

{V.dTable ? (<>
<div role="table" aria-label="Detections in this image compared with the row and block averages" style={{"border": "1px solid #333333", "borderRadius": "8px", "overflow": "hidden"}}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": V.dTblCols, "background": "#262626"}}>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999"}}>Detection</span>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Image</span>
{V.showAvgCols ? (<><span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Row avg</span>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Block avg</span></>) : null}
</div>
{(V.dRows || []).map((tr, tr_i) => (<React.Fragment key={tr_i}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": V.dTblCols, "borderTop": "1px solid #333333"}}>
<span role="cell" style={{"display": "flex", "alignItems": "center", "gap": "8px", "minWidth": "0", "padding": "6px 10px", "fontSize": "14px", "fontWeight": tr?.weight, "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": tr?.color}}></span>{tr?.name}</span>
<span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "fontWeight": tr?.weight, "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.v}</span>
{V.showAvgCols ? (<><span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "color": "#CCCCCC", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.r}</span>
<span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "color": "#CCCCCC", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.b}</span></>) : null}
</div>
</React.Fragment>))}
</div>
</>) : null}

{V.mLegOn ? (<>
<div role="list" aria-label="Legend" style={{"display": "flex", "flexWrap": "wrap", "gap": "2px 14px", "marginTop": "10px", "fontSize": "12px", "color": "#999999"}}>
{(V.mLeg || []).map((k, k_i) => (<React.Fragment key={k_i}>
<span role="listitem" style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "minHeight": "24px", "whiteSpace": "nowrap"}}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": k?.color}}></span>{k?.label}</span>
</React.Fragment>))}
</div>
</>) : null}
{V.mChart ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
<div style={{"position": "relative", "height": V.mH, "borderBottom": "1px solid #404040"}}>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "pointerEvents": "none"}}>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block", "borderTop": "1px dotted #4D4D4D"}}></span>
<span style={{"display": "block"}}></span>
</div>
<div onMouseLeave={V.barLeave} style={{"position": "absolute", "inset": "0", "display": "grid", "gridTemplateColumns": V.mCols, "columnGap": "14px"}}>
{(V.mGroups || []).map((g, g_i) => (<React.Fragment key={g_i}>
<div style={{"display": "flex", "alignItems": "stretch", "gap": "2px", "height": "100%", "minWidth": "0"}}>
{(g?.bars || []).map((b, b_i) => (<React.Fragment key={b_i}>
<button type="button" onMouseEnter={b?.enter} onFocus={b?.enter} onBlur={V.barLeave} onClick={b?.pick} aria-pressed={b?.pressed} aria-label={b?.aria} style={{"flex": "1 1 0", "minWidth": "0", "height": "100%", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end", "padding": "0", "border": "0", "background": b?.bg, "cursor": "pointer"}}>
{(b?.segs || []).map((sg, sg_i) => (<React.Fragment key={sg_i}>
<span style={{"display": "block", "flex": "none", "width": "100%", "boxSizing": "border-box", "height": sg?.h, "borderTop": sg?.sep, "background": sg?.color, "opacity": b?.op}}></span>
</React.Fragment>))}
</button>
</React.Fragment>))}
</div>
</React.Fragment>))}
</div>
<div aria-hidden="true" style={{"position": "absolute", "inset": "0", "pointerEvents": "none", "zIndex": "1"}}>
{(V.mYl || []).map((yl, yl_i) => (<React.Fragment key={yl_i}>
<span style={{"position": "absolute", "right": "0", "top": yl?.top, "paddingTop": "2px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999", "fontVariantNumeric": "tabular-nums", "whiteSpace": "nowrap"}}>{yl?.t}</span>
</React.Fragment>))}
</div>
</div>
<div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": V.mCols, "columnGap": "14px"}}>
{(V.mGroups || []).map((g, g_i) => (<React.Fragment key={g_i}>
<span style={{"fontSize": "12px", "color": "#999999", "textAlign": "center", "whiteSpace": "nowrap"}}>{g?.label}</span>
</React.Fragment>))}
</div>
<div style={{"marginTop": "6px", "fontSize": "14px", "color": "#999999", "textAlign": "center"}}>{V.mAxis}</div>
</div>
</>) : null}

{V.mTable ? (<>
<div role="table" aria-label={V.mTableLabel} style={{"border": "1px solid #333333", "borderRadius": "8px", "overflow": "hidden"}}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": V.mTblCols, "background": "#262626"}}>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999"}}>{V.mBinHead}</span>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Image</span>
{V.showAvgCols ? (<><span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Row avg</span>
<span role="columnheader" style={{"padding": "7px 10px", "fontSize": "12px", "color": "#999999", "textAlign": "right"}}>Block avg</span></>) : null}
</div>
{(V.mRows || []).map((tr, tr_i) => (<React.Fragment key={tr_i}>
<div role="row" style={{"display": "grid", "gridTemplateColumns": V.mTblCols, "borderTop": "1px solid #333333"}}>
<span role="cell" style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "6px 10px", "fontSize": "14px", "fontWeight": tr?.weight, "whiteSpace": "nowrap", "fontVariantNumeric": "tabular-nums"}}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": tr?.color}}></span>{tr?.name}</span>
<span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "fontWeight": tr?.weight, "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.v}</span>
{V.showAvgCols ? (<><span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "color": "#CCCCCC", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.r}</span>
<span role="cell" style={{"padding": "6px 10px", "fontSize": "14px", "color": "#CCCCCC", "textAlign": "right", "fontVariantNumeric": "tabular-nums"}}>{tr?.b}</span></>) : null}
</div>
</React.Fragment>))}
</div>
</>) : null}
</section>

<div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "4px 18px", "padding": "4px 24px 12px", "fontSize": "12px", "lineHeight": "18px", "color": "#CCCCCC", "fontVariantNumeric": "tabular-nums"}}>
<button type="button" onClick={V.copyId} title={`Copy full image ID: ${V.ptId ?? ""}`} aria-label={`Copy image ID ${V.ptId ?? ""}`} className="img-icon" style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "margin": "0 -6px", "padding": "2px 6px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#CCCCCC", "fontSize": "12px", "fontVariantNumeric": "tabular-nums", "cursor": "copy"}}><span style={{"fontWeight": "600", "color": "#FFFFFF"}}>ID:</span><span>{V.ptIdShort}</span>{V.idNotCopied ? (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"></rect><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6V13A2.5 2.5 0 0 0 6 15.5H8.5"></path></svg></>) : null}{V.idCopied ? (<><span role="status" style={{"color": "#82BB41"}}>Copied</span></>) : null}</button>
<button type="button" onClick={V.copyGps} title={`Copy full GPS: ${V.ptGps ?? ""}`} aria-label={`Copy GPS coordinates ${V.ptGps ?? ""}`} className="img-icon" style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "margin": "0 -6px", "padding": "2px 6px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#CCCCCC", "fontSize": "12px", "fontVariantNumeric": "tabular-nums", "cursor": "copy"}}><span style={{"fontWeight": "600", "color": "#FFFFFF"}}>GPS:</span><span>{V.ptGpsShort}</span>{V.gpsNotCopied ? (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999999" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"></rect><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6V13A2.5 2.5 0 0 0 6 15.5H8.5"></path></svg></>) : null}{V.gpsCopied ? (<><span role="status" style={{"color": "#82BB41"}}>Copied</span></>) : null}</button>
</div>
</div>
</>) : null}



</div>
</>) : null}
</section>

<div role="toolbar" aria-label="Map tools" aria-orientation={V.toolOrient} style={{"position": "absolute", "top": V.toolTop, "left": V.toolLeft, "right": V.toolRight, "display": "flex", "flexDirection": V.toolDir, "gap": "2px", "padding": "4px", "border": `0.5px solid ${V.ctlBorder ?? ""}`, "borderRadius": "10px", "background": V.ctlBg, "boxShadow": V.ctlShadow, "backdropFilter": V.ctlFx, "WebkitBackdropFilter": V.ctlFx}}>
{(V.tools || []).map((tl, tl_i) => (<React.Fragment key={tl_i}>
<button type="button" onClick={tl?.pick} aria-label={tl?.label} aria-pressed={tl?.pressed} title={tl?.label} style={{"position": "relative", "width": "40px", "height": "40px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "boxSizing": "border-box", "border": "0", "borderRadius": "8px", "background": tl?.bg, "boxShadow": tl?.ring, "color": tl?.fg, "cursor": "pointer"}}>
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tl?.d1} fill={tl?.f1} stroke={tl?.s1} strokeWidth={tl?.w1}></path><path d={tl?.d2} fill={tl?.f2} stroke={tl?.s2} strokeWidth={tl?.w2}></path></svg>
{tl?.hasBadge ? (<>
<span style={{"position": "absolute", "top": "-4px", "right": "-4px", "minWidth": "16px", "height": "16px", "boxSizing": "border-box", "padding": "0 4px", "borderRadius": "8px", "background": "#FFFFFF", "color": "#161616", "fontSize": "12px", "fontWeight": "600", "lineHeight": "16px", "textAlign": "center"}}>{tl?.badge}</span>
</>) : null}
</button>
</React.Fragment>))}
</div>
{V.isDesk ? (<>
<div role="group" aria-label="Filters" style={{"position": "absolute", "top": "16px", "left": V.filterLeft, "right": V.filterRight, "display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
{(V.filterBtns || []).map((fb, fb_i) => (<React.Fragment key={fb_i}>
<span style={{"position": "relative", "display": "inline-flex"}}>
<button type="button" onClick={fb?.toggle} aria-expanded={fb?.expanded} aria-haspopup="true" style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "8px 14px", "border": `0.5px solid ${fb?.border ?? ""}`, "borderRadius": "10px", "background": V.ctlBg, "boxShadow": V.ctlShadow, "backdropFilter": V.ctlFx, "WebkitBackdropFilter": V.ctlFx, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": "500", "lineHeight": "20px", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span>{fb?.label}</span>
<span style={{"color": "#999999", "fontWeight": "400"}}>{fb?.value}</span>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "none"}}><path d="M4 9L12 17L20 9" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
{fb?.open ? (<>
<div role="group" aria-label={fb?.label} style={{"position": "absolute", "top": "calc(100% + 6px)", "left": "0", "zIndex": "20", "minWidth": "240px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "2px", "padding": "4px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#1C1C1C"}}>
<div style={{"padding": "8px 10px 4px", "fontSize": "12px", "lineHeight": "16px", "color": "#999999"}}>{fb?.heading}</div>
{(fb?.opts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role={o?.role} aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "14px", "textAlign": "left", "whiteSpace": "nowrap", "cursor": "pointer"}}>
<span style={{"width": "16px", "height": "16px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": o?.boxRadius, "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
{fb?.canReset ? (<>
<div style={{"height": "1px", "margin": "4px 0", "background": "#333333"}}></div>
<button type="button" onClick={fb?.reset} style={{"minHeight": "32px", "padding": "6px 10px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "#999999", "fontSize": "14px", "textAlign": "left", "cursor": "pointer"}}>{fb?.resetLabel}</button>
</>) : null}
</div>
</>) : null}
</span>
</React.Fragment>))}
</div>
</>) : null}
{V.isMob ? (<>
<button type="button" onClick={V.openFilters} aria-haspopup="dialog" aria-expanded={V.fModalExpanded} aria-label={V.filterAria} style={{"position": "absolute", "top": "58px", "right": "16px", "width": "50px", "height": "50px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": `0.5px solid ${V.ctlBorder ?? ""}`, "borderRadius": "10px", "background": V.ctlBg, "boxShadow": V.ctlShadow, "backdropFilter": V.ctlFx, "WebkitBackdropFilter": V.ctlFx, "color": "#FFFFFF", "cursor": "pointer"}}>
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 8h4M12 21v-9M12 8V3M17 16h4M19 12V3M19 21v-5M3 14h4M5 10V3M5 21v-7" fill="none" stroke="currentColor" strokeWidth="1.5"></path></svg>
{V.hasFilterBadge ? (<><span style={{"position": "absolute", "top": "-4px", "right": "-4px", "minWidth": "16px", "height": "16px", "boxSizing": "border-box", "padding": "0 4px", "borderRadius": "8px", "background": "#82BB41", "color": "#161616", "fontSize": "12px", "fontWeight": "600", "lineHeight": "16px", "textAlign": "center"}}>{V.filterBadge}</span></>) : null}
</button>
</>) : null}


{V.mFilters ? (<>
<button type="button" onClick={V.closeFilters} aria-label="Close filters" style={{"position": "absolute", "inset": "0", "zIndex": "40", "width": "100%", "height": "100%", "padding": "0", "border": "0", "background": "rgba(0,0,0,0.55)", "cursor": "default"}}></button>
<div role="dialog" aria-modal="true" aria-label="Filters" style={{"position": "absolute", "left": "8px", "right": "8px", "bottom": "8px", "zIndex": "41", "maxHeight": "calc(100% - 70px)", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "16px", "padding": "12px 20px 28px", "border": "0.5px solid #333333", "borderRadius": "28px", "background": "#1C1C1C", "boxShadow": "0 -8px 32px rgba(0,0,0,0.5)", "overflowY": "auto"}}>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "paddingTop": "8px"}}>
<h2 style={{"margin": "0", "fontSize": "18px", "lineHeight": "24px", "fontWeight": "500"}}>Filters</h2>
<button type="button" onClick={V.closeFilters} aria-label="Close filters" style={{"width": "36px", "height": "36px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "18px", "background": "#262626", "color": "#FFFFFF", "cursor": "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden="true"><path d="M19 5L5 19M5 5L19 19" fill="none" stroke="currentColor" strokeWidth="1"></path></svg></button>
</div>
{(V.filterBtns || []).map((fb, fb_i) => (<React.Fragment key={fb_i}>
<div role="group" aria-label={fb?.label} style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
<div style={{"display": "flex", "alignItems": "baseline", "justifyContent": "space-between", "gap": "12px", "paddingBottom": "4px"}}>
<span style={{"fontSize": "14px", "fontWeight": "500"}}>{fb?.label}</span>
<span style={{"fontSize": "12px", "color": "#999999"}}>{fb?.heading}</span>
</div>
{(fb?.mopts || []).map((o, o_i) => (<React.Fragment key={o_i}>
<button type="button" onClick={o?.pick} role={o?.role} aria-checked={o?.pressed} style={{"display": "flex", "alignItems": "center", "gap": "12px", "minHeight": "44px", "padding": "8px 12px", "border": "0", "borderRadius": "10px", "background": o?.bg, "color": "#FFFFFF", "fontSize": "15px", "fontWeight": o?.weight, "textAlign": "left", "cursor": "pointer"}}>
<span style={{"width": "18px", "height": "18px", "flex": "none", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "border": `1px solid ${o?.boxBorder ?? ""}`, "borderRadius": o?.boxRadius, "background": o?.boxBg}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#161616" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"visibility": o?.checkVis}}><path d="M5 12.5L10 17.5L19 7"></path></svg></span>
<span style={{"flex": "1 1 auto"}}>{o?.label}</span>
<span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "2px", "background": o?.color}}></span>
</button>
</React.Fragment>))}
{fb?.canReset ? (<>
<button type="button" onClick={fb?.mreset} style={{"alignSelf": "flex-start", "minHeight": "36px", "padding": "6px 12px", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "fontSize": "14px", "cursor": "pointer"}}>{fb?.resetLabel}</button>
</>) : null}
</div>
</React.Fragment>))}
<button type="button" onClick={V.closeFilters} style={{"minHeight": "48px", "padding": "12px 16px", "border": "0.5px solid #B4D68D", "borderRadius": "12px", "background": "linear-gradient(180deg, #82BB41 0%, #4E7027 100%)", "color": "#FFFFFF", "fontSize": "16px", "fontWeight": "500", "cursor": "pointer"}}>Done</button>
</div>
</>) : null}

{V.showHelp ? (<>
<div style={{"position": "absolute", "top": V.helpTop, "bottom": V.helpBottom, "transform": V.helpShift, "left": V.helpLeft, "right": V.helpRight, "width": "260px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "10px", "padding": "12px 14px", "borderRadius": "10px", "background": "#1C1C1C", "border": "1px solid #333333", "color": "#FFFFFF", "fontSize": "12px"}}>
<div style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
<div style={{"fontSize": "14px", "fontWeight": "500"}}>{V.helpTitle}</div>
<div aria-live="polite" style={{"color": "#999999"}}>{V.helpText}</div>
</div>
{V.showViewOpts ? (<>
<div role="group" aria-label="Map view" style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
{(V.viewOpts || []).map((vo, vo_i) => (<React.Fragment key={vo_i}>
<button type="button" onClick={vo?.pick} aria-pressed={vo?.pressed} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "minHeight": "36px", "padding": "6px 10px", "border": "0", "borderRadius": "8px", "background": vo?.bg, "color": "#FFFFFF", "fontSize": "14px", "fontWeight": vo?.weight, "textAlign": "left", "cursor": "pointer"}}>
<span>{vo?.label}</span>
<span style={{"fontSize": "12px", "fontWeight": "400", "color": "#999999"}}>{vo?.meta}</span>
</button>
</React.Fragment>))}
</div>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "10px"}}>
<div id="size-label" style={{"color": "#999999"}}>{V.sizeLabel}</div>
<div role="group" aria-labelledby="size-label" style={{"display": "flex", "gap": "2px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.sizeOpts || []).map((so, so_i) => (<React.Fragment key={so_i}>
<button type="button" onClick={so?.pick} aria-pressed={so?.pressed} aria-label={so?.aria} style={{"minWidth": "30px", "minHeight": "28px", "padding": "2px 6px", "border": "0", "borderRadius": "8px", "background": so?.bg, "color": so?.fg, "fontSize": "12px", "fontWeight": so?.weight, "cursor": "pointer"}}>{so?.label}</button>
</React.Fragment>))}
</div>
</div>
<div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "10px"}}>
<div id="base-label" style={{"color": "#999999"}}>Background</div>
<div role="group" aria-labelledby="base-label" style={{"display": "flex", "gap": "2px", "padding": "2px", "borderRadius": "10px", "background": "#262626"}}>
{(V.baseOpts || []).map((bo, bo_i) => (<React.Fragment key={bo_i}>
<button type="button" onClick={bo?.pick} aria-pressed={bo?.pressed} style={{"minHeight": "28px", "padding": "2px 10px", "border": "0", "borderRadius": "8px", "background": bo?.bg, "color": bo?.fg, "fontSize": "12px", "fontWeight": bo?.weight, "cursor": "pointer"}}>{bo?.label}</button>
</React.Fragment>))}
</div>
</div>
</>) : null}
{V.showPolyActions ? (<>
<div style={{"display": "flex", "gap": "8px"}}>
<button type="button" onClick={V.finishPoly} className="ui-default" style={{"flex": "none", "display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "padding": "4px 10px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "whiteSpace": "nowrap", "cursor": "pointer", "opacity": V.finishOp}}>Finish shape</button>
<button type="button" onClick={V.resetPoly} className="ui-default" style={{"flex": "none", "display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "padding": "4px 10px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "whiteSpace": "nowrap", "cursor": "pointer"}}>Start over</button>
</div>
</>) : null}
{V.showComposer ? (<>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
<input type="text" aria-label="Comment text" placeholder="Write a comment" autoFocus={true} onChange={V.draftChange} onInput={V.draftChange} onKeyDown={V.draftKey} style={{"boxSizing": "border-box", "width": "100%", "minHeight": "34px", "padding": "6px 10px", "border": "1px solid #333333", "borderRadius": "10px", "background": "#0F0F0F", "color": "#FFFFFF", "font": "inherit", "fontSize": "14px"}} />
<div style={{"display": "flex", "gap": "8px"}}>
<button type="button" onClick={V.addComment} style={{"flex": "none", "minHeight": "28px", "padding": "4px 10px", "border": "0.5px solid #B4D68D", "borderRadius": "8px", "background": "linear-gradient(180deg, #82BB41 0%, #4E7027 100%)", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "cursor": "pointer"}}>Add comment</button>
<button type="button" onClick={V.cancelComment} className="ui-default" style={{"flex": "none", "display": "flex", "alignItems": "center", "gap": "6px", "minHeight": "28px", "padding": "4px 10px", "border": "0.5px solid #4D4D4D", "borderRadius": "8px", "color": "#FFFFFF", "fontSize": "12px", "fontWeight": "500", "whiteSpace": "nowrap", "cursor": "pointer"}}>Cancel</button>
</div>
</div>
</>) : null}
{V.showComments ? (<>
<ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "6px", "maxHeight": "220px", "overflowY": "auto"}}>
{(V.commentList || []).map((cm, cm_i) => (<React.Fragment key={cm_i}>
<li style={{"display": "grid", "gridTemplateColumns": "20px minmax(0, 1fr) 28px", "alignItems": "start", "columnGap": "8px"}}>
<span style={{"width": "20px", "height": "20px", "borderRadius": "50%", "background": "#FFFFFF", "color": "#161616", "fontSize": "12px", "fontWeight": "600", "lineHeight": "20px", "textAlign": "center"}}>{cm?.n}</span>
<span style={{"fontSize": "14px", "lineHeight": "20px", "overflowWrap": "anywhere"}}>{cm?.text}</span>
<button type="button" onClick={cm?.remove} aria-label={cm?.removeLabel} style={{"width": "28px", "height": "28px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "border": "0", "borderRadius": "8px", "background": "transparent", "color": "#999999", "cursor": "pointer"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 5L5 19M5 5L19 19" fill="none" stroke="currentColor" strokeWidth="1"></path></svg>
</button>
</li>
</React.Fragment>))}
</ul>
</>) : null}
</div>
</>) : null}

</>) : null}</div>
</div>

    </>
  );
}
