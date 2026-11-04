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
  category: string;
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  technologies: string[];
  cover?: ProjectMedia;
  previewImage?: string;
  media: ProjectMedia[];
  youtubeVideos?: { id: string; title: string }[];
};

export const projects: Project[] = [
  {
    slug: "pramanik",
    name: "Pramanik",
    category: "Voice agents",
    tagline: "You report the problem. We keep following up.",
    description:
      "A civic accountability hackathon prototype with three parallel agents and a coordinator for case planning. Multilingual voice agents follow up on public complaints, while case-scoped checks and Zod-validated outputs keep their actions grounded. Team project; 3rd place at the OpenAI DevDay Community Hackathon, Pune.",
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
    previewImage: "/projects/pramanik/pramanik-map-dashboard-image.webp",
    media: [],
  },
  {
    slug: "socratica",
    name: "Socratica",
    category: "Learning",
    tagline: "A whole canvas for your next question.",
    description:
      "An AI learning workspace in private beta, with a closed pilot with schoolchildren. The tutor draws and explains on a shared tldraw whiteboard. Learners can sketch, select confusing content, and ask contextual follow-ups grounded in the drawings and conversation. Voice interaction with Sarvam AI is in development.",
    repoUrl: "https://github.com/yash-dot-com/socratica-prototype",
    liveUrl: "https://socratica-v0.vercel.app",
    youtubeVideos: [{ id: "vfS7j0MxGgc", title: "Socratica · project demo" }],
    technologies: [
      "TypeScript",
      "React",
      "tldraw",
      "OpenAI API",
      "Tailwind CSS",
      "shadcn/ui",
      "Sarvam AI (in progress)",
    ],
    previewImage:
      "/projects/socratica/socratica-demo-screenshot-important.webp",
    media: [],
  },
  {
    slug: "crawl-io",
    name: "Crawl.io",
    category: "Cloud infrastructure",
    tagline: "Distributed crawling. Reproducible infrastructure.",
    description:
      "A cloud-native distributed web crawler that produces HTML, text, metadata, and JSONL datasets for LLM training, RAG, and search. Decoupled AWS services handle scheduling, crawling, URL discovery, and storage, with Terraform for reproducible deployments. URL normalization, deduplication, crawl limits, filtering, and robots.txt compliance keep crawling controlled.",
    repoUrl: "https://github.com/yash-dot-com/corpora",
    previewImage: "/recent/crawl-io.png",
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
    tagline: "Investigate behavior. Gather evidence. Close the loop.",
    description:
      "An autonomous end-to-end QA hackathon prototype that explores user flows, inspects network and API signals, and gathers visual evidence for coding-agent handoffs. Top 5 at FlytBase’s Tireless Hand Challenge.",
    repoUrl: "",
    previewImage: "/recent/qa-agent.png",
    technologies: ["agent-browser"],
    media: [],
  },
  {
    slug: "kickoff",
    name: "Kickoff",
    category: "Developer tooling",
    tagline: "A starting point for the backend.",
    description:
      "Backend template built on Node.js, Express, Zod, Drizzle, Railway PostgreSQL.",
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
      "A backend for learning caching techniques and redis APIs, built with Express, Zod, TypeScript, Redis.",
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
      "Kraby is AI agent cron job scheduler platform. need to scrape and summarize a website into report at 10am daily ? kraby will do it for you everyday ;)",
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
