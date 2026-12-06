/* ------------------------------------------------------------------ */
/*  portfolio.ts — the only file you need to edit day-to-day.          */
/*                                                                     */
/*  To add images/videos to any entry:                                 */
/*    1. Drop files into  public/media/<slug>/                         */
/*    2. Add items to that entry's `media` array below                 */
/*                                                                     */
/*  media examples:                                                    */
/*    { type: "image", src: "/media/castcreel/map.png",                */
/*      alt: "live DNR stocking map" }                                 */
/*    { type: "video", src: "/media/castcreel/demo.mp4",               */
/*      poster: "/media/castcreel/demo-poster.jpg",                    */
/*      alt: "catch card animation demo" }                             */
/* ------------------------------------------------------------------ */

export type MediaItem = {
  type: "image" | "video";
  /** Path under /public, e.g. "/media/localstream/rooms.png" */
  src: string;
  /** Shown in the caption bar and used as alt text — keep it short */
  alt: string;
  /** Optional poster frame for videos (strongly recommended) */
  poster?: string;
  /**
   * How the image/video fills its frame. Default "cover" (edge-to-edge,
   * cropped) — use "contain" for a small or oddly-cropped source (e.g. a
   * terminal snippet) that would otherwise be stretched and look blurry.
   */
  fit?: "cover" | "contain";
};

export type LinkItem = {
  label: string;
  href: string;
};

export type Entry = {
  slug: string;
  title: string;
  org?: string;
  date: string;
  /** One or two lines shown up front on project cards */
  summary?: string;
  items: string[];
  links: LinkItem[];
  media: MediaItem[];
  tags?: string[];
};

/* ------------------------------------------------------------------ */
/*  Profile                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Niraj Dhakal",
  roles: ["software engineer", "full-stack developer", "AI systems builder"],
  availability: "Open to new-grad software roles",
  blurb:
    "Software engineer with production experience building AI-powered systems and full-stack applications. Skilled in Go, React, PostgreSQL, and RAG architecture with end-to-end feature ownership from design through deployment.",
  email: "me@nirajd.dev",
  resume: "/images/NirajDhakalResumeLatest.pdf",
  photo: { src: "/images/IMG_0195.jpg", alt: "Niraj Dhakal" },
  socials: [
    { label: "GitHub", href: "https://github.com/Niraj-Dhakall" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nirajdhakal26/" },
  ] satisfies LinkItem[],
};

/* ------------------------------------------------------------------ */
/*  Experience (roles)                                                 */
/* ------------------------------------------------------------------ */

