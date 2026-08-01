export const aerowayArea = () => ({
  id: "aeroway-area",
  type: "fill",
  metadata: {
    "mapbox:group": "1444849345966.4436",
  },
  source: "openmaptiles",
  "source-layer": "aeroway",
  minzoom: 4,
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["match", ["get", "class"], ["runway", "taxiway"], true, false],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "rgba(255, 255, 255, 1)",
    "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 14, 1],
  },
});
export const aerowayTaxiway = () => ({
  id: "aeroway-taxiway",
  type: "line",
  metadata: {
    "mapbox:group": "1444849345966.4436",
  },
  source: "openmaptiles",
  "source-layer": "aeroway",
  minzoom: 12,
  filter: [
    "all",
    ["match", ["get", "class"], ["taxiway"], true, false],
    ["==", ["geometry-type"], "LineString"],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
    visibility: "visible",
  },
  paint: {
    "line-color": "rgba(255, 255, 255, 1)",
    "line-opacity": 1,
    "line-width": [
      "interpolate",
      ["exponential", 1.5],
      ["zoom"],
      12,
      1,
      17,
      10,
    ],
  },
});
export const aerowayRunway = () => ({
  id: "aeroway-runway",
  type: "line",
  metadata: {
    "mapbox:group": "1444849345966.4436",
  },
  source: "openmaptiles",
  "source-layer": "aeroway",
  minzoom: 4,
  filter: [
    "all",
    ["match", ["get", "class"], ["runway"], true, false],
    ["==", ["geometry-type"], "LineString"],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
    visibility: "visible",
  },
  paint: {
    "line-color": "rgba(255, 255, 255, 1)",
    "line-opacity": 1,
    "line-width": [
      "interpolate",
      ["exponential", 1.5],
      ["zoom"],
      11,
      4,
      17,
      50,
    ],
  },
});
