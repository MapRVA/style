export const water = () => ({
  id: "water",
  type: "fill",
  source: "sourdough",
  "source-layer": "water",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["!=", ["get", "intermittent"], "yes"],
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
  source: "sourdough",
  "source-layer": "water",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["==", ["get", "intermittent"], "yes"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "hsl(205,56%,73%)",
    "fill-opacity": 0.7,
  },
});
