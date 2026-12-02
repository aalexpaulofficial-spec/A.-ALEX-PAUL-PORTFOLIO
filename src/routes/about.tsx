import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About A. Alex Paul | Research, Leadership & Service" },
      { name: "description", content: "Explore A. Alex Paul's education, Flamesone research internship, leadership, creative work, and community service." },
      { property: "og:title", content: "About A. Alex Paul | Research, Leadership & Service" },
      { property: "og:description", content: "Explore A. Alex Paul's education, Flamesone research internship, leadership, creative work, and community service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});