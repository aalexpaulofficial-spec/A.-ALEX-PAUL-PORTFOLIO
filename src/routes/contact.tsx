import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/portfolio/portfolio-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact A. Alex Paul" },
      { name: "description", content: "Contact A. Alex Paul by email or phone, or connect through LinkedIn and GitHub." },
      { property: "og:title", content: "Contact A. Alex Paul" },
      { property: "og:description", content: "Contact A. Alex Paul by email or phone, or connect through LinkedIn and GitHub." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});