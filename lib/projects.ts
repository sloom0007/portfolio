export interface Project {
  id: string;
  name: string;
  flagship?: boolean;
  status?: string;
  oneLiner: string;
  details: string[];
  stack: string[];
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    id: "agent-ops",
    name: "Agent Ops",
    flagship: true,
    status: "Actively in progress",
    oneLiner:
      "A platform where autonomous AI agent teams handle real software engineering tasks on your actual codebase — safely, visibly, and measurably.",
    details: [
      "Teams connect a GitHub repo and hand off real dev-ops work: fixing a failing test, reviewing a PR, triaging a bug, responding to a deployment incident.",
      "Instead of a single model spitting out a suggestion, a coordinated team of agents does the work: a planner scopes the approach, a coder implements it, a tester verifies the result, and a critic reviews everything before it reaches a human.",
      "Built-in failure recovery: agents diagnose failed attempts and retry with adjusted strategy instead of crashing out.",
      "Every agent decision is logged and streamed to a live dashboard — humans can watch the work happen in real time and approve, reject, or intervene at any step.",
      "Multi-tenant platform underneath: multiple companies, teams, permission scopes, billing-shaped data — architected as a real product, not a script.",
      "Tracks its own performance: success rate without human intervention, cost per task, time per task — an auditable, measurable agentic system, not just “an AI that codes”.",
    ],
    stack: ["Multi-agent orchestration", "GitHub integration", "Live dashboard"],
    accent: "#f59e0b",
  },
  {
    id: "tradepass",
    name: "TradePass",
    oneLiner:
      "A multi-tenant compliance SaaS helping Algerian SMEs and their accountants navigate the DGI e-invoicing mandate.",
    details: [
      "NestJS backend, Next.js web frontend, React Native mobile — separated concerns behind one API layer.",
      "PostgreSQL with Row-Level Security enforcing tenant isolation at the database layer.",
      "Two-sided platform: SMEs on one side, accountants / cabinets comptables on the other.",
      "Built around Algeria's mandatory e-invoicing regulation as the market-entry driver.",
    ],
    stack: ["NestJS", "Next.js", "React Native", "PostgreSQL RLS"],
    accent: "#fb923c",
  },
  {
    id: "copilote-business",
    name: "Copilote Business",
    oneLiner:
      "A 15-stage agentic pipeline for Djezzy's commercial teams — plan, retrieve, generate, and verify, end to end.",
    details: [
      "LangGraph-orchestrated RAG + Text-to-SQL pipeline, 15 distinct stages.",
      "Qwen2.5-Coder as the base model, served via FastAPI.",
      "PostgreSQL, Redis, Kafka, running on shared GPU infra (128GB RAM/VRAM).",
      "Built as part of DSIP4, a 6-week intensive program with Djezzy / MajesEye.",
    ],
    stack: ["LangGraph", "FastAPI", "Redis", "Kafka"],
    accent: "#fb7185",
  },
];
