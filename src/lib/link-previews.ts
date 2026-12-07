import type { StaticImageData } from "next/image";
import { posts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { recent } from "@/lib/recent";
import openAiDevDayPreview from "../../public/recent/previews/openai-devday.webp";

type LinkPreview = {
  description: string;
  image?: StaticImageData | string;
};

const pages: Record<string, LinkPreview> = {
  "/": {
    description: "Backend engineering, cloud, DevOps, and agentic systems.",
  },
  "/#projects": {
    description: "My projects, from backends to autonomous agents.",
  },
  contact: {
    description: "Email me about internships, projects, or collaborations.",
  },
  internships: {
    description:
      "Open to summer 2027 internships in engineering, AI, design, and GTM.",
  },
  "https://lnkd.in/p/d_7n_Xeh": {
    description: "My post about the OpenAI DevDay Community Hackathon, Pune.",
    image: openAiDevDayPreview,
  },
  "https://lnkd.in/p/d9mDw3Zn": {
    description: "My post about FlytBase’s Tireless Hand Challenge.",
  },
  "/#wins": {
    description:
      "3rd place at the OpenAI DevDay Community Hackathon and Top 5 at FlytBase.",
  },
  "/projects/qa-agent": {
    description:
      "A hackathon prototype that explores user flows and gathers network, API, and visual evidence.",
  },
  "/blogs": {
    description: "A few notes on what I’m learning and building.",
  },
  "/events": {
    description:
      "Projects built with other people, recent wins, and lessons outside the editor.",
  },
  "/hello-world": {
    description: "The first entry in my notebook. More writing is on the way.",
  },
};

const projectDescriptions: Record<string, string> = {
  pramanik:
    "A voice agent that follows up on civic complaints. Third place at OpenAI DevDay Pune.",
  socratica: "An AI tutor that draws and explains on a shared whiteboard.",
  "crawl-io": "A distributed web crawler on AWS, provisioned with Terraform.",
  "qa-agent":
    "An autonomous QA agent that tests user flows and captures evidence.",
};

export function getLinkPreview(href: string): LinkPreview {
  const normalized =
    href === "/projects" || href === "/work" ? "/#projects" : href;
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
      description: projectDescriptions[project.slug] ?? project.tagline,
      image:
        project.previewImage ??
        (video
          ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
          : project.cover?.type === "image"
            ? project.cover.src
            : undefined),
    };
  }
  if (pages[normalized]) return pages[normalized];
  const recentItem = recent.find(
    (item) => (item.previewKey ?? item.href) === href,
  );
  if (recentItem)
    return {
      description: recentItem.description,
      image: recentItem.image,
    };
  const post = posts.find((item) => href === `/blogs/${item.slug}`);
  if (post)
    return {
      description: post.summary,
      image: post.image,
    };
  if (href.startsWith("mailto:")) return pages.contact;
  if (href.includes("github.com/yash-dot-com"))
    return { description: "Explore my code and open-source work." };
  if (href.includes("linkedin.com/in/yash-sonalekar"))
    return { description: "Connect with me on LinkedIn." };
  if (href.startsWith("https://") || href.startsWith("http://"))
    return { description: "Open this link in a new tab." };
  return { description: "More about my work and experiments." };
}

export function getPreviewThumbnails(keys: string[]) {
  return keys.flatMap((key) => {
    const { image } = getLinkPreview(key);
    return image && typeof image !== "string" ? [image.src] : [];
  });
}
