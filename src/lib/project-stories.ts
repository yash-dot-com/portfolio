import type { StaticImageData } from "next/image";
import crawlArchitecture from "../../public/projects/crawl-io/crawlio-system-architecture-aws-services.webp";
import crawlFanout from "../../public/projects/crawl-io/fanout-system-arch-crawlio.webp";
import pramanikCase from "../../public/projects/pramanik/pramanik-issue-detailed-view-screenshot.webp";
import pramanikIssues from "../../public/projects/pramanik/pramanik-issues-dashboard-screenshot.webp";
import pramanikHome from "../../public/projects/pramanik/pramanik-landing-page-screenshot.webp";
import pramanikMap from "../../public/projects/pramanik/pramanik-map-dashboard-image.webp";
import pramanikStack from "../../public/projects/pramanik/pramanik-tech-stack-screenshot.webp";
import socraticaDemo from "../../public/projects/socratica/socratica-demo-screenshot-important.webp";
import socraticaFeatures from "../../public/projects/socratica/socratica-features-screenshot.webp";
import socraticaIconArtwork from "../../public/projects/socratica/socratica-icon-artwork.webp";
import socraticaHome from "../../public/projects/socratica/socratica-landing-page-screenshot.webp";
import socraticaSession from "../../public/projects/socratica/socratica-new-session-screenshot.webp";
import socraticaV2AwsVpc from "../../public/projects/socratica/socratica-v2-aws-vpc.webp";
import socraticaV2Kubernetes from "../../public/projects/socratica/socratica-v2-kubernetes.webp";
import socraticaWaitlist from "../../public/projects/socratica/socratica-waitlist-screenshot.webp";

type ProjectScreenshot = {
  title: string;
  image: StaticImageData;
  alt: string;
  caption: string;
};

export const projectScreenshots: Record<string, ProjectScreenshot[]> = {
  pramanik: [
    {
      title: "Reported issues on the map",
      image: pramanikMap,
      alt: "Pramanik map dashboard showing civic issues and geographic clusters",
      caption: "The map brings reported issues and their locations together.",
    },
    {
      title: "Track progress across cases",
      image: pramanikIssues,
      alt: "Pramanik issues dashboard with case cards and status filters",
      caption:
        "The issues dashboard groups cases by progress and verification status.",
    },
    {
      title: "Follow up from the case history",
      image: pramanikCase,
      alt: "Detailed Pramanik civic issue view with report, timeline, and follow-up action",
      caption:
        "The case keeps call transcripts, recordings, and deadlines together so the next call can pick up where the last one left off.",
    },
    {
      title: "Where residents report a problem",
      image: pramanikHome,
      alt: "Pramanik landing page introducing the autonomous accountability office",
      caption: "Residents can report an issue and follow its progress here.",
    },
    {
      title: "Tools for voice and case planning",
      image: pramanikStack,
      alt: "Pramanik technology section describing its agents and voice services",
      caption:
        "Bolna and OpenAI Realtime handle the calls. Three agents suggest next steps, and a coordinator uses those suggestions to plan the follow-up.",
    },
  ],
  "crawl-io": [
    {
      title: "How a crawl fans out",
      image: crawlFanout,
      alt: "Crawl.io fan-out architecture with EC2 coordinators, an SQS work queue, parallel Lambda workers, and storage in S3 and RDS",
      caption:
        "SQS distributes crawl jobs across parallel Lambda workers. A storage worker saves datasets in S3 and metadata in RDS.",
    },
    {
      title: "From a URL to a dataset",
      image: crawlArchitecture,
      alt: "Crawl.io workflow from the CLI and configuration loader through the EC2 coordinator, SQS work, discovery and result queues, Lambda workers, RDS, and S3",
      caption:
        "Workers send new links back to the coordinator, which removes duplicates, checks robots.txt, and applies the crawl limits before queuing more work.",
    },
  ],
};

export const socraticaWalkthrough = [
  {
    title: "A whiteboard beside the lesson",
    image: socraticaV2AwsVpc,
    alt: "Socratica desktop workspace with an AWS VPC diagram beside the tutor conversation",
    caption:
      "The tutor explains how traffic moves through an AWS VPC while the diagram stays in view on the tldraw canvas.",
  },
  {
    title: "Pick up where you left off",
    image: socraticaV2Kubernetes,
    alt: "Kubernetes diagram beside the outline of a completed Socratica lesson",
    caption:
      "The lesson outline tracks what you’ve covered. You can replay a lesson or listen to the tutor’s replies.",
  },
  {
    title: "Socratica app icon",
    image: socraticaIconArtwork,
    alt: "Socratica app icon with a white cube on a blue gradient",
    presentation: "app-icon",
  },
  {
    title: "How the web prototype started",
    image: socraticaDemo,
    alt: "The original Socratica whiteboard with geometry diagrams and a conversation about the volume of a sphere",
    caption:
      "The prototype put sketches and conversation on one screen, so learners could ask about a specific part of a drawing.",
  },
  {
    title: "Start with a question",
    image: socraticaSession,
    alt: "The Socratica web prototype’s new-session screen with a question input",
    caption: "A new session starts with a question or a sketch.",
  },
  {
    title: "Exploring ways to teach",
    image: socraticaFeatures,
    alt: "The web prototype’s feature cards for interactive graphs, geometry, and voice",
    caption:
      "The prototype explored interactive graphs, geometry, and voice as ways to work through a question.",
  },
  {
    title: "Introducing the web prototype",
    image: socraticaHome,
    alt: "The original Socratica landing page with a whiteboard preview",
    caption:
      "The landing page showed what it looks like to learn with a tutor that draws.",
  },
  {
    title: "Joining the private beta",
    image: socraticaWaitlist,
    alt: "The Socratica waitlist invitation form",
    caption: "Learners could request an invitation to try the web prototype.",
  },
] as const;
