export type ServiceIconKey = "compass" | "map-pin" | "bed" | "car";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  icon: ServiceIconKey;
  enquiryTopic: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "tour-planning",
    index: "01",
    title: "Tour Planning",
    subtitle: "Thoughtful Sikkim Itineraries",
    description:
      "Help travellers plan their Sikkim journey around their pace, preferred seasons, and places of interest.",
    detail:
      "Route sequencing across Gangtok, East, West, and North Sikkim with practical advice on travel times, acclimatization, and local permit requirements.",
    icon: "compass",
    enquiryTopic: "Tour Planning",
  },
  {
    id: "tour-guide",
    index: "02",
    title: "Tour Guide",
    subtitle: "Professional Local Guidance",
    description:
      "Assistance in exploring destinations and local attractions with grounded regional insight.",
    detail:
      "Knowledgeable local accompaniment to monasteries, viewpoints, heritage sites, and mountain valleys so every stop feels meaningful rather than rushed.",
    icon: "map-pin",
    enquiryTopic: "Professional Tour Guide Services",
  },
  {
    id: "hotel-booking",
    index: "03",
    title: "Hotel Booking",
    subtitle: "Comfortable Stay Assistance",
    description:
      "Assistance with finding suitable accommodation matched to your route, group size, and comfort preferences.",
    detail:
      "Help selecting well-located stays in Gangtok and across Sikkim’s valleys so you can rest comfortably after scenic mountain drives.",
    icon: "bed",
    enquiryTopic: "Hotel Booking Assistance",
  },
  {
    id: "luxury-cab",
    index: "04",
    title: "Luxury Cab Services",
    subtitle: "Composed Mountain Travel",
    description:
      "Comfortable transportation for travel around Sikkim, suited to winding Himalayan roads and scenic transfers.",
    detail:
      "Private vehicle arrangements for local sightseeing, inter-district drives, and point-to-point transfers coordinated from Gangtok.",
    icon: "car",
    enquiryTopic: "Luxury Cab Services",
  },
];
