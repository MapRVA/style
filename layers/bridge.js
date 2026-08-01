export const bridgeMinorCase = () => ({
  id: "bridge_minor case",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "bridge"],
    ["==", ["get", "class"], "minor_road"],
  ],
  layout: {
    "line-cap": "butt",
    "line-join": "miter",
  },
  paint: {
    "line-color": "#dedede",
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
export const bridgeMajorCase = () => ({
  id: "bridge_major case",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "bridge"],
    [
      "match",
      ["get", "class"],
      ["primary", "secondary", "tertiary", "trunk"],
      true,
      false,
    ],
  ],
  layout: {
    "line-cap": "butt",
    "line-join": "miter",
  },
  paint: {
    "line-color": "#dedede",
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
export const bridgeMinor = () => ({
  id: "bridge_minor",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "bridge"],
    ["==", ["get", "class"], "minor_road"],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "#efefef",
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
export const bridgeMajor = () => ({
  id: "bridge_major",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "bridge"],
    [
      "match",
      ["get", "class"],
      ["primary", "secondary", "tertiary", "trunk"],
      true,
      false,
    ],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "#fff",
    "line-width": [
      "interpolate",
      ["exponential", 1.4],
      ["zoom"],
      6,
      0.5,
      20,
      30,
    ],
  },
});
