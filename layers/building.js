export const building = () => ({
  id: "building",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "building",
  paint: {
    "fill-antialias": true,
    "fill-color": "rgba(222, 211, 190, 1)",
    "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 15, 1],
    "fill-outline-color": [
      "interpolate",
      ["linear"],
      ["zoom"],
      15,
      "rgba(212, 177, 146, 0)",
      16,
      "rgba(212, 177, 146, 0.5)",
    ],
  },
});
