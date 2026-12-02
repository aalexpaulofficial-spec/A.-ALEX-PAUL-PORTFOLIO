import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Engineering Projects | A. Alex Paul" },
      { name: "description", content: "Six academic and engineering projects in physics, embedded systems, electric mobility, and energy." },
      { property: "og:title", content: "Engineering Projects | A. Alex Paul" },
      { property: "og:description", content: "Six academic and engineering projects in physics, embedded systems, electric mobility, and energy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});