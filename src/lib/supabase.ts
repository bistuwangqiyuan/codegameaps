// Supabase Client Configuration
import { createClient } from '@supabase/supabase-js';
import { ENV } from '../config/env';
import type { Database } from './database.types';

// Client-side Supabase client (for browser)
export const supabase = createClient<Database>(
  ENV.SUPABASE_URL,
  ENV.SUPABASE_ANON_KEY
);

// Server-side Supabase client (for API routes)
export const supabaseAdmin = createClient<Database>(
  ENV.SUPABASE_URL,
  ENV.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// Helper functions for common operations
export const supabaseHelpers = {
  // User operations
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  async getUserProfile(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Guest user creation
  async createGuestUser(username: string) {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + ENV.GUEST_TRIAL_DAYS);

    const { data, error } = await supabase
      .from('users')
      .insert({
        username,
        display_name: `Guest ${username}`,
        user_type: 'guest',
        is_guest: true,
        guest_expires_at: expiresAt.toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Progress tracking
  async updateProgress(userId: string, lessonId: string, progressData: any) {
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: userId,
        lesson_id: lessonId,
        ...progressData,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Get user's course progress
  async getUserProgress(userId: string) {
    const { data, error } = await supabase
      .from('user_progress')
      .select(`
        *,
        lessons (
          id,
          title,
          module_id,
          xp_reward,
          coin_reward
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data;
  },

  // Leaderboard
  async getLeaderboard(type: 'xp' | 'projects' = 'xp', limit: number = 100) {
    const view = type === 'xp' ? 'leaderboard_by_xp' : 'leaderboard_by_projects';
    const { data, error } = await supabase
      .from(view)
      .select('*')
      .limit(limit);

    if (error) throw error;
    return data;
  },

  // Projects
  async getPublicProjects(limit: number = 20, offset: number = 0) {
    const { data, error } = await supabase
      .from('user_projects')
      .select(`
        *,
        users (
          username,
          display_name,
          avatar_url,
          level
        )
      `)
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return data;
  },

  async getFeaturedProjects(limit: number = 10) {
    const { data, error } = await supabase
      .from('user_projects')
      .select(`
        *,
        users (
          username,
          display_name,
          avatar_url,
          level
        )
      `)
      .eq('is_featured', true)
      .eq('is_public', true)
      .order('likes_count', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  },
};

