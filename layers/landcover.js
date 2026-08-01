export const landcoverGrass = () => ({
  id: "landcover_grass",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["==", ["get", "class"], "grass"],
  paint: {
    "fill-color": "hsl(82,46%,72%)",
    "fill-opacity": 0.45,
  },
});
export const landcoverWood = () => ({
  id: "landcover_wood",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["==", ["get", "class"], "wood"],
  paint: {
    "fill-color": "hsl(82,46%,72%)",
    "fill-opacity": ["interpolate", ["linear"], ["zoom"], 8, 0.6, 22, 1],
  },
});
export const landcoverIceShelf = () => ({
  id: "landcover-ice-shelf",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["==", ["get", "subclass"], "ice_shelf"],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(47,26%,88%)",
    "fill-opacity": 0.8,
  },
});
export const landcoverGlacier = () => ({
  id: "landcover-glacier",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["==", ["get", "subclass"], "glacier"],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(47,22%,94%)",
    "fill-opacity": ["interpolate", ["linear"], ["zoom"], 0, 1, 8, 0.5],
  },
});
export const landcoverSand = () => ({
  id: "landcover_sand",
  type: "fill",
  metadata: {},
  source: "openmaptiles",
  "source-layer": "landcover",
  filter: ["match", ["get", "class"], ["sand"], true, false],
  paint: {
    "fill-antialias": false,
    "fill-color": "rgba(232, 214, 38, 1)",
    "fill-opacity": 0.3,
  },
});
