export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Table<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<
        {
          id: string;
          full_name: string | null;
          email: string;
          avatar_url: string | null;
          target_exam: string | null;
          study_streak: number;
          last_active_date: string | null;
          created_at: string;
          updated_at: string;
        },
        {
          id: string;
          full_name?: string | null;
          email: string;
          avatar_url?: string | null;
          target_exam?: string | null;
          study_streak?: number;
          last_active_date?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        {
          full_name?: string | null;
          avatar_url?: string | null;
          target_exam?: string | null;
        }
      >;
      chapter_progress: Table<
        {
          id: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          is_completed: boolean;
          completed_at: string | null;
          last_visited_subtopic: string | null;
          last_visited_at: string | null;
          updated_at: string;
        },
        {
          id?: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          is_completed?: boolean;
          completed_at?: string | null;
          last_visited_subtopic?: string | null;
          last_visited_at?: string | null;
          updated_at?: string;
        },
        {
          track_id?: string;
          chapter_slug?: string;
          is_completed?: boolean;
          completed_at?: string | null;
          last_visited_subtopic?: string | null;
          last_visited_at?: string | null;
        }
      >;
      practice_logs: Table<
        {
          id: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          subtopic_slug: string;
          questions_attempted: number;
          questions_correct: number;
          duration_seconds: number;
          practiced_at: string;
        },
        {
          id?: string;
          user_id: string;
          track_id?: string;
          chapter_slug: string;
          subtopic_slug: string;
          questions_attempted?: number;
          questions_correct?: number;
          duration_seconds?: number;
          practiced_at?: string;
        },
        {
          track_id?: string;
          chapter_slug?: string;
          subtopic_slug?: string;
          questions_attempted?: number;
          questions_correct?: number;
          duration_seconds?: number;
          practiced_at?: string;
        }
      >;
      mcq_attempts: Table<
        {
          id: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          mode: string;
          attempt_number: number;
          total_questions: number;
          correct_count: number;
          wrong_count: number;
          skipped_count: number;
          score: number;
          max_score: number;
          negative_mark: number;
          time_limit_seconds: number | null;
          time_taken_seconds: number;
          wrong_question_ids: Json;
          answers_snapshot: Json;
          created_at: string;
        },
        {
          id?: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          mode?: string;
          attempt_number?: number;
          total_questions: number;
          correct_count: number;
          wrong_count: number;
          skipped_count: number;
          score: number;
          max_score: number;
          negative_mark?: number;
          time_limit_seconds?: number | null;
          time_taken_seconds: number;
          wrong_question_ids?: Json;
          answers_snapshot: Json;
          created_at?: string;
        },
        {
          track_id?: string;
          chapter_slug?: string;
          mode?: string;
          total_questions?: number;
          correct_count?: number;
          wrong_count?: number;
          skipped_count?: number;
          score?: number;
          max_score?: number;
          negative_mark?: number;
          time_limit_seconds?: number | null;
          time_taken_seconds?: number;
          wrong_question_ids?: Json;
          answers_snapshot?: Json;
        }
      >;
      written_attempts: Table<
        {
          id: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          attempt_number: number;
          written_answers: Json;
          self_assessed_score: number | null;
          max_score: number;
          time_taken_seconds: number;
          created_at: string;
        },
        {
          id?: string;
          user_id: string;
          track_id: string;
          chapter_slug: string;
          attempt_number?: number;
          written_answers: Json;
          self_assessed_score?: number | null;
          max_score: number;
          time_taken_seconds: number;
          created_at?: string;
        },
        {
          track_id?: string;
          chapter_slug?: string;
          written_answers?: Json;
          self_assessed_score?: number | null;
          max_score?: number;
          time_taken_seconds?: number;
        }
      >;
    };
    Views: Record<string, never>;
    Functions: {
      record_activity: { Args: Record<PropertyKey, never>; Returns: undefined };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
