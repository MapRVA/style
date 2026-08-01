export const waterwayTunnel = () => ({
  id: "waterway-tunnel",
  type: "line",
  source: "sourdough",
  "source-layer": "waterways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "tunnel"], "yes"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(205,56%,73%)",
    "line-dasharray": [3, 3],
    "line-gap-width": ["interpolate", ["linear"], ["zoom"], 12, 0, 20, 6],
    "line-opacity": 1,
    "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], 8, 1, 20, 2],
  },
});
export const waterway = () => ({
  id: "waterway",
  type: "line",
  source: "sourdough",
  "source-layer": "waterways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["!=", ["get", "tunnel"], "yes"],
    ["!=", ["get", "bridge"], "yes"],
    ["!=", ["get", "intermittent"], "yes"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(205,56%,73%)",
    "line-opacity": 1,
    "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], 8, 1, 20, 8],
  },
});
export const waterwayIntermittent = () => ({
  id: "waterway_intermittent",
  type: "line",
  source: "sourdough",
  "source-layer": "waterways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["!=", ["get", "tunnel"], "yes"],
    ["!=", ["get", "bridge"], "yes"],
    ["==", ["get", "intermittent"], "yes"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(205,56%,73%)",
    "line-dasharray": [2, 1],
    "line-opacity": 1,
    "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], 8, 1, 20, 8],
  },
});
export const waterwayBridgeCase = () => ({
  id: "waterway-bridge-case",
  type: "line",
  source: "sourdough",
  "source-layer": "waterways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "bridge"], "yes"],
  ],
  layout: {
    "line-cap": "butt",
    "line-join": "miter",
  },
  paint: {
    "line-color": "#bbbbbb",
    "line-gap-width": [
      "interpolate",
      ["exponential", 1.55],
      ["zoom"],
      4,
      0.25,
      20,
      30,
    ],
    "line-width": [
      "interpolate",
      ["exponential", 1.6],
      ["zoom"],
      12,
      0.5,
      20,
      10,
    ],
  },
});
export const waterwayBridge = () => ({
  id: "waterway-bridge",
  type: "line",
  source: "sourdough",
  "source-layer": "waterways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "bridge"], "yes"],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "hsl(205,56%,73%)",
    "line-width": [
      "interpolate",
      ["exponential", 1.55],
      ["zoom"],
      4,
      0.25,
      20,
      30,
    ],
  },
});
