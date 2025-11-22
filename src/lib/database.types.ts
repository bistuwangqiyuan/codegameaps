// TypeScript types for Supabase database
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string | null
          username: string
          display_name: string | null
          avatar_url: string | null
          user_type: 'guest' | 'student' | 'teacher' | 'admin'
          level: number
          experience: number
          coins: number
          total_xp: number
          is_guest: boolean
          guest_expires_at: string | null
          created_at: string
          updated_at: string
          last_active_at: string
          preferred_language: string
          theme: string
        }
        Insert: {
          id?: string
          email?: string | null
          username: string
          display_name?: string | null
          avatar_url?: string | null
          user_type?: 'guest' | 'student' | 'teacher' | 'admin'
          level?: number
          experience?: number
          coins?: number
          total_xp?: number
          is_guest?: boolean
          guest_expires_at?: string | null
          created_at?: string
          updated_at?: string
          last_active_at?: string
          preferred_language?: string
          theme?: string
        }
        Update: {
          id?: string
          email?: string | null
          username?: string
          display_name?: string | null
          avatar_url?: string | null
          user_type?: 'guest' | 'student' | 'teacher' | 'admin'
          level?: number
          experience?: number
          coins?: number
          total_xp?: number
          is_guest?: boolean
          guest_expires_at?: string | null
          created_at?: string
          updated_at?: string
          last_active_at?: string
          preferred_language?: string
          theme?: string
        }
      }
      course_modules: {
        Row: {
          id: string
          title: string
          description: string | null
          icon: string | null
          order_index: number
          category: 'html5' | 'css' | 'javascript' | 'dom' | 'project'
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          required_level: number
          required_xp: number
          required_module_id: string | null
          is_published: boolean
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          icon?: string | null
          order_index: number
          category: 'html5' | 'css' | 'javascript' | 'dom' | 'project'
          difficulty: 'beginner' | 'intermediate' | 'advanced'
          required_level?: number
          required_xp?: number
          required_module_id?: string | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          icon?: string | null
          order_index?: number
          category?: 'html5' | 'css' | 'javascript' | 'dom' | 'project'
          difficulty?: 'beginner' | 'intermediate' | 'advanced'
          required_level?: number
          required_xp?: number
          required_module_id?: string | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          module_id: string
          title: string
          description: string | null
          order_index: number
          content: Json | null
          task_type: 'code' | 'quiz' | 'challenge' | 'boss'
          starter_code_html: string | null
          starter_code_css: string | null
          starter_code_js: string | null
          solution_code_html: string | null
          solution_code_css: string | null
          solution_code_js: string | null
          validation_rules: Json | null
          xp_reward: number
          coin_reward: number
          estimated_time: number | null
          is_published: boolean
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          module_id: string
          title: string
          description?: string | null
          order_index: number
          content?: Json | null
          task_type: 'code' | 'quiz' | 'challenge' | 'boss'
          starter_code_html?: string | null
          starter_code_css?: string | null
          starter_code_js?: string | null
          solution_code_html?: string | null
          solution_code_css?: string | null
          solution_code_js?: string | null
          validation_rules?: Json | null
          xp_reward?: number
          coin_reward?: number
          estimated_time?: number | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          module_id?: string
          title?: string
          description?: string | null
          order_index?: number
          content?: Json | null
          task_type?: 'code' | 'quiz' | 'challenge' | 'boss'
          starter_code_html?: string | null
          starter_code_css?: string | null
          starter_code_js?: string | null
          solution_code_html?: string | null
          solution_code_css?: string | null
          solution_code_js?: string | null
          validation_rules?: Json | null
          xp_reward?: number
          coin_reward?: number
          estimated_time?: number | null
          is_published?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          lesson_id: string
          status: 'not_started' | 'in_progress' | 'completed' | 'failed'
          saved_code_html: string | null
          saved_code_css: string | null
          saved_code_js: string | null
          attempts: number
          completed_at: string | null
          time_spent: number
          ai_feedback: Json | null
          score: number | null
          started_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_id: string
          status?: 'not_started' | 'in_progress' | 'completed' | 'failed'
          saved_code_html?: string | null
          saved_code_css?: string | null
          saved_code_js?: string | null
          attempts?: number
          completed_at?: string | null
          time_spent?: number
          ai_feedback?: Json | null
          score?: number | null
          started_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_id?: string
          status?: 'not_started' | 'in_progress' | 'completed' | 'failed'
          saved_code_html?: string | null
          saved_code_css?: string | null
          saved_code_js?: string | null
          attempts?: number
          completed_at?: string | null
          time_spent?: number
          ai_feedback?: Json | null
          score?: number | null
          started_at?: string
          updated_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          title: string
          description: string | null
          icon: string | null
          badge_color: string | null
          achievement_type: 'first_lesson' | 'streak' | 'perfect_score' | 'speed' | 'explorer' | 'master' | 'special'
          trigger_condition: Json | null
          xp_reward: number
          coin_reward: number
          rarity: 'common' | 'rare' | 'epic' | 'legendary'
          is_hidden: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          icon?: string | null
          badge_color?: string | null
          achievement_type: 'first_lesson' | 'streak' | 'perfect_score' | 'speed' | 'explorer' | 'master' | 'special'
          trigger_condition?: Json | null
          xp_reward?: number
          coin_reward?: number
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          is_hidden?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          icon?: string | null
          badge_color?: string | null
          achievement_type?: 'first_lesson' | 'streak' | 'perfect_score' | 'speed' | 'explorer' | 'master' | 'special'
          trigger_condition?: Json | null
          xp_reward?: number
          coin_reward?: number
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          is_hidden?: boolean
          created_at?: string
        }
      }
      user_achievements: {
        Row: {
          id: string
          user_id: string
          achievement_id: string
          unlocked_at: string
          progress: number
        }
        Insert: {
          id?: string
          user_id: string
          achievement_id: string
          unlocked_at?: string
          progress?: number
        }
        Update: {
          id?: string
          user_id?: string
          achievement_id?: string
          unlocked_at?: string
          progress?: number
        }
      }
      user_projects: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          thumbnail_url: string | null
          html_code: string
          css_code: string | null
          js_code: string | null
          likes_count: number
          views_count: number
          is_featured: boolean
          is_public: boolean
          ai_review: Json | null
          ai_score: number | null
          tags: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          thumbnail_url?: string | null
          html_code: string
          css_code?: string | null
          js_code?: string | null
          likes_count?: number
          views_count?: number
          is_featured?: boolean
          is_public?: boolean
          ai_review?: Json | null
          ai_score?: number | null
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          thumbnail_url?: string | null
          html_code?: string
          css_code?: string | null
          js_code?: string | null
          likes_count?: number
          views_count?: number
          is_featured?: boolean
          is_public?: boolean
          ai_review?: Json | null
          ai_score?: number | null
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      project_likes: {
        Row: {
          id: string
          user_id: string
          project_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          project_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          project_id?: string
          created_at?: string
        }
      }
      project_comments: {
        Row: {
          id: string
          user_id: string
          project_id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          project_id: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          project_id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
      learning_stats: {
        Row: {
          id: string
          user_id: string
          date: string
          lessons_completed: number
          time_spent: number
          xp_earned: number
          coins_earned: number
          streak_days: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date?: string
          lessons_completed?: number
          time_spent?: number
          xp_earned?: number
          coins_earned?: number
          streak_days?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          lessons_completed?: number
          time_spent?: number
          xp_earned?: number
          coins_earned?: number
          streak_days?: number
          created_at?: string
        }
      }
      ai_chat_history: {
        Row: {
          id: string
          user_id: string
          lesson_id: string | null
          message: string
          response: string
          ai_provider: string
          tokens_used: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_id?: string | null
          message: string
          response: string
          ai_provider?: string
          tokens_used?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_id?: string | null
          message?: string
          response?: string
          ai_provider?: string
          tokens_used?: number | null
          created_at?: string
        }
      }
    }
    Views: {
      leaderboard_by_xp: {
        Row: {
          id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          level: number
          total_xp: number
          rank: number
        }
      }
      leaderboard_by_projects: {
        Row: {
          id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          project_count: number
          total_likes: number
          rank: number
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

