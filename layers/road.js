export const roadAreaPier = () => ({
  id: "road_area_pier",
  type: "fill",
  metadata: {},
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["==", ["get", "class"], "pier"],
  ],
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-antialias": true,
    "fill-color": "hsl(47,26%,88%)",
  },
});
export const roadPier = () => ({
  id: "road_pier",
  type: "line",
  metadata: {},
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "class"], ["pier"], true, false],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "hsl(47,26%,88%)",
    "line-width": ["interpolate", ["exponential", 1.2], ["zoom"], 15, 1, 17, 4],
  },
});
export const roadBridgeArea = () => ({
  id: "road_bridge_area",
  type: "fill",
  source: "openmaptiles",
  "source-layer": "transportation",
  filter: [
    "all",
    ["==", ["geometry-type"], "Polygon"],
    ["match", ["get", "brunnel"], ["bridge"], true, false],
  ],
  layout: {},
  paint: {
    "fill-color": "hsl(47,26%,88%)",
    "fill-opacity": 0.5,
  },
});
export const roadPath = () => ({
  id: "road_path",
  type: "line",
  source: "sourdough",
  "source-layer": "highways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "highway"], ["path", "track", "footway", "cycleway", "steps", "bridleway"], true, false],
  ],
  layout: {
    "line-cap": "square",
    "line-join": "bevel",
  },
  paint: {
    "line-color": "hsl(0,0%,97%)",
    "line-dasharray": [1, 1],
    "line-width": [
      "interpolate",
      ["exponential", 1.55],
      ["zoom"],
      4,
      0.25,
      20,
      10,
    ],
  },
});
export const roadMinor = () => ({
  id: "road_minor",
  type: "line",
  source: "sourdough",
  "source-layer": "highways",
  minzoom: 13,
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "highways"], ["unclassified", "residential", "living_street", "road", "service", "residential_link"], true, false],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "hsl(0,0%,97%)",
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
export const roadTrunkPrimary = () => ({
  id: "road_trunk_primary",
  type: "line",
  source: "sourdough",
  "source-layer": "highways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "highway"], ["primary", "trunk", "primary_link", "trunk_link"], true, false],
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
export const roadSecondaryTertiary = () => ({
  id: "road_secondary_tertiary",
  type: "line",
  source: "sourdough",
  "source-layer": "highways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "highway"], ["secondary", "tertiary", "secondary_link", "tertiary_link"], true, false],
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
      20,
    ],
  },
});
export const roadMajorMotorway = () => ({
  id: "road_major_motorway",
  type: "line",
  source: "sourdough",
  "source-layer": "highways",
  filter: [
    "all",
    ["==", ["geometry-type"], "LineString"],
    ["match", ["get", "highway"], ["motorway", "motorway_link"], true, false],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "hsl(0,0%,100%)",
    "line-offset": 0,
    "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], 8, 1, 16, 10],
  },
});
export const roadMajorLabel = () => ({
  id: "road_major_label",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "transportation_name",
  minzoom: 13,
  filter: ["==", ["geometry-type"], "LineString"],
  layout: {
    "symbol-placement": "line",
    "text-field": [
      "concat",
      ["get", "name:latin"],
      " ",
      ["get", "name:nonlatin"],
    ],
    "text-font": ["Noto Sans Regular"],
    "text-letter-spacing": 0.1,
    "text-rotation-alignment": "map",
    "text-size": ["interpolate", ["exponential", 1.4], ["zoom"], 10, 8, 20, 14],
    "text-transform": "uppercase",
    visibility: "visible",
  },
  paint: {
    "text-color": "#000",
    "text-halo-color": "hsl(0,0%,100%)",
    "text-halo-width": 2,
  },
});
