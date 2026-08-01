export const tunnelRailwayTransit = () => ({
  id: "tunnel_railway_transit",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  minzoom: 0,
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "tunnel"],
    ["==", ["get", "class"], "transit"],
  ],
  layout: {
    "line-cap": "butt",
    "line-join": "miter",
  },
  paint: {
    "line-color": "hsl(34,12%,66%)",
    "line-dasharray": [3, 3],
    "line-opacity": ["interpolate", ["linear"], ["zoom"], 11, 0, 16, 1],
  },
});
export const tunnelMinor = () => ({
  id: "tunnel_minor",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "tunnel"],
    ["==", ["get", "class"], "minor_road"],
  ],
  layout: {
    "line-cap": "butt",
    "line-join": "miter",
  },
  paint: {
    "line-color": "#efefef",
    "line-dasharray": [0.36, 0.18],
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
export const tunnelMajor = () => ({
  id: "tunnel_major",
  type: "line",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["==", ["get", "brunnel"], "tunnel"],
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
    "line-color": "#fff",
    "line-dasharray": [0.28, 0.14],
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
