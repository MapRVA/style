export const railwayTransit = () => ({
  id: "railway-transit",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["get", "class"], "transit"],
    ["!=", ["get", "brunnel"], "tunnel"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(34,12%,66%)",
    "line-opacity": ["interpolate", ["linear"], ["zoom"], 11, 0, 16, 1],
  },
});
export const railway = () => ({
  id: "railway",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: ["==", ["get", "class"], "rail"],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(34,12%,66%)",
    "line-opacity": ["interpolate", ["linear"], ["zoom"], 11, 0, 16, 1],
  },
});