export const experience: Entry[] = [
  {
    slug: "dogwood",
    title: "Software Engineer",
    org: "Dogwood Gaming",
    date: "Jan 2025 — Nov 2026",
    items: [
      "Owned end-to-end design and implementation of an LLM-powered chatbot subsystem for a production AI marketing platform, as one of three student engineers with no senior engineering oversight, boosting social media metrics by 6%.",

      "Designed a retrieval-augmented system using PostgreSQL hybrid full-text search and trigram similarity over game documentation and scraped competitor data, enabling faster and more accurate information retrieval for the chatbot.",

      "Optimized CPU-only Qwen2.5:3B inference through Ollama, reducing latency from 5+ minutes to 3.5 minutes through model quantization; led migration to a hosted cloud LLM API that reduced end-to-end query latency to 5 seconds.",

      "Built persistent chat history in PostgreSQL with JSONB storage and group-scoped authorization, allowing users to resume conversations and access past interactions across sessions.",

      "Refactored authentication from localStorage to HTTP-only JWT cookies with multi-user authorization across 16+ REST API endpoints, mitigating CSRF and eliminating XSS-based token theft.",

      "Containerized the full-stack application with Docker, wrote deployment scripts, and configured weekly schema/data backups to enable quick rollbacks and reduce downtime.",

      "Built a custom dashboard to allow users to play roulette on android devices using WebRTC and WebSockets through Unreal Engine.",

      "Developed a point to point pathfinding algorithm to draw lines on a map using Unreal Engine's NavMesh and A* algorithm.",
    ],
    links: [],
    media: [
      {
        type: "image",
        src: "/media/dogwood/dgwooddemo.png",
        alt: "AI chat assistant grounded on competitor data",
      },
      {
        type: "image",
        src: "/media/dogwood/dgwooddemo2.png",
        alt: "competitor analytics dashboard",
      },
      {
        type: "image",
        src: "/media/dogwood/dgwooddemo3.png",
        alt: "marketing content generator with competitor insights",
      },
      {
        type: "video",
        src: "/media/dogwood/dgwooddemo4.mp4",
        poster: "/media/dogwood/dgwooddemo4-poster.jpg",
        alt: "platform walkthrough — dashboard to competitor tracking",
      },
    ],
    tags: ["Go", "React", "PostgreSQL", "RAG", "Docker"],
  },
  {
    slug: "umbc-ta",
    title: "Teaching Assistant",
    org: "UMBC",
    date: "Fall 2025",
    items: [
      "Hosted weekly labs for 18 students, teaching Python programming and foundational coding concepts.",
      "Held office hours to assist students with coding assignments and problem-solving strategies.",
      "Graded assignments, projects, and exams, providing constructive feedback on code quality, logic, and style.",
    ],
    links: [],
    media: [],
    tags: ["Python", "Teaching"],
  },
  {
    slug: "umbc-research",
    title: "Research Assistant",
    org: "UMBC — DAMS Lab",
    date: "Oct 2024 — Jan 2025",
    items: [
      "Researched privacy policies for IoT devices in the DAMS lab.",
      "Used Python and Large Language Models to validate triples for Knowledge Graph construction.",
      "Contributed to advancing privacy research in the Internet of Things domain.",
    ],
    links: [],
    media: [],
    tags: ["Python", "LLMs", "Knowledge Graphs"],
  },
  {
    slug: "umbc-tf",
    title: "Teaching Fellow",
    org: "UMBC",
    date: "Jan 2024 — Jun 2024",
    items: [
      "Assisted students in weekly office hours on Object-Oriented Programming concepts.",
      "Helped students with complex projects involving memory management using pointers, linked lists, and inheritance.",
      "Graded bi-weekly C++ projects focusing on memory management, polymorphism, and inheritance.",
    ],
    links: [],
    media: [],
    tags: ["C++", "Mentorship"],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export const projects: Entry[] = [
  {
    slug: "rag",
    title: "RAG Pipeline",
    date: "Jun 2026",
    summary:
      "A local Retrieval-Augmented Generation system with real embeddings, pgvector storage, and a hand-built eval set to measure retrieval accuracy instead of eyeballing it.",
    items: [
      "Embedded ~75 Wikipedia article abstracts with OpenAI's text-embedding-3-small (Gemini embedding-001 as a swappable alternative) and stored the vectors in PostgreSQL with pgvector.",
      "Exposed retrieval over a Go HTTP endpoint (net/http + pgx), with Postgres, pgvector, and the API orchestrated via docker-compose for a one-command local setup.",
      "Built a 46-pair hand-written query/expected-document evaluation set to score retrieval accuracy instead of relying on spot checks.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Niraj-Dhakall/RAG" }],
    media: [
      {
        type: "image",
        src: "/media/rag/eval-output.png",
        alt: "eval run — 93.5% recall@1 across 46 queries",
        fit: "contain",
      },
      {
        type: "image",
        src: "/media/rag/search-api-1.png",
        alt: "search endpoint — query → ranked passages",
      },
      {
        type: "image",
        src: "/media/rag/search-api-2.png",
        alt: "search endpoint — a second query against the same index",
      },
      {
        type: "image",
        src: "/media/rag/database.png",
        alt: "pgvector table — Wikipedia abstracts and their embeddings",
      },
    ],
    tags: ["Go", "PostgreSQL", "pgvector", "RAG", "Docker"],
  },
  {
    slug: "localstream",
    title: "LocalStream",
    date: "Jan 2026",
    summary:
      "Peer-to-peer screen sharing over the local network with WebRTC media paths and a Go WebSocket server handling only signaling.",
    items: [
      "Built peer-to-peer screen sharing using WebRTC for media streaming and a Go WebSocket server for signaling, supporting 5+ concurrent cross-device viewers.",
      "Implemented thread-safe room management with sync.RWMutex to handle concurrent connections and prevent race conditions in shared state.",
      "Scaled architecture from 1-to-1 to 1-to-many connections while keeping direct WebRTC P2P media paths, with the server handling only signaling.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Niraj-Dhakall/local-stream",
      },
    ],
    media: [
      {
        type: "image",
        src: "/media/localstream/localStreamdemo.gif",
        alt: "Gif demo of LocalStream",
      },
      {
        type: "image",
        src: "/media/localstream/localStreamdemo2.png",
        alt: "Screenshot of LocalStream",
      },
      // { type: "video", src: "/media/localstream/demo.mp4",
      //   poster: "/media/localstream/demo-poster.jpg",
      //   alt: "multi-device streaming demo" },
    ],
    tags: ["Go", "WebRTC", "WebSockets", "Next.js", "Docker"],
  },
  {
    slug: "retriever-portal",
    title: "Retriever Proposal Portal",
    org: "Scrum Master / Developer",
    date: "Fall 2025",
    summary:
      "A project portal connecting UMBC students with faculty-led initiatives with role-based access for students, stakeholders, and admins.",
    items: [
      "Developed a full-stack project portal using Next.js, Prisma, and MongoDB.",
      "Implemented role-based access control for three user types, enabling secure project discovery and collaboration.",
      "Built unit tests for frontend components using Jest to ensure reliable functionality.",
      "Collaborated with faculty stakeholders to define requirements and iterate on features with the platform being presented to campus leadership.",
      "Managed sprint cycles in Jira: backlog prioritization, task decomposition, and progress tracking.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Niraj-Dhakall/4-4-7-proj" },
      {
        label: "Demo",
        href: "https://drive.google.com/file/d/16I6GV69U-dsn0tulfODAi9CJkxWhGGB9/view?usp=sharing",
      },
    ],
    media: [
      {
        type: "image",
        src: "/media/retriever/retriever-1.png",
        alt: "project discovery — student view",
      },
      {
        type: "image",
        src: "/media/retriever/retriever-2.png",
        alt: "project detail — apply flow",
      },
      {
        type: "image",
        src: "/media/retriever/retriever-3.png",
        alt: "admin dashboard — classes & stakeholders",
      },
      {
        type: "image",
        src: "/media/retriever/retriever-4.png",
        alt: "student profile — section & group",
      },
      {
        type: "image",
        src: "/media/retriever/retriever-5.png",
        alt: "project manager dashboard — overview",
      },
      {
        type: "image",
        src: "/media/retriever/retriever-6.png",
        alt: "proposal request form — new project",
      },
    ],
    tags: ["Next.js", "Prisma", "MongoDB", "Jest", "Agile"],
  },

  // ------------------------------------------------------------------
  // Template for your next project — uncomment and fill in.
  // CastCreel would demo beautifully here with a screen recording.
  // ------------------------------------------------------------------
  // {
  //   slug: "castcreel",
  //   title: "CastCreel",
  //   date: "2026",
  //   summary:
  //     "React Native fishing companion — live DNR stocking map, catch logging, and animated catch cards.",
  //   items: [
  //     "…",
  //   ],
  //   links: [],
  //   media: [
  //     { type: "video", src: "/media/castcreel/map-demo.mp4",
  //       poster: "/media/castcreel/map-demo-poster.jpg",
  //       alt: "live stocking map with species filters" },
  //   ],
  //   tags: ["React Native", "MapLibre", "TypeScript"],
  // },
];

