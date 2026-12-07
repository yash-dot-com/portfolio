import dockerPreview from "../../public/recent/previews/docker-kubernetes.webp";

export const posts = [
  {
    slug: "docker-kubernetes-sessions",
    title: "Teaching Docker & Kubernetes",
    summary:
      "Two one-hour hands-on sessions at my college, and what teaching them helped me understand about cloud engineering.",
    kind: "session notes",
    image: dockerPreview,
    date: "2026-11-03",
    displayDate: "Nov 3, 2026",
    document: "/documents/docker-kubernetes-sessions.pdf",
    documentTitle: "Docker & Kubernetes session slides",
    documentSize: "1.2 MB · 37 pages",
    introduction:
      "I recently co-taught two one-hour hands-on sessions on Docker and Kubernetes at my college. The sessions made me think more carefully about why cloud engineering can feel difficult to learn.",
    sections: [
      {
        title: "Start with the problem",
        points: [
          "Cloud wasn’t built as a curriculum. It grew out of failures, constraints, scaling problems, and operational pain.",
          "Instead of memorising what every service does, I try to ask: why would someone need this in the first place?",
          "That is how I structured the sessions. Introduce the problem, then show the tool as a way to solve it.",
        ],
      },
      {
        title: "What we worked through",
        points: [
          "Docker images and containers, starting with the problem of an application behaving differently across environments.",
          "Running containers and building an image, then moving into Kubernetes concepts and deployments.",
          "Metrics Server and Horizontal Pod Autoscaler, connecting resource metrics to changes in replica count.",
        ],
      },
      {
        title: "A starting point, with room to dig deeper",
        points: [
          "One hour is nowhere near enough to understand Docker or Kubernetes properly. I wanted people to leave with a useful mental model and somewhere to start.",
          "Teaching also helped me see where cloud concepts become confusing, especially when tools are introduced without the problems behind them.",
          "If you use the slides, check commands, installation links, and tooling against the current docs. There are usually several ways to solve the same problem.",
        ],
      },
    ],
  },
  {
    slug: "how-chatgpt-scales",
    title: "How ChatGPT scales to millions of users",
    summary:
      "My presentation exploring the networking, application services, data systems, and AI compute behind a large-scale AI service.",
    kind: "presentation",
    date: "2026-09-04",
    displayDate: "Sep 4, 2026",
    document: "/documents/how-chatgpt-works-at-scale.pdf",
    documentTitle: "How ChatGPT works at scale",
    documentSize: "33 MB · 32 pages",
    introduction:
      "I put together this presentation to explore a question: what has to happen between sending a message and seeing an AI response when millions of people are using the service?",
    sections: [
      {
        title: "Follow a single request",
        points: [
          "I use the journey of a request to connect networking, regional application services, data systems, and AI compute.",
          "The deck builds a mental model of a large-scale AI service. It is a learning presentation, not an internal architecture document from OpenAI.",
        ],
      },
      {
        title: "Different workloads, different constraints",
        points: [
          "I explore why scaling an application service, a database, and AI inference are different problems.",
          "The presentation connects regional services and GPU infrastructure instead of treating the system as one giant server.",
          "My focus is on how these pieces work together and the questions their boundaries raise.",
        ],
      },
      {
        title: "Keep asking why",
        points: [
          "I find infrastructure easier to understand when I start with the constraint and work towards the design decision.",
          "The slides capture my understanding at the time I made them. Architecture and usage figures can change, so treat them as a starting point for further reading.",
        ],
      },
    ],
  },
];

export const upcomingJournalTopics = [
  {
    title: "AI & machine learning",
    entries: [
      "Local AI is the new dope thing",
      "Sovereign AI movement, and why open intelligence could be a threat",
      "Machine Learning is crazy ngl",
      "AI in education",
      "Recursive Self Improvement (RSI) and my thoughts on it",
      "Surviving the Next Super Intelligent Model Drop.",
    ],
  },
  {
    title: "building & startups",
    entries: [
      "AI + Hackathons",
      "Brokie’s Guide to Startups",
      "honestly, Vibe-coding sucks, here’s how Cadence fixes it.",
      "with AI, the future belongs to people who figure out distribution",
      "honestly, no users sucks, here’s I use Beany to crack distribution & growth",
    ],
  },
  {
    title: "engineering & tools",
    entries: [
      "Open Source Supply Chain Security",
      "Mathematics",
      "My Experience with Linux",
      "apt : managing packages on ubuntu",
      "I tried pnpm",
      "what engineering is really about",
      "the most important skill in software engineering",
      "Y’all never went down the road of focus.",
      "problem solvers & problem solving",
    ],
  },
  {
    title: "design & games",
    entries: [
      "game development has levels to it",
      "Gabe Newell, my goat",
      "why design engineers matter more than ever.",
      "designing approachable data-heavy applications",
    ],
  },
  {
    title: "personal notes",
    entries: [
      "I accidentally went broke, and what it taught me.",
      "Informed Dreamers",
      "“when everybody is super, nobody is”",
      "next big bets",
      "2028",
    ],
  },
];
