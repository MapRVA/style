export const landuseResidential = () => ({
  id: "landuse-residential",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landuse",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    [
      "match",
      ["get", "class"],
      ["neighbourhood", "residential", "suburb"],
      true,
      false,
    ],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(47,13%,86%)",
    "fill-opacity": 0.7,
  },
});
export const landuse = () => ({
  id: "landuse",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landuse",
  filter: ["==", ["get", "class"], "agriculture"],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "#eae0d0",
  },
});
export const landuseOverlayNationalPark = () => ({
  id: "landuse_overlay_national_park",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["==", ["get", "class"], "national_park"],
  paint: {
    "fill-color": "#E1EBB0",
    "fill-opacity": ["interpolate", ["linear"], ["zoom"], 5, 0, 9, 0.75],
  },
});
