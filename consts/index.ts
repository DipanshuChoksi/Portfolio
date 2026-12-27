import { Briefcase, FileText, Mail } from "lucide-react";
import type { projectSection } from "@/components/sections/projects";
import type { skillsSection } from "@/components/sections/skills";
import type { NavItem } from "@/components/layout/mobile-nav";

export const aboutContent = [
  `I'm a backend engineer who likes the part of software users never see: the APIs, data models and queues that make a product feel fast and dependable.`,
  `I've shipped two production products as an intern at Amitaujas, won HackITM by building an AI resume-matching system, and recently built Lucy, which turns YouTube videos into notes synced to GitHub. I'm now looking for a backend or AI-focused role where I can design distributed systems, reliable APIs, and AI-powered workflows at scale. If that sounds like your team, get in touch.`,
];

export const navLinks: NavItem[] = [
  { href: "/#about", label: "About" },
  {
    label: "Highlights",
    href: "/#highlights",
    children: [
      {
        href: "/#experience",
        label: "Experience",
        description: "Internships & industry work",
      },
      {
        href: "/#projects",
        label: "Projects",
        description: "Featured builds & open-source work",
      },
      {
        href: "/#achievements",
        label: "Achievements",
        description: "Competitions, hackathons & awards",
      },
      {
        href: "/#skills",
        label: "Skills",
        description: "Tech stack, languages & tools",
      },
      {
        href: "/#education",
        label: "Education",
        description: "Academic degree & coursework",
      },
      {
        href: "/#certifications",
        label: "Certifications & Learning",
        description: "Certifications & Learning",
      },
    ],
  },
  { href: "/connect", label: "Connect" },
];

export const socialsArr = [
  {
    name: "Twitter(X)",
    path: "/icons/icon.twitter.svg",
    url: "https://x.com/dipanshuchoksi",
  },
  {
    name: "LinkedIn",
    path: "/icons/icon.linkedin.svg",
    url: "https://linkedin.com/in/dipanshu-choksi",
  },
  {
    name: "Github",
    path: "/icons/icon.github.svg",
    url: "https://github.com/dipanshuchoksi",
  },
];

export const educationContent = {
  description: `My educational background.`,
  history: [
    {
      school: "ITM (SLS) Baroda University",
      degree: "Bachelor of Computer Science Engineering",
      period: "2022 - 2026",
      description:
        "Graduated June 2026 with focus on software engineering, data structures, and distributed systems.",
    },
    {
      school: "Sarwa Mangal School",
      degree: "High School",
      period: "2020 - 2022",
    },
  ],
};

export const achievementsContent = {
  hackathons: [
    {
      title: "Winner",
      event: "HackITM Hackathon",
      year: "2025",
      description:
        "Led a team to build an AI system matching candidates to job descriptions via resume parsing and semantic analysis.",
      certificateUrl: "#",
    },
    {
      title: "Winner",
      event: "Cryptors",
      year: "2025",
      description:
        "Secured first place among 100+ competitors in timed algorithmic problem-solving and cryptographic puzzles.",
      certificateUrl: "/certificates/Cryptors.jpeg",
    },
    {
      title: "Runner-Up",
      event: "CodeClash",
      year: "2025",
      description:
        "Finished second in a university-wide competitive programming contest centered on data structures and algorithms.",
      certificateUrl: "/certificates/CodeClash.jpeg",
    },
    {
      title: "Runner-Up",
      event: "Illuminati Hackathon",
      year: "2025",
      description:
        "Co-built 'LabSeva', a healthcare platform streamlining sample collection workflows with automated notification pipelines.",
      certificateUrl: "/certificates/Hackathon.jpeg",
    },
  ],
  certifications: [
    {
      title: "NamasteNodeJS",
      issuer: "Namaste Dev",
      year: "2025",
      description:
        "Learned to build resilient, well-tested Node.js backends and developed a web app connecting developers based on shared interests.",
      certificateUrl: "/certificates/NamasteNodeJS.png",
    },
    {
      title: "Data Structures & Algorithms",
      issuer: "TakeUForward",
      year: "2026",
      description:
        "Completed data structures, algorithms, and aptitude coursework to strengthen analytical thinking and problem-solving.",
      certificateUrl: "/certificates/certificateTUF.pdf",
    },
  ],
};

