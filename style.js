import { openmaptiles, sourdough } from "./sources.js";
import { background } from "./layers/background.js";
import {
  landuseResidential,
  landuse,
  landuseOverlayNationalPark,
} from "./layers/landuse.js";
import {
  landcoverGrass,
  landcoverWood,
  landcoverIceShelf,
  landcoverGlacier,
  landcoverSand,
} from "./layers/landcover.js";
import { water, waterIntermittent } from "./layers/water.js";
import {
  waterwayTunnel,
  waterway,
  waterwayIntermittent,
  waterwayBridgeCase,
  waterwayBridge,
} from "./layers/waterway.js";
import {
  tunnelRailwayTransit,
  tunnelMinor,
  tunnelMajor,
} from "./layers/tunnel.js";
import { building } from "./layers/building.js";
import { housenumber } from "./layers/housenumber.js";
import {
  roadAreaPier,
  roadPier,
  roadBridgeArea,
  roadPath,
  roadMinor,
  roadTrunkPrimary,
  roadSecondaryTertiary,
  roadMajorMotorway,
  roadMajorLabel,
} from "./layers/road.js";
import {
  aerowayArea,
  aerowayTaxiway,
  aerowayRunway,
} from "./layers/aeroway.js";
import { railwayTransit, railway } from "./layers/railway.js";
import {
  bridgeMinorCase,
  bridgeMajorCase,
  bridgeMinor,
  bridgeMajor,
} from "./layers/bridge.js";
import { adminSub, adminCountryZ04, adminCountryZ5 } from "./layers/admin.js";
import { poiLabel } from "./layers/poi.js";
import { airportLabel } from "./layers/airport.js";
import { placeLabelOther, placeLabelCity } from "./layers/place.js";
import { countryLabelOther, countryLabel } from "./layers/country.js";

export const style = {
  version: 8,
  name: "MapRVALibre",
  center: [
    -77.4429,
    37.5312
  ],
  zoom: 11,
  sources: { openmaptiles: openmaptiles(), sourdough: sourdough() },
  sprite: "https://styles.maprva.org/sprites/maptiler-basic",
  glyphs: "https://tiles.openstreetmap.us/fonts/{fontstack}/{range}.pbf",
  layers: [
    background(),
    //landuseResidential(),
    //landcoverGrass(),
    //landcoverWood(),
    water(),
    waterIntermittent(),
    //landcoverIceShelf(),
    //landcoverGlacier(),
    //landcoverSand(),
    //landuse(),
    //landuseOverlayNationalPark(),
    waterwayTunnel(),
    waterway(),
    waterwayIntermittent(),
    //tunnelRailwayTransit(),
    building(),
    //housenumber(),
    //roadAreaPier(),
    //roadPier(),
    //roadBridgeArea(),
    roadPath(),
    roadMinor(),
    //tunnelMinor(),
    //tunnelMajor(),
    //aerowayArea(),
    //aerowayTaxiway(),
    //aerowayRunway(),
    roadTrunkPrimary(),
    roadSecondaryTertiary(),
    roadMajorMotorway(),
    //railwayTransit(),
    //railway(),
    waterwayBridgeCase(),
    waterwayBridge(),
    bridgeMinorCase(),
    bridgeMajorCase(),
    bridgeMinor(),
    bridgeMajor(),
    //adminSub(),
    //adminCountryZ04(),
    //adminCountryZ5(),
    //poiLabel(),
    //airportLabel(),
    //roadMajorLabel(),
    //placeLabelOther(),
    //placeLabelCity(),
    //countryLabelOther(),
    //countryLabel(),
  ],
};
export default style;
