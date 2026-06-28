export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      goals: {
        Row: {
          created_at: string;
          current_value: number | null;
          id: string;
          period: string | null;
          target_value: number | null;
          title: string;
          user_id: string;
        };
      };
      portfolio_profiles: {
        Row: {
          bio: string | null;
          headline: string | null;
          id: string;
          published_at: string | null;
          slug: string;
          theme: string;
          updated_at: string;
          user_id: string;
        };
      };
      projects: {
        Row: {
          created_at: string;
          end_date: string | null;
          id: string;
          is_public: boolean;
          kpi_result: string | null;
          kpi_target: string | null;
          start_date: string | null;
          status: "todo" | "in_progress" | "done";
          summary: string | null;
          tech_stack: string[];
          title: string;
          user_id: string;
        };
      };
      time_entries: {
        Row: {
          created_at: string;
          duration_minutes: number | null;
          ended_at: string | null;
          id: string;
          note: string | null;
          project_id: string;
          started_at: string;
          user_id: string;
        };
      };
      users: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          display_name: string | null;
          email: string;
          id: string;
          username: string;
        };
      };
    };
  };
};
