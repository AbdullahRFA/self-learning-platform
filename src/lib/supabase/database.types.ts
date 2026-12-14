export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      chapter_progress: {
        Row: {
          chapter_slug: string
          completed_at: string | null
          id: string
          is_completed: boolean
          last_visited_at: string | null
          last_visited_subtopic: string | null
          track_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_slug: string
          completed_at?: string | null
          id?: string
          is_completed?: boolean
          last_visited_at?: string | null
          last_visited_subtopic?: string | null
          track_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          chapter_slug?: string
          completed_at?: string | null
          id?: string
          is_completed?: boolean
          last_visited_at?: string | null
          last_visited_subtopic?: string | null
          track_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chapter_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mcq_attempts: {
        Row: {
          answers_snapshot: NonNullable<Json>
          attempt_number: number
          chapter_slug: string
          correct_count: number
          created_at: string
          id: string
          max_score: number
          mode: string
          negative_mark: number
          score: number
          skipped_count: number
          time_limit_seconds: number | null
          time_taken_seconds: number
          total_questions: number
          track_id: string
          user_id: string
          wrong_count: number
          wrong_question_ids: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          answers_snapshot: NonNullable<Json>
          attempt_number?: number
          chapter_slug: string
          correct_count: number
          created_at?: string
          id?: string
          max_score: number
          mode?: string
          negative_mark?: number
          score: number
          skipped_count: number
          time_limit_seconds?: number | null
          time_taken_seconds: number
          total_questions: number
          track_id: string
          user_id: string
          wrong_count: number
          wrong_question_ids?: NonNullable<Json>
        }
        Update: {
          answers_snapshot?: NonNullable<Json>
          attempt_number?: number
          chapter_slug?: string
          correct_count?: number
          created_at?: string
          id?: string
          max_score?: number
          mode?: string
          negative_mark?: number
          score?: number
          skipped_count?: number
          time_limit_seconds?: number | null
          time_taken_seconds?: number
          total_questions?: number
          track_id?: string
          user_id?: string
          wrong_count?: number
          wrong_question_ids?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "mcq_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_logs: {
        Row: {
          chapter_slug: string
          duration_seconds: number
          id: string
          practiced_at: string
          questions_attempted: number
          questions_correct: number
          subtopic_slug: string
          track_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_slug: string
          duration_seconds?: number
          id?: string
          practiced_at?: string
          questions_attempted?: number
          questions_correct?: number
          subtopic_slug: string
          track_id?: string
          user_id: string
        }
        Update: {
          chapter_slug?: string
          duration_seconds?: number
          id?: string
          practiced_at?: string
          questions_attempted?: number
          questions_correct?: number
          subtopic_slug?: string
          track_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          last_active_date: string | null
          study_streak: number
          target_exam: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          last_active_date?: string | null
          study_streak?: number
          target_exam?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          last_active_date?: string | null
          study_streak?: number
          target_exam?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      written_attempts: {
        Row: {
          attempt_number: number
          chapter_slug: string
          created_at: string
          id: string
          max_score: number
          self_assessed_score: number | null
          time_taken_seconds: number
          track_id: string
          user_id: string
          written_answers: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          chapter_slug: string
          created_at?: string
          id?: string
          max_score: number
          self_assessed_score?: number | null
          time_taken_seconds: number
          track_id: string
          user_id: string
          written_answers: NonNullable<Json>
        }
        Update: {
          attempt_number?: number
          chapter_slug?: string
          created_at?: string
          id?: string
          max_score?: number
          self_assessed_score?: number | null
          time_taken_seconds?: number
          track_id?: string
          user_id?: string
          written_answers?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "written_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      record_activity: { Args: Record<PropertyKey, never>; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
