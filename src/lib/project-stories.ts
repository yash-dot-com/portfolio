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
import socraticaHome from "../../public/projects/socratica/socratica-landing-page-screenshot.webp";
import socraticaSession from "../../public/projects/socratica/socratica-new-session-screenshot.webp";
import socraticaV2AwsVpc from "../../public/projects/socratica/socratica-v2-aws-vpc.webp";
import socraticaV2Kubernetes from "../../public/projects/socratica/socratica-v2-kubernetes.webp";
import socraticaWaitlist from "../../public/projects/socratica/socratica-waitlist-screenshot.webp";

type Story = {
  title: string;
  points: string[];
  images?: { image: StaticImageData; alt: string; caption: string }[];
};
export const projectHighlights: Record<string, string[]> = {
  "qa-agent": [
    "An autonomous end-to-end QA hackathon prototype.",
    "Explores user flows and investigates whether an application actually works.",
    "Collects network, API, and visual evidence for coding-agent handoffs.",
    "Top 5 at FlytBase’s Tireless Hand Challenge.",
  ],
  pramanik: [
    "An autonomous civic accountability hackathon prototype.",
    "Three parallel agents and a coordinator plan actions from public complaints.",
    "Multilingual voice calls, persistent case context, and database-backed follow-ups.",
    "3rd place at the OpenAI DevDay Community Hackathon, Pune.",
  ],
  socratica: [
    "Socratica v2 is a Tauri desktop app with a redesigned learning workspace.",
    "The AI tutor draws on a shared whiteboard while you work through a lesson in chat.",
    "Select parts of a diagram to ask follow-up questions and use the lesson outline to track your progress.",
  ],
  "crawl-io": [
    "Distributed web crawling for LLM training, RAG, and search datasets.",
    "Decoupled AWS services for scheduling, crawling, URL discovery, and storage.",
    "Reproducible deployments through Terraform.",
    "URL deduplication, crawl limits, filtering, and robots.txt compliance.",
  ],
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
      ],
      images: [
        {
          image: pramanikMap,
          alt: "Pramanik map dashboard showing civic issues and geographic clusters",
          caption:
            "The map brings reported issues and their locations together.",
        },
        {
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
          image: pramanikHome,
          alt: "Pramanik landing page introducing the autonomous accountability office",
          caption:
            "The public entry point: report an issue and follow its progress.",
        },
        {
          image: pramanikStack,
          alt: "Pramanik technology section describing its agents and voice services",
          caption:
            "The stack behind case planning, voice calls, and follow-ups.",
        },
      ],
    },
  ],
  socratica: [
    {
      title: "Socratica v2 desktop workspace",
      points: [
        "The redesigned layout puts the whiteboard and lesson conversation side by side.",
        "Replay a completed lesson or read the tutor’s response aloud.",
      ],
      images: [
        {
          image: socraticaV2Kubernetes,
          alt: "Socratica v2 desktop app with a Kubernetes diagram beside a completed lesson outline",
          caption:
            "A Kubernetes lesson pairs the cluster diagram with a progress checklist and a review question.",
        },
        {
          image: socraticaV2AwsVpc,
          alt: "Socratica v2 desktop app with an AWS VPC diagram beside a conversation about subnets and gateways",
          caption:
            "An AWS VPC diagram stays visible while the tutor walks through public and private subnets, gateways, and routing.",
        },
      ],
    },
    {
      title: "The original web prototype",
      points: [
        "The tutor draws and explains alongside the learner.",
        "Keep drawings and conversation together for contextual follow-ups.",
      ],
      images: [
        {
          image: socraticaDemo,
          alt: "Socratica shared whiteboard with math explanations, diagrams, and conversation",
          caption:
            "The shared canvas pairs a conversation with visual explanations.",
        },
      ],
    },
    {
      title: "Starting a session in the prototype",
      points: [
        "Begin a session with a question or a sketch.",
        "Explore graphs, geometry, and visual explanations.",
        "The prototype explored voice interaction.",
      ],
      images: [
        {
          image: socraticaSession,
          alt: "Socratica new-session screen with a question input",
          caption: "A quiet starting point for a new question.",
        },
        {
          image: socraticaFeatures,
          alt: "Socratica feature cards for interactive graphs, geometry, and voice",
          caption: "The feature overview introduces the workspace’s direction.",
        },
      ],
    },
    {
      title: "The web prototype’s private beta",
      points: [
        "A closed pilot with schoolchildren.",
        "An invitation flow for people interested in trying the workspace.",
      ],
      images: [
        {
          image: socraticaHome,
          alt: "Socratica blue landing page with a whiteboard preview",
          caption: "The landing page introduces learning through drawing.",
        },
        {
          image: socraticaWaitlist,
          alt: "Socratica waitlist invitation form",
          caption: "The waitlist collects interest in the private beta.",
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
        "Fetch pages, parse content, and extract links in parallel Lambda workers.",
        "Send discovered links back to the coordinator and processed results to a separate storage worker.",
      ],
      images: [
        {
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
