export const placeLabelOther = () => ({
  id: "place_label_other",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "place",
  minzoom: 8,
  filter: [
    "all",
    ["==", ["geometry-type"], "Point"],
    [
      "match",
      ["get", "class"],
      ["city", "continent", "country", "state"],
      false,
      true,
    ],
  ],
  layout: {
    "text-anchor": "center",
    "text-field": [
      "concat",
      ["get", "name:latin"],
      "\n",
      ["get", "name:nonlatin"],
    ],
    "text-font": ["Noto Sans Regular"],
    "text-max-width": 6,
    "text-size": ["interpolate", ["linear"], ["zoom"], 6, 10, 12, 14],
    visibility: "visible",
  },
  paint: {
    "text-color": "hsl(0,0%,25%)",
    "text-halo-blur": 0,
    "text-halo-color": "hsl(0,0%,100%)",
    "text-halo-width": 2,
  },
});
export const placeLabelCity = () => ({
  id: "place_label_city",
  type: "symbol",
  source: "openmaptiles",
  "source-layer": "place",
  maxzoom: 16,
  filter: [
    "all",
    ["==", ["geometry-type"], "Point"],
    ["==", ["get", "class"], "city"],
  ],
  layout: {
    "text-field": [
      "concat",
      ["get", "name:latin"],
      "\n",
      ["get", "name:nonlatin"],
    ],
    "text-font": ["Noto Sans Regular"],
    "text-max-width": 10,
    "text-size": ["interpolate", ["linear"], ["zoom"], 3, 12, 8, 16],
  },
  paint: {
    "text-color": "hsl(0,0%,0%)",
    "text-halo-blur": 0,
    "text-halo-color": "hsla(0,0%,100%,0.75)",
    "text-halo-width": 2,
  },
});
