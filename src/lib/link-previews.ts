import { internshipRoles } from "@/lib/opportunities";
import { posts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { recent } from "@/lib/recent";

type LinkPreview = {
  title: string;
  description: string;
  destination: string;
  image?: string;
  points?: string[];
  links?: { label: string; href: string }[];
};

const pages: Record<string, Omit<LinkPreview, "destination">> = {
  "/": {
    title: "Yash Sonalekar",
    description: "Backend engineering, cloud, DevOps, and agentic systems.",
  },
  "/work": {
    title: "Work",
    description:
      "My projects and milestones, from backends to autonomous agents.",
  },
  contact: {
    title: "Let’s talk",
    description: "Reach me wherever works for you.",
    links: [
      {
        label: "Email · ysonalekar02@gmail.com",
        href: "mailto:ysonalekar02@gmail.com",
      },
      { label: "X · @hyperionXCF", href: "https://x.com/hyperionXCF" },
      {
        label: "LinkedIn · yash-sonalekar",
        href: "https://www.linkedin.com/in/yash-sonalekar/",
      },
    ],
  },
  internships: {
    title: "Summer 2027",
    description: "Roles I’m open to:",
    points: internshipRoles,
  },
  "https://lnkd.in/p/d_7n_Xeh": {
    title: "Pramanik · 3rd place",
    description: "My post about the OpenAI DevDay Community Hackathon, Pune.",
  },
  "https://lnkd.in/p/d9mDw3Zn": {
    title: "Autonomous QA agent · Top 5",
    description: "My post about FlytBase’s Tireless Hand Challenge.",
  },
  "/work#wins": {
    title: "Wins & milestones",
    description:
      "3rd place at the OpenAI DevDay Community Hackathon and Top 5 at FlytBase.",
  },
  "/projects/qa-agent": {
    title: "Autonomous QA agent",
    description:
      "A hackathon prototype that explores user flows and gathers network, API, and visual evidence.",
  },
  "/lab": {
    title: "The lab",
    description:
      "Small interactive experiments in caching, scheduled agents, and verification.",
  },
  "/lab#verification": {
    title: "The verification loop",
    description:
      "Explore a user flow, inspect signals, collect evidence, and hand off to a coding agent.",
  },
  "/blogs": {
    title: "Notes",
    description: "A few notes on what I’m learning and building.",
  },
  "/events": {
    title: "Hackathons & events",
    description:
      "Projects built with other people, recent wins, and lessons outside the editor.",
  },
  "/hello-world": {
    title: "Hello World",
    description: "The first entry in my notebook. More writing is on the way.",
  },
};

export function getLinkPreview(href: string): LinkPreview {
  const normalized = href === "/projects" ? "/work" : href;
  const project = projects.find(
    (item) =>
      normalized === `/projects/${item.slug}` ||
      href === item.liveUrl ||
      href === item.repoUrl ||
      item.youtubeVideos?.some(
        (video) => href === `https://www.youtube.com/watch?v=${video.id}`,
      ),
  );
  if (project) {
    const video = project.youtubeVideos?.[0];
    return {
      title: project.name,
      description:
        project.slug === "pramanik"
          ? "3rd place at the OpenAI DevDay Community Hackathon, Pune."
          : project.slug === "socratica"
            ? "I’m testing Socratica in private beta."
            : project.slug === "qa-agent"
              ? "Top 5 at FlytBase’s Tireless Hand Challenge."
              : "Explore my project and the systems behind it.",
      destination: href.startsWith("http")
        ? new URL(href).hostname
        : `work / ${project.slug}`,
      image:
        project.previewImage ??
        (video
          ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
          : project.cover?.type === "image"
            ? project.cover.src
            : undefined),
    };
  }
  if (pages[normalized])
    return {
      ...pages[normalized],
      destination: normalized.startsWith("https://lnkd.in/")
        ? "linkedin.com"
        : normalized === "/"
          ? "home"
          : normalized.replace(/^\//, "").replace("#", " / "),
    };
  const post = posts.find((item) => href === `/blogs/${item.slug}`);
  if (post)
    return {
      title: post.title,
      description: post.summary,
      destination: `notes / ${post.kind}`,
    };
  const recentItem = recent.find((item) => item.href === href);
  if (recentItem)
    return {
      title: recentItem.title,
      description: recentItem.description,
      destination: recentItem.kind,
    };
  if (href.startsWith("mailto:"))
    return {
      title: "Email me",
      description:
        "Get in touch with me about internships, backend engineering, or a project we could build together.",
      destination: href.slice(7),
    };
  if (href.includes("github.com/yash-dot-com"))
    return {
      title: "Yash on GitHub",
      description:
        "Follow me on GitHub, explore my projects, and fork anything you’d like to build on.",
      destination: "github.com/yash-dot-com",
    };
  if (href.includes("linkedin.com/in/yash-sonalekar"))
    return {
      title: "Let’s talk",
      description:
        "Follow me on LinkedIn or send a connection request. I’m usually quick to reply.",
      destination: "linkedin.com/in/yash-sonalekar",
    };
  if (href.startsWith("https://") || href.startsWith("http://")) {
    const url = new URL(href);
    return {
      title: url.hostname,
      description: "Open this link in a new tab.",
      destination: url.hostname,
    };
  }
  return {
    title: "Explore the notebook",
    description:
      "More about the work, experiments, and ideas behind this link.",
    destination: href,
  };
}
