export const adminSub = () => ({
  id: "admin_sub",
  type: "line",
  source: "openmaptiles",
  "source-layer": "boundary",
  filter: ["match", ["get", "admin_level"], [4, 6, 8], true, false],
  layout: {
    visibility: "visible",
  },
  paint: {
    "line-color": "hsla(0,0%,60%,0.5)",
    "line-dasharray": [2, 1],
  },
});
export const adminCountryZ04 = () => ({
  id: "admin_country_z0-4",
  type: "line",
  source: "openmaptiles",
  "source-layer": "boundary",
  minzoom: 0,
  maxzoom: 5,
  filter: [
    "all",
    ["<=", ["get", "admin_level"], 2],
    ["==", ["geometry-type"], "LineString"],
    ["!", ["has", "claimed_by"]],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(0,0%,60%)",
    "line-width": [
      "interpolate",
      ["exponential", 1.3],
      ["zoom"],
      3,
      0.5,
      22,
      15,
    ],
  },
});
export const adminCountryZ5 = () => ({
  id: "admin_country_z5-",
  type: "line",
  source: "openmaptiles",
  "source-layer": "boundary",
  minzoom: 5,
  filter: [
    "all",
    ["<=", ["get", "admin_level"], 2],
    ["==", ["geometry-type"], "LineString"],
  ],
  layout: {
    "line-cap": "round",
    "line-join": "round",
    visibility: "visible",
  },
  paint: {
    "line-color": "hsl(0,0%,60%)",
    "line-width": [
      "interpolate",
      ["exponential", 1.3],
      ["zoom"],
      3,
      0.5,
      22,
      15,
    ],
  },
});
