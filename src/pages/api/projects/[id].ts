// Project Detail API
import type { APIRoute } from 'astro';
import { supabase } from '../../../lib/supabase';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  try {
    const { id } = params;

    const { data: project, error } = await supabase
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
      .eq('id', id)
      .single();

    if (error) throw error;

    // Increment view count
    await supabase
      .from('user_projects')
      .update({ views_count: (project.views_count || 0) + 1 })
      .eq('id', id);

    return new Response(
      JSON.stringify({ project, success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to load project' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

