import {
  demoGoals,
  demoPortfolioProfile,
  demoProjects,
  demoUser,
  type Goal,
  type PortfolioProfile,
  type Project,
  type UserRecord,
} from "@/lib/mock-data";

export type DashboardData = {
  user: UserRecord;
  goals: Goal[];
  projects: Project[];
  portfolio: PortfolioProfile;
};

export function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export async function getDashboardData(): Promise<DashboardData> {
  return {
    user: demoUser,
    goals: demoGoals,
    projects: demoProjects,
    portfolio: demoPortfolioProfile,
  };
}

export async function getProjectById(id: string) {
  return demoProjects.find((project) => project.id === id) ?? null;
}

export async function getPublicPortfolioByUsername(username: string) {
  if (username !== demoUser.username) {
    return null;
  }

  return {
    profile: demoPortfolioProfile,
    projects: demoProjects.filter((project) => project.isPublic),
    user: demoUser,
  };
}
