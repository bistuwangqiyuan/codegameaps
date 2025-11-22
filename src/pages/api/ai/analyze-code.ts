// AI Code Analysis API - 代码分析和评分
import type { APIRoute } from 'astro';
import { aiService } from '../../../lib/ai';
import { supabaseAdmin } from '../../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { 
      htmlCode, 
      cssCode, 
      jsCode, 
      requirements, 
      lessonId,
      userId 
    } = await request.json();

    if (!htmlCode || !requirements) {
      return new Response(
        JSON.stringify({ error: 'HTML code and requirements are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 分析代码
    const analysis = await aiService.analyzeCode(
      htmlCode,
      cssCode || '',
      jsCode || '',
      requirements
    );

    // 如果提供了用户ID和关卡ID，保存进度
    if (userId && lessonId) {
      const status = analysis.isCorrect ? 'completed' : 'in_progress';
      
      await supabaseAdmin
        .from('user_progress')
        .upsert({
          user_id: userId,
          lesson_id: lessonId,
          status,
          saved_code_html: htmlCode,
          saved_code_css: cssCode,
          saved_code_js: jsCode,
          score: analysis.score,
          ai_feedback: analysis,
          attempts: 1, // 这里应该增量更新
        });

      // 如果完成了，给予奖励
      if (analysis.isCorrect && status === 'completed') {
        // 获取关卡信息
        const { data: lesson } = await supabaseAdmin
          .from('lessons')
          .select('xp_reward, coin_reward')
          .eq('id', lessonId)
          .single();

        if (lesson) {
          // 更新用户 XP 和金币
          const { data: user } = await supabaseAdmin
            .from('users')
            .select('experience, coins, total_xp, level')
            .eq('id', userId)
            .single();

          if (user) {
            const newXP = user.experience + lesson.xp_reward;
            const newTotalXP = user.total_xp + lesson.xp_reward;
            const newCoins = user.coins + lesson.coin_reward;

            // 计算新等级
            let newLevel = user.level;
            let remainingXP = newXP;
            const xpForNextLevel = Math.floor(100 * Math.pow(newLevel, 1.5));

            if (remainingXP >= xpForNextLevel) {
              newLevel++;
              remainingXP -= xpForNextLevel;
            }

            await supabaseAdmin
              .from('users')
              .update({
                experience: remainingXP,
                total_xp: newTotalXP,
                coins: newCoins,
                level: newLevel,
              })
              .eq('id', userId);

            // 更新学习统计
            await supabaseAdmin
              .from('learning_stats')
              .upsert({
                user_id: userId,
                date: new Date().toISOString().split('T')[0],
                lessons_completed: 1,
                xp_earned: lesson.xp_reward,
                coins_earned: lesson.coin_reward,
              });
          }
        }
      }
    }

    return new Response(
      JSON.stringify({ analysis, success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Code analysis error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Analysis failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

