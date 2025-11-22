// Game Store - 游戏化系统状态管理
import { create } from 'zustand';
import type { Database } from '../lib/database.types';

type Achievement = Database['public']['Tables']['achievements']['Row'];
type UserAchievement = Database['public']['Tables']['user_achievements']['Row'];

interface GameState {
  // XP 和等级
  currentXP: number;
  currentLevel: number;
  coins: number;
  
  // 成就
  achievements: Achievement[];
  unlockedAchievements: UserAchievement[];
  
  // 连续学习天数
  streakDays: number;
  
  // 最近奖励提示
  recentRewards: Array<{
    type: 'xp' | 'coin' | 'achievement';
    amount?: number;
    title?: string;
    timestamp: number;
  }>;
  
  // Actions
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  unlockAchievement: (achievement: UserAchievement) => void;
  setStreak: (days: number) => void;
  clearRecentRewards: () => void;
  
  // 等级计算
  getXPForLevel: (level: number) => number;
  getProgressToNextLevel: () => number;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentXP: 0,
  currentLevel: 1,
  coins: 0,
  achievements: [],
  unlockedAchievements: [],
  streakDays: 0,
  recentRewards: [],

  addXP: (amount) => {
    const state = get();
    const newXP = state.currentXP + amount;
    const nextLevelXP = state.getXPForLevel(state.currentLevel + 1);
    
    let newLevel = state.currentLevel;
    let remainingXP = newXP;
    
    // 检查是否升级
    while (remainingXP >= state.getXPForLevel(newLevel + 1)) {
      remainingXP -= state.getXPForLevel(newLevel + 1);
      newLevel++;
    }
    
    set({
      currentXP: remainingXP,
      currentLevel: newLevel,
      recentRewards: [
        ...state.recentRewards,
        { type: 'xp', amount, timestamp: Date.now() },
      ],
    });
  },

  addCoins: (amount) => {
    set((state) => ({
      coins: state.coins + amount,
      recentRewards: [
        ...state.recentRewards,
        { type: 'coin', amount, timestamp: Date.now() },
      ],
    }));
  },

  unlockAchievement: (achievement) => {
    set((state) => {
      // 检查是否已解锁
      const alreadyUnlocked = state.unlockedAchievements.some(
        (a) => a.achievement_id === achievement.achievement_id
      );
      
      if (alreadyUnlocked) return state;
      
      return {
        unlockedAchievements: [...state.unlockedAchievements, achievement],
        recentRewards: [
          ...state.recentRewards,
          { type: 'achievement', title: 'New Achievement!', timestamp: Date.now() },
        ],
      };
    });
  },

  setStreak: (days) => {
    set({ streakDays: days });
  },

  clearRecentRewards: () => {
    set({ recentRewards: [] });
  },

  // 等级所需 XP 计算（指数增长）
  getXPForLevel: (level: number) => {
    if (level <= 1) return 0;
    return Math.floor(100 * Math.pow(level - 1, 1.5));
  },

  // 到下一级的进度百分比
  getProgressToNextLevel: () => {
    const state = get();
    const currentLevelXP = state.getXPForLevel(state.currentLevel);
    const nextLevelXP = state.getXPForLevel(state.currentLevel + 1);
    const xpInLevel = nextLevelXP - currentLevelXP;
    
    return (state.currentXP / xpInLevel) * 100;
  },
}));

