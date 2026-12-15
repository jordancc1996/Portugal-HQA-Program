import type { ImageMetadata } from "astro";
import algarveVillaSeaViewImage from "../assets/photos/algarve-villa-sea-view.jpg";
import baixaSantaJustaLiftImage from "../assets/photos/baixa-santa-justa-lift.jpg";
import cascaisBayBoatsImage from "../assets/photos/cascais-bay-boats.jpg";
import cascaisSantaMartaLighthouseImage from "../assets/photos/cascais-santa-marta-lighthouse.jpg";
import coimbraUniversityCourtyardImage from "../assets/photos/coimbra-university-courtyard.jpg";
import coimbraUniversityDuskImage from "../assets/photos/coimbra-university-dusk.jpg";
import douroQuintaTerraceImage from "../assets/photos/douro-quinta-terrace.jpg";
import douroValleyRiverImage from "../assets/photos/douro-valley-river.jpg";
import faroRiaFormosaRooftopsImage from "../assets/photos/faro-ria-formosa-rooftops.jpg";
import historicLectureTheatreBwImage from "../assets/photos/historic-lecture-theatre-bw.jpg";
import lisbon25AbrilBridgeSunsetImage from "../assets/photos/lisbon-25-abril-bridge-sunset.jpg";
import lisbonBelemTowerImage from "../assets/photos/lisbon-belem-tower.jpg";
import lisbonEstrelaGardenImage from "../assets/photos/lisbon-estrela-garden.jpg";
import lisbonEstufaFriaGreenhouseImage from "../assets/photos/lisbon-estufa-fria-greenhouse.jpg";
import lisbonSkylineAlfamaImage from "../assets/photos/lisbon-skyline-alfama.jpg";
import lisbonStreetRiverViewImage from "../assets/photos/lisbon-street-river-view.jpg";
import mertolaAlentejoRiverImage from "../assets/photos/mertola-alentejo-river.jpg";
import monsarazWhitewashedStreetImage from "../assets/photos/monsaraz-whitewashed-street.jpg";
import portoDomLuisBridgeSunsetImage from "../assets/photos/porto-dom-luis-bridge-sunset.jpg";
import portoRibeiraBridgeArchImage from "../assets/photos/porto-ribeira-bridge-arch.jpg";

export interface Photo {
  image: ImageMetadata;
  alt: string;
  objectPosition?: string;
}

function photo(image: ImageMetadata, alt: string, objectPosition?: string): Photo {
  return objectPosition ? { image, alt, objectPosition } : { image, alt };
}

export const photos = {
  lisbonSkylineAlfama: photo(lisbonSkylineAlfamaImage, "Alfama rooftops and the Tagus in Lisbon"),
  lisbon25AbrilBridgeSunset: photo(lisbon25AbrilBridgeSunsetImage, "The 25 de Abril bridge at sunset in Lisbon"),
  lisbonBelemTower: photo(lisbonBelemTowerImage, "Belém Tower in Lisbon, seen from the shore", "center 35%"),
  lisbonStreetRiverView: photo(
    lisbonStreetRiverViewImage,
    "A steep street in Lisbon with the river at the end of the view",
    "center 68%",
  ),
  baixaSantaJustaLift: photo(baixaSantaJustaLiftImage, "The Santa Justa lift in Baixa, Lisbon", "center 40%"),
  lisbonEstrelaGarden: photo(lisbonEstrelaGardenImage, "A garden in Estrela, Lisbon, with lawns and a tall pine"),
  lisbonEstufaFriaGreenhouse: photo(
    lisbonEstufaFriaGreenhouseImage,
    "The planted walk inside the Estufa Fria greenhouse in Lisbon",
    "center 42%",
  ),
  coimbraUniversityCourtyard: photo(
    coimbraUniversityCourtyardImage,
    "The courtyard of Paço das Escolas at the University of Coimbra",
  ),
  coimbraUniversityDusk: photo(
    coimbraUniversityDuskImage,
    "The University of Coimbra at dusk, with the clock tower against an orange sky",
    "center 38%",
  ),
  historicLectureTheatreBw: photo(
    historicLectureTheatreBwImage,
    "A historic wooden lecture theatre, in black and white",
    "center 58%",
  ),
  portoRibeiraBridgeArch: photo(
    portoRibeiraBridgeArchImage,
    "Porto's Ribeira and the river, seen through an arch of the Dom Luís I bridge",
  ),
  portoDomLuisBridgeSunset: photo(
    portoDomLuisBridgeSunsetImage,
    "The Dom Luís I bridge and the Douro at sunset in Porto",
  ),
  douroValleyRiver: photo(
    douroValleyRiverImage,
    "Terraced vineyards along the Douro river in the Douro Valley",
    "center 48%",
  ),
  douroQuintaTerrace: photo(
    douroQuintaTerraceImage,
    "A quinta terrace above terraced vineyards in the Douro Valley",
    "center 62%",
  ),
  mertolaAlentejoRiver: photo(mertolaAlentejoRiverImage, "Mértola and the Guadiana river in the Alentejo"),
  monsarazWhitewashedStreet: photo(
    monsarazWhitewashedStreetImage,
    "A whitewashed cobbled street in Monsaraz, Alentejo",
    "center 60%",
  ),
  cascaisBayBoats: photo(cascaisBayBoatsImage, "Fishing boats in Cascais bay", "center 62%"),
  cascaisSantaMartaLighthouse: photo(
    cascaisSantaMartaLighthouseImage,
    "Santa Marta lighthouse on the rocks at Cascais",
    "62% 32%",
  ),
  algarveVillaSeaView: photo(algarveVillaSeaViewImage, "A villa with a sea view in the Algarve", "center 42%"),
  faroRiaFormosaRooftops: photo(
    faroRiaFormosaRooftopsImage,
    "Rooftops in Faro with the Ria Formosa lagoon beyond",
    "center 32%",
  ),
} as const;

export type PhotoKey = keyof typeof photos;

export function photoFromKey(key: string): Photo {
  if (key in photos) return photos[key as PhotoKey];
  throw new Error(`Unknown photo: ${key}`);
}
