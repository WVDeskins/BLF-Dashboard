// Default props from the artboard's tweak panel
const propDefaults = {
  "crop": "grapes",
  "device": "desktop",
  "panelSide": "left",
  "phase": "near",
  "imgBar": "auto",
  "preset": "none"
};
export const propOptions = {
  "crop": [
    "grapes",
    "growth",
    "citrus",
    "blueberry"
  ],
  "device": [
    "desktop",
    "mobile"
  ],
  "panelSide": [
    "right",
    "left"
  ],
  "phase": [
    "long",
    "near"
  ],
  "imgBar": [
    "auto",
    "row",
    "below",
    "overlay",
    "carousel"
  ],
  "preset": [
    "none",
    "overview",
    "open",
    "secondary",
    "table",
    "rows",
    "scans",
    "ranch",
    "point",
    "row",
    "area",
    "hexes",
    "filters"
  ]
};
export default propDefaults;
