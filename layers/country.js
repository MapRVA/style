export const countryLabelOther = () => ({
  id: "country_label-other",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "place",
  maxzoom: 12,
  filter: [
    "all",
    ["==", ["geometry-type"], "Point"],
    ["==", ["get", "class"], "country"],
    ["!", ["has", "iso_a2"]],
  ],
  layout: {
    "text-field": ["to-string", ["get", "name:latin"]],
    "text-font": ["Noto Sans Regular"],
    "text-max-width": 10,
    "text-size": ["interpolate", ["linear"], ["zoom"], 3, 12, 8, 22],
    visibility: "visible",
  },
  paint: {
    "text-color": "hsl(0,0%,13%)",
    "text-halo-blur": 0,
    "text-halo-color": "rgba(255,255,255,0.75)",
    "text-halo-width": 2,
  },
});
export const countryLabel = () => ({
  id: "country_label",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "place",
  maxzoom: 12,
  filter: [
    "all",
    ["==", ["geometry-type"], "Point"],
    ["==", ["get", "class"], "country"],
    ["has", "iso_a2"],
  ],
  layout: {
    "text-field": ["to-string", ["get", "name:latin"]],
    "text-font": ["Noto Sans Bold"],
    "text-max-width": 10,
    "text-size": ["interpolate", ["linear"], ["zoom"], 3, 12, 8, 22],
    visibility: "visible",
  },
  paint: {
    "text-color": "hsl(0,0%,13%)",
    "text-halo-blur": 0,
    "text-halo-color": "rgba(255,255,255,0.75)",
    "text-halo-width": 2,
  },
});
