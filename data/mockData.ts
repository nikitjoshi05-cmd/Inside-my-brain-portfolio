// ─────────────────────────────────────────────────────────────────────────────
// Mock Data — "Inside My Brain" Portfolio
// All content is placeholder. Replace with real data when integrating a backend.
// ─────────────────────────────────────────────────────────────────────────────

export type SectionId = "about" | "skills" | "projects" | "research" | "contact";

// ── Node positions in 3-D space ──────────────────────────────────────────────
export interface NeuralNodeData {
  id: SectionId;
  label: string;
  position: [number, number, number];
  color: string;       // primary glow colour
  accent: string;      // secondary colour used in the panel header
  description: string; // short tooltip
}

export const neuralNodes: NeuralNodeData[] = [
  {
    id: "about",
    label: "Core Identity",
    position: [0, 0, 0],
    color: "#22d3ee",    // cyan
    accent: "#06b6d4",
    description: "Who I am at the centre of it all.",
  },
  {
    id: "skills",
    label: "Neural Signals",
    position: [2.8, 1.2, -1.5],
    color: "#a855f7",    // purple
    accent: "#9333ea",
    description: "The technologies powering my thoughts.",
  },
  {
    id: "projects",
    label: "Memory Clusters",
    position: [-2.6, -0.8, -1.2],
    color: "#3b82f6",    // electric blue
    accent: "#2563eb",
    description: "Crystallised experiences and creations.",
  },
  {
    id: "research",
    label: "Cognitive Lab",
    position: [1.8, -2.0, 1.0],
    color: "#f59e0b",    // amber — contrast node
    accent: "#d97706",
    description: "Experiments at the frontier of thought.",
  },
  {
    id: "contact",
    label: "Transmission",
    position: [-1.6, 1.8, 1.4],
    color: "#10b981",    // emerald
    accent: "#059669",
    description: "Open a channel of communication.",
  },
];

// ── About ────────────────────────────────────────────────────────────────────
export const aboutData = {
  name: "Nikit",
  title: "Full-Stack Engineer & Cognitive Systems Explorer",
  bio: `I build at the intersection of software, cognition, and design.
My work spans scalable web systems, AI-augmented interfaces, and
experimental research into how technology shapes the way we think.
When I'm not architecting systems, I'm reverse-engineering ideas —
breaking them down into their purest neural form.`,
  avatarInitials: "NK",
};

// ── Skills ───────────────────────────────────────────────────────────────────
export interface SkillTag {
  name: string;
  category: "language" | "framework" | "tool" | "concept";
}

export const skillsData: SkillTag[] = [
  { name: "TypeScript", category: "language" },
  { name: "Python", category: "language" },
  { name: "Rust", category: "language" },
  { name: "Next.js", category: "framework" },
  { name: "React", category: "framework" },
  { name: "FastAPI", category: "framework" },
  { name: "Three.js", category: "framework" },
  { name: "Framer Motion", category: "framework" },
  { name: "PostgreSQL", category: "tool" },
  { name: "Docker", category: "tool" },
  { name: "Redis", category: "tool" },
  { name: "Figma", category: "tool" },
  { name: "Neural Architecture", category: "concept" },
  { name: "Cognitive Modelling", category: "concept" },
  { name: "Generative AI", category: "concept" },
  { name: "System Design", category: "concept" },
];

// ── Projects ─────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "live" | "wip" | "research";
  link?: string;
}

export const projectsData: Project[] = [
  {
    id: "p1",
    title: "Cognitive Dopamine Model",
    description:
      "A real-time baseline dopamine parameter modelling system using FastAPI and TimescaleDB, visualised through interactive React dashboards. Designed to capture the control state as an immutable cognitive fingerprint.",
    tags: ["Python", "FastAPI", "TimescaleDB", "React", "TypeScript"],
    status: "wip",
  },
  {
    id: "p2",
    title: "NeuralOS Interface",
    description:
      "An OS-level overlay that surfaces AI-powered contextual summaries, task clustering, and cognitive load indicators — bridging ambient computation with human workflow.",
    tags: ["Electron", "Next.js", "OpenAI API", "Framer Motion"],
    status: "research",
  },
  {
    id: "p3",
    title: "Inside My Brain Portfolio",
    description:
      "This very site — a 3-D neural-network-inspired developer portfolio built with React Three Fiber and Framer Motion. An exploration of spatial navigation as a metaphor for thought.",
    tags: ["Next.js", "Three.js", "Framer Motion", "TypeScript"],
    status: "live",
  },
];

// ── Research ─────────────────────────────────────────────────────────────────
export const researchData = {
  tagline: "Mapping the architecture of intelligence — one hypothesis at a time.",
  areas: [
    {
      title: "Dopaminergic Baseline Modelling",
      summary:
        "Establishing invariant cognitive baselines by encoding dopamine-related parameters as time-indexed state vectors, resistant to external modulation.",
    },
    {
      title: "Spatial UI as Cognition Metaphor",
      summary:
        "Investigating whether three-dimensional, non-linear navigation patterns reduce cognitive load and increase information retention compared to traditional scrolling.",
    },
    {
      title: "LLM Context Compression",
      summary:
        "Exploring token-efficient summarisation techniques that preserve semantic density for long-horizon reasoning tasks in large language models.",
    },
  ],
};

// ── AI Chat — static mock responses ─────────────────────────────────────────
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export const mockAIResponses: Record<string, string> = {
  default:
    "Interesting. Let me process that through my neural pathways... I'm a mock AI for now — but my human counterpart is very real. Ask me about skills, projects, or research.",
  about:
    "At my core, I'm a builder who thinks in systems. I bridge hardware-level intuition with high-level product thinking. Curiosity is my primary fuel source.",
  skills:
    "My neural signals span TypeScript, Python, Next.js, React Three Fiber, FastAPI, and a growing obsession with cognitive computing. The stack is always evolving.",
  projects:
    "Three key memory clusters are active right now: the Cognitive Dopamine Model, NeuralOS Interface, and this very portfolio. Each one is an experiment in lived computation.",
  research:
    "My cognitive lab focuses on dopaminergic baseline modelling, spatial UI patterns, and LLM context compression. The goal: make machines that think the way humans actually do.",
  contact:
    "Open a transmission channel via the Contact node. I respond to all signals within 48 hours — unless I'm deep in a flow state.",
  hello:
    "Hello. Welcome to the neural interface. You're now inside my brain. Navigate carefully — some pathways are still forming.",
  hi: "Hello. Welcome to the neural interface. You're now inside my brain. Navigate carefully — some pathways are still forming.",
};
