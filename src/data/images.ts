/**
 * Centralized image registry for HIMLHAM.
 * Replace any path here when final company photography is supplied.
 * All local assets live under /public/images/ so Next.js Image can optimize them directly.
 */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const SITE_IMAGES = {
  hero: {
    src: "/images/hero-himalayas.jpg",
    alt: "Dawn light over the Eastern Himalayas and Mount Kanchenjunga above misty valleys in Sikkim",
    width: 1920,
    height: 1080,
  },
  about: {
    src: "/images/about-sikkim.jpg",
    alt: "Winding mountain road through misty pine forest and prayer flags in Sikkim",
    width: 1200,
    height: 1600,
  },
  serviceCab: {
    src: "/images/service-cab.jpg",
    alt: "Luxury mountain travel vehicle overlooking forested Himalayan valleys in Sikkim at golden hour",
    width: 1600,
    height: 1066,
  },
  monastery: {
    src: "/images/gallery-monastery.jpg",
    alt: "Quiet Himalayan monastery courtyard with prayer wheels and misty mountain ridges in Sikkim",
    width: 1200,
    height: 1600,
  },
  teaGarden: {
    src: "/images/gallery-temi-tea.jpg",
    alt: "Misty terraced mountain tea slopes overlooking valleys in Sikkim at sunrise",
    width: 1200,
    height: 1200,
  },
  destinations: {
    gangtok: {
      src: "/images/dest-gangtok.jpg",
      alt: "Gangtok hillside town nestled among misty emerald mountain ridges at twilight",
      width: 1600,
      height: 1066,
    },
    northSikkim: {
      src: "/images/dest-north-sikkim.jpg",
      alt: "Glacial river winding through steep high-altitude valleys in North Sikkim",
      width: 1600,
      height: 1066,
    },
    lachung: {
      src: "/images/dest-lachung.jpg",
      alt: "Lachung mountain village surrounded by forested slopes, waterfalls, and snow peaks",
      width: 1600,
      height: 1066,
    },
    yumthangValley: {
      src: "/images/dest-yumthang.jpg",
      alt: "Yumthang Valley alpine meadow with blooming rhododendrons, mountain stream, and snow peaks",
      width: 1600,
      height: 1066,
    },
    pelling: {
      src: "/images/dest-pelling.jpg",
      alt: "Sunrise view from Pelling overlooking forested hills and Mount Kanchenjunga",
      width: 1600,
      height: 1066,
    },
    tsomgoLake: {
      src: "/images/dest-tsomgo.jpg",
      alt: "Tsomgo Lake reflecting snow-dusted ridges with prayer flags along the rocky shore",
      width: 1600,
      height: 1066,
    },
    nathulaPass: {
      src: "/images/dest-nathula.jpg",
      alt: "Winding high-altitude mountain pass road through rocky ridges near Nathula Pass",
      width: 1600,
      height: 1066,
    },
  },
} as const satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;
