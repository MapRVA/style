export const housenumber = () => ({
  id: "housenumber",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "housenumber",
  minzoom: 17,
  filter: ["==", ["geometry-type"], "Point"],
  layout: {
    "text-field": ["to-string", ["get", "housenumber"]],
    "text-font": ["Noto Sans Regular"],
    "text-size": 10,
  },
  paint: {
    "text-color": "rgba(212, 177, 146, 1)",
  },
});
