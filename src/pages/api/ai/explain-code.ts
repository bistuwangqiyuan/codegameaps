// AI Code Explanation API - 代码讲解
import type { APIRoute } from 'astro';
import { aiService } from '../../../lib/ai';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { code, language } = await request.json();

    if (!code || !language) {
      return new Response(
        JSON.stringify({ error: 'Code and language are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!['html', 'css', 'javascript'].includes(language)) {
      return new Response(
        JSON.stringify({ error: 'Invalid language. Must be html, css, or javascript' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const explanation = await aiService.explainCode(code, language);

    return new Response(
      JSON.stringify({ explanation, success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Code explanation error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Explanation failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

