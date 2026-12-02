import { createFileRoute } from "@tanstack/react-router";
import { SkillsPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Technical Skills | A. Alex Paul" },
      { name: "description", content: "Programming, embedded systems, electrical engineering, EV, battery, and energy-system tools represented in A. Alex Paul's projects." },
      { property: "og:title", content: "Technical Skills | A. Alex Paul" },
      { property: "og:description", content: "Programming, embedded systems, electrical engineering, EV, battery, and energy-system tools represented in A. Alex Paul's projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SkillsPage,
});