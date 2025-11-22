// Authentication utilities
import { supabase, supabaseHelpers } from './supabase';
import { useUserStore } from '../store/userStore';
import { uniqueNamesGenerator, adjectives, colors, animals } from 'unique-names-generator';

/**
 * 创建游客账号
 */
export async function createGuestAccount(): Promise<any> {
  try {
    // 调用API创建游客账号
    const response = await fetch('/api/auth/guest', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create guest account');
    }

    const { user } = await response.json();
    
    // 保存到本地存储
    localStorage.setItem('guestUserId', user.id);
    
    return user;
  } catch (error) {
    console.error('Failed to create guest account:', error);
    throw error;
  }
}

/**
 * 邮箱注册
 */
export async function signUpWithEmail(email: string, password: string, username: string) {
  try {
    // 1. 创建 Auth 账户
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('Failed to create user');

    // 2. 创建用户资料
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert({
        id: authData.user.id,
        email,
        username,
        display_name: username,
        user_type: 'student',
        is_guest: false,
      })
      .select()
      .single();

    if (userError) throw userError;

    return { auth: authData, user: userData };
  } catch (error) {
    console.error('Sign up failed:', error);
    throw error;
  }
}

/**
 * 邮箱登录
 */
export async function signInWithEmail(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    if (!data.user) throw new Error('Login failed');

    // 获取用户资料
    const userProfile = await supabaseHelpers.getUserProfile(data.user.id);

    // 更新最后活跃时间
    await supabase
      .from('users')
      .update({ last_active_at: new Date().toISOString() })
      .eq('id', data.user.id);

    return { auth: data, user: userProfile };
  } catch (error) {
    console.error('Sign in failed:', error);
    throw error;
  }
}

/**
 * 退出登录
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;

    // 清除本地状态
    useUserStore.getState().logout();
    localStorage.removeItem('guestUserId');
  } catch (error) {
    console.error('Sign out failed:', error);
    throw error;
  }
}

/**
 * 游客转正式用户
 */
export async function convertGuestToUser(email: string, password: string) {
  try {
    const userStore = useUserStore.getState();
    const guestUser = userStore.user;

    if (!guestUser || !guestUser.is_guest) {
      throw new Error('Not a guest user');
    }

    // 1. 创建 Auth 账户
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('Failed to create auth account');

    // 2. 更新现有用户记录
    const { data: userData, error: userError } = await supabase
      .from('users')
      .update({
        id: authData.user.id,
        email,
        user_type: 'student',
        is_guest: false,
        guest_expires_at: null,
      })
      .eq('id', guestUser.id)
      .select()
      .single();

    if (userError) throw userError;

    // 3. 清除游客标记
    localStorage.removeItem('guestUserId');

    return { auth: authData, user: userData };
  } catch (error) {
    console.error('Guest conversion failed:', error);
    throw error;
  }
}

/**
 * 检查用户认证状态
 */
export async function checkAuthStatus() {
  try {
    const { data: { session } } = await supabase.auth.getSession();

    if (session?.user) {
      // 已登录用户
      const userProfile = await supabaseHelpers.getUserProfile(session.user.id);
      return userProfile;
    } else {
      // 检查是否有游客账号
      const guestUserId = localStorage.getItem('guestUserId');
      if (guestUserId) {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', guestUserId)
          .single();

        if (!error && data) {
          // 检查游客账号是否过期
          if (data.is_guest && data.guest_expires_at) {
            const expiresAt = new Date(data.guest_expires_at);
            if (new Date() < expiresAt) {
              return data;
            } else {
              // 游客账号已过期
              localStorage.removeItem('guestUserId');
            }
          }
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Auth check failed:', error);
    return null;
  }
}

/**
 * OAuth 登录（Google, GitHub 等）
 */
export async function signInWithOAuth(provider: 'google' | 'github') {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin + '/auth/callback',
      },
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('OAuth sign in failed:', error);
    throw error;
  }
}

