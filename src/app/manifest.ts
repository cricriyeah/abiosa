import type { MetadataRoute } from "next";
import { event } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: event.name,
    short_name: event.shortName,
    description: "Cumbre internacional sobre la vida del suelo. Diciembre de 2027, México.",
    start_url: "/",
    display: "browser",
    background_color: "#f4f4f4",
    theme_color: "#255454",
    lang: "es-MX",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
