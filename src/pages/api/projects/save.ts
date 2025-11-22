// Save Project API
import type { APIRoute } from 'astro';
import { supabaseAdmin } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { 
      userId, 
      title, 
      description, 
      htmlCode, 
      cssCode, 
      jsCode,
      isPublic,
      tags 
    } = await request.json();

    if (!userId || !title || !htmlCode) {
      return new Response(
        JSON.stringify({ error: 'User ID, title, and HTML code are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { data: project, error } = await supabaseAdmin
      .from('user_projects')
      .insert({
        user_id: userId,
        title,
        description,
        html_code: htmlCode,
        css_code: cssCode,
        js_code: jsCode,
        is_public: isPublic || false,
        tags: tags || [],
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(
      JSON.stringify({ project, success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to save project' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

