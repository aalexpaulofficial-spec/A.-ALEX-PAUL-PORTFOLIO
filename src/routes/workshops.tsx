import { createFileRoute } from "@tanstack/react-router";
import { WorkshopsPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops & Certifications | A. Alex Paul" },
      { name: "description", content: "Workshops and certifications in A. Alex Paul's engineering and creative-learning record." },
      { property: "og:title", content: "Workshops & Certifications | A. Alex Paul" },
      { property: "og:description", content: "Workshops and certifications in A. Alex Paul's engineering and creative-learning record." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkshopsPage,
});