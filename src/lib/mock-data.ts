export type ProjectStatus = "todo" | "in_progress" | "done";

export type Project = {
  id: string;
  userId: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  isPublic: boolean;
  startDate: string;
  endDate: string;
  techStack: string[];
  kpiTarget: string;
  kpiResult: string;
  hoursTracked: number;
};

export type Goal = {
  id: string;
  title: string;
  targetValue: number;
  currentValue: number;
  period: string;
};

export type PortfolioProfile = {
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  theme: "default" | "minimal";
};

export type UserRecord = {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string;
};

export const demoUser: UserRecord = {
  id: "u-demo-1",
  email: "hello@soloworks.dev",
  username: "jiyoon",
  displayName: "Ji-yoon Park",
  avatarUrl:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
};

export const demoGoals: Goal[] = [
  {
    id: "g-1",
    title: "Q3 recurring revenue",
    targetValue: 10000000,
    currentValue: 6200000,
    period: "2026-Q3",
  },
  {
    id: "g-2",
    title: "Launch client-facing portfolio",
    targetValue: 5,
    currentValue: 3,
    period: "2026-Q3",
  },
];

export const demoProjects: Project[] = [
  {
    id: "p-1",
    userId: demoUser.id,
    title: "SoloWorks landing and waitlist",
    summary:
      "Marketing site with signup funnel, testimonial blocks, and founder story tuned for organic traffic.",
    status: "done",
    isPublic: true,
    startDate: "2026-06-01",
    endDate: "2026-06-12",
    techStack: ["Next.js", "Tailwind CSS", "Supabase"],
    kpiTarget: "Collect 300 waitlist signups",
    kpiResult: "412 signups in 11 days",
    hoursTracked: 26,
  },
  {
    id: "p-2",
    userId: demoUser.id,
    title: "Freelance design retainer dashboard",
    summary:
      "Internal workspace for recurring client work, time tracking, deliverables, and monthly reports.",
    status: "in_progress",
    isPublic: false,
    startDate: "2026-06-10",
    endDate: "2026-07-02",
    techStack: ["Next.js", "PostgreSQL", "Vercel"],
    kpiTarget: "Cut reporting time by 70%",
    kpiResult: "Early prototype saved 43%",
    hoursTracked: 19,
  },
  {
    id: "p-3",
    userId: demoUser.id,
    title: "AI content ops system",
    summary:
      "Prompt library, editorial calendar, and KPI tagging workflow for multi-channel content production.",
    status: "todo",
    isPublic: false,
    startDate: "2026-07-03",
    endDate: "2026-08-01",
    techStack: ["OpenAI API", "Notion", "Automation"],
    kpiTarget: "Publish 12 high-quality posts",
    kpiResult: "Not started",
    hoursTracked: 0,
  },
  {
    id: "p-4",
    userId: demoUser.id,
    title: "Founder portfolio relaunch",
    summary:
      "Case-study led public portfolio with compact bios, measurable outcomes, and service positioning.",
    status: "done",
    isPublic: true,
    startDate: "2026-05-15",
    endDate: "2026-05-29",
    techStack: ["Next.js", "Figma", "Analytics"],
    kpiTarget: "Increase inbound leads from portfolio",
    kpiResult: "Lead conversion rate up 38%",
    hoursTracked: 14,
  },
];

export const demoPortfolioProfile: PortfolioProfile = {
  username: demoUser.username,
  displayName: demoUser.displayName,
  headline: "Solo founder building clean systems that turn work into proof.",
  bio: "I help small teams and one-person businesses package execution into public trust. My projects are designed to ship fast and explain themselves clearly.",
  theme: "default",
};
