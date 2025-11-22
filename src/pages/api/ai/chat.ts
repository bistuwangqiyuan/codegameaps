// AI Chat API - 处理 AI 对话请求
import type { APIRoute } from 'astro';
import { aiService } from '../../../lib/ai';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const response = await aiService.chatWithStudent(
      conversationHistory || [],
      message
    );

    return new Response(
      JSON.stringify({ response, success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('AI chat error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'AI service failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

