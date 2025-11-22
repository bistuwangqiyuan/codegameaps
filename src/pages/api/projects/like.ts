// Like/Unlike Project API
import type { APIRoute } from 'astro';
import { supabase } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { projectId, userId } = await request.json();

    if (!projectId || !userId) {
      return new Response(
        JSON.stringify({ error: 'Project ID and User ID are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check if already liked
    const { data: existingLike } = await supabase
      .from('project_likes')
      .select('id')
      .eq('user_id', userId)
      .eq('project_id', projectId)
      .single();

    if (existingLike) {
      // Unlike
      await supabase
        .from('project_likes')
        .delete()
        .eq('user_id', userId)
        .eq('project_id', projectId);

      // Decrement likes count
      const { data: project } = await supabase
        .from('user_projects')
        .select('likes_count')
        .eq('id', projectId)
        .single();

      await supabase
        .from('user_projects')
        .update({ likes_count: Math.max(0, (project?.likes_count || 1) - 1) })
        .eq('id', projectId);

      return new Response(
        JSON.stringify({ liked: false, success: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      // Like
      await supabase
        .from('project_likes')
        .insert({ user_id: userId, project_id: projectId });

      // Increment likes count
      const { data: project } = await supabase
        .from('user_projects')
        .select('likes_count')
        .eq('id', projectId)
        .single();

      await supabase
        .from('user_projects')
        .update({ likes_count: (project?.likes_count || 0) + 1 })
        .eq('id', projectId);

      return new Response(
        JSON.stringify({ liked: true, success: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to toggle like' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

