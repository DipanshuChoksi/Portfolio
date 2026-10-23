import { Briefcase, Mail } from "lucide-react";
import type { projectSection, NavItem } from "../interfaces";

export const aboutContent = [
  `I'm a full-stack developer with a strong focus on backend engineering and scalable systems. I enjoy turning complex problems into reliable software that's efficient, maintainable, and intuitive to use.`,
  `I care about understanding how systems work beneath the surface, designing clean abstractions, and making thoughtful engineering decisions. For me, good software isn't just about getting things working; it's about building them well.`,
  `I'm interested in the deeper principles behind reliable software, from computer science fundamentals to system design. I apply what I learn by building applications that are robust, maintainable, and useful.`
];

export const navLinks: NavItem[] = [
  { href: "/#hero", label: "Hero" },
  { href: "/#about", label: "About" },
  {
    label: "Highlights",
    children: [
      {
        href: "/#achievements",
        label: "Achievements",
        description: "Competitions, hackathons & awards",
      },
      {
        href: "/#certifications",
        label: "Certifications & Learning",
        description: "Certifications & Learning",
      },
      {
        href: "/#projects",
        label: "Projects",
        description: "Featured builds & open-source work",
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
    ],
  },
  { href: "/archieve", label: "Archive" },
];

export const socialsArr = [
  {
    name: "Twitter(X)",
    path: "/icon.twitter.svg",
    url: "https://x.com/dipanshuchoksi",
  },
  {
    name: "LinkedIn",
    path: "/icon.linkedin.svg",
    url: "https://linkedin.com/in/dipanshu-choksi",
  },
  {
    name: "Github",
    path: "/icon.github.svg",
    url: "https://github.com/dipanshuchoksi",
  },
];

export const educationContent = {
  description: `My educational background.`,
  history: [
    {
      school: "ITM(sls) Baroda University",
      degree: "Bachelor of Computer Science Engineering",
      period: "2022 - June 2026",
      description:
        "Expected to graduate in june 2026 with focus on software engineering, data structures, and distributed systems.",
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
      title: "WINNER",
      event: "HackITM Company Edition Hackathon 2025",
      year: "2025",
      description:
        "Led a team to build One Candidate, One Profile, an AI-powered system that matches candidates to job descriptions through resume parsing and semantic analysis.",
    },
    {
      title: "1ST PLACE",
      event: "Cryptors 2025",
      year: "2025",
      description:
        "Secured first place among 100+ competitors in timed algorithmic problem-solving and cryptographic puzzles.",
      certificateUrl: "#",
    },
    {
      title: "2ND PLACE",
      event: "CodeClash 2025",
      year: "2025",
      description:
        "Finished second in a university-wide competitive programming contest centered on data structures and algorithms.",
      certificateUrl: "#",
    },
    {
      title: "2ND PLACE",
      event: "Illuminati Hackathon 2025",
      year: "2025",
      description:
        "Co-built 'LabSeva', a healthcare platform streamlining sample collection workflows with automated notification pipelines.",
      certificateUrl: "#",
    },
  ],
  certifications: [
    {
      title: "NamsteNodeJS",
      issuer: "Namaste Dev",
      year: "2024",
      description:
        "Learned to build resilient, well-tested Node.js backends and developed a web app connecting developers based on shared interests.",
      certificateUrl: "#",
    },
    {
      title: "Data Structures & Algorithms",
      issuer: "TakeUForward",
      year: "2026",
      description:
        "Currently practicing data structures, algorithms, and aptitude problems to strengthen analytical thinking and problem-solving.",
      certificateUrl: "#",

    },
  ],
};

export const projectContent: projectSection = {
  description:
    "Here are some of my recent projects. Each one showcases different technologies and problem-solving approaches.",
  projects: [
    {
      title: "Influx",
      description:
        "A offline media server that let's you stream and share audio, video and files accross a group of devices inspired by Jellyfin.",
      image: "/placeholder.svg",
      tags: ["React", "Node.js", "MongoDB", "TypeScript"],
      links: {
        github: "https://github.com/DipanshuChoksi/Influx",
        live: "/#",
      },
      status: "Active",
    },
    {
      title: "CLario",
      description:
        "An AI-powered newsletter intelligence platform that extracts, summarizes, organizes, and delivers insights from newsletters and email feeds.",
      image: "/placeholder.svg",
      tags: ["Next.js", "TypeScript", "Node.js", "AI"],
      links: {
        github: "https://github.com/DipanshuChoksi/CLario",
        live: "/#",
      },
      status: "Active",
    },
    {
      title: "DC-Tools",
      description:
        "A modular developer infrastructure toolkit for ingestion, extraction, automation, AI workflows, and scalable developer productivity systems.",
      image: "/placeholder.svg",
      tags: ["TypeScript", "Node.js", "Monorepo", "Infrastructure"],
      links: {
        github: "https://github.com/DipanshuChoksi/DC-Tools",
        live: "/#",
      },
      status: "Active",
    },
    {
      title: "RIP",
      description:
        "A modern content ingestion and processing pipeline focused on extracting, transforming, and organizing data from multiple sources efficiently.",
      image: "/placeholder.svg",
      tags: ["TypeScript", "Node.js", "Data Pipeline", "Backend"],
      links: {
        github: "https://github.com/DipanshuChoksi/RIP-Resume-Intelligence-Platform",
        live: "/#",
      },
      status: "Active",
    },
  ],
};

export const heroContent = {
  name: "Dipanshu Choksi",
  role: "Software Engineer",
  image_path: "/me.jpeg",
  description:
    "I engineer robust backend architectures and scalable, user-centric web applications.",
  call_to_action: [
    { name: "View My Work", url: "#projects", icon: Briefcase },
    {
      name: "Get in Touch",
      url: "mailto:dipanshuchoksi@gmail.com",
      icon: Mail,
    },
  ],
};

export const skillContent = {
  description:
    "I have experience with a diverse set of technologies and tools that I leverage to build robust, scalable applications.",
  skills_items: [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "C++", "GoLang", "Python"],
    },
    {
      category: "Frontend",
      skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js"],
    },
    {
      category: "Database",
      skills: ["PostgreSQL", "MongoDB", "Redis"],
    },
    {
      category: "Communication",
      skills: ["GraphQL", "RabbitMQ", "Socket.io"],
    },
    {
      category: "DevOps",
      skills: ["Docker", "Kubernetes"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code"],
    },
  ],
};
