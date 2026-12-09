import dockerPreview from "../../public/recent/previews/docker-kubernetes.webp";

export const posts = [
  {
    slug: "docker-kubernetes-sessions",
    title: "I taught Docker and Kubernetes at my college",
    summary:
      "What I learned from co-teaching Docker and Kubernetes through two hands-on demos at college.",
    kind: "session notes",
    image: dockerPreview,
    date: "2026-11-03",
    displayDate: "Nov 3, 2026",
    document: "/documents/docker-kubernetes-sessions.pdf",
    documentTitle: "Docker & Kubernetes session slides",
    documentSize: "1.2 MB · 37 pages",
    introduction:
      "I co-taught two hands-on sessions at college. We had an hour for Docker and an hour for Kubernetes, so we started by getting a web server running.",
    paragraphs: [
      "For Docker, we ran Nginx in a container on an EC2 instance. Nginx listens on port 80 inside the container. We mapped that to port 8080 on the EC2 instance and opened it in a browser. That one example gave us enough to talk about what the image contains, what Docker starts when you run it, and how a request gets to the container.",
      "Then came the Kubernetes part. Okay, we have a container running. What if we want three copies of the app? What happens if one of them goes down?",
      "We used Minikube for that demo and deployed a small Python server. We exposed it through a Service so we could reach it, then used Metrics Server and the Horizontal Pod Autoscaler to set up scaling based on CPU usage. By then, “replicas” just meant copies of the little server we’d already been working with.",
      "There’s a lot more to both tools, but that’s what we covered in two hours. I’ve put the slides here if you want to try the demos yourself.",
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