/* ------------------------------------------------------------------ */
/*  Skills — grouped rows read faster than an icon wall                */
/* ------------------------------------------------------------------ */

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Go", "TypeScript", "Python", "C++", "SQL"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Material UI"],
  },
  {
    label: "Backend & Data",
    items: ["Gin", "PostgreSQL", "pgvector", "Redis", "Celery", "Firebase"],
  },
  {
    label: "Infra & AI",
    items: ["Docker", "WebRTC", "RAG pipelines", "Selenium", "Ollama"],
  },
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */

export const education = {
  school: "University of Maryland, Baltimore County",
  degree: "B.S. in Computer Science",
  date: "May 2026",
  gpa: "3.667 — Cum Laude",
  coursework:
    "Data Structures, Operating Systems, Artificial Intelligence, Machine Learning, Malware Analysis, C++ and Python Programming",
};

/* ------------------------------------------------------------------ */
/*  Recruiter view — the three things to read if you only read three.  */
/*  Every number here comes from the full entries above.               */
/* ------------------------------------------------------------------ */

export type Highlight = {
  slug: string;
  title: string;
  role: string;
  date: string;
  summary: string;
  points: string[];
  stats: [string, string][];
  tags: string[];
  link?: LinkItem;
};

export const recruiterHighlights: Highlight[] = [
  {
    slug: "dogwood",
    title: "Dogwood Gaming",
    role: "Software Engineer",
    date: "Jan 2025 — Nov 2026",
    summary:
      "Owned the LLM chatbot for a production AI marketing platform, as one of three student engineers with no senior oversight.",
    points: [
      "Retrieval over game docs and competitor data with PostgreSQL hybrid full-text and trigram search.",
      "Cut query latency from 5+ minutes to 5 seconds by moving from CPU-only local inference to a hosted LLM API.",
      "Moved auth from localStorage to HTTP-only JWT cookies across 16+ REST endpoints.",
    ],
    stats: [
      ["5 s", "query latency, from 5+ min"],
      ["16+", "endpoints secured"],
      ["+6%", "social media metrics"],
    ],
    tags: ["Go", "React", "PostgreSQL", "RAG", "Docker"],
  },
  {
    slug: "research-agent",
    title: "Research Agent",
    role: "Project",
    date: "2026",
    summary:
      "A local research system where a planner, parallel workers and a synthesizer produce cited answers, measured on a hand-curated golden set with LLM-as-judge.",
    points: [
      "Dense, BM25 and hybrid retrieval compared head to head; BM25 won and became the default.",
      "A deterministic citation check guards against answers that lose their sources.",
    ],
    stats: [
      ["1.000", "recall@5"],
      ["1.000", "citation score"],
      ["0.875", "accuracy"],
      ["32", "unit tests"],
    ],
    tags: ["Python", "RAG", "BM25", "LLM-as-judge"],
    link: { label: "Full write-up", href: "/projects/research-agent" },
  },
  {
    slug: "localstream",
    title: "LocalStream",
    role: "Project",
    date: "Jan 2026",
    summary:
      "Peer-to-peer screen sharing over the local network. WebRTC carries the media; a Go WebSocket server handles only signaling.",
    points: [
      "Scaled from 1-to-1 to 1-to-many while keeping direct P2P media paths.",
      "Thread-safe room management with sync.RWMutex for concurrent connections.",
    ],
    stats: [
      ["5+", "concurrent viewers"],
      ["P2P", "media path, server only signals"],
    ],
    tags: ["Go", "WebRTC", "WebSockets", "Next.js", "Docker"],
    link: { label: "GitHub", href: "https://github.com/Niraj-Dhakall/local-stream" },
  },
];
