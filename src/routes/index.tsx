import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A. Alex Paul | Electrical & Electronics Engineering" },
      { name: "description", content: "Meet A. Alex Paul, an Electrical and Electronics Engineering student at CHRIST University, Bengaluru." },
      { property: "og:title", content: "A. Alex Paul | Electrical & Electronics Engineering" },
      { property: "og:description", content: "Meet A. Alex Paul, an Electrical and Electronics Engineering student at CHRIST University, Bengaluru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
