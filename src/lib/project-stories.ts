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

type Story = {
  title: string;
  points: string[];
  images?: {
    title: string;
    image: StaticImageData;
    alt: string;
    caption: string;
  }[];
};
export const projectStories: Record<string, Story[]> = {
  "qa-agent": [
    {
      title: "Explore the application",
      points: [
        "Interact with the application through agent-browser.",
        "Follow user flows to find broken interactions and unexpected behavior.",
      ],
    },
    {
      title: "Look beyond the interface",
      points: [
        "Inspect network traffic, API requests, responses, and backend signals.",
        "Gather visual recordings and logs that explain observed behavior.",
      ],
    },
    {
      title: "Make the handoff actionable",
      points: [
        "Describe what happened and what was expected.",
        "Give a coding agent evidence and context to investigate and fix the issue.",
      ],
    },
  ],
  pramanik: [
    {
      title: "One issue, one shared case",
      points: [
        "Group related complaints, resident reports, and photos.",
        "Keep conversations, commitments, and next steps in one case history.",
        "Three parallel agents and a coordinator plan case actions. Case-scoped checks and Zod validate their outputs.",
      ],
      images: [
        {
          title: "Reported issues on the map",
          image: pramanikMap,
          alt: "Pramanik map dashboard showing civic issues and geographic clusters",
          caption:
            "The map brings reported issues and their locations together.",
        },
        {
          title: "Track progress across cases",
          image: pramanikIssues,
          alt: "Pramanik issues dashboard with case cards and status filters",
          caption:
            "The issues dashboard groups cases by progress and verification status.",
        },
      ],
    },
    {
      title: "Follow-ups that keep their context",
      points: [
        "Call through Bolna and OpenAI Realtime with tools, transcripts, and recordings.",
        "Persist case context in SQLite and Drizzle.",
        "Use retries, exclusive job leases, duplicate-dispatch safeguards, and deadline reminders.",
      ],
      images: [
        {
          title: "Follow up from the case history",
          image: pramanikCase,
          alt: "Detailed Pramanik civic issue view with report, timeline, and follow-up action",
          caption:
            "A case view keeps the report and follow-up actions beside the map.",
        },
      ],
    },
    {
      title: "A clear entry point",
      points: [
        "Explain the reporting and follow-up workflow on the landing page.",
        "Show the agent and voice stack behind the prototype.",
      ],
      images: [
        {
          title: "Where residents report a problem",
          image: pramanikHome,
          alt: "Pramanik landing page introducing the autonomous accountability office",
          caption:
            "The public entry point: report an issue and follow its progress.",
        },
        {
          title: "Tools for voice and case planning",
          image: pramanikStack,
          alt: "Pramanik technology section describing its agents and voice services",
          caption:
            "The stack behind case planning, voice calls, and follow-ups.",
        },
      ],
    },
  ],
  "crawl-io": [
    {
      title: "Decoupled by design",
      points: [
        "Separate scheduling, crawling, discovery, and storage across AWS services.",
        "Provision infrastructure with Terraform.",
      ],
      images: [
        {
          title: "How a crawl fans out",
          image: crawlFanout,
          alt: "Crawl.io fan-out architecture with EC2 coordinators, an SQS work queue, parallel Lambda workers, and storage in S3 and RDS",
          caption:
            "SQS distributes crawl jobs across parallel Lambda workers. A storage worker saves datasets in S3 and metadata in RDS.",
        },
      ],
    },
    {
      title: "From a URL to a dataset",
      points: [
        "Load crawl configuration and normalize, validate, and deduplicate URLs in the coordinator.",
        "Apply crawl limits and filters, and respect robots.txt rules.",
        "Fetch pages, parse content, and extract links in parallel Lambda workers.",
        "Send discovered links back to the coordinator and processed results to a separate storage worker.",
      ],
      images: [
        {
          title: "From a URL to a dataset",
          image: crawlArchitecture,
          alt: "Crawl.io workflow from the CLI and configuration loader through the EC2 coordinator, SQS work, discovery and result queues, Lambda workers, RDS, and S3",
          caption:
            "The complete workflow, including the discovery queue that feeds newly found URLs back to the coordinator.",
        },
      ],
    },
    {
      title: "Observable and testable",
      points: [
        "Use structured logging and backend-independent metrics.",
        "Keep deterministic pytest tests and deployment troubleshooting documentation.",
      ],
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
