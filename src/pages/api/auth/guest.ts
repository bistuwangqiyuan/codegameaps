// Guest Account Creation API
import type { APIRoute } from 'astro';
import { supabaseAdmin } from '../../../lib/supabase';
import { uniqueNamesGenerator, adjectives, colors, animals } from 'unique-names-generator';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    // 生成随机用户名
    const username = uniqueNamesGenerator({
      dictionaries: [adjectives, colors, animals],
      separator: '-',
      length: 2,
      style: 'lowerCase',
    });

    const guestUsername = `guest-${username}-${Date.now()}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days trial

    // 使用 admin client 创建游客账号
    const { data, error } = await supabaseAdmin
      .from('users')
      .insert({
        username: guestUsername,
        display_name: `Guest ${username}`,
        user_type: 'guest',
        is_guest: true,
        guest_expires_at: expiresAt.toISOString(),
        level: 1,
        experience: 0,
        coins: 0,
        total_xp: 0,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating guest user:', error);
      return new Response(JSON.stringify({ 
        error: error.message,
        details: error
      }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    return new Response(JSON.stringify({ 
      success: true,
      user: data
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(JSON.stringify({ 
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
};

