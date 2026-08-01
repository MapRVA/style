export const water = () => ({
  id: "water",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "water",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["!=", ["get", "intermittent"], 1],
    ["!=", ["get", "brunnel"], "tunnel"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(205,56%,73%)",
  },
});
export const waterIntermittent = () => ({
  id: "water_intermittent",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "water",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["==", ["get", "intermittent"], 1],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(205,56%,73%)",
    "fill-opacity": 0.7,
  },
});
