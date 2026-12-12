import { SITE_IMAGES, type ImageAsset } from "./images";

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  highlight: string;
  description: string;
  accessNote: string;
  image: ImageAsset;
  featured?: boolean;
}

/**
 * Initial visual placeholders showcasing key Sikkim destinations.
 * Note: These represent regional destination inspirations rather than confirmed
 * fixed packages; local access depends on weather, road conditions, and permits.
 */
export const DESTINATIONS: DestinationItem[] = [
  {
    id: "gangtok",
    name: "Gangtok",
    region: "East Sikkim",
    highlight: "Hillside Capital & Monasteries",
    description:
      "Sikkim’s ridge-top capital blends quiet Buddhist monasteries, mountain viewpoints, and lively local markets along sloping streets.",
    accessNote: "Primary arrival hub and base for regional journeys across Sikkim.",
    image: SITE_IMAGES.destinations.gangtok,
    featured: true,
  },
  {
    id: "north-sikkim",
    name: "North Sikkim",
    region: "High Himalayas",
    highlight: "Glacial Rivers & Alpine Valleys",
    description:
      "Dramatic river gorges, towering cliffside waterfalls, and high-altitude valleys leading deep into Sikkim’s northern frontier.",
    accessNote: "Subject to weather, road clearance, and regional travel permits.",
    image: SITE_IMAGES.destinations.northSikkim,
    featured: true,
  },
  {
    id: "lachung",
    name: "Lachung",
    region: "North Sikkim",
    highlight: "Mountain River Village",
    description:
      "A tranquil timber-framed mountain settlement surrounded by orchard slopes, misty pines, and snow-fed streams.",
    accessNote: "Access varies seasonally with mountain road and permit conditions.",
    image: SITE_IMAGES.destinations.lachung,
  },
  {
    id: "yumthang-valley",
    name: "Yumthang Valley",
    region: "North Sikkim",
    highlight: "Alpine Meadows & Rhododendrons",
    description:
      "Known for seasonal alpine blooms, broad grazing meadows, and clear Himalayan streams framed by snow-dusted ridges.",
    accessNote: "Seasonal access depending on snowfall, weather, and permit rules.",
    image: SITE_IMAGES.destinations.yumthangValley,
  },
  {
    id: "pelling",
    name: "Pelling",
    region: "West Sikkim",
    highlight: "Kanchenjunga Sunrise Views",
    description:
      "A serene western ridge prized for clear dawn vistas of the Kanchenjunga massif, historic monasteries, and forested valleys.",
    accessNote: "Best planned around clear-sky seasons for mountain visibility.",
    image: SITE_IMAGES.destinations.pelling,
  },
  {
    id: "tsomgo-lake",
    name: "Tsomgo Lake",
    region: "East Sikkim",
    highlight: "High-Altitude Glacial Lake",
    description:
      "A mirror-still mountain lake bordered by prayer flags and steep alpine slopes that shift between snow and emerald reflections.",
    accessNote: "Requires protected-area permit clearance and favourable weather.",
    image: SITE_IMAGES.destinations.tsomgoLake,
  },
  {
    id: "nathula-pass",
    name: "Nathula Pass",
    region: "East Sikkim",
    highlight: "Historic Himalayan Mountain Pass",
    description:
      "A high mountain corridor winding across crisp alpine ridges along the historic Silk Route landscape above Gangtok.",
    accessNote: "Strictly subject to official permits, open days, and weather.",
    image: SITE_IMAGES.destinations.nathulaPass,
  },
];
