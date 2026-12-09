import type { StaticImageData } from "next/image";
import socraticaIcon from "../../public/projects/socratica/icon-small.webp";
import crawlPreview from "../../public/recent/previews/crawl-io.webp";
import pramanikPreview from "../../public/recent/previews/pramanik.webp";
import qaPreview from "../../public/recent/previews/qa-agent.webp";
import socraticaPreview from "../../public/recent/previews/socratica.webp";

export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
  caption?: string;
  captionsSrc?: string;
};

export type Project = {
  slug: string;
  name: string;
  icon?: string;
  category: string;
  tags?: string[];
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  technologies: string[];
  cover?: ProjectMedia;
  previewImage?: StaticImageData | string;
  media: ProjectMedia[];
  youtubeVideos?: { id: string; title: string }[];
};

export const projects: Project[] = [
  {
    slug: "pramanik",
    name: "Pramanik",
    category: "Voice agents",
    tags: ["Voice agents", "3rd place"],
    tagline: "You report the problem. We keep following up.",
    description:
      "We built Pramanik to keep civic complaints from getting lost between calls. It groups reports and photos into one case, then uses multilingual voice agents to follow up and record what was promised. We placed third at the OpenAI DevDay Community Hackathon in Pune.",
    repoUrl: "https://github.com/yash-dot-com/pramanick",
    liveUrl: "https://pramanick.vercel.app",
    youtubeVideos: [{ id: "sWkEuu7phnU", title: "Pramanik · project demo" }],
    technologies: [
      "TypeScript",
      "Next.js",
      "OpenAI Agents SDK",
      "OpenAI Realtime",
      "Bolna",
      "SQLite",
      "Drizzle",
      "Zod",
      "MapLibre",
    ],
    previewImage: pramanikPreview,
    media: [],
  },
  {
    slug: "socratica",
    name: "Socratica",
    icon: socraticaIcon.src,
    category: "Learning",
    tags: ["AI tutor", "Desktop app"],
    tagline: "A whole canvas for your next question.",
    description:
      "Socratica is an AI tutor that draws on a shared whiteboard. Sketch a question or point to part of a diagram to ask a follow-up.",
    repoUrl: "https://github.com/yash-dot-com/socratica-prototype",
    liveUrl: "https://socratica-v0.vercel.app",
    youtubeVideos: [
      { id: "vfS7j0MxGgc", title: "Socratica · web prototype demo" },
    ],
    technologies: [
      "Tauri",
      "TypeScript",
      "React",
      "tldraw",
      "OpenAI API",
      "Tailwind CSS",
      "shadcn/ui",
      "Sarvam AI (in progress)",
    ],
    previewImage: socraticaPreview,
    media: [],
  },
  {
    slug: "crawl-io",
    name: "Crawl.io",
    category: "Cloud infrastructure",
    tagline: "Distributed crawling. Reproducible infrastructure.",
    description:
      "I built Crawl.io to turn a list of URLs into datasets for search, retrieval, and training. It crawls pages in parallel on AWS, with Terraform to set up the infrastructure.",
    repoUrl: "https://github.com/yash-dot-com/corpora",
    previewImage: crawlPreview,
    technologies: [
      "Python",
      "httpx",
      "BeautifulSoup4",
      "Protego",
      "Pydantic",
      "SQLAlchemy",
      "AWS EC2 / Lambda / SQS / S3 / RDS",
      "Terraform",
      "pytest",
    ],
    media: [],
  },
  {
    slug: "qa-agent",
    name: "Autonomous QA agent",
    category: "Developer tooling",
    tags: ["Developer tooling", "Top 5"],
    tagline: "Investigate behavior. Gather evidence. Close the loop.",
    description:
      "We built this QA agent at FlytBase’s Tireless Hand Challenge, where it finished in the top five. It tries user flows in a browser and checks the API requests behind them. When something breaks, it gives a coding agent the logs, recordings, and a short report explaining what it expected to happen.",
    repoUrl: "",
    previewImage: qaPreview,
    technologies: ["agent-browser"],
    media: [],
  },
  {
    slug: "kickoff",
    name: "Kickoff",
    category: "Developer tooling",
    tagline: "A starting point for the backend.",
    description:
      "Kickoff is a backend starter with Express routes, Zod validation, and a PostgreSQL database wired up through Drizzle.",
    repoUrl: "https://github.com/yash-dot-com/kickoff",
    technologies: [
      "Node.js",
      "Express",
      "Zod",
      "Drizzle",
      "Railway",
      "PostgreSQL",
    ],
    cover: {
      type: "image",
      src: "/projects/kickoff-banner.webp",
      alt: "Grainy blue-grey engineering print of a backend pipeline branching into Node, Express, Zod, Drizzle and PostgreSQL.",
    },
    media: [],
  },
  {
    slug: "bites",
    name: "Bites",
    category: "Backend exploration",
    tagline: "A little curiosity. A layer of cache.",
    description:
      "Bites is a small Express backend I built to learn caching patterns and get hands-on with Redis.",
    repoUrl: "https://github.com/yash-dot-com/bites",
    technologies: ["Express", "Zod", "TypeScript", "Redis"],
    cover: {
      type: "image",
      src: "/projects/bites-banner.webp",
      alt: "Sage technical illustration of key-value records passing through stacked cache layers.",
    },
    media: [],
  },
  {
    slug: "kraby",
    name: "Kraby",
    category: "AI agents",
    tagline: "Give your agents a routine.",
    description:
      "Kraby schedules recurring tasks for AI agents, like summarizing a website into a report every morning.",
    repoUrl: "https://github.com/yash-dot-com/kraby",
    technologies: [],
    cover: {
      type: "image",
      src: "/projects/kraby-banner.webp",
      alt: "Blue-grey engineering print of an oversized ten o'clock dial and a sequence of scheduled task nodes.",
    },
    media: [],
  },
];
