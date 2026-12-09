import dockerPreview from "../../public/recent/previews/docker-kubernetes.webp";
import openAiDevDayPreview from "../../public/recent/previews/openai-devday.webp";
import socraticaDesignPreview from "../../public/recent/previews/socratica-design.webp";
import socraticaProjectPreview from "../../public/recent/previews/socratica-project.webp";

// Add a project, GitHub release, LinkedIn post, or X post here using its real URL.
export const recent = [
  {
    title: "Designing Socratica v2",
    kind: "post · design",
    image: socraticaDesignPreview,
    description:
      "How I designed Socratica’s canvas so the AI tutor can draw as it explains.",
    href: "/projects/socratica",
    previewKey: "socratica-v2-design",
  },
  {
    title: "I taught Docker and Kubernetes at my college",
    kind: "session · college",
    image: dockerPreview,
    description:
      "What I learned from co-teaching Docker and Kubernetes through two hands-on demos at college.",
    href: "/blogs/docker-kubernetes-sessions",
  },
  {
    title: "OpenAI DevDay Community Hackathon, Pune",
    kind: "win · 3rd place",
    image: openAiDevDayPreview,
    description: "3rd place with Pramanik. See my post on LinkedIn.",
    href: "https://lnkd.in/p/d_7n_Xeh",
  },
  {
    title: "Pramanik",
    kind: "project · 3rd place",
    description:
      "Multi-agent civic operations and voice follow-ups. Built at the OpenAI DevDay Community Hackathon, Pune.",
    href: "/projects/pramanik",
  },
  {
    title: "Crawl.io",
    kind: "project · cloud",
    description:
      "A distributed web crawler on AWS, with infrastructure provisioned through Terraform.",
    href: "/projects/crawl-io",
  },
  {
    title: "Socratica",
    kind: "project · desktop app",
    image: socraticaProjectPreview,
    description:
      "A desktop app for learning with an AI tutor on a shared whiteboard.",
    href: "/projects/socratica",
    previewKey: "socratica-project",
  },
  {
    title: "Autonomous QA agent",
    kind: "hackathon · top 5",
    description:
      "From user flows to API signals and visual evidence. Top 5 at FlytBase’s Tireless Hand Challenge.",
    href: "/projects/qa-agent",
  },
];