export const projectContent: projectSection = {
  description:
    "Here are some of my recent projects. Each one showcases different technologies and problem-solving approaches.",
  projects: [
    // {
    //   title: "Influx",
    //   description:
    //     "An offline-first local media server that streams and syncs audio, video, and files across personal devices without internet connectivity.",
    //   problem:
    //     "Centralized cloud streaming often fails in low-bandwidth or offline environments and risks data privacy across personal media libraries.",
    //   engineering:
    //     "Engineered chunked multi-threaded streaming, automatic mDNS peer discovery, and an optimized local metadata cache for sub-100ms playback startup.",
    //   image: "/placeholder.svg",
    //   tags: ["React", "Node.js", "MongoDB", "TypeScript"],
    //   links: {
    //     github: "https://github.com/DipanshuChoksi/Influx",
    //     live: "https://github.com/DipanshuChoksi/Influx",
    //   },
    //   status: "Active",
    // },
    {
      title: "Lucy",
      description:
        "An AI-powered developer learning platform that ingests YouTube videos, generates structured active-recall markdown notes, and syncs them directly to your GitHub (Obsidian vault) or AWS S3.",
      problem:
        "Developers watching long technical talks and tutorials struggle to turn passive video consumption into structured, searchable, and reviewable notes without manual note-taking.",
      engineering:
        "Built an async Redis/BullMQ ingestion pipeline with Gemini LLM note generation, per-user encrypted API keys, a unified StorageAdapter/Factory for GitHub and S3, and a Next.js + BlockNote reader/editor with selection-based reading bookmarks.",
      image: "/projects/project1.png",
      tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AI"],
      links: {
        github: "https://github.com/DipanshuChoksi/Lucy",
        live: "",
      },
      status: "Active",
    },
    // {
    //   title: "DC-Tools",
    //   description:
    //     "A modular developer infrastructure toolkit for ingestion, automation, and AI workflows.",
    //   problem:
    //     "Repetitive ingestion and pipeline plumbing across internal services slows down iterative software development.",
    //   engineering:
    //     "Architected a pluggable TypeScript monorepo with CLI automation, robust error boundaries, and benchmarked ingestion throughput.",
    //   image: "/placeholder.svg",
    //   tags: ["TypeScript", "Node.js", "Monorepo", "Infrastructure"],
    //   links: {
    //     github: "https://github.com/DipanshuChoksi/DC-Tools",
    //     live: "https://github.com/DipanshuChoksi/DC-Tools",
    //   },
    //   status: "Active",
    // },
    // {
    //   title: "RIP",
    //   description:
    //     "A content ingestion pipeline extracting, transforming, and organizing semantic resume data.",
    //   problem:
    //     "Unstructured resume PDFs produce high error rates and lost context during keyword-only applicant tracking.",
    //   engineering:
    //     "Implemented semantic parsing with fallback heuristic extraction, normalized schema validation, and vector embedding indexing.",
    //   image: "/projects/project2.png",
    //   tags: ["TypeScript", "Node.js", "Data Pipeline", "Backend"],
    //   links: {
    //     github: "https://github.com/DipanshuChoksi/RIP-Resume-Intelligence-Platform",
    //     live: "https://github.com/DipanshuChoksi/RIP-Resume-Intelligence-Platform",
    //   },
    //   status: "Active",
    // },
  ],
};

export const experienceContent = {
  title: "Experience",
  description: "Industry experience building production backend systems and end-to-end products.",
  items: [
    {
      role: "Software Engineering Intern",
      company: "Amitaujas LLP",
      duration: "Aug 2026 – Nov 2026",
      summary:
        "Owned end-to-end development of 2 production projects Hire Comfort and TinyAdds, across a 3-month internship, from database architecture and API design to testing and delivery.",
      highlights: [
        "Hire Comfort: Architected scalable REST APIs and normalized database schemas across core endpoints; led sprint task planning and code reviews.",
        "TinyAdds: Built a local advertising platform end-to-end with vendor verification, authentication, RBAC, and ad lifecycle workflows.",
        "Testing & Quality: Wrote Jest unit and integration tests covering critical backend flows and endpoints to catch regressions before release.",
      ],
      tags: [
        "Node.js",
        "Next.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "RBAC",
        "Jest",
        "Database Design",
      ],
    },
  ],
};

export const heroContent = {
  name: "Dipanshu Choksi",
  role: "Software Engineer",
  image_path: "/images/me.jpeg",
  description: "I build the backend systems behind AI products.",
  call_to_action: [
    { name: "View My Work", url: "#projects", icon: Briefcase },
    {
      name: "Get in Touch",
      url: "/connect",
      icon: Mail,
    },
  ],
};

export const skillContent: skillsSection = {
  title: "Skills & Technologies",
  description: "The technologies and tools I use to build reliable, scalable applications.",
  skills_items: [
    {
      category: "Languages",
      subtitle: "Core programming languages",
      icon: "code",
      skills: ["JavaScript", "TypeScript", "C++"],
    },
    {
      category: "Backend",
      subtitle: "APIs, services & architecture",
      icon: "server",
      skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Websockets"],
    },
    {
      category: "Frontend",
      subtitle: "Interfaces & user experience",
      icon: "layers",
      skills: [
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "Zustand",
        "TailwindCSS",
        "ShadCN",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Databases",
      subtitle: "Storage & data modeling",
      icon: "database",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma"],
    },
    {
      category: "DevOps & Tools",
      subtitle: "Development, testing & deployment",
      icon: "terminal",
      skills: ["AWS", "Git", "GitHub", "Docker", "BullMQ", "CI/CD", "Jest"],
    },
  ],
};
