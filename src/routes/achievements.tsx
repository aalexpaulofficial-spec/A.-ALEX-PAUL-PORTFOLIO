import { createFileRoute } from "@tanstack/react-router";
import { AchievementsPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements | A. Alex Paul" },
      { name: "description", content: "A. Alex Paul's EV Battery Intelligence Challenge and Bharat Budget Quest 2026 achievements." },
      { property: "og:title", content: "Achievements | A. Alex Paul" },
      { property: "og:description", content: "A. Alex Paul's EV Battery Intelligence Challenge and Bharat Budget Quest 2026 achievements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AchievementsPage,
});